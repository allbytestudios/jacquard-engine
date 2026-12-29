import { before, course, lessons, type Lesson, type Topic } from "@jacquard-engine/lessons";
import {
  BookOpen, ChevronDown, ChevronsDownUp, ChevronsUpDown, CircleCheck, CircleQuestionMark, FileCode, FolderOpen, Lightbulb, Lock, PanelLeft, Play, RotateCcw, Save, Square, X,
} from "lucide";
import { button, clearedSign, element, icon } from "../ui";
import { addBlocks, addTask, type Cell, type CellHost } from "./cells";
import type { LessonProgress, StepName } from "./progress";

export interface NotebookOptions {
  /** Whose progress and programs to show and keep. */
  progress: LessonProgress;
  /** The first breadcrumb, which leaves the lessons. */
  home: { label: string; onClick(): void };
  /** The step to open the lesson at. Otherwise the first that isn't done. */
  step?: StepName | undefined;
  /** Another lesson is in front now, so that the page can change its address and title. */
  onShow?(topicId: string): void;
}

export interface Notebook {
  /** Opens a lesson in a tab, or goes to its tab. */
  open(topicId: string, step?: StepName): void;
  destroy(): void;
}

/** A lesson in its own tab. */
interface Page {
  lesson: Lesson;
  node: HTMLElement;
  cells: Map<HTMLElement, Cell>;
  selected?: Cell | undefined;
  /** Shows what is cleared. */
  update(): void;
  /** Folds what is cleared and stands before this cell. */
  foldBefore(cell: Cell): void;
  foldAll(open: boolean): void;
  goTo(step?: StepName): void;
  destroy(): void;
}

const STEPS: Record<StepName, string> = { explain: "Explain", examples: "Examples", use: "Use it", test: "Final test" };
const STEP_NAMES = Object.keys(STEPS) as StepName[];
/** Whether cleared sections fold by themselves. Kept for this browser. */
const FOLD_KEY = "jacquard:fold-cleared";
/** How long after the last key press programs are saved. */
const PAUSE_MS = 500;

/** A part of a lesson under a heading. */
interface Section {
  node: HTMLElement;
  body: HTMLElement;
  heading: HTMLElement;
  show(open: boolean): void;
  cleared?: (() => boolean) | undefined;
  /** It has folded by itself, or the learner opened it on purpose. Either way it doesn't fold by itself again. */
  settled: boolean;
}

/** A topic as a file name: "Lists of lists" is lists-of-lists.ts. */
export const fileName = ({ title }: Topic) => `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.ts`;

const allTopics = course.flatMap(({ topics }) => topics);
const topicOf = (id: string) => [...before, ...allTopics].find((topic) => topic.id === id);
const groupOf = (id: string) => course.find(({ topics }) => topics.some((topic) => topic.id === id))!;

/**
 * Lessons as notebooks, like Jupyter: breadcrumbs and a toolbar on top, the group's topics as files on the left, and an
 * open lesson in each tab, made of cells under headings that fold. Unlike in Jupyter, each program stands on its own:
 * cells don't share variables. It fills `parent`, which needs a height.
 */
