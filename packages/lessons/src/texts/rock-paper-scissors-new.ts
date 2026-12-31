// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Project } from "../lesson";

const start = `// The points before this round. Numbers.
let playerPoints = 0;
let computerPoints = 0;

// The choices in this round. Strings: "rock", "paper" or "scissors".
const player = "rock";
const computer = "scissors";

// How this round ends. A string: "draw", "you win" or "computer wins".
let result = "";

// One star for each point. Strings, like "***".
let playerStars = "";
let computerStars = "";

// Write your rules here.

console.log(result);
`;

const draw = `if (player === computer) {
  result = "draw";
}`;

const whoWins = `if (player === computer) {
  result = "draw";
} else if (player === "rock" && computer === "scissors") {
  result = "you win";
} else if (player === "paper" && computer === "rock") {
  result = "you win";
} else if (player === "scissors" && computer === "paper") {
  result = "you win";
} else {
  result = "computer wins";
}`;

const points = `${whoWins}

if (result === "you win") {
  playerPoints = playerPoints + 1;
} else if (result === "computer wins") {
  computerPoints = computerPoints + 1;
}`;

const stars = `${points}

for (let i = 0; i < playerPoints; i++) {
  playerStars = playerStars + "*";
}
for (let i = 0; i < computerPoints; i++) {
  computerStars = computerStars + "*";
}`;

const withRules = (rules: string) => start.replace("// Write your rules here.", rules);

/**
 * Rock, paper, scissors with plain values in place of functions, which are only taught in chapter 3. The program is one round.
 * To release it: put it in place of rock-paper-scissors.ts, and remove what only that one needs (`Picks`, `fixedGame`, and `asks` and `functions` in the studio's tables).
 */
