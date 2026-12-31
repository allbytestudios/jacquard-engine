import { Emitter } from "./events";
import type { Point } from "./input";

/** The keys that do each thing, such as `{ up: ["ArrowUp", "KeyW"] }`. The names are `KeyboardEvent.code`, so WASD keeps its place on every keyboard. `MouseLeft`, `MouseMiddle` and `MouseRight` are the buttons of the mouse. */
export type KeyBindings<Action extends string> = Record<Action, readonly string[]>;

export const walkingKeys = {
  up: ["ArrowUp", "KeyW"],
  down: ["ArrowDown", "KeyS"],
  left: ["ArrowLeft", "KeyA"],
  right: ["ArrowRight", "KeyD"],
} as const satisfies KeyBindings<string>;

/** A key let go in another window, in another tab or while a menu is open sends no `keyup` here, and would stay held for good. */
const LEAVING = ["blur", "contextmenu", "visibilitychange"];
const BUTTONS = ["MouseLeft", "MouseMiddle", "MouseRight"];

/** Which actions are held down right now, and a `press` event when one starts. */
export class KeyInput<Action extends string> extends Emitter<{ press: Action }> {
  private readonly held = new Set<string>();
  private picture?: EventTarget;
  private browserMenu = true;

  constructor(
    private readonly target: EventTarget,
    private readonly bindings: KeyBindings<Action>,
  ) {
    super();
    target.addEventListener("keydown", this.onDown);
    target.addEventListener("keyup", this.onUp);
    target.addEventListener("mouseup", this.onButtonUp);
    for (const what of LEAVING) target.addEventListener(what, this.onLeaving);
  }

  /** Everything that has a key. */
  get actions(): Action[] { return Object.keys(this.bindings) as Action[]; }

  isDown(action: Action): boolean {
    // A script can ask for something that this game has no key for.
    return this.bindings[action]?.some((code) => this.held.has(code)) ?? false;
  }

  /**
   * Mouse buttons only count when they go down on the game's picture, so the rest of the page works as always. With `browserMenu` false, a right-click there doesn't open
   * the browser's menu.
   */
  watchMouse(picture: EventTarget, browserMenu = !this.uses("MouseRight")): void {
    this.picture = picture;
    this.browserMenu = browserMenu;
    picture.addEventListener("mousedown", this.onButtonDown);
    picture.addEventListener("contextmenu", this.onMenu);
  }

  /** Lets go of everything. */
  readonly release = (): void => this.held.clear();

  destroy(): void {
    this.target.removeEventListener("keydown", this.onDown);
    this.target.removeEventListener("keyup", this.onUp);
    this.target.removeEventListener("mouseup", this.onButtonUp);
    for (const what of LEAVING) this.target.removeEventListener(what, this.onLeaving);
    this.picture?.removeEventListener("mousedown", this.onButtonDown);
    this.picture?.removeEventListener("contextmenu", this.onMenu);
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
    if (!repeat) this.hold(code, actions);
  };

  private hold(code: string, actions: Action[]): void {
    if (this.held.has(code)) return;
    this.held.add(code);
    for (const action of actions) this.emit("press", action);
  }

  private uses(code: string): boolean {
    return this.actions.some((action) => this.bindings[action].includes(code));
  }

  private readonly onButtonDown = (event: Event): void => {
    const code = BUTTONS[(event as MouseEvent).button];
    if (code === undefined || !this.uses(code)) return;
    // Otherwise the page starts to scroll along with the mouse. The other buttons also give the page the focus, so they keep what they do.
    if (code === "MouseMiddle") event.preventDefault();
    this.hold(code, this.actions.filter((action) => this.bindings[action].includes(code)));
  };

  private readonly onButtonUp = (event: Event): void => void this.held.delete(BUTTONS[(event as MouseEvent).button] ?? "");

  private readonly onMenu = (event: Event): void => {
    if (!this.browserMenu) event.preventDefault();
  };

  private readonly onLeaving = (event: Event): void => {
    // No menu opened, so every key is still seen.
    if (event.type === "contextmenu" && event.defaultPrevented) return;
    this.release();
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
