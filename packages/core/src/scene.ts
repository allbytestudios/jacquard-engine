import type { Point } from "./input";

/** One screen of a game (title, level, game over...). */
export interface Scene {
  enter?(): void;
  update?(dt: number): void;
  tap?(point: Point): void;
  exit?(): void;
}

/** Runs one scene at a time. */
export class SceneManager {
  private current: Scene | undefined;

  show(scene: Scene | undefined): void {
    this.current?.exit?.();
    this.current = scene;
    scene?.enter?.();
  }

  update(dt: number): void {
    this.current?.update?.(dt);
  }

  tap(point: Point): void {
    this.current?.tap?.(point);
  }
}