export const rockPaperScissorsNew: Project = {
  id: "rock-paper-scissors",
  title: "Rock, paper, scissors",
  goal: "Write the rules of the game step by step, and then play it.",
  code: start,

  names: {
    player: { title: "player", what: "The player's choice in this round. It's always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`. When you play, the game fills in the button you pressed." },
    computer: { title: "computer", what: "The computer's choice in this round. It's always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`. When you play, the game picks one at random." },
    playerPoints: { title: "playerPoints", what: "How many points the player has. It's a number. When you play, it starts with the points from the round before." },
    computerPoints: { title: "computerPoints", what: "How many points the computer has. It's a number. When you play, it starts with the points from the round before." },
    result: { title: "result", what: "How this round ended. It's a string: `\"draw\"`, `\"you win\"` or `\"computer wins\"`. The game shows it when your program is done." },
    playerStars: { title: "playerStars", what: "What the player's points look like on the screen. It's a string with one `*` for each point, like `\"***\"`." },
    computerStars: { title: "computerStars", what: "What the computer's points look like on the screen. It's a string with one `*` for each point, like `\"***\"`." },
  },

  explain: [
    { kind: "text", text: "Two players choose rock, paper or scissors at the same time.\n\n- Rock beats scissors.\n- Scissors beats paper.\n- Paper beats rock.\n- If both choose the same thing, it's a draw.\n\nThe winner of each round gets a point, and the first player with 3 points wins the game." },
    { kind: "text", text: "You'll play against the computer. We've already made the buttons, the pictures and the part where the computer chooses. **You'll write the rules**, and everything you need for that was in the lessons of this chapter." },
    { kind: "text", text: "**Your program is one round of the game.** It starts with the two choices, which are strings. Run this program to see them." },
    {
      kind: "code", code: "// The choices in this round. Strings: \"rock\", \"paper\" or \"scissors\".\nconst player = \"rock\";\nconst computer = \"scissors\";\n\nconsole.log(player);\nconsole.log(computer);",
      then: [{ kind: "text", text: "While you're building, you can write other choices in these lines to try out your rules.\n\nWhen you play, the game does that for you. For every round, it fills in the button you pressed, the computer's choice and the points so far. Then it runs your program from top to bottom, and shows what your variables hold at the end. That's why the lines at the top have to stay, with the same names." }],
    },
    { kind: "text", text: "You'll build the game in four steps. Each step continues with your own program from the step before, and we'll check each one separately." },
  ],

  steps: [
    {
      id: "round-draw", title: "Step 1: A draw",
      text: "`player` and `computer` are the two choices. Each is always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`.\n\nWe've already created `result` for you, as an empty string. If both choices are the same, set `result` to the **string** `\"draw\"`. If they're different, leave it empty for now.\n\nWrite your code where it says so, above the last line.",
      checks: [
        { name: "rock against rock is a draw", given: { player: "rock", computer: "rock" }, holds: { result: "draw" } },
        { name: "paper against paper is a draw", given: { player: "paper", computer: "paper" }, holds: { result: "draw" } },
        { name: "rock against paper isn't a draw", given: { player: "rock", computer: "paper" }, holds: { result: "" } },
      ],
      hints: ["Which symbol asks whether two values are the same?", "Write `if (player === computer) { }`, and give `result` its new value on a line inside the `{ }`.", "`result` already exists, so don't write `let` or `const` in front of it."],
      solution: withRules(draw),
    },
    {
      id: "round-winner", title: "Step 2: Who wins?",
      text: "Now let's handle the rounds where the choices are different. For example, if `player` is `\"rock\"` and `computer` is `\"scissors\"`, the player wins, so `result` should be the **string** `\"you win\"`.\n\nThe player wins with:\n\n- `\"rock\"` against `\"scissors\"`\n- `\"paper\"` against `\"rock\"`\n- `\"scissors\"` against `\"paper\"`\n\nIf it isn't a draw and the player didn't win, `result` should be `\"computer wins\"`.",
      checks: [
        { name: "rock beats scissors", given: { player: "rock", computer: "scissors" }, holds: { result: "you win" } },
        { name: "paper beats rock", given: { player: "paper", computer: "rock" }, holds: { result: "you win" } },
        { name: "scissors beats paper", given: { player: "scissors", computer: "paper" }, holds: { result: "you win" } },
        { name: "scissors loses to rock", given: { player: "scissors", computer: "rock" }, holds: { result: "computer wins" } },
        { name: "rock loses to paper", given: { player: "rock", computer: "paper" }, holds: { result: "computer wins" } },
        { name: "paper loses to scissors", given: { player: "paper", computer: "scissors" }, holds: { result: "computer wins" } },
        { name: "scissors against scissors is still a draw", given: { player: "scissors", computer: "scissors" }, holds: { result: "draw" } },
      ],
      hints: ["Continue after the `}` of your `if` with `else if`.", "There are three ways for the player to win. This is one of them: `player === \"rock\" && computer === \"scissors\"`.", "If it isn't a draw and the player didn't win, only one answer is left. You don't need a question for that one."],
      solution: withRules(whoWins),
    },
    {
      id: "round-point", title: "Step 3: A point for the winner",
      text: "`playerPoints` and `computerPoints` are **numbers**: the points that both had before this round. If `result` is `\"you win\"`, add one point for the player. If it's `\"computer wins\"`, add one for the computer. Nobody gets a point for a draw.\n\nFor example, if `playerPoints` is 1 and the player wins this round, it should be 2 at the end.",
      checks: [
        { name: "the player gets a point for winning", given: { player: "rock", computer: "scissors" }, holds: { playerPoints: 1, computerPoints: 0 } },
        { name: "the computer gets a point for winning", given: { player: "rock", computer: "paper" }, holds: { playerPoints: 0, computerPoints: 1 } },
        { name: "nobody gets a point for a draw", given: { player: "paper", computer: "paper" }, holds: { playerPoints: 0, computerPoints: 0 } },
        { name: "the point is added to the points from before", given: { player: "paper", computer: "rock", playerPoints: 1, computerPoints: 2 }, holds: { playerPoints: 2, computerPoints: 2 } },
      ],
      hints: ["You already know who won, because it's in `result`.", "Below your first `if`, add a new one that checks `result`.", "To add a point, write `playerPoints = playerPoints + 1;`"],
      solution: withRules(points),
    },
    {
      id: "round-stars", title: "Step 4: A star for each point",
      text: "The game shows the points as stars. `playerStars` and `computerStars` are **strings** that start out empty. Use loops to put one `\"*\"` in them for each point, counting the point from this round.\n\nFor example, if `playerPoints` is 2 at the end and `computerPoints` is 0, `playerStars` should be `\"**\"` and `computerStars` should be `\"\"`.",
      checks: [
        { name: "2 points and one more are 3 stars", given: { player: "rock", computer: "scissors", playerPoints: 2, computerPoints: 1 }, holds: { playerStars: "***", computerStars: "*" } },
        { name: "the computer gets its stars, too", given: { player: "rock", computer: "paper", playerPoints: 0, computerPoints: 1 }, holds: { playerStars: "", computerStars: "**" } },
        { name: "without points, there are no stars", given: { player: "paper", computer: "paper" }, holds: { playerStars: "", computerStars: "" } },
      ],
      hints: ["You know how many rounds the loop needs, because it's the number of points. Which loop is best for that?", "This loop runs once for each of the player's points: `for (let i = 0; i < playerPoints; i++) { }`. Inside it, write `playerStars = playerStars + \"*\";`", "Write a second loop for the computer. Both belong below the code that adds the point."],
      solution: withRules(stars),
    },
  ],
};
