export interface LoopOptions {
  /** Advances the game by one fixed step, in seconds. */
  update(dt: number): void;
  /** Draws the current state, once per frame. */
  render(): void;
  /** Steps per second. Default 60. */
  rate?: number;
  /** Goes on while the game can't be seen, without drawing. Default false: then it stands still until it is seen again. */
  background?: boolean;
  /** Time went by that the game didn't play, in seconds: the computer was too slow, or the game was out of sight. */
  onLost?(seconds: number): void;
}

/** The longest gap that is played in one go, in seconds. Longer ones are lost, so that coming back to a tab doesn't replay minutes. */
const LONGEST = 0.25;
/** The same in the background, where a browser may only wake a page once a second. */
const LONGEST_HIDDEN = 2;
/** After this many milliseconds without a frame, the game counts as out of sight. */
const OUT_OF_SIGHT = 100;

/**
 * The game's clock. It moves in whole steps of the same length, so a game runs at the same speed whatever the screen's refresh
 * rate, and the same steps always give the same game. It can pause, go step by step, and run slower or faster.
 */
export class GameLoop {
  /** How long a step is, in seconds of the game. */
  readonly step: number;
  /** Whether it goes on while the game can't be seen. */
  background: boolean;
  private count = 0;
  private gone = 0;
  private stopped = false;
  private pace = 1;
  private pending = 0;
  private last: number | undefined;
  private frame: number | undefined;
  private watch: ReturnType<typeof setInterval> | undefined;

  constructor(private readonly options: LoopOptions) {
    this.step = 1 / (options.rate ?? 60);
    this.background = options.background ?? false;
  }

  /** How many steps the game has done. */
  get steps(): number { return this.count; }
  /** How much time went by that wasn't played, in seconds. A pause doesn't count. */
  get lost(): number { return this.gone; }
  get paused(): boolean { return this.stopped; }

  /** How fast the game runs: 1 is normal, 0.5 half as fast. The steps stay as long as they are, and there are fewer or more of them. */
  get speed(): number { return this.pace; }
  set speed(times: number) {
    if (!(times > 0 && times <= 10)) throw new Error(`the speed has to be more than 0 and at most 10, not ${times}. To stand still, use pause()`);
    this.pace = times;
  }

  start(): void {
    if (this.frame !== undefined) return;
    this.last = undefined;
    const tick = (now: number) => {
      this.frame = requestAnimationFrame(tick);
      this.pass(now, LONGEST);
      this.options.render();
    };
    this.frame = requestAnimationFrame(tick);
    // Browsers don't ask for frames of what can't be seen, so another clock looks after that.
    this.watch = setInterval(() => {
      const now = performance.now();
      if (this.background && this.last !== undefined && now - this.last > OUT_OF_SIGHT) this.pass(now, LONGEST_HIDDEN);
    }, OUT_OF_SIGHT / 2);
  }

  stop(): void {
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    clearInterval(this.watch);
    this.frame = this.watch = undefined;
  }

  /** Stands still. It keeps drawing, so changes from outside can be seen. */
  pause(): void {
    this.stopped = true;
  }

  resume(): void {
    this.stopped = false;
  }

  /** Does exactly this many steps and draws once. It pauses first if it wasn't paused. */
  stepOnce(count = 1): void {
    this.pause();
    for (let i = 0; i < count; i++) this.next();
    this.options.render();
  }

  /** Moves the game on by `seconds`, then draws once. */
  advance(seconds: number): void {
    this.play(seconds, LONGEST);
    this.options.render();
  }

  private pass(now: number, longest: number): void {
    const seconds = Math.max(0, now - (this.last ?? now)) / 1000;
    this.last = Math.max(now, this.last ?? now);
    this.play(seconds, longest);
  }

  private play(seconds: number, longest: number): void {
    if (this.stopped) return;
    if (seconds > longest) {
      this.gone += seconds - longest;
      this.options.onLost?.(seconds - longest);
    }
    this.pending += Math.min(seconds, longest) * this.pace;
    // The tolerance keeps rounding error from dropping a step. A step may pause the game, and then no other follows.
    while (this.pending >= this.step - 1e-9 && !this.stopped) {
      this.pending -= this.step;
      this.next();
    }
  }

  private next(): void {
    this.count++;
    this.options.update(this.step);
  }
}
