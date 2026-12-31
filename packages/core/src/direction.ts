import type { Point } from "./input";

export type Direction = "up" | "upRight" | "right" | "downRight" | "down" | "downLeft" | "left" | "upLeft";

const CLOCKWISE: readonly Direction[] = ["right", "downRight", "down", "downLeft", "left", "upLeft", "up", "upRight"];

/** The nearest of the eight directions, or `undefined` when it points nowhere. */
export function directionOf({ x, y }: Point): Direction | undefined {
  if (x === 0 && y === 0) return undefined;
  return CLOCKWISE[(Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8];
}

/** One step in a direction. A diagonal step is as long as a straight one. */
export function stepToward(direction: Direction): Point {
  const angle = CLOCKWISE.indexOf(direction) * (Math.PI / 4);
  return { x: Math.cos(angle), y: Math.sin(angle) };
}

/** Whether something at `target` is roughly in front of someone: at most 60 degrees to either side. */
export function isFacing(from: Point, facing: Direction, target: Point): boolean {
  const ahead = stepToward(facing);
  const x = target.x - from.x;
  const y = target.y - from.y;
  return x * ahead.x + y * ahead.y >= Math.hypot(x, y) * 0.5 - 1e-9;
}
