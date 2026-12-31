import { Emitter, type Point } from "@jacquard-engine/core";
import { Flag, Int, Kind, Num, numberAt, wholeAt } from "@jacquard-engine/wasm";
import type { AnyScript, ScriptClass } from "./script";
import type { World } from "./world";

/** A node of any kind, whatever it can tell its listeners. */
export type AnyNode = Node<any>;

/**
 * A part of the game: a place with other nodes in it, which move, scale, hide and disappear together with it. Its numbers live in the engine's core.
 * A scene file makes them, or your code does: `new Sprite(parent, "name")`.
 */
export class Node<Signals extends object = object> extends Emitter<Signals> {
  static readonly kind: Kind = Kind.Node;
  readonly world: World;
  /** Its row in the core's tables. */
  readonly id: number;
  private inside: AnyNode[] = [];
  private above: AnyNode | undefined;
  private gone = false;
  /** The scripts attached to it. */
  readonly scripts: AnyScript[] = [];

  /** Only the first node of a world has no parent. The others get theirs right away, so there are no nodes that are nowhere. */
  constructor(parent: AnyNode | World, readonly name: string) {
    super();
    if (name === "" || name.includes("/")) throw new Error(`a name can't be empty or have a / in it: "${name}"`);
    const above = parent instanceof Node ? parent : undefined;
    if (above?.gone) throw new Error(`"${above.name}" was removed`);
    this.world = above?.world ?? (parent as World);
    this.id = this.world.core.create((this.constructor as typeof Node).kind);
    this.world.remember(this);
    above?.add(this);
  }

  /** Where it is, measured from its parent. y grows downward. */
  get x(): number { return this.number(Num.x); }
  set x(value) { this.setNumber(Num.x, value); }
  get y(): number { return this.number(Num.y); }
  set y(value) { this.setNumber(Num.y, value); }
  get scale(): number { return this.number(Num.scale); }
  set scale(value) {
    if (value < 0) throw new Error(`"${this.name}" can't have a scale below 0`);
    this.setNumber(Num.scale, value);
  }
  /** Hides it, with everything in it. Something hidden still blocks and notices. */
  get visible(): boolean { return this.flag(Flag.visible); }
  set visible(value) { this.setFlag(Flag.visible, value); }
  /** Draws its children by how far down they stand, so that someone can walk behind a table and in front of it. */
  get sorted(): boolean { return this.flag(Flag.sorted); }
  set sorted(value) { this.setFlag(Flag.sorted, value); }

  /** Where it is in the world. */
  get worldPosition(): Point {
    let { x, y } = this;
    for (let node = this.above; node; node = node.above) {
      x = node.x + x * node.scale;
      y = node.y + y * node.scale;
    }
    return { x, y };
  }

  /** How many times larger it is than its own size, with the scale of everything it is in. */
  get worldScale(): number { return this.scale * (this.above?.worldScale ?? 1); }

  /** What kind of node it is, such as "Sprite". */
  get kind(): string { return Kind[(this.constructor as typeof Node).kind]!; }
  get parent(): AnyNode | undefined { return this.above; }
  get children(): readonly AnyNode[] { return this.inside; }
  get removed(): boolean { return this.gone; }

  /** Moves a node into this one, as the last child or in front of `before`. */
  add<Child extends AnyNode>(child: Child, before?: AnyNode): Child {
    if (this.gone || child.removed) throw new Error(`"${(this.gone ? this : child).name}" was removed`);
    if (before && before.above !== this) throw new Error(`"${before.name}" isn't in "${this.name}"`);
    if (child as AnyNode === before) return child;
    for (let node: AnyNode | undefined = this; node; node = node.above) {
      if (node === child) throw new Error(`"${child.name}" can't be inside itself`);
    }
    if (child.above) child.above.inside = child.above.inside.filter((other) => other !== child);
    child.above = this;
    this.inside.splice(before ? this.inside.indexOf(before) : this.inside.length, 0, child);
    this.world.core.attach(child.id, this.id, before?.id);
    return child;
  }

