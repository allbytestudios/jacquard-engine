import { Emitter } from "./events";

export interface Point {
  x: number;
  y: number;
}

/** Mouse and touch input on one element, reported in the game's own coordinates. */
export class PointerInput extends Emitter<{ tap: Point }> {
  private readonly onClick = (event: MouseEvent) => {
    const box = this.element.getBoundingClientRect();
    this.emit("tap", {
      x: ((event.clientX - box.left) / box.width) * this.width,
      y: ((event.clientY - box.top) / box.height) * this.height,
    });
  };

  constructor(
    private readonly element: HTMLElement,
    private readonly width: number,
    private readonly height: number,
  ) {
    super();
    // `click` covers mouse and touch, ignores scrolling, and lets the browser start audio.
    element.addEventListener("click", this.onClick);
  }

  destroy(): void {
    this.element.removeEventListener("click", this.onClick);
    this.clear();
  }
}
