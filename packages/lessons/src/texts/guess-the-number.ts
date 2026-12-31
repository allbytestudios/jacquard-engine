// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Project } from "../lesson";

const start = `// The secret number: a whole number from 1 to 100.
const secret: number = 37;
// What the player typed. It's a string, so it could be anything.
const typed: string = "50";
// The guesses before this one.
const guesses: number[] = [20, 60];
`;

const readGuess = `${start}
/** Gives back the guess as a number, or null if it isn't a whole number from 1 to 100. */
function readGuess(text: string): number | null {
  const value = Number(text);
  if (Number.isInteger(value) && value >= 1 && value <= 100) {
    return value;
  }
  return null;
}

const guess = readGuess(typed);
`;

const compareGuess = `${readGuess}
type Answer = "too low" | "too high" | "correct";

/** Compares a guess with the secret number. */
function compareGuess(secret: number, guess: number): Answer {
  if (guess < secret) {
    return "too low";
  }
  if (guess > secret) {
    return "too high";
  }
  return "correct";
}

let answer: Answer | null = null;
if (guess !== null) {
  answer = compareGuess(secret, guess);
}
`;

const tested = `${compareGuess}
const justBelow = compareGuess(50, 49) === "too low";
const same = compareGuess(50, 50) === "correct";
const justAbove = compareGuess(50, 51) === "too high";
const allPass = justBelow && same && justAbove;
`;

const ended = `${tested}
type Result = "won" | "lost";

/** Says how the game ended, or gives back null if it's still going. */
function gameResult(answer: Answer | null, left: number): Result | null {
  if (answer === "correct") {
    return "won";
  }
  if (left === 0) {
    return "lost";
  }
  return null;
}

let left = 7 - guesses.length;
if (guess !== null) {
  left = left - 1;
}
const result = gameResult(answer, left);
`;

