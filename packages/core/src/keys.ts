import { Emitter } from "./events";
import type { Point } from "./input";

/** The keys that do each thing, such as `{ up: ["ArrowUp", "KeyW"] }`. The names are `KeyboardEvent.code`, so WASD keeps its place on every keyboard. */
export type KeyBindings<Action extends string> = Record<Action, readonly string[]>;

export const walkingKeys = {
  up: ["ArrowUp", "KeyW"],
  down: ["ArrowDown", "KeyS"],
  left: ["ArrowLeft", "KeyA"],
  right: ["ArrowRight", "KeyD"],
} as const satisfies KeyBindings<string>;

/** Which actions are held down right now, and a `press` event when one starts. */
export class KeyInput<Action extends string> extends Emitter<{ press: Action }> {
  private readonly held = new Set<string>();

  constructor(
    private readonly target: EventTarget,
    private readonly bindings: KeyBindings<Action>,
  ) {
    super();
    target.addEventListener("keydown", this.onDown);
    target.addEventListener("keyup", this.onUp);
    // A key let go in another window sends no `keyup` here, and would stay held for good.
    target.addEventListener("blur", this.release);
  }

  /** Everything that has a key. */
  get actions(): Action[] { return Object.keys(this.bindings) as Action[]; }

  isDown(action: Action): boolean {
    return this.bindings[action].some((code) => this.held.has(code));
  }

  /** Lets go of everything. */
  readonly release = (): void => this.held.clear();

  destroy(): void {
    this.target.removeEventListener("keydown", this.onDown);
    this.target.removeEventListener("keyup", this.onUp);
    this.target.removeEventListener("blur", this.release);
    this.release();
    this.clear();
  }

  private readonly onDown = (event: Event): void => {
    const { code, repeat, ctrlKey, metaKey, altKey } = event as KeyboardEvent;
    if (ctrlKey || metaKey || altKey) return;
    const actions = this.actions.filter((action) => this.bindings[action].includes(code));
    if (actions.length === 0) return;
    // Otherwise the arrow keys also scroll the page.
    event.preventDefault();
    if (repeat || this.held.has(code)) return;
    this.held.add(code);
    for (const action of actions) this.emit("press", action);
  };

  private readonly onUp = (event: Event): void => void this.held.delete((event as KeyboardEvent).code);
}

/** Where the held keys point: -1, 0 or 1 each way. Opposite keys cancel out. y grows downward. */
export function heldDirection(keys: Pick<KeyInput<"up" | "down" | "left" | "right">, "isDown">): Point {
  return {
    x: Number(keys.isDown("right")) - Number(keys.isDown("left")),
    y: Number(keys.isDown("down")) - Number(keys.isDown("up")),
  };
}
