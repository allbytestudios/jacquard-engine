import { indentWithTab } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { setDiagnostics } from "@codemirror/lint";
import { EditorState, Prec } from "@codemirror/state";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView, keymap } from "@codemirror/view";
import { basicSetup } from "codemirror";
import { BookOpen, CircleQuestionMark, X } from "lucide";
import { compile } from "../compile";
import { createPopup, type Spot } from "../guide/popup";
import { nameTools } from "../name-tools";
import { button, element } from "../ui";
import { explainAll, explainAt, type Explained } from "./explain";
import { rich } from "./rich";

export interface CodeBoxOptions {
  code: string;
  /** Says what the code is, for screen readers. */
  label: string;
  /** Only for reading. "Explain this" works there too. */
  readOnly?: boolean;
  /** Leaves out the buttons under the code, for a page that has its own. */
  bare?: boolean;
  /** The code was edited. */
  onChange?(code: string): void;
  /** Someone pressed Ctrl+Enter. */
  onRun?(): void;
  /** Whether `onTopic` can open this topic. Decides if a card has "Open the lesson". */
  hasLesson?(topicId: string): boolean;
  onTopic?(topicId: string): void;
}

export interface CodeBox {
  readonly node: HTMLElement;
  /** The code as it is now. Setting it can be undone with Ctrl+Z. */
  code: string;
  /** Underlines a line, such as the one a program stopped at. The next edit removes it. */
  showProblem(problem?: { line?: number; message: string }): void;
  /** Explains what the cursor is on. */
  explain(): void;
  /** Lists everything used in the program. */
  guide(): void;
  focus(): void;
  destroy(): void;
}

/** How long after the last key press mistakes are looked for. */
const PAUSE_MS = 600;

/**
 * The studio's editor for one short program: colours, line numbers, brackets that close themselves, a red underline
 * where the code can't be read, and explanations of every word and sign (right-click, F1 or the buttons).
 */