export function mountNotebook(parent: HTMLElement, lessonId: string, { progress, home, step, onShow }: NotebookOptions): Notebook {
  const pages = new Map<string, Page>();
  const unsaved = new Map<string, { lesson: Lesson; id: string; code: string | undefined }>();
  let current!: Page;
  let running: AbortController | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const frames = element("div");
  const status = element("span", "jq-quiet");
  status.setAttribute("role", "status");
  const crumbs = element("nav", "jq-crumbs");
  crumbs.setAttribute("aria-label", "Breadcrumbs");
  const folder = element("p", "jq-folder");
  const files = element("ul", "jq-files");
  const tabs = element("div", "jq-notebook-tabs");
  const main = element("main");

  function save(): void {
    clearTimeout(timer);
    for (const { lesson, id, code } of unsaved.values()) progress.saveCode(lesson, id, code);
    unsaved.clear();
    status.textContent = "Saved in this browser";
  }

  function select(cell: Cell | undefined): void {
    if (cell === current.selected) return;
    current.selected?.node.removeAttribute("data-selected");
    current.selected = cell;
    cell?.node.setAttribute("data-selected", "");
    showTools();
  }

  function showTools(): void {
    const { selected } = current;
    tools.run.disabled = running !== undefined;
    tools.stop.disabled = running === undefined;
    tools.reset.disabled = !selected?.reset || running !== undefined;
    tools.hint.disabled = !selected?.hint;
    tools.explain.disabled = tools.guide.disabled = !selected?.box;
  }

  /** Runs a cell. Text has nothing to run, so there it goes on to the next cell, as in Jupyter. */
  async function run(cell = current.selected, goOn = false): Promise<void> {
    if (running) return;
    const page = current;
    let done = true;
    if (cell?.run) {
      select(cell);
      foldBefore(cell);
      running = new AbortController();
      showTools();
      try {
        done = await cell.run(running.signal);
      } finally {
        running = undefined;
        showTools();
      }
    }
    if (page === current && done && (goOn || !cell?.run)) selectNext(cell);
  }

  /** Someone started on this cell, so what is cleared above it can fold. */
  function foldBefore(cell: Cell): void {
    if (autoFold.checked) current.foldBefore(cell);
  }

  function selectNext(from: Cell | undefined): void {
    const all = [...current.node.querySelectorAll<HTMLElement>(".jq-cell")].filter((node) => node.offsetParent !== null);
    const next = all[from ? all.indexOf(from.node) + 1 : 0];
    if (!next) return;
    const cell = current.cells.get(next)!;
    select(cell);
    next.scrollIntoView({ block: "nearest" });
    // The focus follows, or the keyboard would go on typing in the old cell.
    if (cell.focus) cell.focus();
    else next.focus({ preventScroll: true });
  }

  const tools = {
    save: button({ icon: Save, label: "Save", hint: "Save (Ctrl+S). It also saves by itself", iconOnly: true, onClick: save }),
    run: button({ icon: Play, label: "Run", hint: "Run the selected cell (Ctrl+Enter), or run it and go on (Shift+Enter)", iconOnly: true, onClick: () => void run() }),
    stop: button({ icon: Square, label: "Stop", hint: "Stop the running program", iconOnly: true, onClick: () => running?.abort() }),
    reset: button({ icon: RotateCcw, label: "Start again", hint: "Go back to the original program in this cell", iconOnly: true, onClick: () => current.selected?.reset?.() }),
    hint: button({ icon: Lightbulb, label: "Hint", onClick: () => current.selected?.hint?.() }),
    foldAll: button({ icon: ChevronsDownUp, label: "Collapse all", hint: "Collapse all sections", iconOnly: true, onClick: () => current.foldAll(false) }),
    openAll: button({ icon: ChevronsUpDown, label: "Expand all", hint: "Expand all sections", iconOnly: true, onClick: () => current.foldAll(true) }),
    explain: button({ icon: CircleQuestionMark, label: "What's this?", hint: "Explain what the cursor is on (F1, or right-click it)", onClick: () => current.selected?.box?.explain() }),
    guide: button({ icon: BookOpen, label: "Guide", hint: "Everything used in this program, explained", onClick: () => current.selected?.box?.guide() }),
  };

  const autoFold = element("input");
  autoFold.type = "checkbox";
  autoFold.checked = remembered() !== "off";
  autoFold.addEventListener("change", () => {
    try {
      localStorage.setItem(FOLD_KEY, autoFold.checked ? "on" : "off");
    } catch {
      // Not remembered next time.
    }
  });
  const autoFoldLabel = element("label", "jq-auto-fold", autoFold, "Auto-hide cleared");
  autoFoldLabel.title = "Fold a cleared section when you start on the next one";

  /** A lesson that isn't open yet shows what it is about, and what opens it. */
  function createLockedPage(lesson: Lesson, milestone: string): Page {
    const node = element("div", "jq-scroller", element("div", "jq-page",
      element("h1", "", lesson.title), element("p", "", lesson.goal),
      element("p", "", icon(Lock), ` This opens when you complete ${milestone}.`)));
    return { lesson, node, cells: new Map(), update() {}, foldBefore() {}, foldAll() {}, goTo() {}, destroy: () => node.remove() };
  }

  function createPage(lesson: Lesson): Page {
    const milestone = progress.lockedBy(groupOf(lesson.id).id);
    if (milestone) return createLockedPage(lesson, milestone.title);
    const cells: Page["cells"] = new Map();
    let runs = 0;
    const content = element("div", "jq-page");
    const node = element("div", "jq-scroller", content);
    let completed = progress.status(lesson.id) === "completed";
    const finish = element("div", "jq-finish");
    finish.setAttribute("role", "status");

    const host: CellHost = {
      lesson, progress, frames,
      add(place, cell) {
        cells.set(cell.node, cell);
        cell.node.tabIndex = -1; // so that the keyboard can go on from here
        cell.node.addEventListener("pointerdown", () => select(cell), { capture: true });
        cell.node.addEventListener("focusin", () => select(cell));
        // Not on the press itself: folding then would move what is being clicked.
        for (const type of ["click", "keydown"]) cell.node.addEventListener(type, () => foldBefore(cell));
        place.append(cell.node);
        return cell;
      },
      count: () => ++runs,
      run: (cell) => void run(cell),
      edited(id, code) {
        unsaved.set(`${lesson.id}/${id}`, { lesson, id, code });
        status.textContent = "Not saved yet";
        clearTimeout(timer);
        timer = setTimeout(save, PAUSE_MS);
      },
      answered() {
        const now = progress.status(lesson.id) === "completed";
        if (now && !completed) showNext(true);
        completed = now;
        showProgress();
      },
      titleOf: (id) => topicOf(id)?.title ?? id,
      hasLesson: (id) => id !== lesson.id && lessons[id] !== undefined,
      openTopic: (id) => open(id),
    };

    /** The lesson is completed: the next one opens in a tab behind this one, so that nobody is pulled away from reading. */
    function showNext(openTab: boolean): void {
      const next = allTopics[allTopics.findIndex(({ id }) => id === lesson.id) + 1];
      finish.replaceChildren(clearedSign(), element("strong", "", ` ${lesson.title} is completed. `));
      if (!next) return;
      const milestone = progress.lockedBy(groupOf(next.id).id);
      if (milestone) return finish.append(`Next comes ${next.title}. It opens when you complete ${milestone.title}.`);
      if (!lessons[next.id]) return finish.append(`Next comes ${next.title}, which isn't written yet.`);
      if (openTab) addPage(next.id);
      const go = element("button", "jq-link", `Go on to ${next.title}`);
      go.type = "button";
      go.addEventListener("click", () => open(next.id));
      finish.append(go);
    }

    const sections: Section[] = [];

    /** A heading with a triangle that folds everything under it. Once `cleared`, it has the green sign. */
    function section(place: HTMLElement, level: 1 | 2 | 3, title: string, { folded = false, cleared }: { folded?: boolean; cleared?: () => boolean } = {}): HTMLElement {
      const toggle = element("button", "jq-fold", icon(ChevronDown), element("span", "", title));
      toggle.type = "button";
      const body = element("div", "jq-fold-body");
      const show = (isOpen: boolean) => {
        toggle.setAttribute("aria-expanded", String(isOpen));
        body.hidden = !isOpen;
        const { selected } = page;
        if (!isOpen && selected && body.contains(selected.node)) select(undefined); // or Run would run what can't be seen
      };
      const heading = element(`h${level}`, "", toggle);
      const node = element("section", "", heading, body);
      const part: Section = { node, body, heading, show, cleared, settled: false };
      toggle.addEventListener("click", () => {
        part.settled = true;
        show(Boolean(body.hidden));
      });
      place.append(node);
      sections.push(part);
      if (folded) toggle.setAttribute("aria-expanded", "false");
      else toggle.setAttribute("aria-expanded", "true");
      body.hidden = folded;
      return body;
    }

    const top = section(content, 1, lesson.title);
    addBlocks(host, top, [{ kind: "text", text: lesson.goal }]);
    const steps = Object.fromEntries(STEP_NAMES.map((name) => [name, section(top, 2, STEPS[name], { cleared: () => progress.isDone(lesson, name) })])) as Record<StepName, HTMLElement>;
    addBlocks(host, steps.explain, lesson.explain);
    for (const task of lesson.examples) addTask(host, section(steps.examples, 3, task.title, { cleared: () => progress.isCleared(lesson, task) }), task);
    for (const task of lesson.use) addTask(host, section(steps.use, 3, task.title, { cleared: () => progress.isCleared(lesson, task) }), task);
    lesson.test.forEach((versions, i) => {
      const cleared = () => versions.some((task) => progress.hasPassed(lesson, task));
      const place = section(steps.test, 3, `Problem ${i + 1}`, { cleared });
      const fill = () => {
        place.replaceChildren();
        const task = progress.test(lesson)[i]!;
        addTask(host, place, { ...task, text: `**${task.title}.** ${task.text}` }, () => {
          progress.nextVersion(lesson, i);
          fill();
        });
      };
      fill();
    });
    steps.test.append(finish);
    if (completed) showNext(false);

    const { examples, practice, links } = lesson.more;
    const more = section(top, 2, "Optional Work", { folded: true });
    for (const task of [...examples, ...practice]) addTask(host, section(more, 3, task.title, { cleared: () => progress.isCleared(lesson, task) }), task);
    if (links.length > 0) {
      section(more, 3, "Elsewhere").append(element("ul", "", ...links.map(({ title, url }) => {
        const link = element("a", "", title);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
        return element("li", "", link);
      })));
    }

    const page: Page = {
      lesson, node, cells,
      update() {
        for (const { heading, cleared } of sections) {
          const now = cleared?.() ?? false;
          if (now === heading.classList.contains("jq-cleared")) continue;
          heading.classList.toggle("jq-cleared", now);
          heading.querySelector(".jq-cleared-sign")?.remove();
          if (now) heading.firstElementChild!.append(clearedSign());
        }
      },
      foldBefore(cell) {
        const before = sections.filter(({ node: part, body, cleared, settled }) => !settled && !body.hidden && cleared?.()
          && !part.contains(cell.node) && part.compareDocumentPosition(cell.node) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (before.length === 0) return;
        const top = cell.node.getBoundingClientRect().top;
        for (const part of before) {
          part.settled = true;
          part.show(false);
        }
        node.scrollTop += cell.node.getBoundingClientRect().top - top; // what the learner works on stays where it was
      },
      foldAll(isOpen) {
        for (const part of sections.slice(1)) { // all but the lesson's own title
          part.settled = true;
          part.show(isOpen);
        }
        node.scrollTop = 0;
      },
      goTo(name = progress.nextStep(lesson)) {
        const place = name && name !== "explain" ? steps[name] : top;
        const wanted = sections.find(({ body }) => body === place)!;
        wanted.show(true);
        const cell = cells.get(place.querySelector<HTMLElement>(".jq-cell-code")!)!;
        if (place !== top) foldBefore(cell);
        select(cell);
        if (place !== top) wanted.heading.scrollIntoView();
      },
      destroy() {
        for (const { box } of cells.values()) box?.destroy();
        node.remove();
      },
    };
    return page;
  }

  function addPage(id: string): Page {
    let page = pages.get(id);
    if (!page) {
      page = createPage(lessons[id]!);
      page.node.hidden = true;
      pages.set(id, page);
      main.append(page.node);
      page.update();
    }
    showTabs();
    return page;
  }

  function open(id: string, at?: StepName): void {
    if (narrow) side.hidden = true;
    if (!lessons[id]) throw new Error(`No lesson for "${id}"`);
    const isNew = !pages.has(id);
    const page = addPage(id);
    if (page !== current) {
      if (current) current.node.hidden = true;
      page.node.hidden = false;
      current = page;
      onShow?.(id);
    }
    if (isNew || at || !page.selected) page.goTo(at);
    showProgress();
    showTools();
  }

  function close(id: string): void {
    const ids = [...pages.keys()];
    if (ids.length === 1) return;
    save();
    if (pages.get(id) === current) {
      running?.abort();
      const at = ids.indexOf(id);
      open(ids[at + 1] ?? ids[at - 1]!);
    }
    pages.get(id)!.destroy();
    pages.delete(id);
    showTabs();
    tabs.querySelector<HTMLElement>("[aria-current]")?.focus();
  }

  function showTabs(): void {
    tabs.replaceChildren(...[...pages.values()].map((page) => {
      const { id, title } = page.lesson;
      const tab = element("button", "jq-file-tab", icon(FileCode), fileName({ id, title }));
      tab.type = "button";
      if (page === current) tab.setAttribute("aria-current", "page");
      tab.addEventListener("click", () => open(id));
      if (pages.size === 1) return element("div", "", tab);
      return element("div", "", tab, button({ icon: X, label: `Close ${title}`, iconOnly: true, onClick: () => close(id) }));
    }));
  }

  function showProgress(): void {
    current.update();
    showTabs();
    const { lesson } = current;
    const group = groupOf(lesson.id);
    const back = element("button", "jq-link", home.label);
    back.type = "button";
    back.addEventListener("click", () => {
      save();
      home.onClick();
    });
    const here = element("span", "", lesson.title);
    here.setAttribute("aria-current", "page");
    crumbs.replaceChildren(back, " / ", element("span", "", `${group.id} ${group.title}`), " / ", here);
    folder.replaceChildren(icon(FolderOpen), element("span", "", `${group.id} ${group.title}`), element("small", "", `${progress.groupPercent(group.id)}%`));
    files.replaceChildren(...group.topics.map((topic) => {
      const ready = lessons[topic.id] !== undefined;
      const state = progress.status(topic.id);
      const item = element("button", "jq-file", icon(FileCode), element("span", "", fileName(topic)),
        ...(state === "completed" ? [icon(CircleCheck, state)] : []), element("small", "", ready ? `${progress.percent(topic.id)}%` : "soon"));
      item.type = "button";
      item.disabled = !ready;
      item.title = ready ? `${topic.title}: ${state}` : `${topic.title}: not written yet`;
      if (topic.id === lesson.id) item.setAttribute("aria-current", "page");
      item.addEventListener("click", () => open(topic.id));
      return element("li", "", item);
    }));
  }

  const side = element("nav", "jq-notebook-side", folder, files);
  side.setAttribute("aria-label", "Lessons in this group");
  // On a narrow screen the files lie over the lesson, so there they start out hidden.
  let narrow: boolean | undefined;
  const fit = () => {
    const now = root.clientWidth < 700;
    if (now === narrow) return;
    narrow = now;
    side.hidden = now;
    root.toggleAttribute("data-narrow", now);
  };
  const sizes = new ResizeObserver(fit);
  const bar = element("div", "jq-notebook-bar",
    button({ icon: PanelLeft, label: "Files", hint: "Show or hide the files", iconOnly: true, onClick: () => (side.hidden = !side.hidden) }),
    element("i"), tools.save, tools.run, tools.stop, tools.reset, element("i"), autoFoldLabel, tools.foldAll, tools.openAll, element("i"), tools.hint, tools.explain, tools.guide, status);
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", "Notebook");
  const root = element("div", "jq-notebook wa-dark", crumbs,
    element("div", "jq-notebook-main", side, element("div", "jq-notebook-work", tabs, bar, main)), frames);

  root.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      save();
    } else if (event.key === "Enter" && event.shiftKey && current.selected?.node.contains(event.target as Node)) {
      event.preventDefault();
      event.stopPropagation();
      void run(current.selected, true);
    }
  }, { capture: true });
  const onLeave = () => void (unsaved.size > 0 && save());
  addEventListener("pagehide", onLeave);

  parent.append(root);
  fit(); // before a lesson opens, because it scrolls to its step at once
  sizes.observe(root);
  open(lessonId, step);

  return {
    open,
    destroy() {
      onLeave();
      clearTimeout(timer);
      running?.abort();
      removeEventListener("pagehide", onLeave);
      sizes.disconnect();
      for (const page of pages.values()) page.destroy();
      root.remove();
    },
  };
}

function remembered(): string | null {
  try {
    return localStorage.getItem(FOLD_KEY);
  } catch {
    return null; // the browser blocks storage
  }
}
