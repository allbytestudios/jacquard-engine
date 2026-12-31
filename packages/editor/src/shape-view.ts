// An object, enlarged, with its shapes to drag.
import { cellBox } from "@jacquard-engine/core";
import { button, element } from "@jacquard-engine/studio/src/ui";
import type { SheetFile } from "@jacquard-engine/world";
import { Maximize, ZoomIn, ZoomOut } from "lucide";
import { visiblePart, type ObjectPicture, type ObjectShape } from "./objects";
import { COLORS, paintShape } from "./paint-shapes";
import type { Picture } from "./pictures";
import { boundsOf, dragHandle, handlesOf, isInside, moveForm, removeCorner, type Bounds, type Form, type Handle, type Place } from "./shapes";

/** How close a click has to be to a handle, in pixels of the screen. */
const NEAR = 9;
const MARGIN = 40;

export interface ObjectLook {
  pictures: readonly (ObjectPicture & { cut: SheetFile; picture: Picture })[];
  shapes: readonly ObjectShape[];
  chosen: number | undefined;
}

export interface ShapeViewOptions {
  onChoose(shape: number | undefined): void;
  onForm(shape: number, form: Form): void;
  onRemove(shape: number): void;
  /** The mouse button was let go. */
  onDone(): void;
}

type Drag =
  | { what: "handle"; form: Form; handle: Handle }
  | { what: "shape"; form: Form; from: Place }
  | { what: "view"; from: Place; x: number; y: number; moved: boolean };

export class ShapeView {
  readonly element: HTMLElement;
  private readonly canvas = element("canvas", "jq-shape-canvas");
  private look: ObjectLook | undefined;
  /** What is in the middle of the view, and how much it is enlarged. Undefined until something is shown. */
  private camera: { x: number; y: number; zoom: number } | undefined;
  private drag: Drag | undefined;
  private corner: number | undefined;
  private readonly resized = new ResizeObserver(() => this.draw());