/** The program is one guess. Chapter 3 teaches functions, so here the learner writes them. */
export const guessTheNumber: Project = {
  id: "guess-the-number",
  title: "Guess the number",
  goal: "Build a game out of small functions, test one of them yourself, and then play it.",
  typed: true,
  code: start,

  names: {
    secret: { title: "secret", what: "The secret number. It's a whole number from 1 to 100. When you play, the game picks one at random. Inside `compareGuess`, it's the first input of the function." },
    typed: { title: "typed", what: "What the player typed. It's a string, like `\"50\"`, and it could also be something that isn't a number. When you play, the game fills it in." },
    guesses: { title: "guesses", what: "The guesses before this one. It's an array of numbers, like `[20, 60]`." },
  },

  explain: [
    { kind: "text", text: "The computer picks a secret number, and you try to guess it. After each guess, you hear whether it was too low or too high. This is the spec of the game:\n\n- **R1.** The secret number is a whole number from 1 to 100.\n- **R2.** Anything that isn't a whole number from 1 to 100 doesn't count as a guess.\n- **R3.** After each guess, the game says whether it was too low, too high or correct.\n- **R4.** The player wins with a correct guess.\n- **R5.** The player loses after 7 guesses that weren't correct.\n\nEach of these is called a **requirement**. They have numbers, so that people can talk about them, and so that you can check them one by one at the end." },
    { kind: "text", text: "We've already made the part that picks the number (R1) and the part that shows the game. **You'll write the rest**, as three small functions, and you'll write test cases for one of them.\n\nAs before, **your program is one guess**. The game fills in the values at the top, runs your program, and looks at what your variables hold at the end." },
    { kind: "text", text: "The player types the guess, so it reaches your program as a string. There are two new things that help with that. What do they give back?" },
    {
      kind: "code", code: `console.log(Number("50") + 1);
console.log(Number("hello"));
console.log(Number.isInteger(50));
console.log(Number.isInteger(7.5));`,
      then: [{ kind: "text", text: "`Number(...)` turns a string into a number. If the string isn't a number, you get `NaN`. And `Number.isInteger(...)` says whether a value is a whole number, which is also known as an **integer**. For `NaN`, it says `false`." }],
    },
    { kind: "text", text: "You'll build the game in four steps. Each step continues with your own program from the step before, and we'll check each one separately." },
  ],

  steps: [
    {
      id: "read-the-guess", title: "Step 1: Read the guess (R2)",
      text: "Write a function `readGuess` with this signature: `function readGuess(text: string): number | null`. It turns what the player typed into a **number**. If that isn't a whole number from 1 to 100, it gives back `null`.\n\nBelow the function, call it with `typed`, and store what it gives back in a variable named `guess`: `const guess = readGuess(typed);`\n\nFor example, `\"50\"` becomes `50`, but `\"hello\"`, `\"7.5\"`, `\"0\"` and `\"101\"` all become `null`.",
      checks: [
        { name: "\"50\" becomes 50", given: { typed: "50" }, holds: { guess: 50 } },
        { name: "\"hello\" isn't a guess", given: { typed: "hello" }, holds: { guess: null } },
        { name: "\"7.5\" isn't a guess", given: { typed: "7.5" }, holds: { guess: null } },
        { name: "\"1\" is a guess", given: { typed: "1" }, holds: { guess: 1 } },
        { name: "\"100\" is a guess", given: { typed: "100" }, holds: { guess: 100 } },
        { name: "\"0\" isn't a guess", given: { typed: "0" }, holds: { guess: null } },
        { name: "\"101\" isn't a guess", given: { typed: "101" }, holds: { guess: null } },
        { name: "an empty string isn't a guess", given: { typed: "" }, holds: { guess: null } },
      ],
      types: [{ name: "`readGuess` has the right types", allows: ["const a: number | null = readGuess(\"5\");"], refuses: ["readGuess(5);", "const a: string = readGuess(\"5\");", "const a: number = readGuess(\"5\");"] }],
      hints: ["Inside the function, start with `const value = Number(text);`.", "Three things have to be true: it's an integer, it's at least 1, and it's at most 100. Join them with `&&`.", "If they're all true, return `value`. After the `if`, return `null`."],
      solution: readGuess,
    },
    {
      id: "compare-the-guess", title: "Step 2: Too low or too high? (R3)",
      text: "First create a type named `Answer`, which allows the **strings** `\"too low\"`, `\"too high\"` and `\"correct\"`.\n\nThen write a function `compareGuess` with this signature: `function compareGuess(secret: number, guess: number): Answer`. It says how the guess compares with the secret number.\n\nBelow it, create a variable `answer` for what the function gives back. If `guess` is `null`, there's nothing to compare, so `answer` should be `null` too. Start with `let answer: Answer | null = null;`, and only call your function if there is a guess.\n\nFor example, if `secret` is `37` and the player guesses 50, `answer` should be `\"too high\"`.",
      checks: [
        { name: "50 is too high for 37", given: { secret: 37, typed: "50" }, holds: { answer: "too high" } },
        { name: "36 is too low for 37", given: { secret: 37, typed: "36" }, holds: { answer: "too low" } },
        { name: "37 is correct", given: { secret: 37, typed: "37" }, holds: { answer: "correct" } },
        { name: "38 is too high for 37", given: { secret: 37, typed: "38" }, holds: { answer: "too high" } },
        { name: "without a guess, there's no answer", given: { secret: 37, typed: "hello" }, holds: { answer: null } },
      ],
      types: [
        { name: "`Answer` has exactly these three values", allows: ["const a: Answer = \"too low\"; const b: Answer = \"too high\"; const c: Answer = \"correct\";"], refuses: ["const a: Answer = \"low\";"] },
        { name: "`compareGuess` has the right types", allows: ["const a: Answer = compareGuess(1, 2);"], refuses: ["compareGuess(\"1\", 2);", "const a: number = compareGuess(1, 2);"] },
      ],
      hints: ["The type is a union: `type Answer = \"too low\" | \"too high\" | \"correct\";`", "The function needs two questions. If the guess isn't below the secret number and not above it either, it must be correct.", "Call it like this: `if (guess !== null) { answer = compareGuess(secret, guess); }`"],
      solution: compareGuess,
    },
    {
      id: "test-the-comparison", title: "Step 3: Test it yourself",
      text: "Now write test cases for `compareGuess`. Think of the groups of inputs, and of the borders between them. Then create `allPass`, a **boolean** that's true only when all your test cases pass.\n\nOne test case could be `const justBelow = compareGuess(50, 49) === \"too low\";`. We'll run your test cases with your own function, and then with versions of it that have a mistake.",
      checks: [
        { name: "your test cases pass with your own function", holds: { allPass: true } },
        { name: "they notice when too low and too high are swapped", versions: { compareGuess: "function compareGuess(secret, guess) { return guess < secret ? \"too high\" : guess > secret ? \"too low\" : \"correct\"; }" }, holds: { allPass: false } },
        { name: "they notice when a correct guess is called too low", versions: { compareGuess: "function compareGuess(secret, guess) { return guess <= secret ? \"too low\" : \"too high\"; }" }, holds: { allPass: false } },
        { name: "they notice when a guess that's 1 too low is called correct", versions: { compareGuess: "function compareGuess(secret, guess) { return guess < secret - 1 ? \"too low\" : guess > secret ? \"too high\" : \"correct\"; }" }, holds: { allPass: false } },
        { name: "they notice when a guess that's 1 too high is called correct", versions: { compareGuess: "function compareGuess(secret, guess) { return guess < secret ? \"too low\" : guess > secret + 1 ? \"too high\" : \"correct\"; }" }, holds: { allPass: false } },
      ],
      hints: ["There are three groups, one for each answer.", "The borders are right next to the secret number. If that's 50, try 49, 50 and 51.", "Join your test cases with `&&` in `allPass`."],
      solution: tested,
    },
    {
      id: "end-the-game", title: "Step 4: Won or lost? (R4 and R5)",
      text: "The player has 7 guesses. Create a variable `left`, a **number** that says how many are left after this one. `guesses` holds the guesses before this one, and if `guess` is `null`, it doesn't count.\n\nThen write a function `gameResult` with this signature: `function gameResult(answer: Answer | null, left: number): \"won\" | \"lost\" | null`. It gives back `\"won\"` if the answer is correct, `\"lost\"` if it isn't and there are no guesses left, and `null` if the game is still going.\n\nBelow it, store what the function gives back in `result`: `const result = gameResult(answer, left);`\n\nFor example, if `guesses` is `[20, 60]` and the player guesses 50, `left` should be 4.",
      checks: [
        { name: "after 2 guesses and a new one, there are 4 left", given: { secret: 37, typed: "50", guesses: [20, 60] }, holds: { left: 4, result: null } },
        { name: "something that isn't a guess doesn't count", given: { secret: 37, typed: "hello", guesses: [20, 60] }, holds: { left: 5, result: null } },
        { name: "the player wins with a correct guess", given: { secret: 37, typed: "37", guesses: [] }, holds: { left: 6, result: "won" } },
        { name: "the player loses after 7 wrong guesses", given: { secret: 37, typed: "38", guesses: [50, 25, 30, 32, 34, 36] }, holds: { left: 0, result: "lost" } },
        { name: "the player can still win with the last guess", given: { secret: 37, typed: "37", guesses: [50, 25, 30, 32, 34, 36] }, holds: { left: 0, result: "won" } },
        { name: "with one guess left, the game is still going", given: { secret: 37, typed: "36", guesses: [50, 25, 30, 32, 34] }, holds: { left: 1, result: null } },
      ],
      types: [{ name: "`gameResult` has the right types", allows: ["const a: \"won\" | \"lost\" | null = gameResult(\"correct\", 3);", "gameResult(null, 3);"], refuses: ["gameResult(\"maybe\", 3);", "const a: number = gameResult(null, 3);"] }],
      hints: ["Start with `let left = 7 - guesses.length;`, and subtract 1 more if there is a guess.", "In `gameResult`, ask about winning first, because the last guess can still be correct.", "After that, ask whether `left` is 0. If neither is true, return `null`."],
      solution: ended,
    },
  ],
};
