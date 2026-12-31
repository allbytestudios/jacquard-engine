// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
// Adapted from "Reading 2: Testing" of MIT 6.102 Software Construction. LICENSE.md says what was changed.
import type { Lesson } from "../lesson";

const ticketSpec = `/** Gives back the price of a ticket: 5 for anyone younger than 12, and 9 for everyone else. */`;
const ticketRight = `${ticketSpec}
function ticketPrice(age: number): number {
  if (age < 12) {
    return 5;
  }
  return 9;
}`;
const ticketWrong = ticketRight.replace("age < 12", "age <= 12");

const bestRight = `/** Gives back the highest score, or null if there are no scores. */
function best(scores: number[]): number | null {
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

const free = `/** Says whether sending an order is free. It is from 50 up. */
function isFree(total: number): boolean {
  return total >= 50;
}

const below = isFree(20) === false;
const above = isFree(80) === true;
`;

const larger = `/** Gives back the larger of two numbers. If they're the same, it gives back that number. */
function larger(a: number, b: number): number {
  if (a > b) {
    return a;
  }
  return b;
}

`;

const countSpec = `/** Counts how often the letter is in the word. */
function countLetter(word: string, letter: string): number {
  let count = 0;
  for (const next of word) {
    if (next === letter) {
      count = count + 1;
    }
  }
  return count;
}
`;

const discountStart = `const amount = 200;

/** Gives back what someone pays: 10 less if the price is 100 or more, and the full price otherwise. */
function toPay(price: number): number {
  
}

const result = toPay(amount);

`;

const seniorSpec = `/** Says whether someone travels for free: younger than 6, or 70 and older. */
function ridesFree(age: number): boolean {
  return age < 6 || age >= 70;
}

`;
const passSpec = `/** Gives back "low" below 10, "high" above 20, and "fine" for everything between them, 10 and 20 included. */
function check(value: number): "low" | "fine" | "high" {
  if (value < 10) {
    return "low";
  }
  if (value > 20) {
    return "high";
  }
  return "fine";
}

`;

export const testCases: Lesson = {
  id: "F5",
  title: "Writing test cases",
  goal: "Choose a few test cases that find the mistakes in a function.",
  typed: true,

  explain: [
    { kind: "text", text: "You've written a function. How do you know that it works? You could read it again, but you'd read what you **meant** to write. It's better to try it out.\n\nA **test case** confirms that the code does what the spec says. It has two parts: an input, and the result that you expect for it. This program has two test cases for `ticketPrice`." },
    {
      kind: "code", code: `${ticketRight}

console.log(ticketPrice(8) === 5);
console.log(ticketPrice(30) === 9);`,
      then: [{ kind: "text", text: "`ticketPrice(8) === 5` asks whether an 8-year-old pays 5. If it prints `true`, the test case **passes**. If it prints `false`, it **fails**.\n\nThe expected result has to come from the spec. If you run the function first and copy what it gives back, the test case only says that the function does what it does." }],
    },
    { kind: "text", text: "Two passing test cases don't mean that the function is right. The next one has a mistake. Read the spec, and see which test case notices it." },
    {
      kind: "code", code: `${ticketWrong}

console.log(ticketPrice(8) === 5);
console.log(ticketPrice(30) === 9);
console.log(ticketPrice(12) === 9);`,
      then: [{ kind: "text", text: "Only the last one does. The spec says **younger** than 12, but the code has `<=`, so someone who is exactly 12 pays too little. For everyone else, the function is right." }],
    },
    { kind: "text", text: "So which test cases do you need? You can't try everything. There are far too many numbers, and even more strings. Trying a few inputs that come to mind isn't enough either, as you just saw. Here's a better way:\n\n- **Divide the inputs into groups** that the function should treat in the same way. For the ticket, that's everyone younger than 12, and everyone else. Take one input from each group.\n- **Test the borders between the groups.** That's where most mistakes are, because it's easy to mix up `<` and `<=`, or to be off by one. For the ticket, that's 11 and 12.\n- **Test what's special.** For an array, that's an empty one, one with a single value, and the first and the last position. For a number, think of 0 and of numbers below 0." },
    { kind: "text", text: "This is what that looks like for `best`. Each test case has a name, so you can see which one fails, and `allPass` is true only when they all pass." },
    {
      kind: "code", code: `${bestRight}

