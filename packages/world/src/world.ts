import type { KeyInput } from "@jacquard-engine/core";
import { Core, Happened } from "@jacquard-engine/wasm";
import { buildScene } from "./build";
import { FileError, list, named, number, object, only, text, wholeNumber, yesNo, type AnimationFile, type ProjectFile, type SheetFile } from "./files";
import { AnimatedSprite, Area, Camera, Character, Node, type AnyNode } from "./nodes";
import type { AnyScript, Scripts } from "./script";

export type Keys = Pick<KeyInput<string>, "isDown" | "on">;
const noKeys: Keys = { isDown: () => false, on: () => () => {} };

export interface WorldOptions {
  project: ProjectFile;
  /** The scene to begin with. */
  start: string;
  scripts?: Scripts;
  keys?: Keys;
}

/** A game that is running: its nodes, their scripts, and what they need to know. It draws nothing itself. */
export class World {
  readonly root: AnyNode;
  readonly project: ProjectFile;
  readonly scripts: Scripts;
  /** Which keys are held down, and a `press` when one goes down. */
  readonly keys: Keys;
  /** The names of the sheets. Their place in this list is their number in the core. */
  readonly sheets: readonly string[];
  private readonly layerNames: readonly string[];
  private readonly animations = new Map<string, Map<string, number>>();
  private readonly nodes = new Map<number, AnyNode>();
  private running: AnyScript[] = [];
  private starting: AnyScript[] = [];

  private constructor(readonly core: Core, options: WorldOptions) {
    this.project = options.project;
    this.scripts = options.scripts ?? {};
    this.keys = options.keys ?? noKeys;
    this.layerNames = list(this.project.layers ?? ["walls", "people"], "layers").map((name) => text(name, "layers"));
    if (this.layerNames.length > 32) throw new FileError("layers", "there can be at most 32");
    this.sheets = Object.keys(object(this.project.sheets, "sheets"));
    for (const name of this.sheets) checkSheet(this.project.sheets[name]!, `sheet ${name}`);
    for (const [set, animations] of Object.entries(this.project.animations ?? {})) this.readAnimations(set, animations);
    this.root = buildScene(this, options.start, this);
    this.startScripts();
    // Finds out who is where and what to draw, before any time has passed.
    this.finish(0);
  }

  static async open(options: WorldOptions): Promise<World> {
    return new World(await Core.open(), options);
  }

  /** Makes a scene from its file and puts it in `parent`. Its scripts start with the next update. */
  add(scene: string, parent: AnyNode = this.root): AnyNode {
    const before = new Set(parent.children);
    try {
      return buildScene(this, scene, parent);
    } catch (error) {
      // Nothing half finished stays behind.
      for (const node of parent.children) if (!before.has(node)) node.remove();
      throw error;
    }
  }

  /** Moves the game on by `dt` seconds: the scripts, then animations and areas. */
  update(dt: number): void {
    this.core.begin(this.root.id);
    this.startScripts();
    // A script may remove nodes that come later.
    for (const script of [...this.running]) if (!script.node.removed) script.update(dt);
    this.finish(dt);
  }

  /** The first camera in the world. */
  get camera(): Camera | undefined {
    return this.first(this.root);
  }

  attach(node: AnyNode, script: AnyScript): void {
    Object.assign(script, { node, world: this });
    node.scripts.push(script);
    this.starting.push(script);
  }

  /** For the nodes: layers as bits. */
  layers(names: readonly string[]): number {
    let bits = 0;
    for (const name of names) {
      const place = this.layerNames.indexOf(name);
      if (place < 0) throw new Error(`there is no layer "${name}". There is ${this.layerNames.map((known) => `"${known}"`).join(", ")}`);
      bits |= 1 << place;
    }
    return bits;
  }

  sheet(name: string, cell: number): number {
    if (!this.sheets.includes(name)) throw new Error(`there is no sheet "${name}". There is ${this.sheets.map((known) => `"${known}"`).join(", ") || "none"}`);
    const { columns = 1, rows = 1 } = this.project.sheets[name]!;
    if (cell >= columns * rows) throw new Error(`sheet "${name}" has ${columns * rows} cells, so there is no cell ${cell}`);
    return this.sheets.indexOf(name);
  }

  animation(set: string, name: string): number {
    const animations = this.animations.get(set);
    if (!animations) throw new Error(`there is no set of animations "${set}"`);
    const animation = animations.get(name);
    if (animation === undefined) throw new Error(`"${set}" has no animation "${name}". It has ${[...animations.keys()].join(", ")}`);
    return animation;
  }