  /** Finds a node inside this one by name, such as `"chest"` or `"chest/lid"`. */
  find(path: string): AnyNode;
  /** The same, and checks that it is the kind you expect: `find("door", Area)`. */
  find<Found extends AnyNode>(path: string, kind: new (parent: AnyNode, name: string) => Found): Found;
  find(path: string, kind?: new (parent: AnyNode, name: string) => AnyNode): AnyNode {
    let node: AnyNode = this;
    for (const name of path.split("/")) {
      const next = node.inside.find((child) => child.name === name);
      if (!next) {
        const names = node.inside.map((child) => `"${child.name}"`).join(", ");
        throw new Error(`"${node.name}" has no "${name}" in it. It has ${names || "nothing"}`);
      }
      node = next;
    }
    if (!kind || node instanceof kind) return node;
    throw new Error(`"${path}" is a ${(node as AnyNode).kind}, not a ${Kind[(kind as unknown as typeof Node).kind]}`);
  }

  /** The script of this kind that is attached to it. */
  script<Found extends AnyScript>(kind: ScriptClass<Found>): Found {
    const found = this.scripts.find((script) => script instanceof kind);
    if (!found) throw new Error(`"${this.name}" has no script ${kind.name}`);
    return found as Found;
  }

  /** Takes it out of the game for good, with everything in it. */
  remove(): void {
    if (this.gone) return;
    if (this === (this.world.root as AnyNode)) throw new Error("The root can't be removed");
    for (const child of [...this.inside]) child.remove();
    this.world.detachScripts(this);
    if (this.above) this.above.inside = this.above.inside.filter((other) => other !== this);
    this.above = undefined;
    this.gone = true;
    this.world.forget(this);
    this.world.core.remove(this.id);
    this.clear();
  }

  // After a node is removed, its row can belong to another one.
  protected number(column: Num): number { return this.gone ? 0 : this.world.core.numbers[numberAt(this.id, column)]!; }
  protected setNumber(column: Num, value: number): void {
    if (!Number.isFinite(value)) throw new Error(`"${this.name}" can't have ${value} as its ${Num[column]}`);
    if (!this.gone) this.world.core.numbers[numberAt(this.id, column)] = value;
  }
  protected int(column: Int): number { return this.gone ? 0 : this.world.core.whole[wholeAt(this.id, column)]!; }
  protected setInt(column: Int, value: number): void {
    if (!this.gone) this.world.core.whole[wholeAt(this.id, column)] = value;
  }
  protected flag(flag: Flag): boolean { return (this.int(Int.flags) & flag) !== 0; }
  protected setFlag(flag: Flag, on: boolean): void {
    this.setInt(Int.flags, on ? this.int(Int.flags) | flag : this.int(Int.flags) & ~flag);
  }
}

/** A picture, or one cell of a sheet. The feet of the picture are where the node is. */
export class Sprite<Signals extends object = object> extends Node<Signals> {
  static override readonly kind: Kind = Kind.Sprite;

  /** Mirrored left to right. */
  get flipped(): boolean { return this.flag(Flag.flipped); }
  set flipped(value) { this.setFlag(Flag.flipped, value); }

  /** Shows a sheet, by its name in the project. */
  show(sheet: string, cell = 0): void {
    this.setInt(Int.sheet, this.world.sheet(sheet, cell));
    this.setInt(Int.cell, cell);
  }
}

/** A sprite that plays animations. `end` comes when one that doesn't repeat is over. */
export class AnimatedSprite extends Sprite<{ end: string }> {
  static override readonly kind = Kind.AnimatedSprite;
  /** The set of animations it chooses from, by its name in the project. */
  animations = "";
  private current = "";

  /** Which animation it shows. */
  get animation(): string { return this.current; }
  get playing(): boolean { return this.flag(Flag.playing); }
  set playing(value) { this.setFlag(Flag.playing, value && this.current !== ""); }
  /** 1 is normal, 2 is twice as fast. */
  get speed(): number { return this.number(Num.speed); }
  set speed(value) {
    if (value < 0) throw new Error(`"${this.name}" can't play backward`);
    this.setNumber(Num.speed, value);
  }