const inTheMiddle = best([3, 9, 5]) === 9;
const last = best([3, 5, 9]) === 9;
const belowZero = best([-4, -2, -7]) === -2;
const single = best([6]) === 6;
const empty = best([]) === null;

const allPass = inTheMiddle && last && belowZero && single && empty;
console.log(allPass);`,
      then: [{ kind: "text", text: "Each one looks for a different mistake. `belowZero`, for example, finds a function that starts with `let highest = 0`. A sixth test case like `best([2, 8, 4]) === 8` wouldn't add anything, because it's in the same group as the first.\n\nYou want a set of test cases that's small, but in which every group is there." }],
    },
    { kind: "text", text: "**When do you write them?** Many professionals write the test cases first, before the function. This is called **test-first programming**. You need the spec for the test cases anyway, and you find out early if the spec isn't clear. When all of them pass, you know that you're done.\n\nKeep the test cases afterwards, and run them again after every change. If you break something that used to work, you'll know right away.\n\nTest cases can show that there's a mistake, but they can't prove that there are none. So it matters which ones you choose." },
    { kind: "text", text: "**How do we check your test cases?** We test your tests. First they have to pass with the right function. Then we run them with other versions of it, which each have one mistake, and your test cases have to notice every one of them." },
  ],

  examples: [
    {
      kind: "predict", id: "which-one-fails", title: "Which one fails?",
      text: "This function has a mistake. What do the test cases print?",
      code: `/** Says whether someone may vote. You can from 18 up. */
function mayVote(age: number): boolean {
  return age > 18;
}

console.log(mayVote(10) === false);
console.log(mayVote(18) === true);
console.log(mayVote(40) === true);`,
      output: ["true", "false", "true"],
      why: "`mayVote(18)` gives back `false`, but the spec says that you may vote at 18. Only the border shows the mistake.",
      change: {
        text: "Fix the function, so that all three test cases print `true`.",
        output: ["true", "true", "true"], uses: [],
        solution: `/** Says whether someone may vote. You can from 18 up. */
function mayVote(age: number): boolean {
  return age >= 18;
}

console.log(mayVote(10) === false);
console.log(mayVote(18) === true);
console.log(mayVote(40) === true);`,
      },
    },
    {
      kind: "predict", id: "starts-at-zero", title: "Below zero",
      text: "This function has a mistake too. What do the test cases print?",
      code: `/** Gives back the highest temperature. Requires: there's at least one. */
function warmest(temperatures: number[]): number {
  let highest = 0;
  for (const temperature of temperatures) {
    if (temperature > highest) {
      highest = temperature;
    }
  }
  return highest;
}

console.log(warmest([12, 19, 15]) === 19);
console.log(warmest([-8, -3]) === -3);`,
      output: ["true", "false"],
      why: "The function starts at 0, and no temperature below zero is higher than that. So in winter, it gives back 0, which isn't even in the array.",
      change: {
        text: "Fix the function, so that both test cases print `true`.",
        output: ["true", "true"], uses: [],
        solution: `/** Gives back the highest temperature. Requires: there's at least one. */
function warmest(temperatures: number[]): number {
  let highest = temperatures[0];
  for (const temperature of temperatures) {
    if (temperature > highest) {
      highest = temperature;
    }
  }
  return highest;
}

console.log(warmest([12, 19, 15]) === 19);
console.log(warmest([-8, -3]) === -3);`,
      },
    },
    {
      kind: "predict", id: "wrong-test", title: "Who's wrong?",
      text: "Sometimes the test case itself is wrong. What does this print?",
      code: `/** Gives back the number of letters in all the words together. */
function letters(words: string[]): number {
  let total = 0;
  for (const word of words) {
    total = total + word.length;
  }
  return total;
}

console.log(letters([]) === 0);
console.log(letters(["sun", "sky"]) === 5);`,
      output: ["true", "false"],
      why: "The function is right, because sun and sky have 6 letters together. When a test case fails, look at both sides. Work out the answer from the spec before you change any code.",
      change: {
        text: "Fix the test case, so that the program prints `true` twice.",
        output: ["true", "true"], uses: [],
        solution: `/** Gives back the number of letters in all the words together. */
function letters(words: string[]): number {
  let total = 0;
  for (const word of words) {
    total = total + word.length;
  }
  return total;
}

