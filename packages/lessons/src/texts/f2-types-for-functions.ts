// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
// Adapted from "Reading 4: Specifications" of MIT 6.102 Software Construction. LICENSE.md says what was changed.
import type { Lesson } from "../lesson";

const best = `function best(scores: number[]): number | null {
  if (scores.length === 0) {
    return null;
  }
  let highest = scores[0];
  for (const score of scores) {
    if (score > highest) {
      highest = score;
    }
  }
  return highest;
}`;

const findSpec = `/**
 * Finds a name in an array.
 * Requires: the name is in the array exactly once.
 * Gives back: the position of the name, counted from 0.
 */
function find(names: string[], name: string): number {
  for (let i = 0; i < names.length; i++) {
    if (names[i] === name) {
      return i;
    }
  }
  return -1;
}

console.log(find(["Ana", "Ben", "Eva"], "Eva"));`;

const grade = `function grade(points: number): "pass" | "fail" {
  if (points >= 50) {
    return "pass";
  }
  return "fail";
}

console.log(grade(50));
console.log(grade(49));`;

const firstLong = `function firstLong(words: string[]): string | null {
  for (const word of words) {
    if (word.length > 4) {
      return word;
    }
  }
  return null;
}

console.log(firstLong(["sun", "cloud", "storm"]));
console.log(firstLong(["sun", "sky"]));`;

const evens = `function evens(numbers: number[]): number[] {
  const found: number[] = [];
  for (const value of numbers) {
    if (value % 2 === 0) {
      found.push(value);
    }
  }
  return found;
}

console.log(evens([1, 2, 3, 4]));
console.log(evens([1, 3]).length);`;

const ticketStart = `const visitors: number[] = [8, 30, 70];

function ticketPrice(age) {
  if (age < 12) {
    return 5;
  }
  return 9;
}

let total = 0;
for (const visitor of visitors) {
  total = total + ticketPrice(visitor);
}
`;

const longestStart = `const words: string[] = ["sun", "thunder", "rain"];

function longest(list: string[]): string | null {
  
}

const result = longest(words);
`;

const levelStart = `const water = 80;

function level(percent: number): "low" | "fine" | "high" {
  if (percent < 20) {
    return "low";
  }
  if (percent > 90) {
    return "high";
  }
}

const result = level(water);
console.log(result);
`;