  /** Which frame it shows, counted from 0. On the way back of a back-and-forth it counts on. Set it to go to the start of a frame. */
  get frame(): number { return this.int(Int.frame); }
  set frame(value) { if (!this.removed) this.world.core.showFrame(this.id, value); }

  /** Starts an animation. One that is already playing goes on, so this can be called in every update. */
  play(name: string): void {
    if (name === this.current && this.playing) return;
    if (this.removed) return;
    this.world.core.play(this.id, this.world.animation(this.animations, name));
    this.current = name;
  }
}

/** The form of what it is in: a circle, or an outline with any number of corners. */
export class Shape extends Node {
  static override readonly kind = Kind.Shape;

  /** Whether it is a circle. */
  get round(): boolean { return this.number(Num.radius) > 0; }

  setCircle(radius: number): void {
    if (!(radius > 0)) throw new Error(`The circle "${this.name}" needs a radius above 0`);
    if (this.removed) return;
    this.world.core.setOutline(this.id, []);
    this.setNumber(Num.radius, radius);
  }

  /** The corners in order. The last one connects back to the first. */
  setOutline(corners: readonly Point[]): void {
    if (corners.length < 3) throw new Error(`The outline "${this.name}" needs at least three corners`);
    if (this.removed) return;
    this.setNumber(Num.radius, 0);
    this.world.core.setOutline(this.id, corners.flatMap(({ x, y }) => [x, y]));
  }
}

/** Something that blocks characters. Its shapes are its children. */
export class Solid extends Node {
  static override readonly kind = Kind.Solid;

  constructor(parent: AnyNode | World, name: string) {
    super(parent, name);
    this.layer = "walls";
  }

  /** Whether it blocks right now. */
  get active(): boolean { return this.flag(Flag.active); }
  set active(value) { this.setFlag(Flag.active, value); }
  /** The layer it is in. Only characters that are blocked by this layer stop at it. */
  set layer(name: string) { this.setInt(Int.layer, this.world.layers([name])); }
}

/** Someone who moves and is stopped by solids. Its round shape is what touches them. */
export class Character extends Node {
  static override readonly kind = Kind.Character;

  constructor(parent: AnyNode | World, name: string) {
    super(parent, name);
    this.layer = "people";
    this.blockedBy = ["walls"];
  }

  /** The layer it is in. Only areas that notice this layer see it. */
  set layer(name: string) { this.setInt(Int.layer, this.world.layers([name])); }
  /** The layers with solids that stop it. */
  set blockedBy(names: readonly string[]) { this.setInt(Int.mask, this.world.layers(names)); }

  /** Moves by a distance in the world, and slides along what is in the way. Returns how far it came. */
  move(x: number, y: number): Point {
    if (this.removed) return { x: 0, y: 0 };
    const size = this.parent?.worldScale ?? 1;
    const from = { x: this.x, y: this.y };
    this.world.core.move(this.id, x, y);
    return { x: (this.x - from.x) * size, y: (this.y - from.y) * size };
  }
}

/** A place that notices who comes in and goes out. Its shapes are its children. */
export class Area extends Node<{ enter: Character; leave: Character }> {
  static override readonly kind = Kind.Area;
  /** Who is in it now. */
  readonly visitors: ReadonlySet<Character> = new Set();

  constructor(parent: AnyNode | World, name: string) {
    super(parent, name);
    this.notices = ["people"];
  }

  get active(): boolean { return this.flag(Flag.active); }
  set active(value) { this.setFlag(Flag.active, value); }
  /** The layers with characters that it notices. */
  set notices(names: readonly string[]) { this.setInt(Int.mask, this.world.layers(names)); }
}

/** What the screen shows: this place in the middle, enlarged by `zoom`. */
export class Camera extends Node {
  static override readonly kind = Kind.Camera;
  zoom = 1;
}

/** The kinds a scene file can use. */
export const kinds = { Node, Sprite, AnimatedSprite, Shape, Solid, Character, Area, Camera };
