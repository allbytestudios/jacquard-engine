// Characters that walk into solids, and areas that notice characters and other areas. Of a character only the circle at its feet counts.
import { Flag, Happened, Int, Kind, Num } from "./layout";
import { capacity, has, int, num, place, placed, setNum, used } from "./nodes";
import { report } from "./events";

export const TOUCHING = 1e-6;
const ROUNDS = 6;

/** The shapes that block right now, all areas, and everything that an area can notice: characters and areas, in order of their numbers. */
let walls = new StaticArray<i32>(0);
let wallCount = 0;
let areas = new StaticArray<i32>(0);
let areaCount = 0;
let others = new StaticArray<i32>(0);
let otherCount = 0;
/** For each of these: the character that it is or that it belongs to, or -1. */
let owners = new StaticArray<i32>(0);
let outdated = true;

/** For finding a way: the shapes that block. */
export function wallsThere(): i32 { return wallCount; }
export function wallAt(i: i32): i32 { return unchecked(walls[i]); }

export function forgetLists(): void { outdated = true; }

export function list(): void {
  if (walls.length < capacity()) {
    walls = new StaticArray<i32>(capacity());
    areas = new StaticArray<i32>(capacity());
    others = new StaticArray<i32>(capacity());
    owners = new StaticArray<i32>(capacity());
  }
  wallCount = areaCount = otherCount = 0;
  for (let node = 0; node < used; node++) {
    const kind = int(node, Int.kind);
    if (kind == Kind.Area) unchecked(areas[areaCount++] = node);
    if (kind == Kind.Area || kind == Kind.Character) {
      unchecked(owners[node] = ownerOf(node));
      unchecked(others[otherCount++] = node);
    } else if (kind == Kind.Shape) {
      const parent = int(node, Int.parent);
      if (parent >= 0 && int(parent, Int.kind) == Kind.Solid && has(parent, Flag.active)) unchecked(walls[wallCount++] = node);
    }
  }
  outdated = false;
}

function ownerOf(node: i32): i32 {
  while (node >= 0 && int(node, Int.kind) != Kind.Character) node = int(node, Int.parent);
  return node;
}

/** The round shape of a character, or -1. */
export function feetOf(character: i32): i32 {
  for (let child = int(character, Int.first); child >= 0; child = int(child, Int.after)) {
    if (int(child, Int.kind) == Kind.Shape && int(child, Int.count) == 0 && num(child, Num.radius) > 0) return child;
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

export function distanceToLine(x: f64, y: f64, ax: f64, ay: f64, bx: f64, by: f64): f64 {
  nearestOnLine(x, y, ax, ay, bx, by);
  return Math.sqrt((x - nearX) * (x - nearX) + (y - nearY) * (y - nearY));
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
        nearestOnLine(atX, atY, unchecked(placed[corner * 2]), unchecked(placed[corner * 2 + 1]), unchecked(placed[next * 2]), unchecked(placed[next * 2 + 1]));
        const moved = push(nearX, nearY, radius + num(wall, Num.radius) * scale);
        if (moved < 0) return false;
        if (moved > 0) clear = false;
      }
    }
    if (clear) return true;
  }
  return false;
}

/** Makes sure that it is known where a character is and what blocks, also in the middle of an update. */
export function prepare(character: i32): void {
  if (outdated) {
    // Something was added or removed since the update began, so its place isn't known yet.
    let root = character;
    while (int(root, Int.parent) >= 0) root = int(root, Int.parent);
    place(root);
    list();
  } else place(character);
}

/** Moves a character by a distance in the world. It stops at solids and slides along them. */
export function move(character: i32, dx: f64, dy: f64): void {
  const distance = Math.sqrt(dx * dx + dy * dy);
  if (!(distance > 0) || !isFinite(distance)) return;
  prepare(character);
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
  // From the world back into what it is in.
  const acrossX: f64 = parent < 0 ? 1 : num(parent, Num.acrossX), acrossY: f64 = parent < 0 ? 0 : num(parent, Num.acrossY);
  const x = acrossY == 0 ? dx / size : (dx * acrossX + dy * acrossY) / (size * size), y = acrossY == 0 ? dy / size : (dy * acrossX - dx * acrossY) / (size * size);
  setNum(character, Num.x, num(character, Num.x) + x);
  setNum(character, Num.y, num(character, Num.y) + y);
  place(character);
}

