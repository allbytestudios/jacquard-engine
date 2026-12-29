// Each game's code as text, for the studio. Apart from the games themselves, because `?raw` imports need Vite.
import assets from "./tictactoe/engine/assets.ts?raw";
import scene from "./tictactoe/engine/scene.ts?raw";
import board from "./tictactoe/functions/board.ts?raw";
import display from "./tictactoe/functions/display.ts?raw";
import turn from "./tictactoe/functions/turn.ts?raw";
import winning from "./tictactoe/functions/winning.ts?raw";
import types from "./tictactoe/types.ts?raw";

export interface SourceFile {
  /** Folders and name, such as "functions/board.ts". */
  path: string;
  source: string;
  /** Other files belong to the engine: they can be read but not changed. */
  editable: boolean;
}

export const gameSources: Record<string, { title: string; description: string; files: SourceFile[] }> = {
  "tic-tac-toe": {
    title: "Tic-tac-toe",
    description: "Two players take turns. Get three in a row to win.",
    files: [
      { path: "functions/board.ts", source: board, editable: true },
      { path: "functions/winning.ts", source: winning, editable: true },
      { path: "functions/turn.ts", source: turn, editable: true },
      { path: "functions/display.ts", source: display, editable: true },
      { path: "engine/scene.ts", source: scene, editable: false },
      { path: "engine/assets.ts", source: assets, editable: false },
      { path: "types.ts", source: types, editable: false },
    ],
  },
};
