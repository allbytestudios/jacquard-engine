import { startTicTacToe, type GameFunctions, type RunningGame } from "./tictactoe";
import { functionIds } from "./tictactoe/functions";

export interface Game {
  id: string;
  functionIds: readonly string[];
  /** Starts the game inside `parent`. `functions` must have every function in `functionIds`. */
  start(parent: HTMLElement, functions: Record<string, unknown>): Promise<RunningGame>;
}

export const games: Game[] = [
  {
    id: "tic-tac-toe",
    functionIds,
    start: (parent, functions) => startTicTacToe(parent, functions as unknown as GameFunctions),
  },
];
