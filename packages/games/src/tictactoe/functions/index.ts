// The finished versions of the functions a learner writes.
import type * as all from "./index";

export * from "./board";
export * from "./display";
export * from "./turn";
export * from "./winning";

/** The functions in the order they are taught. Each one uses only earlier ones. */
export const functionIds = [
  "createBoard", "isCellEmpty", "placeMark", "nextPlayer", "isBoardFull", "getWinningLine",
  "getWinner", "isGameOver", "cellAtPoint", "playTurn", "statusMessage", "soundForTurn",
] as const satisfies (keyof typeof all)[];
