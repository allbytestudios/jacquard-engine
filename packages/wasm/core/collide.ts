// Characters that walk into solids, and areas that notice them. Only the circle at a character's feet counts.
import { Flag, Happened, Int, Kind, Num } from "./layout";
import { capacity, has, int, num, place, points, setNum, used } from "./nodes";
import { report } from "./events";

const TOUCHING = 1e-6;
const ROUNDS = 6;

/** The shapes that block right now, all areas with a shape, and all characters. */
let walls = new StaticArray<i32>(0);
let wallCount = 0;
let areas = new StaticArray<i32>(0);
let areaCount = 0;
let characters = new StaticArray<i32>(0);
let characterCount = 0;
let outdated = true;

export function forgetLists(): void { outdated = true; }

export function list(): void {
  if (walls.length < capacity()) {
    walls = new StaticArray<i32>(capacity());
    areas = new StaticArray<i32>(capacity());
    characters = new StaticArray<i32>(capacity());
  }
  wallCount = areaCount = characterCount = 0;
  for (let node = 0; node < used; node++) {
    const kind = int(node, Int.kind);
    if (kind == Kind.Area) unchecked(areas[areaCount++] = node);
    else if (kind == Kind.Character) unchecked(characters[characterCount++] = node);
    else if (kind == Kind.Shape) {
      const parent = int(node, Int.parent);
      if (parent >= 0 && int(parent, Int.kind) == Kind.Solid && has(parent, Flag.active)) unchecked(walls[wallCount++] = node);
    }
  }
  outdated = false;
}

/** The round shape of a character, or -1. */
function feetOf(character: i32): i32 {
  for (let child = int(character, Int.first); child >= 0; child = int(child, Int.after)) {
    if (int(child, Int.kind) == Kind.Shape && num(child, Num.radius) > 0) return child;
  }
  return -1;
}

/** The nearest place on a line, for the caller below. */
let nearX: f64 = 0;
let nearY: f64 = 0;
function nearestOnLine(x: f64, y: f64, ax: f64, ay: f64, bx: f64, by: f64): void {
  const dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy;
  const along = length == 0 ? 0 : min<f64>(1, max<f64>(0, ((x - ax) * dx + (y - ay) * dy) / length));
  nearX = ax + dx * along;
  nearY = ay + dy * along;
}

let atX: f64 = 0;
let atY: f64 = 0;

/** Moves the circle away from one point if it is too close. Returns 0 if it wasn't, 1 if it moved, -1 if it can't know where to go. */
function push(x: f64, y: f64, radius: f64): i32 {
  const dx = atX - x, dy = atY - y, gap = Math.sqrt(dx * dx + dy * dy);
  if (gap >= radius - TOUCHING) return 0;
  if (gap == 0) return -1;
  atX = x + (dx / gap) * radius;
  atY = y + (dy / gap) * radius;
  return 1;
}

/** Moves the circle to the nearest place where it touches nothing. False if a few tries don't find one. */
function pushOut(radius: f64, mask: i32): bool {
  for (let round = 0; round < ROUNDS; round++) {
    let clear = true;
    for (let i = 0; i < wallCount; i++) {
      const wall = unchecked(walls[i]);
      if ((int(int(wall, Int.parent), Int.layer) & mask) == 0) continue;
      if (atX + radius < num(wall, Num.left) || atX - radius > num(wall, Num.right)) continue;
      if (atY + radius < num(wall, Num.top) || atY - radius > num(wall, Num.bottom)) continue;
      const x = num(wall, Num.worldX), y = num(wall, Num.worldY), scale = num(wall, Num.worldScale);
      const count = int(wall, Int.count);
      if (count == 0) {
        const moved = push(x, y, radius + num(wall, Num.radius) * scale);
        if (moved < 0) return false;
        if (moved > 0) clear = false;
        continue;
      }
      const start = int(wall, Int.points), end = start + count;
      // The lines of an outline block from both sides, so it can be a room to stay inside or a thing to walk around.
      for (let corner = start; corner < end; corner++) {
        const next = corner + 1 < end ? corner + 1 : start;
        nearestOnLine(atX, atY, x + unchecked(points[corner * 2]) * scale, y + unchecked(points[corner * 2 + 1]) * scale,
          x + unchecked(points[next * 2]) * scale, y + unchecked(points[next * 2 + 1]) * scale);
        const moved = push(nearX, nearY, radius);
        if (moved < 0) return false;
        if (moved > 0) clear = false;
      }
    }
    if (clear) return true;
  }
  return false;
}

