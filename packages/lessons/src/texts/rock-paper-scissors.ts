// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Project } from "../lesson";

const start = `let playerPoints = 0;
let computerPoints = 0;
// How the round ended: "draw", "you win" or "computer wins".
let result = "";

// Each choice is a string: "rock", "paper" or "scissors".
const player = playerChooses();
const computer = computerChooses();

// Write your rules here.

showRound(result, playerPoints, computerPoints);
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

const withRules = (rules: string) => start.replace("// Write your rules here.", rules);

/** The same program, with everything from the choices on inside a loop. */
const looped = () => {
  const [before, round] = withRules(points).split("\n\n// Each choice");
  const inside = `// Each choice${round}`.trimEnd().split("\n").map((line) => (line ? `  ${line}` : line)).join("\n");
  return `${before}\n\nwhile (playerPoints < 3 && computerPoints < 3) {\n${inside}\n}\n`;
};

export const rockPaperScissors: Project = {
  id: "rock-paper-scissors",
  title: "Rock, paper, scissors",
  goal: "Write the rules of the game step by step, and then play it.",
  code: start,
  sample: { rounds: [["rock", "scissors"]] },

  names: {
    playerChooses: { title: "playerChooses", what: "This comes with the game. It gives you the player's choice as a string: `\"rock\"`, `\"paper\"` or `\"scissors\"`. In the finished game, it waits until you press a button." },
    player: { title: "player", what: "The player's choice. It's always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`." },
    computer: { title: "computer", what: "The computer's choice. It's always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`." },
    computerChooses: { title: "computerChooses", what: "This comes with the game. It gives you the computer's choice as a string: `\"rock\"`, `\"paper\"` or `\"scissors\"`. In the finished game, it picks one at random." },
    showRound: { title: "showRound", what: "This comes with the game. It shows how a round ended. Inside its parentheses, write the result, the player's points and the computer's points." },
  },

  explain: [
    { kind: "text", text: "Two players choose rock, paper or scissors at the same time.\n\n- Rock beats scissors.\n- Scissors beats paper.\n- Paper beats rock.\n- If both choose the same thing, it's a draw.\n\nThe winner of each round gets a point, and the first player with 3 points wins the game." },
    { kind: "text", text: "You'll play against the computer. We've already made the buttons, the pictures and the part where the computer chooses. **You'll write the rules**, and everything you need for that was in the lessons of this book." },
    { kind: "text", text: "The game comes with `playerChooses()` and `computerChooses()`. These are **functions**. The parentheses run a function, and it gives you back a value, which you can store in a variable. You'll write your own functions in Book 3.0. Run this program to see what you get here." },
    {
      kind: "code", code: "const player = playerChooses();\nconst computer = computerChooses();\n\nconsole.log(player);\nconsole.log(computer);",
      then: [{ kind: "text", text: "Each choice is always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`.\n\nIn the finished game, `playerChooses()` waits until you press a button, and `computerChooses()` picks something at random. While you're still building, they give you choices that we picked in advance. That way, you always know what your program should do." }],
    },
    { kind: "text", text: "You'll build the game in four steps. Each step continues with your own program from the step before, and we'll check each one separately." },
  ],

  steps: [
    {
      id: "draw", title: "Step 1: A draw",
      text: "`playerChooses()` gives you the player's choice, and we store it in `player`. It's always one of three strings: `\"rock\"`, `\"paper\"` or `\"scissors\"`. `computer` works the same way.\n\nWe've already created `result` for you, as an empty string. If both choices are the same, set `result` to the **string** `\"draw\"`. If they're different, leave it empty for now.\n\nWrite your code between the two choices and `showRound`.",
      checks: [
        { name: "rock against rock is a draw", rounds: [["rock", "rock"]], holds: { result: "draw" } },
        { name: "paper against paper is a draw", rounds: [["paper", "paper"]], holds: { result: "draw" } },
        { name: "rock against paper isn't a draw", rounds: [["rock", "paper"]], holds: { result: "" } },
      ],
      hints: ["Which symbol asks whether two values are the same?", "Write `if (player === computer) { }`, and give `result` its new value on a line inside the `{ }`.", "`result` already exists, so don't write `let` or `const` in front of it."],
      solution: withRules(draw),
    },
    {
      id: "who-wins", title: "Step 2: Who wins?",
      text: "Now let's handle the rounds where the choices are different. For example, if `player` is `\"rock\"` and `computer` is `\"scissors\"`, the player wins, so `result` should be the **string** `\"you win\"`.\n\nThe player wins with:\n\n- `\"rock\"` against `\"scissors\"`\n- `\"paper\"` against `\"rock\"`\n- `\"scissors\"` against `\"paper\"`\n\nIf it isn't a draw and the player didn't win, `result` should be `\"computer wins\"`.",
      checks: [
        { name: "rock beats scissors", rounds: [["rock", "scissors"]], holds: { result: "you win" } },
        { name: "paper beats rock", rounds: [["paper", "rock"]], holds: { result: "you win" } },
        { name: "scissors beats paper", rounds: [["scissors", "paper"]], holds: { result: "you win" } },
        { name: "scissors loses to rock", rounds: [["scissors", "rock"]], holds: { result: "computer wins" } },
        { name: "rock loses to paper", rounds: [["rock", "paper"]], holds: { result: "computer wins" } },
        { name: "paper loses to scissors", rounds: [["paper", "scissors"]], holds: { result: "computer wins" } },
        { name: "scissors against scissors is still a draw", rounds: [["scissors", "scissors"]], holds: { result: "draw" } },
      ],
      hints: ["Continue after the `}` of your `if` with `else if`.", "There are three ways for the player to win. This is one of them: `player === \"rock\" && computer === \"scissors\"`.", "If it isn't a draw and the player didn't win, only one answer is left. You don't need a question for that one."],
      solution: withRules(whoWins),
    },
    {
      id: "a-point", title: "Step 3: A point for the winner",
      text: "`playerPoints` and `computerPoints` are numbers that both start at 0. If `result` is `\"you win\"`, the player gets one point. If it's `\"computer wins\"`, the computer gets one. Nobody gets a point for a draw. Make sure both variables have the right **number**.\n\nDo this before `showRound`, because that's what shows the points.",
      checks: [
        { name: "the player gets a point for winning", rounds: [["rock", "scissors"]], holds: { playerPoints: 1, computerPoints: 0 }, prints: ["rock against scissors: you win, 1 to 0"] },
        { name: "the computer gets a point for winning", rounds: [["rock", "paper"]], holds: { playerPoints: 0, computerPoints: 1 }, prints: ["rock against paper: computer wins, 0 to 1"] },
        { name: "nobody gets a point for a draw", rounds: [["paper", "paper"]], holds: { playerPoints: 0, computerPoints: 0 }, prints: ["paper against paper: draw, 0 to 0"] },
      ],
      hints: ["You already know who won, because it's in `result`.", "Below your first `if`, add a new one that checks `result`.", "To add a point, write `playerPoints = playerPoints + 1;`"],
      solution: withRules(points),
    },
    {
      id: "until-three", title: "Step 4: Until someone has 3 points",
      text: "Right now, the game ends after one round. Put the round inside a loop that keeps going until the player or the computer has 3 points. When the game is over, `playerPoints` and `computerPoints` should have the right **numbers**.\n\nEverything that happens in every round belongs inside the loop: the two choices, your rules and `showRound`.",
      checks: [
        {
          name: "it stops when the player has 3 points",
          rounds: [["rock", "scissors"], ["paper", "rock"], ["scissors", "paper"]],
          holds: { playerPoints: 3, computerPoints: 0 },
          prints: ["rock against scissors: you win, 1 to 0", "paper against rock: you win, 2 to 0", "scissors against paper: you win, 3 to 0"],
        },
        {
          name: "it stops when the computer has 3 points",
          rounds: [["rock", "paper"], ["rock", "scissors"], ["paper", "scissors"], ["scissors", "rock"]],
          holds: { playerPoints: 1, computerPoints: 3 },
          prints: ["rock against paper: computer wins, 0 to 1", "rock against scissors: you win, 1 to 1", "paper against scissors: computer wins, 1 to 2", "scissors against rock: computer wins, 1 to 3"],
        },
        {
          name: "nobody gets a point in a draw, and the game goes on",
          rounds: [["rock", "rock"], ["rock", "scissors"], ["paper", "paper"], ["rock", "scissors"], ["rock", "scissors"]],
          holds: { playerPoints: 3, computerPoints: 0 },
          prints: ["rock against rock: draw, 0 to 0", "rock against scissors: you win, 1 to 0", "paper against paper: draw, 1 to 0", "rock against scissors: you win, 2 to 0", "rock against scissors: you win, 3 to 0"],
        },
      ],
      hints: ["You don't know how many rounds there will be. Which loop is best for that?", "Keep going while the player has fewer than 3 points **and** the computer has fewer than 3 points.", "The points shouldn't go back to 0 in every round. So start the loop below the three lines with `let`, and put its closing `}` after `showRound`."],
      solution: looped(),
    },
  ],
};
