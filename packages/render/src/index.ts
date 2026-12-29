// Lets PixiJS run without generating code at runtime, so host pages can forbid `unsafe-eval`.
import "pixi.js/unsafe-eval";
import { Application, Container, Graphics, Sprite, Text, Texture } from "pixi.js";

/** Something on screen. `x` and `y` are its center. */
export interface Drawable {
  x: number;
  y: number;
  alpha: number;
  visible: boolean;
  setScale(scale: number): void;
  destroy(): void;
}

export interface Label extends Drawable {
  text: string;
  color: string;
}

export interface Line {
  /** Redraws the line between two points. */
  set(x1: number, y1: number, x2: number, y2: number): void;
  destroy(): void;
}

export interface RendererOptions {
  width: number;
  height: number;
  background: string;
}

/** 2D drawing in fixed game coordinates, scaled to fit the page. Later items draw on top of earlier ones. */
export interface Renderer {
  readonly canvas: HTMLCanvasElement;
  image(picture: HTMLCanvasElement, x: number, y: number, width: number, height: number): Drawable;
  label(text: string, x: number, y: number, style: { size: number; color: string }): Label;
  line(style: { width: number; color: string }): Line;
  render(): void;
  destroy(): void;
}

export async function createRenderer(options: RendererOptions): Promise<Renderer> {
  const app = new Application();
  await app.init({
    width: options.width,
    height: options.height,
    background: options.background,
    antialias: true,
    resolution: Math.max(2, window.devicePixelRatio),
    preference: "webgl",
    autoStart: false,
    sharedTicker: false,
  });
  const textures = new Map<HTMLCanvasElement, Texture>();

  function add<T extends Container>(node: T, x: number, y: number): T {
    node.position.set(x, y);
    app.stage.addChild(node);
    return node;
  }

  return {
    canvas: app.canvas,

    image(picture, x, y, width, height) {
      const texture = textures.get(picture) ?? Texture.from(picture);
      textures.set(picture, texture);
      // The sprite sits in a container so `setScale(1)` means the requested size.
      const sprite = new Sprite({ texture, anchor: 0.5, width, height });
      const holder = new Container();
      holder.addChild(sprite);
      return drawable(add(holder, x, y));
    },

    label(text, x, y, style) {
      const node = new Text({
        text,
        anchor: 0.5,
        style: { fontFamily: "system-ui, sans-serif", fontWeight: "700", fontSize: style.size, fill: style.color },
      });
      add(node, x, y);
      return Object.defineProperties(drawable(node), {
        text: { get: () => node.text, set: (value: string) => void (node.text = value) },
        color: { set: (value: string) => void (node.style.fill = value) },
      }) as Label;
    },

    line(style) {
      const node = add(new Graphics(), 0, 0);
      return {
        set(x1, y1, x2, y2) {
          node.clear().moveTo(x1, y1).lineTo(x2, y2).stroke({ width: style.width, color: style.color, cap: "round" });
        },
        destroy: () => node.destroy(),
      };
    },

    render: () => app.render(),
    destroy: () => {
      app.destroy({ removeView: true }, { children: true });
      for (const texture of textures.values()) texture.destroy(true);
    },
  };
}

function drawable(node: Container): Drawable {
  return {
    get x() { return node.x; },
    set x(value) { node.x = value; },
    get y() { return node.y; },
    set y(value) { node.y = value; },
    get alpha() { return node.alpha; },
    set alpha(value) { node.alpha = value; },
    get visible() { return node.visible; },
    set visible(value) { node.visible = value; },
    setScale: (scale) => void node.scale.set(scale),
    destroy: () => node.destroy({ children: true }),
  };
}
