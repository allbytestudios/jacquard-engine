// A room to try things in, with the engine itself: a character walks, and there can be an object to walk around.
import "@awesome.me/webawesome/dist/components/dialog/dialog.js";
import { walkingKeys } from "@jacquard-engine/core";
import { element } from "@jacquard-engine/studio/src/ui";
import { Area, showGame, Walk, type AnimationFile, type GameView, type NodeFile } from "@jacquard-engine/world";
import { switchField } from "./fields";
import { withoutScripts } from "./file";
import { around, filledPart, guessFeetCircle, isCharacter, person, picturesOf, shapesOf, visiblePart, type ObjectShape } from "./objects";
import { COLORS, paintShape } from "./paint-shapes";
import type { Pictures } from "./pictures";
import { directions, framesOf, freeName, splitName, type Project } from "./project";
import { boundsOf, type Bounds } from "./shapes";

const SCREEN = { width: 640, height: 420 };
/** About how tall someone is on the screen, if there is room for that. */
const TALL = 120;

/** The animations that `Walk` needs, or undefined if a direction is missing. Someone without a picture for standing keeps the first frame of walking. */
export function walkingSet(project: Project, set: string, like = ""): Record<string, AnimationFile> | undefined {
  const all = project.files.animations?.[set] ?? {};
  const bases = [like, ...Object.keys(all)].map((name) => splitName(name)).filter(({ direction, base }) => direction && !/^(stand|idle)$/i.test(base)).map(({ base }) => base);
  const base = bases.find((name) => directions.every((direction) => Object.hasOwn(all, `${name}-${direction}`)));
  if (base === undefined) return undefined;
  const animations: Record<string, AnimationFile> = {};
  for (const direction of directions) {
    const walking = all[`${base}-${direction}`]!;
    animations[`walk-${direction}`] = walking;
    animations[`stand-${direction}`] = all[`stand-${direction}`] ?? all[`idle-${direction}`] ?? { ...walking, frames: framesOf(project, walking).slice(0, 1) };
  }
  return animations;
}

/** The set of animations that a character in the project shows. */
const setOf = (scene: NodeFile) => scene.children?.find((child) => child.kind === "AnimatedSprite");

interface Walker { scene: NodeFile; shapes: ObjectShape[]; animations: Record<string, AnimationFile>; box: Bounds }

/** Someone to walk with: the character that is asked for, or any that can walk, or else a drawn figure. */
function findWalker(project: Project, pictures: Pictures, object: string | undefined): Walker | undefined {
  const { scenes } = project.files;
  const names = object !== undefined && isCharacter(project, object) ? [object] : Object.keys(scenes).filter((name) => isCharacter(project, name));
  for (const name of names) {
    const body = setOf(scenes[name]!), animations = body && walkingSet(project, String(body.animations));
    if (!animations) continue;
    const speed = scenes[name]!.scripts?.Walk?.speed;
    const { x: _, y: __, ...scene } = withoutScripts(scenes[name]!);
    const children = scene.children!.map((child) => (child.kind === "AnimatedSprite" && String(child.animations) === String(body.animations) ? { ...child, name: "body", animations: "someone", play: undefined } : child));
    return { scene: { ...scene, children, scripts: { Walk: { speed: typeof speed === "number" ? speed : 100 } } }, shapes: shapesOf(project, name), animations, box: aroundObject(project, pictures, name) };
  }
  if (object !== undefined && isCharacter(project, object)) return undefined;
  for (const set of Object.keys(project.files.animations ?? {})) {
    const animations = walkingSet(project, set);
    if (animations) return walkerWith(project, pictures, animations, 100);
  }
  return undefined;
}

function boxOf(project: Project, pictures: Pictures, animations: Record<string, AnimationFile>): Bounds {
  const { sheet, frames = [0] } = animations["walk-down"]!, [first] = frames;
  return filledPart(pictures.of(project, sheet).pixels, project.files.sheets[sheet]!, typeof first === "object" ? first.cell : first ?? 0);
}

function walkerWith(project: Project, pictures: Pictures, animations: Record<string, AnimationFile>, speed: number): Walker {
  const box = boxOf(project, pictures, animations), form = guessFeetCircle(box);
  return { scene: person("someone", form, speed), shapes: [{ purpose: "feet", name: "Character", form }], animations, box };
}

