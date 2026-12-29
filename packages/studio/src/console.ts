import { ChevronDown, ChevronUp, Trash2 } from "lucide";
import { button, element } from "./ui";

const MAX_LINES = 500;

export interface Place {
  path: string;
  line: number;
}

/** The panel at the bottom with errors and `console.log` output, and `status` in its corner. Opens by itself when there is an error. */
export function createConsole(onGoTo: (place: Place) => void, status: HTMLElement) {
  const list = element("div", "jq-console-lines");
  list.setAttribute("role", "log");
  list.setAttribute("aria-label", "Console");
  const toggle = element("div");
  const node = element("section", "jq-console", element("header", "", element("span", "", "Console"), status, toggle), list);

  function setOpen(open: boolean): void {
    list.hidden = !open;
    toggle.replaceChildren(
      button({ icon: Trash2, label: "Clear console", iconOnly: true, onClick: () => list.replaceChildren() }),
      open
        ? button({ icon: ChevronDown, label: "Hide console", iconOnly: true, onClick: () => setOpen(false) })
        : button({ icon: ChevronUp, label: "Show console", iconOnly: true, onClick: () => setOpen(true) }),
    );
  }

  function add(className: string, text: string, place?: Partial<Place>): void {
    const row = element("div", className);
    const { path, line } = place ?? {};
    if (path && line) {
      const link = element("button", "jq-link", `${path}:${line}`);
      link.addEventListener("click", () => onGoTo({ path, line }));
      row.append(link, " ");
    } else if (path) {
      row.append(`${path}: `);
    }
    row.append(text);
    list.append(row);
    while (list.childElementCount > MAX_LINES) list.firstChild!.remove();
    list.scrollTop = list.scrollHeight;
  }

  setOpen(false);
  return {
    node,
    log: (text: string) => add("jq-log", text),
    error(text: string, place?: Partial<Place>) {
      setOpen(true);
      add("jq-log jq-log-error", text, place);
    },
    clear: () => list.replaceChildren(),
  };
}
