import type { GameGuide } from "@jacquard-engine/games/guides";
import { BookOpen, Code, X } from "lucide";
import { button, element } from "../ui";
import type { Topic } from "./explain";
import type { Page } from "./panel";
import { richText } from "./text";

interface CardOptions {
  guide: GameGuide;
  /** Opens the guide at a page. */
  onMore(page: Page): void;
  onShowCode(topic: Topic): void;
  /** The card was closed from the keyboard or with its button. */
  onDismiss(): void;
}

/** A short explanation shown next to a word in the code. */
export function createCard({ guide, onMore, onShowCode, onDismiss }: CardOptions) {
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
  const more = (page: Page) => {
    close();
    onMore(page);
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

  /** Shows the card under `at`, or above it when there is no room. */
  function show(topic: Topic, word: string | undefined, at: { left: number; top: number; bottom: number }): void {
    const { name, kind, path, what, when, exact } = topic;
    const page: Page = kind === "function" ? { kind, id: name } : { kind: "file", path, ...(kind !== "file" && { part: name }) };
    const rich = (text: string) => element("p", "", ...richText(text, guide, more, name));
    const around: (Node | string)[] = word
      ? [element("code", "", word), " has no explanation of its own yet, but it is part of this:"]
      : ["This line is part of:"];
    node.setAttribute("aria-label", `About ${name}`);
    node.replaceChildren(
      ...(exact ? [] : [element("p", "jq-note", ...around)]),
      element("header", "", element("h2", "", name), element("span", "jq-badge", kind),
        button({ icon: X, label: "Close", hint: "Close (Esc)", iconOnly: true, onClick: dismiss })),
      rich(what),
      ...(when ? [element("h3", "", "When the game uses it"), rich(when)] : []),
      element("div", "jq-actions",
        button({ icon: BookOpen, label: "Tell me more", variant: "brand", onClick: () => more(page) }),
        button({ icon: Code, label: "Show the code", onClick: () => { close(); onShowCode(topic); } })),
    );
    close();
    node.showPopover();
    const { width, height } = node.getBoundingClientRect();
    const below = at.bottom + 6;
    const top = below + height <= innerHeight - 8 ? below : at.top - 6 - height;
    node.style.left = `${Math.max(8, Math.min(at.left, innerWidth - width - 8))}px`;
    node.style.top = `${Math.max(8, Math.min(top, innerHeight - height - 8))}px`;
    node.focus();
  }

  return {
    node, show, close,
    destroy() {
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      window.removeEventListener("blur", close);
      window.removeEventListener("resize", close);
    },
  };
}
