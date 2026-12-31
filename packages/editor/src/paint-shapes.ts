import type { Purpose } from "./objects";
import type { Form } from "./shapes";

/** One color for each purpose, in the editor and while trying a room. */
export const COLORS: Record<Purpose, string> = { solid: "#ff8a5b", area: "#4ecdc4", feet: "#ffd166" };

/** Draws a shape whose places are turned into places on the canvas by `at`. */
export function paintShape(context: CanvasRenderingContext2D, form: Form, color: string, at: (x: number, y: number) => readonly [number, number], scale: number, strong = false): void {
  context.beginPath();
  if (form.kind === "circle") context.arc(...at(form.x, form.y), form.radius * scale, 0, Math.PI * 2);
  else if (form.kind === "box") context.rect(...at(form.x - form.width / 2, form.y - form.height / 2), form.width * scale, form.height * scale);
  else if (form.kind === "capsule") {
    context.roundRect(...at(form.x - form.width / 2, form.y - form.height / 2), form.width * scale, form.height * scale, (Math.min(form.width, form.height) / 2) * scale);
  } else {
    for (const [x, y] of form.corners) context.lineTo(...at(x, y));
    context.closePath();
  }
  context.fillStyle = `${color}${strong ? "55" : "2e"}`;
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = strong ? 2 : 1;
  context.stroke();
}
