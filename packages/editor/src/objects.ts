// An object is a small scene of its own: a picture with the shapes that belong to it, such as a table or a person. These functions read and change it.
import type { NodeFile, SheetFile } from "@jacquard-engine/world";
import type { Pixels } from "./cut";
import { change, eachNode, freeName, type Project } from "./project";
import { boundsOf, scaleForm, type Bounds, type Form, type Place } from "./shapes";
import { cellBox } from "@jacquard-engine/core";

/** What a shape is for: it blocks, it notices who is in it, or it is where a character touches the floor. */
export type Purpose = "solid" | "area" | "feet";

export interface ObjectShape {
  purpose: Purpose;
  /** The name of the area, for scripts. */
  name: string;
  form: Form;
}

/** Where a node is, measured from the feet of its object. */
export interface Spot { x: number; y: number; scale: number }
interface Found { shape: NodeFile; parent: NodeFile; above: NodeFile | undefined; spot: Spot }

export const number = (value: unknown, otherwise: number) => (typeof value === "number" ? value : otherwise);
export const within = (node: NodeFile, { x, y, scale }: Spot): Spot =>
  ({ x: x + number(node.x, 0) * scale, y: y + number(node.y, 0) * scale, scale: scale * number(node.scale, 1) });
/** Hundredths of a pixel are enough, and keep files readable. */
export const tidy = (value: number) => Math.round(value * 100) / 100;

function findShapes(root: NodeFile): Found[] {
  const found: Found[] = [];
  const look = (node: NodeFile, above: NodeFile | undefined, spot: Spot) => {
    for (const child of node.children ?? []) {
      if (child.kind === "Shape") found.push({ shape: child, parent: node, above, spot });
      else look(child, node, within(child, spot));
    }
  };
  look(root, undefined, { x: 0, y: 0, scale: 1 });
  return found;
}

function readForm(shape: NodeFile, spot: Spot): Form {
  const { x, y, scale } = within(shape, spot);
  if (Array.isArray(shape.outline)) return { kind: "outline", corners: (shape.outline as Place[]).map(([cx, cy]): Place => [x + cx * scale, y + cy * scale]) };
  if (Array.isArray(shape.box)) return { kind: "box", x, y, width: (shape.box as number[])[0]! * scale, height: (shape.box as number[])[1]! * scale };
  if (Array.isArray(shape.capsule)) return { kind: "capsule", x, y, width: (shape.capsule as number[])[0]! * scale, height: (shape.capsule as number[])[1]! * scale };
  return { kind: "circle", x, y, radius: number(shape.circle, 1) * scale };
}

function writeForm(shape: NodeFile, form: Form, spot: Spot): void {
  for (const key of ["x", "y", "scale", "box", "capsule", "circle", "outline"]) delete shape[key];
  const own = (x: number, y: number): [number, number] => [tidy((x - spot.x) / spot.scale), tidy((y - spot.y) / spot.scale)];
  if (form.kind === "outline") shape.outline = form.corners.map(([x, y]) => own(x, y));
  else {
    const [x, y] = own(form.x, form.y);
    if (x !== 0) shape.x = x;
    if (y !== 0) shape.y = y;
    if (form.kind === "circle") shape.circle = tidy(form.radius / spot.scale);
    else shape[form.kind] = [tidy(form.width / spot.scale), tidy(form.height / spot.scale)];
  }
}

export function shapesOf(project: Project, object: string): ObjectShape[] {
  return findShapes(project.files.scenes[object]!).map(({ shape, parent, spot }) => ({
    purpose: parent.kind === "Area" ? "area" : parent.kind === "Character" ? "feet" : "solid",
    name: String(parent.name ?? parent.kind), form: readForm(shape, spot),
  }));
}

export interface ObjectPicture extends Spot { sheet: string; cell: number; mirrored: boolean }

/** The pictures in an object, from back to front. An animation shows its first frame. */
export function picturesOf({ files }: Project, object: string): ObjectPicture[] {
  const found: ObjectPicture[] = [];
  const look = (node: NodeFile, spot: Spot) => {
    const flipped = node.flipped === true;
    if (node.kind === "Sprite") found.push({ ...spot, sheet: String(node.sheet), cell: number(node.cell, 0), mirrored: flipped });
    if (node.kind === "AnimatedSprite") {
      const set = files.animations?.[String(node.animations)] ?? {};
      const animation = set[String(node.play)] ?? Object.entries(set).find(([name]) => name.endsWith("-down"))?.[1] ?? Object.values(set)[0];
      const frame = animation?.frames?.[0] ?? 0;
      if (animation) found.push({ ...spot, sheet: animation.sheet, cell: typeof frame === "number" ? frame : frame.cell, mirrored: flipped !== (animation.mirrored ?? false) });
    }
    for (const child of node.children ?? []) if (child.visible !== false) look(child, within(child, spot));
  };
  look(files.scenes[object]!, { x: 0, y: 0, scale: 1 });
  return found;
}

