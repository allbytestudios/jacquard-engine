import { X } from "lucide";
import { button, element } from "./ui";

/**
 * The row of open files. `onOpen` runs when another tab should be shown. Not Web Awesome's tab group: that one
 * updates itself a moment later, which goes wrong when the debugger opens files quickly.
 */
export function createTabs(onOpen: (path: string) => void) {
  const node = element("div", "jq-tabs");
  node.setAttribute("role", "tablist");
  node.setAttribute("aria-label", "Open files");
  const tabs = new Map<string, { box: HTMLElement; tab: HTMLButtonElement }>();
  let active = "";

  function close(path: string): void {
    if (tabs.size === 1) return; // there is always one file open
    const paths = [...tabs.keys()];
    const at = paths.indexOf(path);
    tabs.get(path)!.box.remove();
    tabs.delete(path);
    if (active === path) onOpen(paths[at + 1] ?? paths[at - 1]!);
  }

  return {
    node,
    show(path: string) {
      active = path;
      if (!tabs.has(path)) {
        const name = path.slice(path.lastIndexOf("/") + 1);
        const tab = element("button", "", name);
        tab.setAttribute("role", "tab");
        tab.title = path;
        tab.addEventListener("click", () => onOpen(path));
        const cross = button({ icon: X, label: `Close ${name}`, iconOnly: true, onClick: () => close(path) });
        cross.size = "xs";
        const box = element("div", "jq-tab", tab, cross);
        box.setAttribute("role", "presentation");
        tabs.set(path, { box, tab });
        node.append(box);
      }
      for (const [key, { tab }] of tabs) tab.setAttribute("aria-selected", String(key === path));
      tabs.get(path)!.box.scrollIntoView({ block: "nearest", inline: "nearest" });
    },
  };
}
