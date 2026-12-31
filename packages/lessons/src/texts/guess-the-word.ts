// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Project } from "../lesson";

const start = `// The secret word. A string in lowercase letters.
const word = "tree";
// The player's new guess. A string with one lowercase letter.
const guess = "e";
// All the guesses so far, with the new one at the end. An array of strings.
const guesses = ["s", "e"];
// How many guesses were wrong before this one. A number.
let wrong = 1;

// What the player sees. A string with "_" for each missing letter, like "__ee".
let shown = "";
// How the game ended. A string: "won" or "lost". It's null while the game is still going.
let result = null;

// Write your rules here.

console.log(shown);
`;

const word = `for (const letter of word) {
  if (guesses.includes(letter)) {
    shown = shown + letter;
  } else {
    shown = shown + "_";
  }
}`;

const count = `${word}

if (!word.includes(guess)) {
  wrong = wrong + 1;
}`;

const ending = `${count}

if (shown === word) {
  result = "won";
} else if (wrong === 8) {
  result = "lost";
}`;

const withRules = (rules: string) => start.replace("// Write your rules here.", rules);

/** The program is one guess. It starts with plain values, because functions are only taught in chapter 3. */
export const guessTheWord: Project = {
  id: "guess-the-word",
  title: "Guess the word",
  goal: "Build a game with a secret word, step by step, and then play it.",
  code: start,

  names: {
    word: { title: "word", what: "The secret word. It's a string in lowercase letters, like `\"tree\"`. When you play, the game picks one at random." },
    guess: { title: "guess", what: "The player's new guess. It's a string with one lowercase letter, like `\"e\"`. When you play, the game fills in the letter you pressed. It's never one that was guessed before." },
    guesses: { title: "guesses", what: "All the guesses so far, including the new one. It's an array of strings with one letter each, like `[\"s\", \"e\"]`." },
    wrong: { title: "wrong", what: "How many guesses were wrong. It's a number, and it starts with the wrong guesses from before." },
    shown: { title: "shown", what: "What the player sees of the word. It's a string with `_` for each letter that hasn't been guessed, like `\"__ee\"`." },
    result: { title: "result", what: "How the game ended: `\"won\"` or `\"lost\"`. It's `null` while the game is still going." },
  },

  explain: [
    { kind: "text", text: "The computer picks a secret word, and you guess it one letter at a time.\n\n- If the letter is in the word, you get to see every place where it belongs.\n- If it isn't, that's a wrong guess.\n\nYou win when you can see the whole word. After 8 wrong guesses, you lose." },
    { kind: "text", text: "We've already made the list of words, the buttons for the letters and the part that shows the game. **You'll write the rules**, and you'll need strings, arrays, loops and `null` for that." },
    { kind: "text", text: "**Your program is one guess.** It starts with the secret word, the new guess and everything that was guessed so far. Run this program to see them." },
    {
      kind: "code", code: "// The secret word. A string in lowercase letters.\nconst word = \"tree\";\n// The player's new guess. A string with one lowercase letter.\nconst guess = \"e\";\n// All the guesses so far, with the new one at the end. An array of strings.\nconst guesses = [\"s\", \"e\"];\n\nconsole.log(word);\nconsole.log(guess);\nconsole.log(guesses);",
      then: [{ kind: "text", text: "Here, the player guessed `\"s\"` first, which isn't in the word, and now `\"e\"`.\n\nWhile you're building, you can write other values in these lines to try out your rules. When you play, the game does that for you. For every guess, it fills in the word, the letter you pressed and what happened before. Then it runs your program from top to bottom, and shows what your variables hold at the end. That's why the lines at the top have to stay, with the same names." }],
    },
    { kind: "text", text: "You'll build the game in three steps. Each step continues with your own program from the step before, and we'll check each one separately." },
  ],

  steps: [
    {
      id: "show-the-word", title: "Step 1: Show the word",
      text: "`word` is the secret word, which is a string like `\"tree\"`. `guesses` is an array of all the letters guessed so far, including the new one, like `[\"s\", \"e\"]`.\n\nUse a loop to go through the letters of the word and build `shown`, the **string** that the player sees. We've already created it for you, as an empty string. Add the letter itself if it has been guessed, and a `\"_\"` if it hasn't.\n\nFor example, if `word` is `\"tree\"` and `guesses` is `[\"s\", \"e\"]`, `shown` should be `\"__ee\"`.",
      checks: [
        { name: "in tree, the guess e shows two letters", given: { word: "tree", guess: "e", guesses: ["e"] }, holds: { shown: "__ee" } },
        { name: "after t and s, the guess e shows t_ee", given: { word: "tree", guess: "e", guesses: ["t", "s", "e"] }, holds: { shown: "t_ee" } },
        { name: "a guess that isn't in the word shows nothing new", given: { word: "music", guess: "a", guesses: ["a"] }, holds: { shown: "_____" } },
        { name: "after t and e, the guess r shows the whole word", given: { word: "tree", guess: "r", guesses: ["t", "e", "r"] }, holds: { shown: "tree" } },
      ],
      hints: ["Go through the word with `for (const letter of word) { }`. In each round, `letter` is the next letter.", "An array can tell you whether it contains something, just like a string can: `guesses.includes(letter)`.", "Inside the loop, use `if` and `else`. In one case you write `shown = shown + letter;`, and in the other you add `\"_\"`."],
      solution: withRules(word),
    },
    {
      id: "wrong-guesses", title: "Step 2: Count the wrong guesses",
      text: "`guess` is the player's new guess, which is a string with one letter, like `\"e\"`. `wrong` is a **number** that says how many guesses were wrong before this one.\n\nIf the new guess isn't in the word, add 1 to `wrong`. For example, if `word` is `\"tree\"`, the guess `\"s\"` is wrong, but `\"e\"` isn't.",
      checks: [
        { name: "s isn't in tree, so that's a wrong guess", given: { word: "tree", guess: "s", guesses: ["s"], wrong: 0 }, holds: { wrong: 1 } },
        { name: "e is in tree, so nothing is added", given: { word: "tree", guess: "e", guesses: ["e"], wrong: 0 }, holds: { wrong: 0 } },
        { name: "it adds 1 to the wrong guesses from before", given: { word: "tree", guess: "a", guesses: ["s", "o", "a"], wrong: 2 }, holds: { wrong: 3 } },
        { name: "a right guess doesn't change the wrong guesses from before", given: { word: "tree", guess: "r", guesses: ["s", "o", "r"], wrong: 2 }, holds: { wrong: 2 } },
      ],
      hints: ["You only need to look at the new guess, so you don't need a loop for this.", "`word.includes(guess)` tells you whether the guess is in the word. Which symbol means \"not\"?", "Write `if (!word.includes(guess)) { }`, and add 1 to `wrong` inside the `{ }`."],
      solution: withRules(count),
    },
    {
      id: "won-or-lost", title: "Step 3: Won or lost?",
      text: "`result` says how the game ended. We've already created it for you, and it starts as `null`, because the game is still going.\n\n- If the player can see the whole word, set `result` to the **string** `\"won\"`.\n- If there are 8 wrong guesses, set it to the **string** `\"lost\"`.\n- Otherwise, leave it as `null`.\n\nFor example, if `word` is `\"tree\"` and `shown` is `\"tree\"` too, the player has won. If `shown` is `\"t_ee\"` and `wrong` is 3, the game is still going.",
      checks: [
        { name: "the player wins when the whole word is there", given: { word: "tree", guess: "r", guesses: ["t", "e", "r"], wrong: 0 }, holds: { result: "won" } },
        { name: "the player loses after 8 wrong guesses", given: { word: "tree", guess: "a", guesses: ["s", "o", "i", "l", "m", "n", "u", "a"], wrong: 7 }, holds: { result: "lost" } },
        { name: "after 7 wrong guesses, the game is still going", given: { word: "tree", guess: "m", guesses: ["s", "o", "i", "l", "n", "u", "m"], wrong: 6 }, holds: { result: null } },
        { name: "with one letter missing, the game is still going", given: { word: "tree", guess: "e", guesses: ["t", "e"], wrong: 0 }, holds: { result: null } },
        { name: "the player can still win after 7 wrong guesses", given: { word: "tree", guess: "r", guesses: ["s", "o", "i", "l", "m", "n", "u", "t", "e", "r"], wrong: 7 }, holds: { result: "won" } },
      ],
      hints: ["When the player can see the whole word, two of your strings are the same. Which ones?", "Use `if` for winning and `else if` for losing. You don't need an `else`, because `result` is already `null`.", "The first question is `shown === word`. Write this below the code that builds `shown` and counts `wrong`."],
      solution: withRules(ending),
    },
  ],
};
