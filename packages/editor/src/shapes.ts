// The geometry of shapes: where they are, and what happens when someone drags them. Positions are pixels, measured from the feet.
export type Place = readonly [x: number, y: number];
export type Form =
  /** `x` and `y` are the middle. */
  | { kind: "box"; x: number; y: number; width: number; height: number }
  /** A line with round ends, as wide and high as this. */
  | { kind: "capsule"; x: number; y: number; width: number; height: number }
  | { kind: "circle"; x: number; y: number; radius: number }
  | { kind: "outline"; corners: readonly Place[] };
export type FormKind = Form["kind"];

export interface Bounds { left: number; top: number; right: number; bottom: number }

export function boundsOf(form: Form): Bounds {
  if (form.kind === "outline") {
    const xs = form.corners.map(([x]) => x), ys = form.corners.map(([, y]) => y);
    return { left: Math.min(...xs), top: Math.min(...ys), right: Math.max(...xs), bottom: Math.max(...ys) };
  }
  const [halfWidth, halfHeight] = form.kind === "circle" ? [form.radius, form.radius] : [form.width / 2, form.height / 2];
  return { left: form.x - halfWidth, top: form.y - halfHeight, right: form.x + halfWidth, bottom: form.y + halfHeight };
}

const boxOf = ({ left, top, right, bottom }: Bounds, kind: "box" | "capsule" = "box"): Form => ({ kind, x: (left + right) / 2, y: (top + bottom) / 2, width: right - left, height: bottom - top });

/** The line in the middle of a capsule, and how far the capsule reaches around it. */
function middleOf({ x, y, width, height }: Form & { kind: "capsule" }) {
  const radius = Math.min(width, height) / 2, dx = width / 2 - radius, dy = height / 2 - radius;
  return { from: [x - dx, y - dy] as Place, to: [x + dx, y + dy] as Place, radius };
}

function distanceTo([ax, ay]: Place, [bx, by]: Place, [x, y]: Place): number {
  const dx = bx - ax, dy = by - ay;
  const along = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(x - ax - along * dx, y - ay - along * dy);
}

function cornersOf(form: Form): readonly Place[] {
  if (form.kind === "outline") return form.corners;
  if (form.kind === "circle") {
    return Array.from({ length: 8 }, (_, i): Place => {
      const angle = (i / 8) * Math.PI * 2;
      return [Math.round(form.x + Math.cos(angle) * form.radius), Math.round(form.y + Math.sin(angle) * form.radius)];
    });
  }
  if (form.kind === "capsule") {
    const { from, to, radius } = middleOf(form);
    if (form.width === form.height) return cornersOf({ kind: "circle", x: form.x, y: form.y, radius });
    // Half a circle around each end, beginning where the straight side stops.
    const start = form.width > form.height ? -Math.PI / 2 : 0;
    return [to, from].flatMap(([x, y], end) => Array.from({ length: 5 }, (_, i): Place => {
      const angle = start + (end + i / 4) * Math.PI;
      return [Math.round(x + Math.cos(angle) * radius), Math.round(y + Math.sin(angle) * radius)];
    }));
  }
  const { left, top, right, bottom } = boundsOf(form);
  return [[left, top], [right, top], [right, bottom], [left, bottom]];
}

/** The same place and about the same size in another form. */
export function convert(form: Form, kind: FormKind): Form {
  if (form.kind === kind) return form;
  if (kind === "outline") return { kind, corners: cornersOf(form) };
  const box = boundsOf(form);
  if (kind !== "circle") return boxOf(box, kind);
  return { kind, x: (box.left + box.right) / 2, y: (box.top + box.bottom) / 2, radius: Math.max(1, Math.min(box.right - box.left, box.bottom - box.top) / 2) };
}

export function moveForm(form: Form, dx: number, dy: number): Form {
  return form.kind === "outline" ? { ...form, corners: form.corners.map(([x, y]) => [x + dx, y + dy]) } : { ...form, x: form.x + dx, y: form.y + dy };
}

/** Larger or smaller, seen from the feet. */
export function scaleForm(form: Form, times: number): Form {
  if (form.kind === "outline") return { ...form, corners: form.corners.map(([x, y]) => [x * times, y * times]) };
  const at = { x: form.x * times, y: form.y * times };
  return form.kind === "circle" ? { ...form, ...at, radius: form.radius * times } : { ...form, ...at, width: form.width * times, height: form.height * times };
}

