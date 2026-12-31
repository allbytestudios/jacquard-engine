import { directionOf, heldDirection, type Direction, type Point } from "@jacquard-engine/core";
import { AnimatedSprite, type Character } from "./nodes";
import { Script } from "./script";

/** Lets the player walk a character with the keys `up`, `down`, `left` and `right`. It plays `walk-left`, `stand-left` and so on. */
export class Walk extends Script<Character> {
  /** Distance per second. */
  speed = 100;
  facing: Direction = "down";
  /** The AnimatedSprite among the character's children. */
  sprite = "body";
  /** While this is true the player can't walk, such as during a conversation. */
  locked = false;
  private body!: AnimatedSprite;

  override ready(): void {
    this.body = this.node.find(this.sprite, AnimatedSprite);
    this.show(false);
  }

  override update(dt: number): void {
    const toward: Point = this.locked ? { x: 0, y: 0 } : heldDirection(this.world.keys);
    this.facing = directionOf(toward) ?? this.facing;
    // Walking diagonally isn't faster.
    const distance = (this.speed * dt) / (Math.hypot(toward.x, toward.y) || 1);
    const moved = this.node.move(toward.x * distance, toward.y * distance);
    // Someone pushing straight against a wall stands still, instead of walking on the spot.
    this.show(Math.hypot(moved.x, moved.y) > this.speed * dt * 0.1);
  }

  private show(moving: boolean): void {
    this.body.play(`${moving ? "walk" : "stand"}-${this.facing}`);
  }
}
