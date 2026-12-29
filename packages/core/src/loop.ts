export interface LoopOptions {
  /** Advances the game by one fixed step, in seconds. */
  update(dt: number): void;
  /** Draws the current state, once per frame. */
  render(): void;
  /** Updates per second. Default 60. */
  rate?: number;
}

/** Longest gap simulated in one frame, so returning to a background tab doesn't replay minutes of game time. */
const MAX_FRAME_SECONDS = 0.25;

/** Fixed-time-step game loop: the game runs at the same speed whatever the screen's refresh rate. */
export class GameLoop {
  private readonly step: number;
  private pending = 0;
  private last: number | undefined;
  private frame: number | undefined;

  constructor(private readonly options: LoopOptions) {
    this.step = 1 / (options.rate ?? 60);
  }

  start(): void {
    if (this.frame !== undefined) return;
    this.last = undefined;
    const tick = (now: number) => {
      this.frame = requestAnimationFrame(tick);
      this.advance((now - (this.last ?? now)) / 1000);
      this.last = now;
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop(): void {
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    this.frame = undefined;
  }

  /** Moves the game on by `seconds`, then draws once. `start` calls this every frame. */
  advance(seconds: number): void {
    this.pending += Math.min(seconds, MAX_FRAME_SECONDS);
    // The tolerance keeps rounding error from dropping a step.
    while (this.pending >= this.step - 1e-9) {
      this.pending -= this.step;
      this.options.update(this.step);
    }
    this.options.render();
  }
}
