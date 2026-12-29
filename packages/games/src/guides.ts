export type { Check, FlowStep, FunctionGuide, GameGuide } from "./guide";
import type { GameGuide } from "./guide";
import * as ticTacToe from "./tictactoe/functions";
import { guide } from "./tictactoe/guide";

/** Each game's documentation and checks, with the finished functions the checks can lean on. */
export const guides: Record<string, { guide: GameGuide; finished: Record<string, unknown> }> = {
  "tic-tac-toe": { guide, finished: ticTacToe },
};
