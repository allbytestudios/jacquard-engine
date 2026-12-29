import { element } from "../ui";

export interface Spot {
  left: number;
  top: number;
  bottom: number;
}

/** A small window next to something in the code. `onDismiss` is called when it is closed from the keyboard or its button. */
export function createPopup(onDismiss: () => void) {
  const node = element("div", "jq-explain");
  node.setAttribute("role", "dialog");
  node.tabIndex = -1;
  node.popover = "manual"; // drawn above everything else, wherever the studio is embedded

  const close = () => {
    if (node.matches(":popover-open")) node.hidePopover();
  };
  const dismiss = () => {
    close();
    onDismiss();
  };
  node.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    dismiss();
  });
  // Clicks elsewhere close it. Clicks in the game's frame only show up as the window losing the focus.
  const onPointerDown = (event: PointerEvent) => {
    if (!event.composedPath().includes(node)) close();
  };
  document.addEventListener("pointerdown", onPointerDown, { capture: true });
  window.addEventListener("blur", close);
  window.addEventListener("resize", close);

  return {
    node, close, dismiss,
    /** Shows it under `at`, or above it when there is more room there. It never covers `at`, but scrolls if it must. */
    showAt(at: Spot): void {
      close();
      node.style.maxHeight = "";
      node.showPopover();
      const { width, height } = node.getBoundingClientRect();
      const above = at.top - 6 - 8;
      const below = innerHeight - 8 - (at.bottom + 6);
      const under = height <= below || below >= above;
      const room = Math.max(under ? below : above, 80);
      node.style.maxHeight = `${room}px`;
      node.style.left = `${Math.max(8, Math.min(at.left, innerWidth - width - 8))}px`;
      // Held at the side nearest to the word, because its buttons can still grow a little while they load.
      node.style.top = under ? `${at.bottom + 6}px` : "auto";
      node.style.bottom = under ? "auto" : `${innerHeight - at.top + 6}px`;
      node.focus();
    },
    destroy(): void {
      node.remove();
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      window.removeEventListener("blur", close);
      window.removeEventListener("resize", close);
    },
  };
}