console.log(letters([]) === 0);
console.log(letters(["sun", "sky"]) === 6);`,
      },
    },
  ],

  use: [
    {
      kind: "write", id: "missing-border", title: "The missing test case",
      text: "There are already two test cases for `isFree`, `below` and `above`, but they miss a common mistake. Add the test case that's missing. Then create `allPass`, a **boolean** that's true only when all three of them pass.",
      code: free,
      checks: [
        { name: "your test cases pass with the right function", holds: { allPass: true } },
        { name: "they notice when an order of exactly 50 isn't free", versions: { isFree: "function isFree(total) { return total > 50; }" }, holds: { allPass: false } },
        { name: "they notice when only an order of exactly 50 is free", versions: { isFree: "function isFree(total) { return total === 50; }" }, holds: { allPass: false } },
        { name: "they notice when everything is free", versions: { isFree: "function isFree(total) { return true; }" }, holds: { allPass: false } },
      ],
      hints: ["Where's the border between paying and not paying?", "The spec says that it's free from 50 up. So what should `isFree(50)` give back?", "Join the three test cases with `&&`: `const allPass = below && border && above;`"],
      solution: `${free}const border = isFree(50) === true;
const allPass = below && border && above;
`,
    },
    {
      kind: "write", id: "test-larger", title: "Test a small function",
      text: "Write test cases for `larger`. Think about which groups of inputs there are: which of the two numbers can be the larger one? Then create `allPass`, a **boolean** that's true only when all your test cases pass.",
      code: larger,
      checks: [
        { name: "your test cases pass with the right function", holds: { allPass: true } },
        { name: "they notice when it always gives back the first number", versions: { larger: "function larger(a, b) { return a; }" }, holds: { allPass: false } },
        { name: "they notice when it always gives back the second number", versions: { larger: "function larger(a, b) { return b; }" }, holds: { allPass: false } },
        { name: "they notice when two equal numbers go wrong", versions: { larger: "function larger(a, b) { if (a > b) { return a; } if (b > a) { return b; } return 0; }" }, holds: { allPass: false } },
      ],
      hints: ["There are three groups: the first number is larger, the second is larger, or they're the same.", "A test case looks like this: `const first = larger(9, 4) === 9;`", "For equal numbers, don't use 0. A function that gives back 0 by mistake would pass."],
      solution: `${larger}const first = larger(9, 4) === 9;
const second = larger(4, 9) === 9;
const same = larger(5, 5) === 5;
const allPass = first && second && same;
`,
    },
    {
      kind: "write", id: "test-count-letter", title: "Test a function with a loop",
      text: "Write test cases for `countLetter`. A string is a bit like an array, so think of an empty one, of the first and the last letter, and of a word that doesn't have the letter at all. Then create `allPass`, a **boolean** that's true only when all your test cases pass. You don't have to write a loop yourself.",
      code: `${countSpec}
