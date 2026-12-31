// Walking around with a character, in the engine itself.
import "@awesome.me/webawesome/dist/components/dialog/dialog.js";
import { cellSize, walkingKeys } from "@jacquard-engine/core";
import { element } from "@jacquard-engine/studio/src/ui";
import { showGame, Walk, type AnimationFile, type GameView } from "@jacquard-engine/world";
import type { Pictures } from "./pictures";
import { directions, framesOf, freeName, splitName, type Project } from "./project";

const SCREEN = { width: 640, height: 420 };
/** About how tall someone is on the screen. */
const TALL = 120;

/** The animations that `Walk` needs, or undefined if a direction is missing. Someone without a picture for standing keeps the first frame of walking. */
export function walkingSet(project: Project, set: string, like: string): Record<string, AnimationFile> | undefined {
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

export async function walkAround(parent: HTMLElement, project: Project, pictures: Pictures, animations: Record<string, AnimationFile>, speed: number): Promise<void> {
  const sheet = animations["walk-down"]!.sheet;
  const size = cellSize(pictures.of(project, sheet).image, project.files.sheets[sheet]!);
  const exact = TALL / size.height;
  const zoom = exact >= 1 ? Math.round(exact) : exact;
  const [width, height] = [SCREEN.width / zoom, SCREEN.height / zoom];
  const [x, y] = [width / 2, height / 2].map((half) => half * 0.94) as [number, number];
  const top = Math.min(0, size.height - height / 2); // the head stays in the picture
  const images: Record<string, { url: string } | { svg: string }> = {};
  for (const [name, url] of Object.entries(project.pictures)) images[name] = { url };
  // Lines on the floor show whether the feet slide.
  const floor = freeName("floor", { ...images, ...project.files.sheets }), tile = Math.max(1, Math.round(size.height / 2));
  images[floor] = { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${tile * 40}" height="${tile * 30}"><defs><pattern id="tile" width="${tile * 2}" height="${tile * 2}" patternUnits="userSpaceOnUse">
    <path d="M0 0h${tile}v${tile}h${tile}v${tile}H${tile}V${tile}H0z" fill="#243763"/></pattern></defs><rect width="100%" height="100%" fill="#1f2f55"/><rect width="100%" height="100%" fill="url(#tile)"/></svg>` };

  const place = element("div", "jq-walk");
  const dialog = element("wa-dialog", "", element("p", "", "Walk with the arrow keys or W, A, S and D."), place);
  dialog.label = "Walk around";
  dialog.style.setProperty("--width", `${SCREEN.width + 60}px`);
  parent.append(dialog);
  let view: GameView | undefined;
  dialog.addEventListener("wa-after-hide", (event) => {
    if (event.target !== dialog) return;
    view?.destroy();
    dialog.remove();
  });
  dialog.open = true;
  const opened = await showGame(place, {
    images, keys: walkingKeys, scripts: { Walk }, start: "room",
    screen: { ...SCREEN, background: "#1f2f55" },
    label: "A room to walk in, with your character.",
    project: {
      sheets: { ...project.files.sheets, [floor]: { image: floor } }, animations: { someone: animations },
      scenes: {
        room: {
          children: [
            { kind: "Camera", zoom },
            { kind: "Sprite", sheet: floor },
            { kind: "Solid", children: [{ kind: "Shape", outline: [[-x, top], [x, top], [x, y], [-x, y]] }] },
            { kind: "Character", scripts: { Walk: { speed } }, children: [
              { kind: "AnimatedSprite", name: "body", animations: "someone" }, { kind: "Shape", circle: size.width / 5 },
            ] },
          ],
        },
      },
    },
  });
  if (dialog.isConnected) view = opened;
  else opened.destroy(); // it was closed while the game was opening
}
