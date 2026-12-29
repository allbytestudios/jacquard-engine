import { mountGamesList, mountStudio } from "@jacquard-engine/studio";

const page = document.querySelector<HTMLElement>("#studio")!;
let shown: { destroy(): void } | undefined;

/** The address says what to show: `#tic-tac-toe` opens that game, and no name shows the list. */
function show(): void {
  shown?.destroy();
  const gameId = decodeURIComponent(location.hash.slice(1));
  shown = gameId
    ? mountStudio(page, { gameId, onExit: () => (location.hash = "") })
    : mountGamesList(page, { onOpen: (id) => (location.hash = id) });
}

addEventListener("hashchange", show);
show();