export interface RoomOptions {
  /** The object to try. A character walks itself. */
  object?: string;
  /** Or a set of animations to walk with, and how fast. */
  walk?: { animations: Record<string, AnimationFile>; speed: number };
}

/** Opens the room in a dialog. Says in words why it can't, if it can't. */
export async function openRoom(parent: HTMLElement, project: Project, pictures: Pictures, { object, walk }: RoomOptions): Promise<string | undefined> {
  const { files } = project;
  const images: Record<string, { url: string } | { svg: string }> = {};
  for (const [name, url] of Object.entries(project.pictures)) images[name] = { url };
  const sheets = { ...files.sheets };
  const own = object !== undefined && !isCharacter(project, object) ? object : undefined;
  const thing = own === undefined ? undefined : { shapes: shapesOf(project, own), box: aroundObject(project, pictures, own) };

  let walker = walk ? walkerWith(project, pictures, walk.animations, walk.speed) : findWalker(project, pictures, object);
  if (!walker) {
    if (object !== undefined && own === undefined) return "Walking needs all eight directions, such as walk-down and walk-upLeft. Open a sheet and choose “Eight directions”.";
    walker = drawnFigure(Math.max(16, Math.min(200, (thing!.box.bottom - thing!.box.top) * 0.8)), images, sheets);
  }

  // Everything has to fit: the object in the middle, with room to walk around it.
  const tall = walker.box.bottom - walker.box.top, wide = walker.box.right - walker.box.left;
  const thingBox = thing?.box ?? { left: 0, top: 0, right: 0, bottom: 0 };
  const exact = Math.min(TALL / tall, SCREEN.height / (thingBox.bottom - thingBox.top + tall * 3), SCREEN.width / (thingBox.right - thingBox.left + wide * 5));
  const zoom = exact >= 1 ? Math.floor(exact) : exact;
  const [halfWidth, halfHeight] = [SCREEN.width / zoom / 2, SCREEN.height / zoom / 2];
  const x = halfWidth * 0.94, y = halfHeight * 0.94, top = Math.min(0, tall - halfHeight); // the head stays in the picture
  /** Puts the object in the middle of the room. */
  const middle = { x: -(thingBox.left + thingBox.right) / 2, y: -(thingBox.top + thingBox.bottom) / 2 };
  // He stands next to it, so that walking straight on shows at once whether it stops him.
  const start = thing ? { x: -x + wide, y: middle.y + thingBox.bottom } : { x: 0, y: 0 };

  // Lines on the floor show whether the feet slide.
  const floor = freeName("floor", { ...images, ...sheets }), tile = Math.max(1, Math.round(tall / 2));
  images[floor] = { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${tile * 60}" height="${tile * 40}"><defs><pattern id="tile" width="${tile * 2}" height="${tile * 2}" patternUnits="userSpaceOnUse">
    <path d="M0 0h${tile}v${tile}h${tile}v${tile}H${tile}V${tile}H0z" fill="#243763"/></pattern></defs><rect width="100%" height="100%" fill="#1f2f55"/><rect width="100%" height="100%" fill="url(#tile)"/></svg>` };
  sheets[floor] = { image: floor };
  const things: NodeFile[] = [{ ...walker.scene, name: "walker", ...start }, ...(own === undefined ? [] : [{ scene: own, name: "object", ...middle }])];
  const scenes = Object.fromEntries(Object.entries(files.scenes).map(([name, scene]) => [name, withoutScripts(scene)]));
  const room = freeName("room", scenes), someone = freeName("someone", files.animations ?? {});
  setOf(walker.scene)!.animations = someone;

  const place = element("div", "jq-walk"), lines = element("canvas", "jq-walk-lines"), notice = element("p", "jq-note", "");
  notice.setAttribute("role", "status");
  let showLines = thing !== undefined || walk === undefined;
  const lineSwitch = switchField("Show the shapes", (on) => (showLines = on));
  lineSwitch.set(showLines);
  const dialog = element("wa-dialog", "", element("p", "", "Walk with the arrow keys or W, A, S and D."), place, element("div", "jq-walk-foot", lineSwitch.element, notice));
  dialog.label = thing ? `Try ${object}` : "Walk around";
  dialog.style.setProperty("--width", `${SCREEN.width + 60}px`);
  parent.append(dialog);
  let view: GameView | undefined;
  let frame = 0;
  dialog.addEventListener("wa-after-hide", (event) => {
    if (event.target !== dialog) return;
    cancelAnimationFrame(frame);
    view?.destroy();
    dialog.remove();
  });
  dialog.open = true;
  let opened: GameView;
  try {
    opened = await showGame(place, {
      images, keys: walkingKeys, scripts: { Walk }, start: room,
      screen: { ...SCREEN, background: "#1f2f55" },
      label: thing ? `A room with ${object} in it, and someone to walk with.` : "A room to walk in, with your character.",
      project: {
        layers: files.layers, sheets, animations: { ...files.animations, [someone]: walker.animations },
        scenes: {
          ...scenes,
          [room]: { children: [
            { kind: "Camera", zoom }, { kind: "Sprite", sheet: floor },
            { kind: "Solid", children: [{ kind: "Shape", outline: [[-x, top], [x, top], [x, y], [-x, y]] }] },
            { name: "things", sorted: true, children: things },
          ] },
        },
      },
    });
  } catch (error) {
    dialog.remove();
    throw error;
  }
  if (!dialog.isConnected) {
    opened.destroy(); // it was closed while the game was opening
    return undefined;
  }
  view = opened;

  const { root } = opened.world;
  const inside = new Set<string>();
  const areas = own === undefined ? [] : areasIn(root.find("things/object"));
  for (const area of areas) {
    const tell = () => (notice.textContent = inside.size > 0 ? `In the area ${[...inside].join(" and ")}` : "");
    area.on("enter", () => { inside.add(area.name); tell(); });
    area.on("leave", () => { inside.delete(area.name); tell(); });
  }
  Object.assign(lines, { width: SCREEN.width * 2, height: SCREEN.height * 2 });
  place.append(lines);
  const context = lines.getContext("2d")!;
  const drawLines = () => {
    frame = requestAnimationFrame(drawLines);
    context.setTransform(2, 0, 0, 2, 0, 0);
    context.clearRect(0, 0, SCREEN.width, SCREEN.height);
    if (!showLines) return;
    for (const [name, shapes] of [["walker", walker.shapes], ["object", thing?.shapes ?? []]] as const) {
      if (shapes.length === 0) continue;
      const { x: nodeX, y: nodeY } = root.find(`things/${name}`).worldPosition;
      const at = (px: number, py: number) => [SCREEN.width / 2 + (nodeX + px) * zoom, SCREEN.height / 2 + (nodeY + py) * zoom] as const;
      for (const { form, purpose, name: area } of shapes) paintShape(context, form, COLORS[purpose], at, zoom, purpose === "area" && inside.has(area));
    }
  };
  drawLines();
  return undefined;
}

function areasIn(node: { children: readonly unknown[] }): Area[] {
  return (node.children as { children: readonly unknown[] }[]).flatMap((child) => [...(child instanceof Area ? [child] : []), ...areasIn(child)]);
}

/** The box around what can be seen of an object and what it blocks, measured from its feet. */
function aroundObject(project: Project, pictures: Pictures, object: string): Bounds {
  const visible = visiblePart(picturesOf(project, object).map((one) => ({ ...one, cut: project.files.sheets[one.sheet]!, pixels: pictures.of(project, one.sheet).pixels })));
  const boxes = [...(visible ? [visible] : []), ...shapesOf(project, object).filter(({ purpose }) => purpose !== "area").map(({ form }) => boundsOf(form))];
  return boxes.length > 0 ? around(boxes) : { left: -16, top: -32, right: 16, bottom: 0 };
}

/** For a project without anyone who can walk. */
function drawnFigure(height: number, images: Record<string, { svg: string } | { url: string }>, sheets: Project["files"]["sheets"]): Walker {
  const tall = Math.round(height), wide = Math.round(tall / 2);
  const name = freeName("figure", { ...images, ...sheets });
  images[name] = { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${tall}" viewBox="0 0 20 40"><rect x="3" y="15" width="14" height="25" rx="7" fill="#c9d6f5"/><circle cx="10" cy="8" r="8" fill="#e8eefc"/></svg>` };
  sheets[name] = { image: name, feet: [wide / 2, tall] };
  const animations = Object.fromEntries(directions.flatMap((direction) => ["walk", "stand"].map((what) => [`${what}-${direction}`, { sheet: name, frames: [0] }])));
  const box = { left: -wide / 2, top: -tall, right: wide / 2, bottom: 0 }, form = guessFeetCircle(box);
  return { scene: person("someone", form, tall * 2.5), shapes: [{ purpose: "feet", name: "Character", form }], animations, box };
}
