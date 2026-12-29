// How a game ends.
import type { Board, Mark } from "../types";
import { isBoardFull, isCellEmpty } from "./board";

/** Finds three matching marks in a row, column or diagonal. Returns their cells, smallest first, or null. */
export function getWinningLine(board: Board): number[] | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6], // diagonals
  ];
  for (const line of lines) {
    const [a, b, c] = line as [number, number, number];
    if (!isCellEmpty(board, a) && board[a] === board[b] && board[a] === board[c]) return line;
  }
  return null;
}

/** Returns the winner's mark, or null if nobody has won. */
export function getWinner(board: Board): Mark | null {
  const line = getWinningLine(board);
  return line ? board[line[0]!]! : null;
}

/** The game is over when somebody has won or the board is full. */
export function isGameOver(board: Board): boolean {
  return getWinner(board) !== null || isBoardFull(board);
}
