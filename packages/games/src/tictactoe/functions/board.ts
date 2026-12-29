// The board: making it, reading it and marking it.
import type { Board, Cell, Mark } from "../types";

/** Makes a new board: nine empty (null) cells. */
export function createBoard(): Board {
  return Array<Cell>(9).fill(null);
}

/** Is this cell free? */
export function isCellEmpty(board: Board, cell: number): boolean {
  return board[cell] === null;
}

/** Returns a new board with the mark added to the cell. The board passed in must not change. */
export function placeMark(board: Board, cell: number, mark: Mark): Board {
  const next = [...board];
  next[cell] = mark;
  return next;
}

/** Are all nine cells taken? */
export function isBoardFull(board: Board): boolean {
  for (let cell = 0; cell < 9; cell++) {
    if (isCellEmpty(board, cell)) return false;
  }
  return true;
}
