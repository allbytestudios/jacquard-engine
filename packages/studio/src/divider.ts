import { element } from "./ui";

/** A bar between two panes that can be moved by dragging or with the arrow keys. Sets `--split` on `root`. */
export function createDivider(panes: HTMLElement, root: HTMLElement): HTMLElement {
  const divider = element("div", "jq-divider");
  let percent = 50;
  const move = (value: number) => {
    percent = Math.min(80, Math.max(20, value));
    root.style.setProperty("--split", `${percent}%`);
    divider.setAttribute("aria-valuenow", String(Math.round(percent)));
  };
  divider.tabIndex = 0;
  divider.setAttribute("role", "separator");
  divider.setAttribute("aria-label", "Resize code and game");
  move(percent);
  // The game's frame would take over the pointer during a drag, so the CSS makes it ignore the pointer until the end.
  divider.addEventListener("pointerdown", (event) => {
    divider.setPointerCapture(event.pointerId);
    root.classList.add("jq-dragging");
  });
  divider.addEventListener("lostpointercapture", () => root.classList.remove("jq-dragging"));
  divider.addEventListener("pointermove", (event) => {
    if (!divider.hasPointerCapture(event.pointerId)) return;
    const box = panes.getBoundingClientRect();
    const stacked = getComputedStyle(panes).flexDirection === "column";
    move(100 * (stacked ? (event.clientY - box.top) / box.height : (event.clientX - box.left) / box.width));
  });
  divider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") move(percent - 5);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") move(percent + 5);
  });
  return divider;
}
