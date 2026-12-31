import { AssetLibrary, type AssetManifest } from "@jacquard-engine/assets";
import { GameLoop, KeyInput, walkingKeys, type KeyBindings } from "@jacquard-engine/core";
import { createRenderer, type RendererOptions } from "@jacquard-engine/render";
import { World, type WorldOptions } from "./world";

/** The keys a game has if it doesn't choose its own: walking, and using what is in front of you. */
export const defaultKeys = { ...walkingKeys, use: ["KeyE", "Enter", "Space"] } as const satisfies KeyBindings<string>;

export interface GameView {
  readonly world: World;
  destroy(): void;
}

export interface GameOptions extends Omit<WorldOptions, "keys" | "screen"> {
  images: AssetManifest["images"];
  screen: RendererOptions;
  /** What the picture is and how to play, for people who can't see it. */
  label: string;
  keys?: KeyBindings<string>;
}

/** Opens a game on a page and starts it. The keys work while the page has the focus. */
export async function showGame(host: HTMLElement, { images, screen, label, keys: bindings = defaultKeys, ...options }: GameOptions): Promise<GameView> {
  // Pixel art is kept at its own size, so that its pixels can be enlarged without blurring them.
  const sharp = new Set(Object.values(options.project.sheets).filter(({ smooth }) => !(smooth ?? !screen.pixelArt)).map(({ image }) => image));
  const detail = (image: string) => (sharp.has(image) ? 1 : 2);
  const assets = await AssetLibrary.load({ images, sounds: {} }, detail);
  const keys = new KeyInput(window, bindings);
  let renderer;
  try {
    const world = await World.open({ ...options, keys, screen });
    renderer = await createRenderer(screen);
    const { canvas } = renderer;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", label);
    // The canvas has more pixels than it needs, to stay sharp. Its size on the page is the size that was asked for, or less if that doesn't fit.
    Object.assign(canvas.style, { display: "block", width: `${screen.width}px`, maxWidth: "100%", height: "auto" });
    const layer = renderer.layer(world.sheets.map((name) => {
      const { image, ...cut } = world.project.sheets[name]!;
      return { ...cut, picture: assets.image(image), detail: detail(image) };
    }));
    const drawn = renderer, curtain = renderer.cover(screen.background);
    const loop = new GameLoop({
      update: (dt) => world.update(dt),
      render: () => {
        const { camera } = world;
        if (camera) layer.lookAt(camera.center.x, camera.center.y, camera.zoom);
        const { rows, count } = world.core.drawing;
        layer.draw(rows, count);
        curtain.alpha = world.fade;
        drawn.render();
      },
    });
    host.append(canvas);
    loop.start();
    return {
      world,
      destroy() {
        loop.stop();
        keys.destroy();
        drawn.destroy();
      },
    };
  } catch (error) {
    keys.destroy();
    renderer?.destroy();
    throw error;
  }
}
