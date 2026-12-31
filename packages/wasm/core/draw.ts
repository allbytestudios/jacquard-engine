import { Draw, Flag, Int, Kind, Num } from "./layout";
import { capacity, has, int, num } from "./nodes";
import { isMirrored } from "./animate";

/** What to draw, one row for each picture, from back to front. */
export let drawing = new StaticArray<f64>(0);
export let drawCount = 0;

/** The children that still have to be sorted or drawn. The second half is for sorting. */
let waiting = new StaticArray<i32>(0);
let half = 0;

export function draw(root: i32): void {
  if (half < capacity()) {
    half = capacity();
    drawing = new StaticArray<f64>(half * Draw.size);
    waiting = new StaticArray<i32>(half * 2);
  }
  drawCount = 0;
  visit(root, 0);
}

function visit(node: i32, top: i32): void {
  if (!has(node, Flag.visible)) return;
  const kind = int(node, Int.kind);
  if ((kind == Kind.Sprite || kind == Kind.AnimatedSprite) && int(node, Int.sheet) >= 0) {
    const at = drawCount++ * Draw.size, scale = num(node, Num.worldScale);
    unchecked(drawing[at + Draw.sheet] = int(node, Int.sheet));
    unchecked(drawing[at + Draw.cell] = int(node, Int.cell));
    unchecked(drawing[at + Draw.x] = num(node, Num.worldX));
    unchecked(drawing[at + Draw.y] = num(node, Num.worldY));
    unchecked(drawing[at + Draw.scaleX] = has(node, Flag.flipped) != isMirrored(node) ? -scale : scale);
    unchecked(drawing[at + Draw.scaleY] = scale);
  }
  if (!has(node, Flag.sorted)) {
    for (let child = int(node, Int.first); child >= 0; child = int(child, Int.after)) visit(child, top);
    return;
  }
  let end = top;
  for (let child = int(node, Int.first); child >= 0; child = int(child, Int.after)) unchecked(waiting[end++] = child);
  sort(top, end);
  for (let i = top; i < end; i++) visit(unchecked(waiting[i]), end);
}

/** Sorts by how far down they stand. Who stands equally far keeps the order of the tree. */
function sort(start: i32, end: i32): void {
  if (end - start < 2) return;
  const middle = (start + end) >> 1;
  sort(start, middle);
  sort(middle, end);
  // Often everything is still in order since the last time.
  if (num(waiting[middle - 1], Num.worldY) <= num(waiting[middle], Num.worldY)) return;
  for (let i = start; i < middle; i++) unchecked(waiting[half + i] = waiting[i]);
  let left = start, right = middle, to = start;
  while (left < middle) {
    const next = unchecked(waiting[half + left]);
    if (right < end && num(unchecked(waiting[right]), Num.worldY) < num(next, Num.worldY)) unchecked(waiting[to++] = waiting[right++]);
    else {
      unchecked(waiting[to++] = next);
      left++;
    }
  }
}