export const functionTypes: Lesson = {
  id: "F2",
  title: "Types for inputs and results",
  goal: "Say in the first line of a function what goes in and what comes out, and read that line like a professional.",
  typed: true,

  explain: [
    { kind: "text", text: "In the last lesson, we left out the types of the inputs. TypeScript doesn't accept that, because it can't tell what you're going to put in. This function has a red line for that reason. Fix it by writing `value: number` between the parentheses." },
    {
      kind: "code", code: `function double(value) {
  return value * 2;
}

console.log(double(5));`,
      repaired: `function double(value: number) {
  return value * 2;
}

console.log(double(5));`,
      then: [{ kind: "text", text: "An input gets its type in the same way as a variable. Now TypeScript can check every place where you call the function, and `double(\"five\")` would be a type error." }],
    },
    { kind: "text", text: "You can also say what comes out. The type of the result goes after the parentheses, with a colon in front of it." },
    {
      kind: "code", code: `function isAdult(age: number): boolean {
  return age >= 18;
}

console.log(isAdult(20));
console.log(isAdult(11));`,
      then: [{ kind: "text", text: "The first line of a function, with its name, its inputs and its result, is called the **signature**. Read this one as: `isAdult` takes a number and gives back a boolean.\n\nIt's an old idea. In mathematics, *f* : ℝ → ℝ says that the function *f* takes a real number and gives back a real number. The signs differ from one language to the next, but programmers everywhere describe functions like this. You'll see it in documentation, in textbooks and at work." }],
    },
    { kind: "text", text: "A signature is a promise that TypeScript checks on both sides. Whoever calls the function has to put in the right types, and the function has to give back the right type. This one doesn't always keep its promise. Point at the red line, and then add `return \"open\";` where it's missing." },
    {
      kind: "code", code: `function shopSign(hour: number): string {
  if (hour < 9) {
    return "closed";
  }
}

console.log(shopSign(8));
console.log(shopSign(12));`,
      repaired: `function shopSign(hour: number): string {
  if (hour < 9) {
    return "closed";
  }
  return "open";
}

console.log(shopSign(8));
console.log(shopSign(12));`,
      then: [{ kind: "text", text: "From 9 o'clock on, the function reached its end without a `return`, so it would have given back `undefined`. Without the type of the result, you'd only have found that by trying the right hour." }],
    },
    { kind: "text", text: "Now a longer one. Here's what we want in plain sentences: *`best` takes an array of scores and gives back the highest one. If there are no scores, there's no highest one, so it gives back `null`.*" },
    {
      kind: "code", code: `${best}

console.log(best([12, 30, 7]));
console.log(best([]));`,
      then: [{ kind: "text", text: "Compare the plain sentences with the signature, `function best(scores: number[]): number | null`:\n\n- `best` is the name.\n- `scores: number[]` is the input, an array of numbers that we call `scores`.\n- `: number | null` is the result: a number, or `null` if there isn't one.\n\nThe signature is shorter and more exact, but it doesn't say everything. It doesn't tell you that you get the **highest** score, for example. A function that gives back the lowest one can have the very same signature." }],
    },
    { kind: "text", text: "That's why professionals write a few sentences with it. The signature and those sentences together are the **specification** of the function, or **spec** for short. In TypeScript, it usually goes in a comment right above the function." },
    {
      kind: "code", code: findSpec,
      then: [{ kind: "text", text: "Two parts of a spec are especially useful:\n\n- **What it requires.** This is about the inputs, and it's the job of whoever calls the function. It's also called the **precondition**.\n- **What it gives back.** This is the job of whoever writes the function. It's also called the **postcondition**.\n\nSo when something goes wrong, the spec tells you where to fix it. If someone looks for a name that isn't in the array, the call is wrong. If the name is there and the position is wrong, the function is wrong.\n\nA spec says **what** the function does, but not **how**. Then you can use it without reading its code, and someone can write a faster version without breaking your program." }],
    },
    { kind: "text", text: "Some functions don't give anything back, because printing is all they do. Their result type is `void`, which means \"nothing\"." },
    {
      kind: "code", code: `function greet(name: string): void {
  console.log(\`Hello \${name}\`);
}

greet("Ana");`,
      then: [{ kind: "text", text: "The signature tells you that there's no point in storing the result." }],
    },
    { kind: "text", text: "**How do you choose the types?** Start with the call. What do you have, and what do you need back?\n\n- Require as little as you can. If a function only needs an age, ask for a number and not for the whole person.\n- If there may be no answer, say so with `| null`.\n- If the answer is an array, nothing found is simply an empty array. You don't need `null` for that, and a loop over an empty array just works." },
  ],

  examples: [
    {
      kind: "predict", id: "pass-or-fail", title: "Pass or fail",
      text: "What does this print?",
      code: grade,
      output: ["pass", "fail"],
      why: "50 is just enough, because of the `>=`. The signature lists every possible answer, so whoever calls the function knows what to expect.",
      change: {
        text: "Now you need 60 points to pass. Change the function, so that the program prints `fail` twice.",
        output: ["fail", "fail"], uses: [],
        solution: grade.replace(">= 50", ">= 60"),
      },
    },
    {
      kind: "predict", id: "first-long-word", title: "The first long word",
      text: "What does this print?",
      code: firstLong,
      output: ["cloud", "null"],
      why: "`return` ends the function at the first word with more than 4 letters, so it never looks at storm. In the second array there's no such word, so the function gets to its last line.",
      change: {
        text: "Make it print `sun` twice, by changing the function.",
        output: ["sun", "sun"], uses: [],
        solution: firstLong.replace("> 4", "> 2"),
      },
    },
    {
      kind: "predict", id: "even-numbers", title: "Nothing found",
      text: "What does this print?",
      code: evens,
      output: ["[2, 4]", "0"],
      why: "The second array has no even numbers, so the function gives back an empty array. It's still an array, so you can ask for its length without checking anything first.",
      change: {
        text: "Make it print `[1, 3]` and `2`, by changing the function so that it finds the odd numbers.",
        output: ["[1, 3]", "2"], uses: [],
        solution: evens.replace("=== 0", "!== 0"),
      },
    },
  ],

  use: [
    {
      kind: "write", id: "ticket-types", title: "Write the signature",
      text: "The code inside `ticketPrice` is finished, but its types are missing. Its input `age` is a **number**, and it gives back a price, which is also a **number**. Write both types. The program then uses a loop to add up the prices in `total`.",
      code: ticketStart,
      checks: [
        { name: "visitors of 8, 30 and 70 pay 23", holds: { total: 23 } },
        { name: "it works for other visitors", given: { visitors: [3, 4] }, holds: { total: 10 } },
      ],
      types: [{ name: "`ticketPrice` takes a number and gives back a number", allows: ["const price: number = ticketPrice(5);"], refuses: ["ticketPrice(\"5\");", "const price: string = ticketPrice(5);"] }],
      hints: ["The type of the input goes after its name, inside the parentheses.", "The type of the result goes between `)` and `{`, with a colon in front of it."],
      solution: ticketStart.replace("(age) {", "(age: number): number {"),
    },
    {
      kind: "write", id: "longest-word-or-null", title: "From the signature to the code",
      text: "Write the inside of `longest`. It gives back the longest word in the array as a **string**, or `null` if the array is empty. No two words have the same length. You need a loop for this. The last line stores what your function gives back in `result`. There's a red line until your function has a `return`.",
      code: longestStart,
      checks: [
        { name: "thunder is the longest", holds: { result: "thunder" } },
        { name: "it works when the first word is the longest", given: { words: ["window", "door"] }, holds: { result: "window" } },
        { name: "it gives back null for an empty array", given: { words: [] }, holds: { result: null } },
      ],
      hints: ["Start with the empty array: if `list.length` is 0, return `null`.", "After that, there's at least one word. Start with `let found = list[0];`, and go through the words with a loop.", "When a word is longer than `found`, store it there. Return `found` after the loop."],
      solution: longestStart.replace("  \n}", `  if (list.length === 0) {
    return null;
  }
  let found = list[0];
  for (const word of list) {
    if (word.length > found.length) {
      found = word;
    }
  }
  return found;
}`),
    },
    {
      kind: "write", id: "missing-return", title: "Keep the promise",
      text: "`level` says how full a water tank is. It should give back the **string** `\"low\"` below 20 percent, `\"high\"` above 90 percent, and `\"fine\"` for everything between them. But the program doesn't compile. Fix the function without changing its signature. The program stores what it gives back in `result`.",
      code: levelStart,
      checks: [
        { name: "80 percent is fine", holds: { result: "fine" } },
        { name: "19 percent is low", given: { water: 19 }, holds: { result: "low" } },
        { name: "20 percent is fine", given: { water: 20 }, holds: { result: "fine" } },
        { name: "91 percent is high", given: { water: 91 }, holds: { result: "high" } },
      ],
      types: [{ name: "`level` still gives back one of the three words", allows: ["const a: \"low\" | \"fine\" | \"high\" = level(5);"], refuses: ["const a: number = level(5);", "level(\"5\");"] }],
      hints: ["What does the function give back for 50 percent?", "One `return` is missing, after the second `if`."],
      solution: levelStart.replace("    return \"high\";\n  }\n", "    return \"high\";\n  }\n  return \"fine\";\n"),
    },
    {
      kind: "write", id: "from-sentences", title: "From sentences to code",
      text: "Write the whole function yourself, with its types: *`initials` takes an array of names, and gives back one string with the first letter of each name.* So `[\"Ana\", \"Ben\"]` becomes `\"AB\"`, and an empty array becomes an empty string. Every name has at least one letter. You need a loop for this. The last line stores what your function gives back in `result`, a **string**.",
      code: "const names: string[] = [\"Ana\", \"Ben\"];\n\n\nconst result = initials(names);\n",
      checks: [
        { name: "Ana and Ben become AB", holds: { result: "AB" } },
        { name: "it works for three names", given: { names: ["Mia", "Leo", "Zoe"] }, holds: { result: "MLZ" } },
        { name: "an empty array becomes an empty string", given: { names: [] }, holds: { result: "" } },
      ],
      types: [{ name: "`initials` takes an array of strings and gives back a string", allows: ["const a: string = initials([\"Eva\"]);"], refuses: ["initials(\"Eva\");", "initials([5]);", "const a: number = initials([\"Eva\"]);"] }],
      hints: ["The signature is `function initials(list: string[]): string`.", "The first letter of a name is `name[0]`.", "Start with an empty string before the loop, and return it after the loop."],
      solution: `const names: string[] = ["Ana", "Ben"];

function initials(list: string[]): string {
  let letters = "";
  for (const name of list) {
    letters = letters + name[0];
  }
  return letters;
}

const result = initials(names);
`,
    },
  ],

  test: [
    [
      {
        kind: "write", id: "count-word", title: "How often?", needs: ["Q4", "D2", "F1", "F2"],
        text: "Write the function `count` with its types. It takes an array of strings, `list`, and a string, `word`, in that order. It gives back how often the word is in the array, which is a **number**. You need a loop for this. The last line stores what your function gives back in `result`.",
        code: "const votes: string[] = [\"red\", \"blue\", \"red\"];\n\n\nconst result = count(votes, \"red\");\n",
        checks: [
          { name: "red is there twice", holds: { result: 2 } },
          { name: "it works when it's there once", given: { votes: ["red"] }, holds: { result: 1 } },
          { name: "it works when it isn't there", given: { votes: ["blue", "green"] }, holds: { result: 0 } },
        ],
        types: [{ name: "`count` has the right types", allows: ["const a: number = count([\"a\"], \"a\");"], refuses: ["count(\"a\", [\"a\"]);", "count([1], \"a\");", "const a: string = count([\"a\"], \"a\");"] }],
        hints: ["The signature is `function count(list: string[], word: string): number`.", "Create a variable for the count before the loop, and return it after the loop."],
        solution: `const votes: string[] = ["red", "blue", "red"];

function count(list: string[], word: string): number {
  let found = 0;
  for (const item of list) {
    if (item === word) {
      found = found + 1;
    }
  }
  return found;
}

const result = count(votes, "red");
`,
      },
      {
        kind: "write", id: "total-above", title: "Only the large ones", needs: ["Q4", "D2", "F1", "F2"],
        text: "Write the function `sumAbove` with its types. It takes an array of numbers, `list`, and a number, `limit`, in that order. It adds up the numbers in the array that are greater than the limit, and gives back that **number**. You need a loop for this. The last line stores what your function gives back in `result`.",
        code: "const amounts: number[] = [5, 20, 30];\n\n\nconst result = sumAbove(amounts, 10);\n",
        checks: [
          { name: "20 and 30 add up to 50", holds: { result: 50 } },
          { name: "a number that's equal to the limit doesn't count", given: { amounts: [10, 11] }, holds: { result: 11 } },
          { name: "it works when nothing is above the limit", given: { amounts: [1, 2] }, holds: { result: 0 } },
        ],
        types: [{ name: "`sumAbove` has the right types", allows: ["const a: number = sumAbove([1], 0);"], refuses: ["sumAbove(1, [0]);", "sumAbove([\"a\"], 0);", "const a: string = sumAbove([1], 0);"] }],
        hints: ["The signature is `function sumAbove(list: number[], limit: number): number`.", "Create a variable for the sum before the loop, and return it after the loop."],
        solution: `const amounts: number[] = [5, 20, 30];

function sumAbove(list: number[], limit: number): number {
  let sum = 0;
  for (const amount of list) {
    if (amount > limit) {
      sum = sum + amount;
    }
  }
  return sum;
}

const result = sumAbove(amounts, 10);
`,
      },
    ],
    [
      {
        kind: "choice", id: "signature-find-person", title: "Which signature fits?", needs: ["T4", "F2"],
        text: "A function looks up someone's phone number, which is a string, by their name. Some people aren't in the phone book. Which signature fits best?",
        options: [
          { text: "`function phoneOf(name: string): string`", why: "This promises that there's always a phone number. Whoever calls it won't think of the people who aren't in the book." },
          { text: "`function phoneOf(name: string): string | null`", best: true, why: "It says that there may be no answer, and TypeScript makes the caller check for it." },
          { text: "`function phoneOf(name: string): void`", why: "Then the function doesn't give anything back, so nobody can call that number." },
        ],
      },
      {
        kind: "choice", id: "signature-find-books", title: "Which signature fits?", needs: ["T4", "F2"],
        text: "A function finds the titles of all the books by one author. Some authors don't have any books in the library. Which signature fits best?",
        options: [
          { text: "`function titlesBy(author: string): string`", why: "An author can have several books, but this only has room for one title." },
          { text: "`function titlesBy(author: string): string[] | null`", why: "This works, but now everyone has to check for `null` first. An empty array already says that there are no books." },
          { text: "`function titlesBy(author: string): string[]`", best: true, why: "If there are no books, you get an empty array. You can go through that with a loop without checking anything first." },
        ],
      },
    ],
    [
      {
        kind: "choice", id: "who-fixes-half", title: "Who has to fix it?", needs: ["F2"],
        text: "The spec of `half(value: number): number` says: *Requires: the value is even. Gives back: half of the value.* Someone calls `half(7)` and gets 3. What has to change?",
        options: [
          { text: "The call", best: true, why: "7 isn't even, so the caller didn't do what the spec requires. The function never promised anything for 7." },
          { text: "The function", why: "It does what the spec says for every even number. For other numbers, the spec promises nothing." },
          { text: "The types", why: "Both are numbers, so the types are right. That the value has to be even is something a type can't say." },
        ],
      },
      {
        kind: "choice", id: "who-fixes-first", title: "Who has to fix it?", needs: ["F2"],
        text: "The spec of `first(names: string[]): string` says: *Requires: the array isn't empty. Gives back: the name that comes first in the alphabet.* Someone calls `first([\"Eva\", \"Ana\"])` and gets `\"Eva\"`. What has to change?",
        options: [
          { text: "The call", why: "The array has two names, so the caller did what the spec requires." },
          { text: "The function", best: true, why: "The call was right, but the function gave back the first name in the array and not the first in the alphabet. It didn't keep its promise." },
          { text: "The types", why: "The result is a string, as the signature says. It's just the wrong string." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "same-ends", title: "Count with objects", needs: ["Q4", "D2", "D4"],
        text: "`pets` is an array of objects. Each has a `name`, which is a string, and an `age`, which is a number. Use a loop to add up the ages, and store that **number** in `years`.",
        code: "const pets = [{ name: \"Rex\", age: 4 }, { name: \"Tom\", age: 9 }];\n\n",
        checks: [
          { name: "4 and 9 add up to 13", holds: { years: 13 } },
          { name: "it works for one pet", given: { pets: [{ name: "Kit", age: 2 }] }, holds: { years: 2 } },
          { name: "without any pets, it's 0", given: { pets: [] }, holds: { years: 0 } },
        ],
        hints: ["Create `years` before the loop.", "In each round, add `pet.age`."],
        solution: "const pets = [{ name: \"Rex\", age: 4 }, { name: \"Tom\", age: 9 }];\n\nlet years = 0;\nfor (const pet of pets) {\n  years = years + pet.age;\n}\n",
      },
      {
        kind: "write", id: "open-tasks", title: "What's left to do", needs: ["Q4", "D2", "D4"],
        text: "`tasks` is an array of objects. Each has a `text`, which is a string, and `done`, which is a boolean. Use a loop to count the tasks that aren't done yet, and store that **number** in `left`.",
        code: "const tasks = [{ text: \"wash\", done: true }, { text: \"cook\", done: false }];\n\n",
        checks: [
          { name: "one task is left", holds: { left: 1 } },
          { name: "it works when they're all done", given: { tasks: [{ text: "wash", done: true }] }, holds: { left: 0 } },
          { name: "it works when none are done", given: { tasks: [{ text: "a", done: false }, { text: "b", done: false }] }, holds: { left: 2 } },
        ],
        hints: ["Create `left` before the loop.", "The condition is `!task.done`."],
        solution: "const tasks = [{ text: \"wash\", done: true }, { text: \"cook\", done: false }];\n\nlet left = 0;\nfor (const task of tasks) {\n  if (!task.done) {\n    left = left + 1;\n  }\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [{ title: "Based on: MIT 6.102, Reading 4: Specifications (CC BY-SA 4.0)", url: "https://web.mit.edu/6.102/www/sp25/classes/04-specifications/" }] },
};
