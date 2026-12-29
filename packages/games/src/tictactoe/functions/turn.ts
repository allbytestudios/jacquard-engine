// Taking turns.
import type { GameState, Mark } from "../types";
import { isCellEmpty, placeMark } from "./board";
import { isGameOver } from "./winning";

/** Who goes after this player? */
export function nextPlayer(player: Mark): Mark {
  return player === "X" ? "O" : "X";
}

/**
 * Plays one turn: marks the cell for the current player, then switches players.
 * If the cell is taken or the game is over, nothing changes. If this turn ends the game, the player stays the same.
 */
export function playTurn(state: GameState, cell: number): GameState {
  if (isGameOver(state.board) || !isCellEmpty(state.board, cell)) return state;
  const board = placeMark(state.board, cell, state.player);
  return { board, player: isGameOver(board) ? state.player : nextPlayer(state.player) };
}