/** Moves a character by a distance in the world. It stops at solids and slides along them. */
export function move(character: i32, dx: f64, dy: f64): void {
  const distance = Math.sqrt(dx * dx + dy * dy);
  if (!(distance > 0) || !isFinite(distance)) return;
  if (outdated) {
    // Something was added or removed since the update began, so its place isn't known yet.
    let root = character;
    while (int(root, Int.parent) >= 0) root = int(root, Int.parent);
    place(root);
    list();
  } else place(character);
  const parent = int(character, Int.parent);
  const size: f64 = parent < 0 ? 1 : num(parent, Num.worldScale);
  if (size == 0) return;
  const feet = feetOf(character);
  const radius: f64 = feet < 0 ? 0 : num(feet, Num.radius) * num(feet, Num.worldScale);
  if (radius > 0) {
    const mask = int(character, Int.mask);
    const fromX = num(feet, Num.worldX), fromY = num(feet, Num.worldY);
    atX = fromX;
    atY = fromY;
    // Steps shorter than the radius, so that nobody can jump over a wall.
    const steps = Math.ceil(distance / (radius / 2));
    for (let i: f64 = 0; i < steps; i++) {
      const beforeX = atX, beforeY = atY;
      atX += dx / steps;
      atY += dy / steps;
      if (!pushOut(radius, mask)) {
        // No room for it, such as in a narrow corner.
        atX = beforeX;
        atY = beforeY;
        break;
      }
    }
    dx = atX - fromX;
    dy = atY - fromY;
  }
  setNum(character, Num.x, num(character, Num.x) + dx / size);
  setNum(character, Num.y, num(character, Num.y) + dy / size);
  place(character);
}

/** Whether a circle touches a shape or anything inside it. */
function touches(shape: i32, x: f64, y: f64, radius: f64): bool {
  if (x + radius <= num(shape, Num.left) || x - radius >= num(shape, Num.right)) return false;
  if (y + radius <= num(shape, Num.top) || y - radius >= num(shape, Num.bottom)) return false;
  const sx = num(shape, Num.worldX), sy = num(shape, Num.worldY), scale = num(shape, Num.worldScale);
  const count = int(shape, Int.count);
  if (count == 0) return closer(x - sx, y - sy, radius + num(shape, Num.radius) * scale);
  const start = int(shape, Int.points);
  let last = start + count - 1, inside = false;
  for (let corner = start; corner < start + count; corner++) {
    const ax = sx + points[last * 2] * scale, ay = sy + points[last * 2 + 1] * scale;
    const bx = sx + points[corner * 2] * scale, by = sy + points[corner * 2 + 1] * scale;
    nearestOnLine(x, y, ax, ay, bx, by);
    if (closer(x - nearX, y - nearY, radius)) return true;
    // Counts how many lines are crossed on the way to the far right: an odd number means it's inside.
    if ((ay > y) != (by > y) && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
    last = corner;
  }
  return inside;
}

/** Whether two things overlap. Standing right against something isn't enough, or rounding error would decide. */
function closer(dx: f64, dy: f64, distance: f64): bool {
  distance -= TOUCHING;
  return distance > 0 && dx * dx + dy * dy < distance * distance;
}

/** Who was in which area after the last update: an area and a character by turns, in order of their numbers. */
let before = new Array<i32>();
let now = new Array<i32>();

export function notice(): void {
  now.length = 0;
  for (let i = 0; i < areaCount; i++) {
    const area = areas[i];
    if (!has(area, Flag.active)) continue;
    for (let j = 0; j < characterCount; j++) {
      const character = characters[j];
      if ((int(area, Int.mask) & int(character, Int.layer)) == 0) continue;
      const feet = feetOf(character);
      const place = feet < 0 ? character : feet;
      const radius: f64 = feet < 0 ? 0 : num(feet, Num.radius) * num(feet, Num.worldScale);
      for (let shape = int(area, Int.first); shape >= 0; shape = int(shape, Int.after)) {
        if (int(shape, Int.kind) != Kind.Shape || !touches(shape, num(place, Num.worldX), num(place, Num.worldY), radius)) continue;
        now.push(area);
        now.push(character);
        break;
      }
    }
  }
  // Both lists are in the same order, so one walk along them finds the differences.
  let a = 0, b = 0;
  while (a < before.length || b < now.length) {
    const order = a >= before.length ? 1 : b >= now.length ? -1 : before[a] != now[b] ? before[a] - now[b] : before[a + 1] - now[b + 1];
    if (order < 0) report(Happened.leave, before[a], before[a + 1]);
    if (order > 0) report(Happened.enter, now[b], now[b + 1]);
    if (order <= 0) a += 2;
    if (order >= 0) b += 2;
  }
  const swap = before;
  before = now;
  now = swap;
}

/** Forgets that a removed node was in an area, or that someone was in it. */
export function forget(node: i32): void {
  let kept = 0;
  for (let i = 0; i < before.length; i += 2) {
    if (before[i] == node || before[i + 1] == node) continue;
    before[kept] = before[i];
    before[kept + 1] = before[i + 1];
    kept += 2;
  }
  before.length = kept;
}