  detachScripts(node: AnyNode): void {
    const started = node.scripts.filter((script) => this.running.includes(script));
    this.running = this.running.filter((script) => !started.includes(script));
    this.starting = this.starting.filter((script) => !node.scripts.includes(script));
    for (const script of started) {
      script.removed();
      script.clear();
    }
  }

  forget(node: AnyNode): void {
    this.nodes.delete(node.id);
    if (!(node instanceof Character)) return;
    for (const area of this.nodes.values()) {
      if (area instanceof Area && (area.visitors as Set<Character>).delete(node)) area.emit("leave", node);
    }
  }

  /** For the nodes: a new one says that it is there. */
  remember(node: AnyNode): void {
    this.nodes.set(node.id, node);
  }

  private startScripts(): void {
    const ready = this.starting;
    this.starting = [];
    this.running.push(...ready);
    for (const script of ready) if (!script.node.removed) script.ready();
  }

  private finish(dt: number): void {
    this.core.finish(this.root.id, dt);
    for (const { what, node: id, other } of this.core.events) {
      const node = this.nodes.get(id);
      if (what === Happened.end && node instanceof AnimatedSprite) node.emit("end", node.animation);
      const character = this.nodes.get(other);
      if (!(node instanceof Area) || !(character instanceof Character)) continue;
      const visitors = node.visitors as Set<Character>;
      if (what === Happened.enter) visitors.add(character);
      else visitors.delete(character);
      node.emit(what === Happened.enter ? "enter" : "leave", character);
    }
  }

  private first(node: AnyNode): Camera | undefined {
    if (node instanceof Camera) return node;
    for (const child of node.children) {
      const found = this.first(child);
      if (found) return found;
    }
    return undefined;
  }

  private readAnimations(set: string, files: Record<string, AnimationFile>): void {
    const numbers = new Map<string, number>();
    for (const [name, file] of Object.entries(object(files, `animations ${set}`) as Record<string, AnimationFile>)) {
      const where = `animations ${set}, ${name}`;
      only(object(file, where), ["sheet", "frames", "framesPerSecond", "repeat", "mirrored"], where);
      const { columns = 1, rows = 1 } = named(this.project.sheets, text(file.sheet, where), "sheet", where);
      const { framesPerSecond = 10, repeat = "loop", mirrored = false } = file;
      if (!(number(framesPerSecond, where) > 0)) throw new FileError(where, "framesPerSecond has to be above 0");
      if (!["loop", "once", "back-and-forth"].includes(repeat)) throw new FileError(where, `repeat can be "loop", "once" or "back-and-forth", not "${repeat}"`);
      const cells = file.frames === undefined ? Array.from({ length: columns * rows }, (_, i) => i) : list(file.frames, where);
      const frames = cells.map((frame) => {
        const own = typeof frame === "object";
        const { cell, seconds } = own ? object(frame, where) : { cell: frame, seconds: 1 / framesPerSecond };
        if (wholeNumber(cell, where, 0) >= columns * rows) throw new FileError(where, `sheet "${file.sheet}" has ${columns * rows} cells, counted from 0, so there is no cell ${String(cell)}`);
        if (!(number(seconds, where) > 0)) throw new FileError(where, "a frame has to take more than 0 seconds");
        return { cell: cell as number, seconds: seconds as number };
      });
      if (frames.length === 0) throw new FileError(where, "it needs at least one frame");
      // Back again, without showing the first and the last frame twice.
      if (repeat === "back-and-forth") frames.push(...frames.slice(1, -1).reverse());
      numbers.set(name, this.core.addAnimation(this.sheets.indexOf(file.sheet), frames, { mirrored: yesNo(mirrored, where), repeat: repeat !== "once" }));
    }
    this.animations.set(set, numbers);
  }
}

function checkSheet(file: SheetFile, where: string): void {
  only(object(file, where), ["image", "columns", "rows", "margin", "gap", "feet", "smooth"], where);
  text(file.image, `${where}, image`);
  for (const key of ["columns", "rows"] as const) wholeNumber(file[key] ?? 1, `${where}, ${key}`, 1);
  for (const key of ["margin", "gap"] as const) wholeNumber(file[key] ?? 0, `${where}, ${key}`, 0);
  if (file.smooth !== undefined) yesNo(file.smooth, `${where}, smooth`);
  if (file.feet !== undefined) {
    const [x, y] = list(file.feet, `${where}, feet`);
    number(x, `${where}, feet`);
    number(y, `${where}, feet`);
  }
}