/** The box around what can be seen of the pictures, measured from the feet of the object. Undefined if it has none. */
export function visiblePart(pictures: readonly (ObjectPicture & { cut: SheetFile; pixels: Pixels })[]): Bounds | undefined {
  if (pictures.length === 0) return undefined;
  const boxes = pictures.map(({ x, y, scale, cell, mirrored, cut, pixels }) => {
    const { left, top, right, bottom } = filledPart(pixels, cut, cell);
    const [from, to] = mirrored ? [-right, -left] : [left, right];
    return { left: x + from * scale, top: y + top * scale, right: x + to * scale, bottom: y + bottom * scale };
  });
  return around(boxes);
}

export function around(boxes: readonly Bounds[]): Bounds {
  return {
    left: Math.min(...boxes.map((box) => box.left)), top: Math.min(...boxes.map((box) => box.top)),
    right: Math.max(...boxes.map((box) => box.right)), bottom: Math.max(...boxes.map((box) => box.bottom)),
  };
}

export const isCharacter = ({ files }: Project, object: string): boolean => files.scenes[object]!.kind === "Character";

// Changes

export function addObject(project: Project, name: string, object: NodeFile): Project {
  return change(project, (files) => (files.scenes[name] = object));
}

/** Something that shows one picture and can't be walked through. */
export const thing = (sheet: string, base: Form): NodeFile =>
  ({ children: [{ kind: "Sprite", name: "picture", sheet }, { kind: "Solid", name: "solid", children: [shaped(base)] }] });

/** Something that shows an animation, such as a fire. */
export const animatedThing = (animations: string, play: string, base: Form): NodeFile =>
  ({ children: [{ kind: "AnimatedSprite", name: "picture", animations, play }, { kind: "Solid", name: "solid", children: [shaped(base)] }] });

/** Someone who walks with the keys. */
export const person = (animations: string, feet: Form, speed: number): NodeFile => ({
  kind: "Character", scripts: { Walk: { speed } }, children: [{ kind: "AnimatedSprite", name: "body", animations }, { ...shaped(feet), name: "feet" }],
});

export function shaped(form: Form): NodeFile {
  const shape: NodeFile = { kind: "Shape" };
  writeForm(shape, form, { x: 0, y: 0, scale: 1 });
  return shape;
}

export function renameObject(project: Project, from: string, to: string): Project {
  return change(project, (files) => {
    files.scenes = Object.fromEntries(Object.entries(files.scenes).map(([name, scene]) => [name === from ? to : name, scene]));
    eachNode(files, (node) => {
      if (node.scene !== from) return;
      node.scene = to;
      node.name ??= from; // scripts find it by this name
    });
  });
}

/** The other scenes that have this one in them. It can only be deleted when there are none. */
export function usesOfObject({ files }: Project, object: string): string[] {
  return Object.keys(files.scenes).filter((scene) => {
    let uses = false;
    eachNode({ ...files, scenes: { [scene]: files.scenes[scene]! } }, (node) => { uses ||= node.scene === object; });
    return uses;
  });
}

export function removeObject(project: Project, object: string): Project {
  return change(project, (files) => delete files.scenes[object]);
}

export function setWalkingSpeed(project: Project, object: string, speed: number): Project {
  return change(project, (files) => ((files.scenes[object]!.scripts ??= {}).Walk = { ...files.scenes[object]!.scripts?.Walk, speed }));
}

/** Makes the pictures of an object larger or smaller, and its shapes along with them. 1 is the size of the picture itself. */
export function setSize(project: Project, object: string, size: number): Project {
  const times = size / (picturesOf(project, object)[0]?.scale ?? 1);
  const forms = shapesOf(project, object).map(({ form }) => scaleForm(form, times));
  return change(project, ({ scenes }) => {
    const root = scenes[object]!;
    const resize = (node: NodeFile) => {
      for (const child of node.children ?? []) {
        if (child.kind === "Sprite" || child.kind === "AnimatedSprite") {
          child.scale = number(child.scale, 1) * times;
          if (Math.abs(child.scale as number - 1) < 1e-9) delete child.scale;
        } else resize(child);
        if (child.kind === "Shape") continue;
        for (const key of ["x", "y"]) if (typeof child[key] === "number") child[key] = tidy(child[key] * times);
      }
    };
    resize(root);
    // Their parents may have moved, so where they belong is worked out again.
    for (const [i, { shape, spot }] of findShapes(root).entries()) writeForm(shape, forms[i]!, spot);
  });
}

/** Changes the shape at a place in `shapesOf`. */
export function setForm(project: Project, object: string, index: number, form: Form): Project {
  return change(project, ({ scenes }) => {
    const { shape, spot } = findShapes(scenes[object]!)[index]!;
    writeForm(shape, form, spot);
  });
}

/** Adds a shape. It is the last one of its kind, so ask `shapesOf` for its place. */
export function addShape(project: Project, object: string, purpose: "solid" | "area", form: Form): Project {
  return change(project, ({ scenes }) => put(scenes[object]!, purpose, form));
}