export function isInside(form: Form, [x, y]: Place): boolean {
  if (form.kind === "circle") return Math.hypot(x - form.x, y - form.y) <= form.radius;
  if (form.kind === "capsule") {
    const { from, to, radius } = middleOf(form);
    return distanceTo(from, to, [x, y]) <= radius;
  }
  // Counts how many lines are to the right of the point: an odd number means inside.
  const corners = cornersOf(form);
  let inside = false;
  for (const [i, [ax, ay]] of corners.entries()) {
    const [bx, by] = corners[(i + 1) % corners.length]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}

/** How far a place is from the nearest line of a shape. */
export function distanceToLine(form: Form, [x, y]: Place): number {
  if (form.kind === "circle") return Math.abs(Math.hypot(x - form.x, y - form.y) - form.radius);
  if (form.kind === "capsule") {
    const { from, to, radius } = middleOf(form);
    return Math.abs(distanceTo(from, to, [x, y]) - radius);
  }
  const corners = cornersOf(form);
  return Math.min(...corners.map((corner, i) => distanceTo(corner, corners[(i + 1) % corners.length]!, [x, y])));
}

/** A place to drag. One that `adds` is in the middle of a line, and makes a new corner there. */
export interface Handle { readonly at: Place; readonly index: number; readonly adds?: boolean }

export function handlesOf(form: Form): Handle[] {
  if (form.kind === "circle") {
    const { x, y, radius } = form;
    return ([[x + radius, y], [x, y + radius], [x - radius, y], [x, y - radius]] as Place[]).map((at, index) => ({ at, index }));
  }
  if (form.kind !== "outline") {
    const { left, top, right, bottom } = boundsOf(form), { x, y } = form;
    return ([[left, top], [x, top], [right, top], [right, y], [right, bottom], [x, bottom], [left, bottom], [left, y]] as Place[]).map((at, index) => ({ at, index }));
  }
  const { corners } = form;
  return [
    ...corners.map((at, index) => ({ at, index })),
    ...corners.map(([ax, ay], index) => {
      const [bx, by] = corners[(index + 1) % corners.length]!;
      return { at: [(ax + bx) / 2, (ay + by) / 2] as Place, index, adds: true };
    }),
  ];
}

/** The form after a handle was dragged to a place. `form` is how it was before the drag. */
export function dragHandle(form: Form, { index, adds }: Handle, [x, y]: Place): Form {
  if (form.kind === "circle") return { ...form, radius: Math.max(1, Math.round(Math.hypot(x - form.x, y - form.y))) };
  if (form.kind !== "outline") {
    // The side across from the handle stays. At least one pixel is left, so that it can't turn inside out.
    const box = boundsOf(form);
    if ([0, 6, 7].includes(index)) box.left = Math.min(x, box.right - 1);
    if ([2, 3, 4].includes(index)) box.right = Math.max(x, box.left + 1);
    if ([0, 1, 2].includes(index)) box.top = Math.min(y, box.bottom - 1);
    if ([4, 5, 6].includes(index)) box.bottom = Math.max(y, box.top + 1);
    return boxOf(box, form.kind);
  }
  const corners = [...form.corners];
  corners.splice(adds ? index + 1 : index, adds ? 0 : 1, [x, y]);
  return { ...form, corners };
}

/** An outline without one of its corners. Three have to stay. */
export function removeCorner(form: Form, index: number): Form {
  if (form.kind !== "outline" || form.corners.length <= 3) return form;
  return { ...form, corners: form.corners.filter((_, i) => i !== index) };
}

/** Whether two lines of an outline cross, which leaves it unclear what is inside. */
export function crossesItself(form: Form): boolean {
  if (form.kind !== "outline") return false;
  const { corners } = form, { length } = corners;
  const side = ([ax, ay]: Place, [bx, by]: Place, [x, y]: Place) => Math.sign((bx - ax) * (y - ay) - (by - ay) * (x - ax));
  for (let i = 0; i < length; i++) {
    for (let j = i + 2; j < length; j++) {
      if (i === 0 && j === length - 1) continue; // these two meet in the first corner
      const [a, b, c, d] = [corners[i]!, corners[i + 1]!, corners[j]!, corners[(j + 1) % length]!];
      if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0) return true;
    }
  }
  return false;
}