export function mountCodeBox(parent: HTMLElement, options: CodeBoxOptions): CodeBox {
  const { label, readOnly = false } = options;
  const popup = createPopup(() => view.focus());
  const holder = element("div", "jq-box-code");
  const tools = element("div", "jq-box-tools",
    button({ icon: CircleQuestionMark, label: "What's this?", hint: "Explain what the cursor is on (F1, or right-click it)", onClick: explainCursor }),
    button({ icon: BookOpen, label: "Guide", hint: "Everything used in this program, explained", onClick: showGuide }));
  const node = element("div", "jq-box wa-dark", holder, ...(options.bare ? [] : [tools]), popup.node);

  let timer: ReturnType<typeof setTimeout> | undefined;
  const showProblem = (problem?: { line?: number; message: string }) => {
    const { doc } = view.state;
    let line = doc.line(Math.min(problem?.line ?? 1, doc.lines));
    while (!line.text.trim() && line.number > 1) line = doc.line(line.number - 1);
    view.dispatch(setDiagnostics(view.state, problem
      ? [{ from: line.from + line.text.search(/\S|$/), to: line.to, severity: "error", message: problem.message }]
      : []));
  };
  const check = () => {
    const result = compile(view.state.doc.toString());
    showProblem("error" in result
      ? { ...(result.line && { line: result.line }), message: `The code can't be read here: ${result.error}. The mistake may also be just before this.` }
      : undefined);
  };

  const view = new EditorView({
    parent: holder,
    state: EditorState.create({
      doc: options.code,
      extensions: [
        Prec.highest(keymap.of([
          { key: "F1", run: () => (explainCursor(), true) },
          { key: "Mod-Enter", run: () => (options.onRun?.(), options.onRun !== undefined) },
        ])),
        nameTools({
          path: "program.ts",
          files: () => [{ path: "program.ts", source: view.state.doc.toString() }],
          goTo({ from, to }) {
            view.dispatch({ selection: { anchor: from, head: to }, scrollIntoView: true });
            view.focus();
          },
        }),
        readOnly
          ? EditorState.readOnly.of(true)
          : [
              keymap.of([indentWithTab]),
              EditorView.updateListener.of((update) => {
                if (!update.docChanged) return;
                clearTimeout(timer);
                timer = setTimeout(check, PAUSE_MS);
                options.onChange?.(update.state.doc.toString());
              }),
            ],
        basicSetup,
        javascript({ typescript: true }),
        oneDark,
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({ "aria-label": label }),
        EditorView.domEventHandlers({
          contextmenu(event) {
            const { main } = view.state.selection;
            const near = view.posAtCoords({ x: event.clientX, y: event.clientY });
            if (near === null) return false;
            // The nearest gap between two characters may be on either side of the one that was clicked.
            const gap = view.coordsAtPos(near, 1);
            const at = gap && event.clientX < gap.left && near > 0 ? near - 1 : near;
            // On selected text, the browser's own menu opens, for copying and pasting.
            if (main.from <= at && at < main.to) return false;
            const found = explainAt(view.state.doc.toString(), at);
            if (!found) return false;
            show(found);
            return true;
          },
        }),
      ],
    }),
  });

  function spot(at: number): Spot {
    const box = holder.getBoundingClientRect();
    const place = view.coordsAtPos(at);
    return place && place.bottom > 0 && place.top < innerHeight ? place : { left: box.left + 40, top: box.top, bottom: box.top };
  }

  function explainCursor(): void {
    const { head } = view.state.selection.main;
    const code = view.state.doc.toString();
    const found = explainAt(code, head) ?? (head > 0 ? explainAt(code, head - 1) : undefined);
    if (found) return show(found);
    popup.node.setAttribute("aria-label", "Nothing to explain here");
    popup.node.replaceChildren(header("What's this?"),
      element("p", "", "Click a word or sign in the code first, then press this button or F1. Or right-click it."));
    popup.showAt(spot(head));
  }

  function header(title: string): HTMLElement {
    return element("header", "", element("h2", "", title), button({ icon: X, label: "Close", hint: "Close (Esc)", iconOnly: true, onClick: popup.dismiss }));
  }

  function show({ title, what, example, topic, from }: Explained, back = false): void {
    const actions: HTMLElement[] = [];
    if (topic && options.onTopic && options.hasLesson?.(topic)) {
      actions.push(button({ icon: BookOpen, label: "Open the lesson", variant: "brand", onClick: () => { popup.close(); options.onTopic!(topic); } }));
    }
    if (back) actions.push(button({ icon: BookOpen, label: "Back to the list", onClick: showGuide }));
    popup.node.setAttribute("aria-label", `About ${title}`);
    popup.node.replaceChildren(
      header(title),
      element("p", "", ...rich(what)),
      ...(example ? [element("h3", "", "For example"), element("pre", "", example)] : []),
      ...(actions.length > 0 ? [element("div", "jq-actions", ...actions)] : []),
    );
    popup.showAt(spot(from));
  }

  function showGuide(): void {
    const list = element("ul", "jq-box-list");
    for (const item of explainAll(view.state.doc.toString())) {
      const link = element("button", "jq-link", item.title);
      link.type = "button";
      link.addEventListener("click", () => show(item, true));
      list.append(element("li", "", link));
    }
    popup.node.setAttribute("aria-label", "Everything in this program");
    popup.node.replaceChildren(header("In this program"), list.childElementCount > 0 ? list : element("p", "", "There is no code yet."));
    popup.showAt((options.bare ? holder : tools).getBoundingClientRect());
  }

  parent.append(node);
  return {
    node,
    get code() {
      return view.state.doc.toString();
    },
    set code(text: string) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } });
    },
    showProblem,
    explain: explainCursor,
    guide: showGuide,
    focus: () => view.focus(),
    destroy() {
      clearTimeout(timer);
      popup.destroy();
      view.destroy();
      node.remove();
    },
  };
}