function put(root: NodeFile, purpose: "solid" | "area", form: Form, name = "near"): void {
  const children = (root.children ??= []);
  // All solid shapes belong together. Each area is one of its own, because scripts want to know which one someone is in.
  let parent = purpose === "solid" ? children.find((child) => child.kind === "Solid") : undefined;
  if (!parent) {
    const taken = Object.fromEntries(children.map((child) => [child.name ?? child.kind, true]));
    parent = purpose === "solid" ? { kind: "Solid", name: freeName("solid", taken), children: [] } : { kind: "Area", name: freeName(name, taken), children: [] };
    children.push(parent);
  }
  const shape: NodeFile = { kind: "Shape" };
  writeForm(shape, form, within(parent, { x: 0, y: 0, scale: 1 }));
  (parent.children ??= []).push(shape);
}

function take(root: NodeFile, index: number): void {
  const { shape, parent, above } = findShapes(root)[index]!;
  parent.children = parent.children!.filter((child) => child !== shape);
  // A solid or an area without shapes does nothing. One with a script stays, because someone wrote that.
  if (above && parent.children.length === 0 && Object.keys(parent.scripts ?? {}).length === 0) above.children = above.children!.filter((child) => child !== parent);
}

export function removeShape(project: Project, object: string, index: number): Project {
  return change(project, ({ scenes }) => take(scenes[object]!, index));
}

/** Makes a solid shape an area, or the other way around. It becomes the last one of its kind. */
export function setPurpose(project: Project, object: string, index: number, purpose: "solid" | "area"): Project {
  const { form } = shapesOf(project, object)[index]!;
  return change(project, ({ scenes }) => {
    take(scenes[object]!, index);
    put(scenes[object]!, purpose, form);
  });
}

export function renameArea(project: Project, object: string, index: number, name: string): Project {
  return change(project, ({ scenes }) => (findShapes(scenes[object]!)[index]!.parent.name = name));
}

/** The names that can't be given to an area, because something next to it has them. */
export function namesBeside(project: Project, object: string, index: number): string[] {
  const { parent, above } = findShapes(project.files.scenes[object]!)[index]!;
  return (above?.children ?? []).filter((child) => child !== parent).map((child) => String(child.name ?? child.scene ?? child.kind));
}

// First guesses

/** The part of a frame that isn't see-through, measured from the feet. */
export function filledPart(pixels: Pixels, sheet: SheetFile, cell: number): Bounds {
  // Looking at every pixel takes a while for a large picture, and this is asked again while something is dragged.
  const { columns, rows, margin, gap, feet } = sheet, key = JSON.stringify([columns, rows, margin, gap, feet, cell]);
  const known = parts.get(pixels) ?? new Map<string, Bounds>();
  parts.set(pixels, known);
  const part = known.get(key) ?? measure(pixels, sheet, cell);
  known.set(key, part);
  return part;
}
const parts = new WeakMap<Pixels, Map<string, Bounds>>();

function measure(pixels: Pixels, sheet: SheetFile, cell: number): Bounds {
  const box = cellBox(pixels, sheet, cell);
  const [feetX, feetY] = sheet.feet ?? [box.width / 2, box.height / 2];
  const part = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
  for (let y = Math.ceil(box.y); y < Math.floor(box.y + box.height); y++) {
    for (let x = Math.ceil(box.x); x < Math.floor(box.x + box.width); x++) {
      if (pixels.data[(y * pixels.width + x) * 4 + 3]! <= 8) continue;
      part.left = Math.min(part.left, x - box.x);
      part.right = Math.max(part.right, x - box.x + 1);
      part.top = Math.min(part.top, y - box.y);
      part.bottom = Math.max(part.bottom, y - box.y + 1);
    }
  }
  const { left, top, right, bottom } = part.left < part.right ? part : { left: 0, top: 0, right: box.width, bottom: box.height };
  return { left: left - feetX, top: top - feetY, right: right - feetX, bottom: bottom - feetY };
}

/** What a thing blocks: the lowest third of its picture. The rest is what stands up, and someone can be behind that. */
export function guessBase({ left, top, right, bottom }: Bounds): Form {
  const height = Math.max(1, Math.round((bottom - top) / 3)), width = Math.max(1, right - left);
  return { kind: "box", x: (left + right) / 2, y: bottom - height / 2, width, height };
}

/** The feet of a person: a circle about half as wide as the body, on the floor. */
export function guessFeetCircle({ left, right, bottom }: Bounds): Form {
  const radius = Math.max(1, Math.round((right - left) / 4));
  return { kind: "circle", x: 0, y: bottom - radius, radius };
}

/** Around everything the object has, so that someone who stands next to it is inside. */
export function guessReach(shapes: readonly ObjectShape[], picture: Bounds): Form {
  const all = shapes.length > 0 ? shapes.map(({ form }) => boundsOf(form)) : [picture];
  const { left, top, right, bottom } = around(all);
  const more = Math.max(8, Math.round((right - left) / 5));
  return { kind: "box", x: (left + right) / 2, y: (top + bottom) / 2, width: right - left + more * 2, height: bottom - top + more * 2 };
}
