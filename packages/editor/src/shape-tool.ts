// Changes one shape with the mouse and the keyboard. The views of objects and of rooms both use it.
import { COLORS, paintShape } from "./paint-shapes";
import type { ObjectShape } from "./objects";
import { dragHandle, handlesOf, moveForm, removeCorner, type Form, type Handle, type Place } from "./shapes";
import { arrowStep, type Drag, type ToScreen } from "./stage";

/** How close a click has to be to a handle or a line, in pixels of the screen. */
export const NEAR = 9;

export interface ShapeToolOptions {
  onForm(shape: number, form: Form): void;
  onRemove(shape: number): void;
  onDone(): void;
  /** The nearest place that something may be dragged to. */
  snap(place: Place): Place;
}

export class ShapeTool {
  /** The corner of an outline that was clicked last. */
  private corner: number | undefined;

  constructor(private readonly options: ShapeToolOptions) {}

  forgetCorner(): void {
    this.corner = undefined;
  }

  dragHandle(index: number, form: Form, place: Place, zoom: number): Drag | undefined {
    const distance = ({ at }: Handle) => Math.hypot(at[0] - place[0], at[1] - place[1]) * zoom;
    // Corners go before the places between them.
    const [handle] = handlesOf(form).filter((one) => distance(one) <= NEAR).sort((a, b) => Number(a.adds ?? false) - Number(b.adds ?? false) || distance(a) - distance(b));
    if (!handle) return undefined;
    this.corner = handle.adds ? handle.index + 1 : handle.index;
    return { move: (to) => this.options.onForm(index, dragHandle(form, handle, this.options.snap(to))) };
  }

  dragShape(index: number, form: Form, from: Place): Drag {
    this.corner = undefined;
    return { move: ([x, y]) => this.options.onForm(index, moveForm(form, ...this.options.snap([x - from[0], y - from[1]]))) };
  }

  /** Returns whether the key was for the shape. */
  key(event: KeyboardEvent, index: number, form: Form): boolean {
    const step = arrowStep(event);
    const corner = form.kind === "outline" && this.corner !== undefined ? form.corners[this.corner] : undefined;
    if (step) {
      this.options.onForm(index, corner ? dragHandle(form, { at: corner, index: this.corner! }, [corner[0] + step[0], corner[1] + step[1]]) : moveForm(form, ...step));
    } else if (event.key === "Delete" || event.key === "Backspace") {
      if (corner) {
        const at = this.corner!;
        this.corner = undefined;
        this.options.onForm(index, removeCorner(form, at));
        this.options.onDone();
      } else this.options.onRemove(index);
    } else return false;
    event.preventDefault();
    return true;
  }

  paint(context: CanvasRenderingContext2D, { form, purpose }: ObjectShape, at: ToScreen, zoom: number): void {
    paintShape(context, form, COLORS[purpose], at, zoom, true);
    for (const { at: place, index, adds } of handlesOf(form)) {
      const [x, y] = at(...place), size = adds ? 3 : 4.5;
      context.beginPath();
      if (adds) context.arc(x, y, size, 0, Math.PI * 2);
      else context.rect(x - size, y - size, size * 2, size * 2);
      context.fillStyle = adds ? "#0d1628" : index === this.corner && form.kind === "outline" ? COLORS[purpose] : "#ffffff";
      context.fill();
      context.strokeStyle = adds ? "#ffffff" : "#0d1628";
      context.lineWidth = 1;
      context.stroke();
    }
  }
}

/** Whole pixels, or every `size` pixels. */
export const snapTo = (size: number) => ([x, y]: Place): Place => [Math.round(x / size) * size, Math.round(y / size) * size];
