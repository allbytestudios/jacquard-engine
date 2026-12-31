// An object, enlarged, with its shapes to drag.
import { around, visiblePart, type ObjectShape } from "./objects";
import { COLORS, paintShape } from "./paint-shapes";
import { boundsOf, isInside, type Bounds, type Place } from "./shapes";
import { ShapeTool, snapTo, type ShapeToolOptions } from "./shape-tool";
import { Stage, type Drag, type OpenPicture, type ToScreen } from "./stage";

export interface ObjectLook {
  pictures: readonly OpenPicture[];
  shapes: readonly ObjectShape[];
  chosen: number | undefined;
}

export interface ShapeViewOptions extends Omit<ShapeToolOptions, "snap"> {
  onChoose(shape: number | undefined): void;
}

export class ShapeView extends Stage {
  private look: ObjectLook | undefined;
  private readonly tool: ShapeTool;

  constructor(private readonly options: ShapeViewOptions) {
    super("The shapes over the picture. Move the chosen one with the arrow keys, and remove it with Delete.", options.onDone);
    this.tool = new ShapeTool({ ...options, snap: snapTo(1) });
  }

  show(look: ObjectLook): void {
    if (look.chosen !== this.look?.chosen) this.tool.forgetCorner();
    this.look = look;
    this.draw();
  }

  protected bounds(): Bounds | undefined {
    if (!this.look) return undefined;
    const { pictures, shapes } = this.look;
    const visible = visiblePart(pictures.map((one) => ({ ...one, pixels: one.picture.pixels })));
    return around([{ left: 0, top: 0, right: 0, bottom: 0 }, ...shapes.map(({ form }) => boundsOf(form)), ...(visible ? [visible] : [])]);
  }

  protected paint(context: CanvasRenderingContext2D, at: ToScreen, zoom: number): void {
    const { pictures, shapes, chosen } = this.look!;
    for (const picture of pictures) this.paintPicture(context, picture, at, zoom);
    // The floor and the middle: where the object stands in a room.
    const [feetX, feetY] = at(0, 0);
    context.fillStyle = "#ff6b6b88";
    context.fillRect(0, Math.round(feetY), this.canvas.clientWidth, 1);
    context.fillRect(Math.round(feetX), feetY - 6, 1, 13);
    for (const [i, { form, purpose }] of shapes.entries()) if (i !== chosen) paintShape(context, form, COLORS[purpose], at, zoom);
    const shape = chosen === undefined ? undefined : shapes[chosen];
    if (shape) this.tool.paint(context, shape, at, zoom);
  }

  protected press(place: Place, zoom: number): Drag | undefined {
    const { shapes, chosen } = this.look!;
    if (chosen !== undefined && shapes[chosen]) {
      const drag = this.tool.dragHandle(chosen, shapes[chosen].form, place, zoom);
      if (drag) return drag;
    }
    // The chosen shape first, then the others from front to back.
    const under = [...(chosen === undefined ? [] : [chosen]), ...shapes.map((_, i) => i).reverse()].find((i) => shapes[i] && isInside(shapes[i].form, place));
    if (under === undefined) return undefined;
    if (under !== chosen) this.options.onChoose(under);
    return this.tool.dragShape(under, shapes[under]!.form, place);
  }

  protected clickNothing(): void {
    this.options.onChoose(undefined);
  }

  protected key(event: KeyboardEvent): void {
    const chosen = this.look?.chosen;
    if (chosen === undefined || event.ctrlKey || event.metaKey || event.altKey) return;
    this.tool.key(event, chosen, this.look!.shapes[chosen]!.form);
  }
}