`,
      checks: [
        { name: "your test cases pass with the right function", holds: { allPass: true } },
        { name: "they notice when it stops at the first one it finds", versions: { countLetter: "function countLetter(word, letter) { return word.includes(letter) ? 1 : 0; }" }, holds: { allPass: false } },
        { name: "they notice when it skips the first letter", versions: { countLetter: "function countLetter(word, letter) { let count = 0; for (let i = 1; i < word.length; i++) if (word[i] === letter) count++; return count; }" }, holds: { allPass: false } },
        { name: "they notice when it skips the last letter", versions: { countLetter: "function countLetter(word, letter) { let count = 0; for (let i = 0; i < word.length - 1; i++) if (word[i] === letter) count++; return count; }" }, holds: { allPass: false } },
        { name: "they notice when it counts all the letters", versions: { countLetter: "function countLetter(word, letter) { return word.length; }" }, holds: { allPass: false } },
        { name: "they notice when a word without the letter goes wrong", versions: { countLetter: "function countLetter(word, letter) { let count = 0; for (const next of word) if (next === letter) count++; return word !== \"\" && count === 0 ? 1 : count; }" }, holds: { allPass: false } },
        { name: "they notice when an empty string goes wrong", versions: { countLetter: "function countLetter(word, letter) { if (word === \"\") return 1; let count = 0; for (const next of word) if (next === letter) count++; return count; }" }, holds: { allPass: false } },
      ],
      hints: ["`countLetter(\"anna\", \"a\")` should be 2. That one covers both the first and the last letter.", "What should `countLetter(\"\", \"a\")` give back?", "Join all your test cases with `&&` in `allPass`."],
      solution: `${countSpec}
const bothEnds = countLetter("anna", "a") === 2;
const none = countLetter("sun", "a") === 0;
const empty = countLetter("", "a") === 0;
const allPass = bothEnds && none && empty;
`,
    },
    {
      kind: "write", id: "test-first", title: "Test first",
      text: "Now do it like a professional. Read the spec of `toPay`, and write the test cases first, in `allPass`, a **boolean** that's true only when they all pass. Then write the inside of the function, until your own test cases pass. The program also stores what your function gives back in `result`, a **number**, and we'll check that too.",
      code: discountStart,
      checks: [
        { name: "a price of 200 becomes 190, and your test cases pass", holds: { result: 190, allPass: true } },
        { name: "a price of 99 stays the same", given: { amount: 99 }, holds: { result: 99 } },
        { name: "a price of 100 becomes 90", given: { amount: 100 }, holds: { result: 90 } },
        { name: "your test cases notice when 100 isn't cheaper", versions: { toPay: "function toPay(price) { return price > 100 ? price - 10 : price; }" }, holds: { allPass: false } },
        { name: "they notice when everything is cheaper", versions: { toPay: "function toPay(price) { return price - 10; }" }, holds: { allPass: false } },
        { name: "they notice when nothing is cheaper", versions: { toPay: "function toPay(price) { return price; }" }, holds: { allPass: false } },
        { name: "they notice when it takes off 10 percent and not 10", versions: { toPay: "function toPay(price) { return price >= 100 ? price * 0.9 : price; }" }, holds: { allPass: false } },
      ],
      hints: ["There are two groups: prices of 100 or more, and prices below that. Take one from each, and the border.", "For a price of 100, taking off 10 and taking off 10 percent give the same answer. So also test a larger price, like 200.", "Inside the function, use `if (price >= 100)`."],
      solution: `${discountStart.replace("  \n}", "  if (price >= 100) {\n    return price - 10;\n  }\n  return price;\n}")}const small = toPay(30) === 30;
const border = toPay(100) === 90;
const large = toPay(200) === 190;
const allPass = small && border && large;
`,
    },
  ],

  test: [
    [
      {
        kind: "write", id: "test-rides-free", title: "On the bus", needs: ["Q2", "F1", "F5"],
        text: "Write test cases for `ridesFree`. Then create `allPass`, a **boolean** that's true only when all your test cases pass.",
        code: seniorSpec,
        checks: [
          { name: "your test cases pass with the right function", holds: { allPass: true } },
          { name: "they notice when someone who is 6 rides for free", versions: { ridesFree: "function ridesFree(age) { return age <= 6 || age >= 70; }" }, holds: { allPass: false } },
          { name: "they notice when someone who is 70 has to pay", versions: { ridesFree: "function ridesFree(age) { return age < 6 || age > 70; }" }, holds: { allPass: false } },
          { name: "they notice when young children have to pay", versions: { ridesFree: "function ridesFree(age) { return age >= 70; }" }, holds: { allPass: false } },
          { name: "they notice when everyone who is 7 or older rides for free", versions: { ridesFree: "function ridesFree(age) { return age !== 6; }" }, holds: { allPass: false } },
        ],
        hints: ["There are three groups: young children, older people, and everyone between them.", "There are two borders, at 6 and at 70. Read the spec again to see on which side they belong."],
        solution: `${seniorSpec}const child = ridesFree(3) === true;
const six = ridesFree(6) === false;
const adult = ridesFree(40) === false;
const seventy = ridesFree(70) === true;
const allPass = child && six && adult && seventy;
`,
      },
      {
        kind: "write", id: "test-check-value", title: "Low, fine or high", needs: ["Q3", "F1", "F5"],
        text: "Write test cases for `check`. Then create `allPass`, a **boolean** that's true only when all your test cases pass.",
        code: passSpec,
        checks: [
          { name: "your test cases pass with the right function", holds: { allPass: true } },
          { name: "they notice when 10 is low", versions: { check: "function check(value) { return value <= 10 ? \"low\" : value > 20 ? \"high\" : \"fine\"; }" }, holds: { allPass: false } },
          { name: "they notice when 20 is high", versions: { check: "function check(value) { return value < 10 ? \"low\" : value >= 20 ? \"high\" : \"fine\"; }" }, holds: { allPass: false } },
          { name: "they notice when nothing is low", versions: { check: "function check(value) { return value > 20 ? \"high\" : \"fine\"; }" }, holds: { allPass: false } },
          { name: "they notice when nothing is high", versions: { check: "function check(value) { return value < 10 ? \"low\" : \"fine\"; }" }, holds: { allPass: false } },
        ],
        hints: ["There are three groups, one for each answer.", "There are two borders, at 10 and at 20. Read the spec again to see on which side they belong."],
        solution: `${passSpec}const low = check(4) === "low";
const ten = check(10) === "fine";
const twenty = check(20) === "fine";
const high = check(35) === "high";
const allPass = low && ten && twenty && high;
`,
      },
    ],
    [
      {
        kind: "choice", id: "next-test-average", title: "Which one adds the most?", needs: ["T6", "F5"],
        text: "`average` gives back the average of an array of numbers, or `null` if the array is empty. There's one test case so far: `average([2, 4]) === 3`. Which one should you add next?",
        options: [
          { text: "`average([4, 6]) === 5`", why: "This is in the same group as the one you have: an array with a few numbers. If one passes, the other almost certainly does too." },
          { text: "`average([]) === null`", best: true, why: "An empty array is a group of its own. A function that forgets it divides by 0 and gives back `NaN`." },
          { text: "`average([1, 2, 3, 4, 5, 6, 7, 8, 9]) === 5`", why: "It's longer, but it's still an array with a few numbers. The size alone doesn't make it a new group." },
        ],
      },
      {
        kind: "choice", id: "next-test-discount", title: "Which one adds the most?", needs: ["T6", "F5"],
        text: "`isLate` says whether a book is late. It is after more than 14 days. There are two test cases so far: `isLate(3) === false` and `isLate(30) === true`. Which one should you add next?",
        options: [
          { text: "`isLate(14) === false`", best: true, why: "This is the border. A function with `>=` in place of `>` passes the other two, but not this one." },
          { text: "`isLate(5) === false`", why: "This is in the same group as 3 days, so it finds the same mistakes." },
          { text: "`isLate(1000) === true`", why: "It's a very large number, but the function should treat it just like 30." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-from-tests", title: "Let the test cases help", needs: ["Q4", "D2", "F2", "F5"],
        text: "The test cases for `smallest` are right, but the function has a mistake, so `allPass` is `false`. Fix the function. It uses a loop to find the lowest number in an array, and gives back that **number**, or `null` for an empty array. At the end, the program also stores what your function gives back for other numbers in `other`.",
        code: `/** Gives back the lowest number, or null if there are no numbers. */
function smallest(numbers: number[]): number | null {
  if (numbers.length === 0) {
    return null;
  }
  let lowest = 0;
  for (const value of numbers) {
    if (value < lowest) {
      lowest = value;
    }
  }
  return lowest;
}

const belowZero = smallest([3, -5, 2]) === -5;
const aboveZero = smallest([8, 4, 6]) === 4;
const empty = smallest([]) === null;
console.log(belowZero, aboveZero, empty);

const allPass = belowZero && aboveZero && empty;
const other = smallest([70, 50, 60]);
`,
        checks: [{ name: "the test cases pass, and `other` is 50", holds: { allPass: true, other: 50 } }],
        hints: ["Which test case fails? What's different about its numbers?", "With which value should `lowest` start, so that it's always one of the numbers?"],
        solution: `/** Gives back the lowest number, or null if there are no numbers. */
function smallest(numbers: number[]): number | null {
  if (numbers.length === 0) {
    return null;
  }
  let lowest = numbers[0];
  for (const value of numbers) {
    if (value < lowest) {
      lowest = value;
    }
  }
  return lowest;
}

const belowZero = smallest([3, -5, 2]) === -5;
const aboveZero = smallest([8, 4, 6]) === 4;
const empty = smallest([]) === null;
console.log(belowZero, aboveZero, empty);

const allPass = belowZero && aboveZero && empty;
const other = smallest([70, 50, 60]);
`,
      },
      {
        kind: "write", id: "repair-from-tests-2", title: "Let the test cases help", needs: ["Q4", "D1", "F2", "F5"],
        text: "The test cases for `isAll` are right, but the function has a mistake, so `allPass` is `false`. Fix the function. It uses a loop to find out whether every letter in a word is the same as `letter`, and gives back a **boolean**. For an empty word, that's `true`, because no letter is different. At the end, the program also stores what your function gives back for another word in `other`.",
        code: `/** Says whether every letter in the word is the given letter. For an empty word, that's true. */
function isAll(word: string, letter: string): boolean {
  for (const next of word) {
    if (next === letter) {
      return true;
    }
  }
  return true;
}

const all = isAll("aaa", "a") === true;
const oneDifferent = isAll("aab", "a") === false;
const empty = isAll("", "a") === true;
console.log(all, oneDifferent, empty);

const allPass = all && oneDifferent && empty;
const other = isAll("zzzy", "z");
`,
        checks: [{ name: "the test cases pass, and `other` is false", holds: { allPass: true, other: false } }],
        hints: ["Which test case fails? How many letters does the loop look at?", "You can only be sure that all the letters are the same after the loop. Inside the loop, look for one that's different."],
        solution: `/** Says whether every letter in the word is the given letter. For an empty word, that's true. */
function isAll(word: string, letter: string): boolean {
  for (const next of word) {
    if (next !== letter) {
      return false;
    }
  }
  return true;
}

const all = isAll("aaa", "a") === true;
const oneDifferent = isAll("aab", "a") === false;
const empty = isAll("", "a") === true;
console.log(all, oneDifferent, empty);

const allPass = all && oneDifferent && empty;
const other = isAll("zzzy", "z");
`,
      },
    ],
    [
      {
        kind: "write", id: "sum-or-null", title: "A function with a result that can be missing", needs: ["Q4", "D2", "T4", "F2"],
        text: "Write the inside of `firstNegative`. It gives back the first number in the array that's below 0, which is a **number**, or `null` if there isn't one. You need a loop for this. The last line stores what your function gives back in `result`.",
        code: "const values: number[] = [4, -2, 7, -9];\n\nfunction firstNegative(list: number[]): number | null {\n  \n}\n\nconst result = firstNegative(values);\n",
        checks: [
          { name: "-2 is the first one below 0", holds: { result: -2 } },
          { name: "it gives back null when there are none", given: { values: [0, 5] }, holds: { result: null } },
          { name: "it gives back null for an empty array", given: { values: [] }, holds: { result: null } },
        ],
        hints: ["As soon as you find one, you can return it from inside the loop.", "If the loop ends without finding one, return `null` after it."],
        solution: "const values: number[] = [4, -2, 7, -9];\n\nfunction firstNegative(list: number[]): number | null {\n  for (const value of list) {\n    if (value < 0) {\n      return value;\n    }\n  }\n  return null;\n}\n\nconst result = firstNegative(values);\n",
      },
      {
        kind: "write", id: "find-short", title: "A function with a result that can be missing", needs: ["Q4", "D1", "D2", "T4", "F2"],
        text: "Write the inside of `lastShort`. It gives back the last word in the array with fewer than 4 letters, which is a **string**, or `null` if there isn't one. You need a loop for this. The last line stores what your function gives back in `result`.",
        code: "const words: string[] = [\"sun\", \"sky\", \"cloud\"];\n\nfunction lastShort(list: string[]): string | null {\n  \n}\n\nconst result = lastShort(words);\n",
        checks: [
          { name: "sky is the last short one", holds: { result: "sky" } },
          { name: "it gives back null when there are none", given: { words: ["window"] }, holds: { result: null } },
          { name: "it gives back null for an empty array", given: { words: [] }, holds: { result: null } },
        ],
        hints: ["You have to look at all the words, because a later one can be short too. So don't return inside the loop.", "Start with `let found: string | null = null;` and give it a new value for every short word."],
        solution: "const words: string[] = [\"sun\", \"sky\", \"cloud\"];\n\nfunction lastShort(list: string[]): string | null {\n  let found: string | null = null;\n  for (const word of list) {\n    if (word.length < 4) {\n      found = word;\n    }\n  }\n  return found;\n}\n\nconst result = lastShort(words);\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [{ title: "Based on: MIT 6.102, Reading 2: Testing (CC BY-SA 4.0)", url: "https://web.mit.edu/6.102/www/sp25/classes/02-testing/" }] },
};
