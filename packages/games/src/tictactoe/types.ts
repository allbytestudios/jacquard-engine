export type Mark = "X" | "O";
/** What one cell holds: a mark, or null when it is empty. */
export type Cell = Mark | null;
/**
 * The nine cells, numbered like this:
 *
 *     0 1 2
 *     3 4 5
 *     6 7 8
 */
export type Board = Cell[];

export interface GameState {
  board: Board;
  /** Whose turn it is. */
  player: Mark;
}

export type SoundName = "place" | "win" | "draw" | "invalid";
