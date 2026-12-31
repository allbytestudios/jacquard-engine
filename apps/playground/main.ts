import { mountEditor } from "@jacquard-engine/editor";
import { mountGamesList, mountStudio } from "@jacquard-engine/studio";
import { mountLesson, unlockAll } from "./lesson";
import { mountRoom } from "./room";

const page = document.querySelector<HTMLElement>("#studio")!;
let shown: { destroy(): void } | undefined;

/**
 * The address says what to show: `#tic-tac-toe` opens that game, `#lesson/D2` or `#lesson/D2/use` that lesson, and no name the list of games.
 * `#room` shows a room to walk around in, and `#editor` the editor for sprite sheets and animations. `#unlock/D2` completes every milestone first, for looking at locked lessons.
 */
async function show(): Promise<void> {
  shown?.destroy();
  shown = undefined;
  const name = decodeURIComponent(location.hash.slice(1));
  if (name.startsWith("unlock/")) {
    await unlockAll();
    location.replace(`#${name.replace("unlock", "lesson")}`);
  } else if (name.startsWith("lesson/")) {
    const [, id = "", step] = name.split("/");
    shown = await mountLesson(page, id, step);
  } else if (name === "room") shown = await mountRoom(page);
  else if (name === "editor") shown = await mountEditor(page, { onExit: () => (location.hash = "") });
  else if (name) shown = mountStudio(page, { gameId: name, onExit: () => (location.hash = "") });
  else shown = mountGamesList(page, { onOpen: (id) => (location.hash = id) });
}

addEventListener("hashchange", show);
void show();
