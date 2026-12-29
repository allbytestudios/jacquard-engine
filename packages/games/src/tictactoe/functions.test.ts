import { describe, expect, it } from "vitest";
import * as game from "./functions/index";
import type { Board, GameState } from "./types";

const board = (cells: string): Board => [...cells].map((c) => (c === "X" || c === "O" ? c : null));

describe("tic-tac-toe functions", () => {
  it("creates independent empty boards", () => {
    expect(game.createBoard()).toEqual(board("........."));
    expect(game.createBoard()).not.toBe(game.createBoard());
  });

  it("places a mark without changing the original", () => {
    const before = board("X........");
    expect(game.placeMark(before, 4, "O")).toEqual(board("X...O...."));
    expect(before).toEqual(board("X........"));
  });

  it.each([
    ["XXX......", [0, 1, 2]], ["...OOO...", [3, 4, 5]], ["......XXX", [6, 7, 8]],
    ["X..X..X..", [0, 3, 6]], [".O..O..O.", [1, 4, 7]], ["..X..X..X", [2, 5, 8]],
    ["X...X...X", [0, 4, 8]], ["..O.O.O..", [2, 4, 6]],
  ])("finds the line in %s", (cells, line) => {
    expect(game.getWinningLine(board(cells))).toEqual(line);
    expect(game.getWinner(board(cells))).toBe(cells[line[0]!]);
  });

  it("maps points to cells and rejects points outside the board", () => {
    for (let cell = 0; cell < 9; cell++) {
      expect(game.cellAtPoint((cell % 3) * 100 + 50, Math.floor(cell / 3) * 100 + 50, 300)).toBe(cell);
    }
    expect(game.cellAtPoint(0, 0, 400)).toBe(0);
    expect(game.cellAtPoint(399.9, 399.9, 400)).toBe(8);
    for (const [x, y] of [[-1, 50], [50, -1], [400, 50], [50, 400]] as const) {
      expect(game.cellAtPoint(x, y, 400)).toBe(-1);
    }
  });

  it("ignores moves on taken cells and after the game ends", () => {
    const taken: GameState = { board: board("X........"), player: "O" };
    expect(game.playTurn(taken, 0)).toEqual(taken);
    const over: GameState = { board: board("XXXOO...."), player: "X" };
    expect(game.playTurn(over, 8)).toEqual(over);
  });

  it("reports turns, wins and draws, including a win on the last cell", () => {
    const check = (cells: string, message: string, sound: string) => {
      expect(game.statusMessage({ board: board(cells), player: "O" })).toBe(message);
      expect(game.soundForTurn(board(cells), true)).toBe(sound);
    };
    check("X........", "O's turn", "place");
    check("XXXOO....", "X wins!", "win");
    check("XOXXOOOXX", "Draw!", "draw");
    check("XXXOOXOXO", "X wins!", "win");
    expect(game.soundForTurn(board("X........"), false)).toBe("invalid");
  });

  it("gives the known totals when every possible game is played", () => {
    const results: Record<string, number> = {};
    const play = (state: GameState) => {
      if (game.isGameOver(state.board)) {
        const message = game.statusMessage(state);
        results[message] = (results[message] ?? 0) + 1;
        return;
      }
      for (let cell = 0; cell < 9; cell++) {
        if (game.isCellEmpty(state.board, cell)) play(game.playTurn(state, cell));
      }
    };
    play({ board: game.createBoard(), player: "X" });
    expect(results).toEqual({ "X wins!": 131184, "O wins!": 77904, "Draw!": 46080 });
  });
});
