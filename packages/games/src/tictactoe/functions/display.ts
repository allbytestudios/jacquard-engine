// What the player clicks, reads and hears.
import type { Board, GameState, SoundName } from "../types";
import { isBoardFull } from "./board";
import { getWinner } from "./winning";

/**
 * Which cell is at this point? The board is a square, `boardSize` wide, and (0, 0) is its top-left corner.
 * Returns -1 when the point is outside the board.
 */
export function cellAtPoint(x: number, y: number, boardSize: number): number {
  if (x < 0 || y < 0 || x >= boardSize || y >= boardSize) return -1;
  const column = Math.floor((x / boardSize) * 3);
  const row = Math.floor((y / boardSize) * 3);
  return row * 3 + column;
}

/** The message above the board: "X wins!", "O wins!", "Draw!", "X's turn" or "O's turn". */
export function statusMessage(state: GameState): string {
  const winner = getWinner(state.board);
  if (winner) return `${winner} wins!`;
  if (isBoardFull(state.board)) return "Draw!";
  return `${state.player}'s turn`;
}

/** Picks the sound for a turn. `allowed` is false when the move was not allowed; `board` is the board afterwards. */
export function soundForTurn(board: Board, allowed: boolean): SoundName {
  if (!allowed) return "invalid";
  if (getWinner(board)) return "win";
  if (isBoardFull(board)) return "draw";
  return "place";
}