  constructor(private readonly options: ShapeViewOptions) {
    const { canvas } = this;
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "The shapes over the picture. Move the chosen one with the arrow keys, and remove it with Delete.");
    this.element = element("div", "jq-shape-view", canvas, element("div", "jq-sheet-tools",
      button({ icon: ZoomOut, label: "Smaller", iconOnly: true, onClick: () => this.zoomBy(1 / 1.5) }),
      button({ icon: ZoomIn, label: "Larger", iconOnly: true, onClick: () => this.zoomBy(1.5) }),
      button({ icon: Maximize, label: "Show everything", iconOnly: true, onClick: () => this.showAll() })));
    canvas.addEventListener("pointerdown", (event) => this.press(event));
    canvas.addEventListener("pointermove", (event) => this.move(event));
    for (const end of ["pointerup", "pointercancel"] as const) canvas.addEventListener(end, () => this.release());
    canvas.addEventListener("keydown", (event) => this.key(event));
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      this.zoomBy(event.deltaY < 0 ? 1.2 : 1 / 1.2, this.placeOf(event));
    }, { passive: false });
    this.resized.observe(canvas);
  }

  show(look: ObjectLook): void {
    if (look.chosen !== this.look?.chosen) this.corner = undefined;
    this.look = look;
    this.draw();
  }

  destroy(): void {
    this.resized.disconnect();
  }

  showAll(): void {
    this.camera = undefined;
    this.draw();
  }

  private zoomBy(times: number, around?: Place): void {
    if (!this.camera) return;
    const { x, y, zoom } = this.camera;
    const next = Math.min(40, Math.max(0.1, zoom * times));
    const [ax, ay] = around ?? [x, y];
    // The place under the pointer stays where it is.
    this.camera = { x: ax + ((x - ax) * zoom) / next, y: ay + ((y - ay) * zoom) / next, zoom: next };
    this.draw();
  }

  private fit(): { x: number; y: number; zoom: number } {
    const { pictures, shapes } = this.look!;
    const visible = visiblePart(pictures.map((one) => ({ ...one, pixels: one.picture.pixels })));
    const all: Bounds[] = [...shapes.map(({ form }) => boundsOf(form)), ...(visible ? [visible] : [])];
    const left = Math.min(0, ...all.map((box) => box.left)), right = Math.max(0, ...all.map((box) => box.right));
    const top = Math.min(0, ...all.map((box) => box.top)), bottom = Math.max(0, ...all.map((box) => box.bottom));
    const { clientWidth, clientHeight } = this.canvas;
    const exact = Math.max(0.1, Math.min((clientWidth - MARGIN * 2) / Math.max(1, right - left), (clientHeight - MARGIN * 2) / Math.max(1, bottom - top), 12));
    return { x: (left + right) / 2, y: (top + bottom) / 2, zoom: exact >= 1 ? Math.floor(exact) : exact };
  }

  private draw(): void {
    const { canvas, look } = this;
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!look || width === 0) return;
    const { x: middleX, y: middleY, zoom } = (this.camera ??= this.fit());
    const ratio = devicePixelRatio;
    const pixels = [Math.round(width * ratio), Math.round(height * ratio)] as const;
    if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) [canvas.width, canvas.height] = pixels;
    const context = canvas.getContext("2d")!;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const at = (x: number, y: number) => [width / 2 + (x - middleX) * zoom, height / 2 + (y - middleY) * zoom] as const;

    for (const { x, y, scale, cell, mirrored, cut, picture } of look.pictures) {
      const box = cellBox(picture.image, cut, cell);
      const [feetX, feetY] = cut.feet ?? [box.width / 2, box.height / 2];
      context.save();
      context.translate(...at(x, y));
      context.scale(zoom * scale * (mirrored ? -1 : 1), zoom * scale);
      context.imageSmoothingEnabled = cut.smooth ?? true;
      context.drawImage(picture.image, box.x, box.y, box.width, box.height, -feetX, -feetY, box.width, box.height);
      context.restore();
    }
    // The floor and the middle: where the object stands in a room.
    const [feetX, feetY] = at(0, 0);
    context.fillStyle = "#ff6b6b88";
    context.fillRect(0, Math.round(feetY), width, 1);
    context.fillRect(Math.round(feetX), feetY - 6, 1, 13);

    for (const [i, { form, purpose }] of look.shapes.entries()) if (i !== look.chosen) paintShape(context, form, COLORS[purpose], at, zoom);
    const chosen = look.chosen === undefined ? undefined : look.shapes[look.chosen];
    if (!chosen) return;
    paintShape(context, chosen.form, COLORS[chosen.purpose], at, zoom, true);
    for (const { at: place, index, adds } of handlesOf(chosen.form)) {
      const [x, y] = at(...place), size = adds ? 3 : 4.5;
      context.beginPath();
      if (adds) context.arc(x, y, size, 0, Math.PI * 2);
      else context.rect(x - size, y - size, size * 2, size * 2);
      context.fillStyle = adds ? "#0d1628" : index === this.corner && chosen.form.kind === "outline" ? COLORS[chosen.purpose] : "#ffffff";
      context.fill();
      context.strokeStyle = adds ? "#ffffff" : "#0d1628";
      context.lineWidth = 1;
      context.stroke();
    }
  }

  private placeOf(event: MouseEvent): Place {
    const box = this.canvas.getBoundingClientRect(), { x, y, zoom } = this.camera!;
    return [x + (event.clientX - box.left - box.width / 2) / zoom, y + (event.clientY - box.top - box.height / 2) / zoom];
  }

  private press(event: PointerEvent): void {
    if (event.button !== 0 || !this.look || !this.camera) return;
    this.canvas.setPointerCapture(event.pointerId);
    const { shapes, chosen } = this.look, place = this.placeOf(event);
    if (chosen !== undefined && shapes[chosen]) {
      const { form } = shapes[chosen];
      const distance = ({ at }: Handle) => Math.hypot(at[0] - place[0], at[1] - place[1]) * this.camera!.zoom;
      // Corners go before the places between them.
      const [handle] = handlesOf(form).filter((one) => distance(one) <= NEAR).sort((a, b) => Number(a.adds ?? false) - Number(b.adds ?? false) || distance(a) - distance(b));
      if (handle) {
        this.corner = handle.adds ? handle.index + 1 : handle.index;
        this.drag = { what: "handle", form, handle };
        this.draw();
        return;
      }
    }
    this.corner = undefined;
    // The chosen shape first, then the others from front to back.
    const under = [...(chosen === undefined ? [] : [chosen]), ...shapes.map((_, i) => i).reverse()].find((i) => shapes[i] && isInside(shapes[i].form, place));
    if (under === undefined) {
      this.drag = { what: "view", from: [event.clientX, event.clientY], x: this.camera.x, y: this.camera.y, moved: false };
      return;
    }
    if (under !== chosen) this.options.onChoose(under);
    this.drag = { what: "shape", form: shapes[under]!.form, from: place };
    this.draw();
  }

  private move(event: PointerEvent): void {
    const { drag, look, camera } = this;
    if (!drag || !look || !camera) return;
    if (drag.what === "view") {
      const dx = event.clientX - drag.from[0], dy = event.clientY - drag.from[1];
      drag.moved ||= Math.hypot(dx, dy) > 3;
      if (!drag.moved) return;
      this.camera = { ...camera, x: drag.x - dx / camera.zoom, y: drag.y - dy / camera.zoom };
      this.draw();
      return;
    }
    if (look.chosen === undefined) return;
    const [x, y] = this.placeOf(event);
    // Whole pixels of the picture.
    const form = drag.what === "handle" ? dragHandle(drag.form, drag.handle, [Math.round(x), Math.round(y)])
      : moveForm(drag.form, Math.round(x - drag.from[0]), Math.round(y - drag.from[1]));
    this.options.onForm(look.chosen, form);
  }

  private release(): void {
    const { drag } = this;
    if (!drag) return;
    this.drag = undefined;
    if (drag.what === "view" && !drag.moved) this.options.onChoose(undefined);
    this.options.onDone();
  }

  private key(event: KeyboardEvent): void {
    const chosen = this.look?.chosen;
    if (chosen === undefined || event.ctrlKey || event.metaKey || event.altKey) return;
    const { form } = this.look!.shapes[chosen]!;
    const steps: Record<string, Place> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const step = steps[event.key];
    if (step) {
      event.preventDefault();
      const far = event.shiftKey ? 10 : 1;
      const [dx, dy] = [step[0] * far, step[1] * far];
      const corner = form.kind === "outline" && this.corner !== undefined ? form.corners[this.corner] : undefined;
      this.options.onForm(chosen, corner ? dragHandle(form, { at: corner, index: this.corner! }, [corner[0] + dx, corner[1] + dy]) : moveForm(form, dx, dy));
    } else if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      if (form.kind === "outline" && this.corner !== undefined) {
        const corner = this.corner;
        this.corner = undefined;
        this.options.onForm(chosen, removeCorner(form, corner));
        this.options.onDone();
      } else this.options.onRemove(chosen);
    }
  }
}
