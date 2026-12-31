// Where everything is in the core's memory. The core and the TypeScript side both use this file, so they can't disagree.
// Each node is one row in two tables: `Num` has its numbers with decimals and `Int` its whole numbers.

export enum Kind { None, Node, Sprite, AnimatedSprite, Shape, Solid, Character, Area, Camera }

export enum Num {
  /** Measured from the parent. */
  x, y, scale,
  /** Measured in the world. */
  worldX, worldY, worldScale,
  /** The radius of a round shape, in its own size. With corners it is how far the shape reaches around their lines: a capsule is one line with a radius. */
  radius,
  /** The box around a shape, in the world. */
  left, top, right, bottom,
  /** How long the animation has been playing, and how fast. */
  seconds, speed,
  /** The number of columns. */
  size,
}

export enum Int {
  kind, flags,
  /** Other nodes, or -1. */
  parent, first, last, before, after,
  /** What a sprite shows: a sheet, one cell of it, and the animation that picks the cell, or -1. */
  sheet, cell, animation,
  /** Which frame of the animation is showing, counted from 0. On the way back of a back-and-forth it counts on. */
  frame,
  /** The corners of an outline: the first one in the table of points, and how many. */
  points, count,
  /** The layers something is in, and the layers it blocks on or notices. One bit for each layer. */
  layer, mask,
  size,
}

export enum Flag {
  visible = 1,
  /** A solid blocks and an area notices only while active. */
  active = 2,
  /** Draws the children by how far down they stand. */
  sorted = 4,
  flipped = 8,
  playing = 16,
  /** A shape whose box has to be measured again. */
  changed = 32,
}

/** One row for each picture to draw, in drawing order. */
export enum Draw { sheet, cell, x, y, scaleX, scaleY, size }

/** How looking for a way went. `stuck`: the character already stands in something. `occupied`: it can't stand at the goal. `closed`: nothing leads there. `large`: too much to look at. */
export enum Found { way, stuck, occupied, closed, large }

/** What happened in an update. `enter` and `leave` have an area and a character or another area, `end` has a sprite. */
export enum Happened { enter, leave, end }
export enum Event { what, node, other, size }
