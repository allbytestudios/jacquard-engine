// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Project } from "../lesson";

const start = `// The secret word: a string in lowercase letters, like "tree".
const word = pickWord();
// All the guesses so far: a list of strings with one letter each, like ["e", "s"].
const guesses = [];
// How many guesses were wrong: a number.
let wrong = 0;
// How the game ended: "won" or "lost". It's null while the game is still going.
let result = null;

// The new guess: a string with one lowercase letter, like "e".
const guess = playerGuesses();
guesses.push(guess);
// What the player sees: a string with "_" for each missing letter, like "__ee".
let shown = "";

// Write your rules here.

showGame(shown, wrong, result);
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

/** The same program, with everything from the guess on inside a loop. */
const looped = () => {
  const [before, round] = withRules(ending).split("\n\n// The new guess");
  const inside = `// The new guess${round}`.trimEnd().split("\n").map((line) => (line ? `  ${line}` : line)).join("\n");
  return `${before}\n\nwhile (result === null) {\n${inside}\n}\n`;
};

export const guessTheWord: Project = {
  id: "guess-the-word",
  title: "Guess the word",
  goal: "Build a game with a secret word, step by step, and then play it.",
  code: start,
  sample: { word: "tree", guesses: ["e"] },

  names: {
    pickWord: { title: "pickWord", what: "This comes with the game. It gives you the secret word as a string in lowercase letters, like `\"tree\"`. In the finished game, it picks one at random." },
    playerGuesses: { title: "playerGuesses", what: "This comes with the game. It gives you the player's next guess as a string with one lowercase letter, like `\"e\"`. In the finished game, it waits until you press a letter. You can't guess the same letter twice." },
    showGame: { title: "showGame", what: "This comes with the game. It shows the player how the game is going. Inside its parentheses, write what the player sees of the word, the number of wrong guesses and the result." },
    word: { title: "word", what: "The secret word. It's a string in lowercase letters, like `\"tree\"`." },
    guesses: { title: "guesses", what: "All the guesses so far, including the new one. It's a list of strings with one letter each, like `[\"e\", \"s\"]`." },
    guess: { title: "guess", what: "The player's new guess. It's a string with one lowercase letter, like `\"e\"`." },
    shown: { title: "shown", what: "What the player sees of the word. It's a string with `_` for each letter that hasn't been guessed, like `\"__ee\"`." },
    wrong: { title: "wrong", what: "How many guesses were wrong so far. It's a number." },
    result: { title: "result", what: "How the game ended: `\"won\"` or `\"lost\"`. It's `null` while the game is still going." },
  },

  explain: [
    { kind: "text", text: "The computer picks a secret word, and you guess it one letter at a time.\n\n- If the letter is in the word, you get to see every place where it belongs.\n- If it isn't, that's a wrong guess.\n\nYou win when you can see the whole word. After 8 wrong guesses, you lose." },
    { kind: "text", text: "We've already made the list of words, the buttons for the letters and the part that shows the game. **You'll write the rules**, and you'll need strings, lists, loops and `null` for that." },
    { kind: "text", text: "The game comes with two functions that give you a value. `pickWord()` gives you the secret word, and `playerGuesses()` gives you the player's next guess. Run this program to see what you get here." },
    {
      kind: "code", code: "const word = pickWord();\nconst guess = playerGuesses();\n\nconsole.log(word);\nconsole.log(guess);",
      then: [{ kind: "text", text: "Both of them are strings. The word is always in lowercase letters, and a guess is always one lowercase letter.\n\nIn the finished game, `pickWord()` picks a word at random, and `playerGuesses()` waits until you press a letter. While you're still building, they give you a word and guesses that we picked in advance." }],
    },
    { kind: "text", text: "You'll build the game in four steps, and each step continues with your own program from the step before. To check your program, we sometimes start it in the middle of a game. Then `guesses` already has some letters in it, or `wrong` starts at a higher number. That's why you should keep the lines at the top as they are." },
  ],

  steps: [
    {
      id: "show-the-word", title: "Step 1: Show the word",
      text: "`word` is the secret word, which is a string like `\"tree\"`. `guesses` is a list of all the letters guessed so far, including the new one, like `[\"e\", \"s\"]`.\n\nUse a loop to go through the letters of the word and build `shown`, the **string** that the player sees. We've already created it for you, as an empty string. Add the letter itself if it has been guessed, and a `\"_\"` if it hasn't.\n\nFor example, if `word` is `\"tree\"` and `guesses` is `[\"e\", \"s\"]`, `shown` should be `\"__ee\"`.",
      checks: [
        { name: "in tree, the guess e shows two letters", word: "tree", guesses: ["e"], holds: { shown: "__ee" } },
        { name: "after t and s, the guess e shows t_ee", word: "tree", guesses: ["e"], given: { guesses: ["t", "s"] }, holds: { shown: "t_ee" } },
        { name: "a guess that isn't in the word shows nothing new", word: "music", guesses: ["a"], holds: { shown: "_____" } },
        { name: "after t and e, the guess r shows the whole word", word: "tree", guesses: ["r"], given: { guesses: ["t", "e"] }, holds: { shown: "tree" } },
      ],
      hints: ["Go through the word with `for (const letter of word) { }`. In each round, `letter` is the next letter.", "A list can tell you whether it contains something, just like a string can: `guesses.includes(letter)`.", "Inside the loop, use `if` and `else`. In one case you write `shown = shown + letter;`, and in the other you add `\"_\"`."],
      solution: withRules(word),
    },
    {
      id: "wrong-guesses", title: "Step 2: Count the wrong guesses",
      text: "`guess` is the player's new guess, which is a string with one letter, like `\"e\"`. `wrong` is a **number** that says how many guesses were wrong before this one.\n\nIf the new guess isn't in the word, add 1 to `wrong`. For example, if `word` is `\"tree\"`, the guess `\"s\"` is wrong, but `\"e\"` isn't.\n\nWrite this below your loop and before `showGame`, because that's what shows the number.",
      checks: [
        { name: "s isn't in tree, so that's a wrong guess", word: "tree", guesses: ["s"], holds: { wrong: 1 }, prints: ["____, 1 wrong, still going"] },
        { name: "e is in tree, so nothing is added", word: "tree", guesses: ["e"], holds: { wrong: 0 }, prints: ["__ee, 0 wrong, still going"] },
        { name: "it adds 1 to the wrong guesses from before", word: "tree", guesses: ["a"], given: { guesses: ["s", "o"], wrong: 2 }, holds: { wrong: 3 } },
        { name: "a right guess doesn't change the wrong guesses from before", word: "tree", guesses: ["r"], given: { guesses: ["s", "o"], wrong: 2 }, holds: { wrong: 2 } },
      ],
      hints: ["You only need to look at the new guess, so you don't need a loop for this.", "`word.includes(guess)` tells you whether the guess is in the word. Which symbol means \"not\"?", "Write `if (!word.includes(guess)) { }`, and add 1 to `wrong` inside the `{ }`."],
      solution: withRules(count),
    },
    {
      id: "won-or-lost", title: "Step 3: Won or lost?",
      text: "`result` says how the game ended. We've already created it for you, and it starts as `null`, because the game is still going.\n\n- If the player can see the whole word, set `result` to the **string** `\"won\"`.\n- If there are 8 wrong guesses, set it to the **string** `\"lost\"`.\n- Otherwise, leave it as `null`.\n\nFor example, if `word` is `\"tree\"` and `shown` is `\"tree\"` too, the player has won. If `shown` is `\"t_ee\"` and `wrong` is 3, the game is still going.",
      checks: [
        { name: "the player wins when the whole word is there", word: "tree", guesses: ["r"], given: { guesses: ["t", "e"] }, holds: { result: "won" }, prints: ["tree, 0 wrong, won"] },
        { name: "the player loses after 8 wrong guesses", word: "tree", guesses: ["a"], given: { guesses: ["s", "o", "i", "l", "m", "n", "u"], wrong: 7 }, holds: { result: "lost" }, prints: ["____, 8 wrong, lost"] },
        { name: "after 7 wrong guesses, the game is still going", word: "tree", guesses: ["m"], given: { guesses: ["s", "o", "i", "l", "n", "u"], wrong: 6 }, holds: { result: null } },
        { name: "with one letter missing, the game is still going", word: "tree", guesses: ["e"], given: { guesses: ["t"] }, holds: { result: null } },
        { name: "the player can still win after 7 wrong guesses", word: "tree", guesses: ["r"], given: { guesses: ["s", "o", "i", "l", "m", "n", "u", "t", "e"], wrong: 7 }, holds: { result: "won" } },
      ],
      hints: ["When the player can see the whole word, two of your strings are the same. Which ones?", "Use `if` for winning and `else if` for losing. You don't need an `else`, because `result` is already `null`.", "The first question is `shown === word`. Write this below the code that builds `shown` and counts `wrong`."],
      solution: withRules(ending),
    },
    {
      id: "until-the-end", title: "Step 4: Keep guessing",
      text: "Right now, the game ends after one guess. Put everything that happens for each guess inside a loop that keeps going as long as `result` is `null`. When the game is over, `result` should be the **string** `\"won\"` or `\"lost\"`, and `wrong` should be the right **number**.\n\nEach round of the loop is one guess. `playerGuesses()` gives you the next letter every time, and it's never one that was guessed before. The word, the list of guesses and the number of wrong guesses belong to the whole game, so they stay above the loop.",
      checks: [
        {
          name: "it stops when the player has the whole word", word: "tree", guesses: ["e", "s", "t", "r"],
          holds: { result: "won", wrong: 1 }, prints: ["__ee, 0 wrong, still going", "__ee, 1 wrong, still going", "t_ee, 1 wrong, still going", "tree, 1 wrong, won"],
        },
        {
          name: "it stops after 8 wrong guesses", word: "cloud", guesses: ["a", "e", "o", "i", "s", "t", "r", "n", "m"],
          holds: { result: "lost", wrong: 8 },
          prints: ["_____, 1 wrong, still going", "_____, 2 wrong, still going", "__o__, 2 wrong, still going", "__o__, 3 wrong, still going", "__o__, 4 wrong, still going", "__o__, 5 wrong, still going", "__o__, 6 wrong, still going", "__o__, 7 wrong, still going", "__o__, 8 wrong, lost"],
        },
      ],
      hints: ["You don't know how many guesses there will be. Which loop is best for that?", "Start the loop with `while (result === null) {`, right above the line that gets the new guess.", "`shown` has to start empty in every round, so the line that creates it belongs inside the loop. Put the closing `}` after `showGame`."],
      solution: looped(),
    },
  ],
};