/** Whether a circle touches a shape or anything inside it. */
function touches(shape: i32, x: f64, y: f64, radius: f64): bool {
  if (x + radius <= num(shape, Num.left) || x - radius >= num(shape, Num.right)) return false;
  if (y + radius <= num(shape, Num.top) || y - radius >= num(shape, Num.bottom)) return false;
  const sx = num(shape, Num.worldX), sy = num(shape, Num.worldY), scale = num(shape, Num.worldScale);
  const count = int(shape, Int.count);
  radius += num(shape, Num.radius) * scale;
  if (count == 0) return closer(x - sx, y - sy, radius);
  const start = int(shape, Int.points);
  let last = start + count - 1, inside = false;
  for (let corner = start; corner < start + count; corner++) {
    const ax = placed[last * 2], ay = placed[last * 2 + 1], bx = placed[corner * 2], by = placed[corner * 2 + 1];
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

// Two outlines. The corners of the shapes that are compared, in the world.
let cornersA = new Array<f64>();
let cornersB = new Array<f64>();
let cuts = new Array<f64>();

function readCorners(shape: i32, to: Array<f64>): void {
  const start = int(shape, Int.points);
  to.length = 0;
  for (let i = start; i < start + int(shape, Int.count); i++) {
    to.push(placed[i * 2]);
    to.push(placed[i * 2 + 1]);
  }
}

/** Whether a point is in an outline, and not on its edge. */
function isWithin(x: f64, y: f64, corners: Array<f64>): bool {
  let inside = false;
  for (let i = 0, last = corners.length - 2; i < corners.length; last = i, i += 2) {
    const ax = corners[last], ay = corners[last + 1], bx = corners[i], by = corners[i + 1];
    nearestOnLine(x, y, ax, ay, bx, by);
    if ((x - nearX) * (x - nearX) + (y - nearY) * (y - nearY) <= TOUCHING * TOUCHING) return false;
    if ((ay > y) != (by > y) && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) inside = !inside;
  }
  return inside;
}

/** Whether a part of the edge of one outline is inside the other. Each line is cut where it meets the other's edge, so that a part is completely inside or outside. */
function reachesInto(from: Array<f64>, into: Array<f64>): bool {
  for (let i = 0, last = from.length - 2; i < from.length; last = i, i += 2) {
    const ax = from[last], ay = from[last + 1], dx = from[i] - ax, dy = from[i + 1] - ay, length = dx * dx + dy * dy;
    if (length == 0) continue;
    cuts.length = 0;
    cuts.push(0);
    cuts.push(1);
    for (let j = 0, before = into.length - 2; j < into.length; before = j, j += 2) {
      const cx = into[before], cy = into[before + 1], ex = into[j] - cx, ey = into[j + 1] - cy, cross = dx * ey - dy * ex;
      // Lines in the same direction meet at their ends, if at all.
      const at = cross == 0 ? ((cx - ax) * dx + (cy - ay) * dy) / length : ((cx - ax) * ey - (cy - ay) * ex) / cross;
      if (at > 0 && at < 1) cuts.push(at);
    }
    cuts.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    for (let j = 1; j < cuts.length; j++) {
      const middle = (cuts[j - 1] + cuts[j]) / 2;
      if (isWithin(ax + dx * middle, ay + dy * middle, into)) return true;
    }
  }
  return false;
}

/** Finds some point inside an outline: halfway between the first two edges, just below its highest corner. False for one without an inside. */
let someX: f64 = 0;
let someY: f64 = 0;
function findInside(corners: Array<f64>): bool {
  let top = Infinity, second = Infinity;
  for (let i = 1; i < corners.length; i += 2) top = min(top, corners[i]);
  for (let i = 1; i < corners.length; i += 2) if (corners[i] > top + TOUCHING) second = min(second, corners[i]);
  if (second == Infinity) return false;
  someY = (top + second) / 2;
  cuts.length = 0;
  for (let i = 0, last = corners.length - 2; i < corners.length; last = i, i += 2) {
    const ay = corners[last + 1], by = corners[i + 1];
    if ((ay > someY) != (by > someY)) cuts.push(corners[last] + ((someY - ay) / (by - ay)) * (corners[i] - corners[last]));
  }
  cuts.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  if (cuts.length < 2) return false;
  someX = (cuts[0] + cuts[1]) / 2;
  return true;
}

/** Whether the edges of two outlines come closer to each other than a distance. */
function areNear(distance: f64): bool {
  for (let turn = 0; turn < 2; turn++) {
    const from = turn == 0 ? cornersA : cornersB, to = turn == 0 ? cornersB : cornersA;
    for (let i = 0; i < from.length; i += 2) {
      for (let j = 0, last = to.length - 2; j < to.length; last = j, j += 2) {
        nearestOnLine(from[i], from[i + 1], to[last], to[last + 1], to[j], to[j + 1]);
        if (closer(from[i] - nearX, from[i + 1] - nearY, distance)) return true;
      }
    }
  }
  // Two lines are nearest at one of their ends, unless they cross.
  for (let i = 0, a = cornersA.length - 2; i < cornersA.length; a = i, i += 2) {
    for (let j = 0, b = cornersB.length - 2; j < cornersB.length; b = j, j += 2) {
      if (sideOf(cornersB, b, j, cornersA[a], cornersA[a + 1]) * sideOf(cornersB, b, j, cornersA[i], cornersA[i + 1]) < 0
        && sideOf(cornersA, a, i, cornersB[b], cornersB[b + 1]) * sideOf(cornersA, a, i, cornersB[j], cornersB[j + 1]) < 0) return true;
    }
  }
  return false;
}

function sideOf(line: Array<f64>, from: i32, to: i32, x: f64, y: f64): f64 {
  return (line[to] - line[from]) * (y - line[from + 1]) - (line[to + 1] - line[from + 1]) * (x - line[from]);
}

/** Whether two shapes of any form overlap. */
function overlap(a: i32, b: i32): bool {
  if (num(a, Num.right) <= num(b, Num.left) || num(b, Num.right) <= num(a, Num.left)) return false;
  if (num(a, Num.bottom) <= num(b, Num.top) || num(b, Num.bottom) <= num(a, Num.top)) return false;
  if (int(a, Int.count) == 0) return touches(b, num(a, Num.worldX), num(a, Num.worldY), num(a, Num.radius) * num(a, Num.worldScale));
  if (int(b, Int.count) == 0) return touches(a, num(b, Num.worldX), num(b, Num.worldY), num(b, Num.radius) * num(b, Num.worldScale));
  readCorners(a, cornersA);
  readCorners(b, cornersB);
  const around = num(a, Num.radius) * num(a, Num.worldScale) + num(b, Num.radius) * num(b, Num.worldScale);
  if (around > 0 && areNear(around)) return true;
  if (reachesInto(cornersA, cornersB) || reachesInto(cornersB, cornersA)) return true;
  // Two outlines with exactly the same edge.
  return (findInside(cornersA) && isWithin(someX, someY, cornersB)) || (findInside(cornersB) && isWithin(someX, someY, cornersA));
}

/** Whether an area notices a character or another area. */
function notices(area: i32, other: i32): bool {
  const isCharacter = int(other, Int.kind) == Kind.Character;
  const feet = isCharacter ? feetOf(other) : -1, place = feet < 0 ? other : feet;
  const radius: f64 = feet < 0 ? 0 : num(feet, Num.radius) * num(feet, Num.worldScale);
  for (let shape = int(area, Int.first); shape >= 0; shape = int(shape, Int.after)) {
    if (int(shape, Int.kind) != Kind.Shape) continue;
    if (isCharacter) {
      if (touches(shape, num(place, Num.worldX), num(place, Num.worldY), radius)) return true;
      continue;
    }
    for (let its = int(other, Int.first); its >= 0; its = int(its, Int.after)) {
      if (int(its, Int.kind) == Kind.Shape && overlap(shape, its)) return true;
    }
  }
  return false;
}

/** Whether a place is in an area, where that was after the last update. */
export function contains(area: i32, x: f64, y: f64): bool {
  for (let shape = int(area, Int.first); shape >= 0; shape = int(shape, Int.after)) {
    if (int(shape, Int.kind) == Kind.Shape && touches(shape, x, y, 0)) return true;
  }
  return false;
}

/** Who was in which area after the last update: an area and who it noticed by turns, in order of their numbers. */
let before = new Array<i32>();
let now = new Array<i32>();

export function notice(): void {
  now.length = 0;
  for (let i = 0; i < areaCount; i++) {
    const area = areas[i];
    const mask = int(area, Int.mask), owner = unchecked(owners[area]);
    if (!has(area, Flag.active) || mask == 0) continue;
    for (let j = 0; j < otherCount; j++) {
      const other = unchecked(others[j]);
      if ((mask & int(other, Int.layer)) == 0 || other == area) continue;
      // Nobody notices themselves: an area that someone carries along doesn't see that character or their other areas.
      if (owner >= 0 && owner == unchecked(owners[other])) continue;
      if (!notices(area, other)) continue;
      now.push(area);
      now.push(other);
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

/** Takes back that an area noticed someone, because nobody was told. If they are still there, the next update says it again. */
export function takeBack(area: i32, other: i32): void {
  for (let i = 0; i < before.length; i += 2) {
    if (before[i] != area || before[i + 1] != other) continue;
    before.splice(i, 2);
    return;
  }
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
