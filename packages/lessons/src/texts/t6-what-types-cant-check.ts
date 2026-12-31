// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
// Adapted from "Reading 1: Static Checking" of MIT 6.102 Software Construction. LICENSE.md says what was changed.
import type { Lesson } from "../lesson";

const discount = `const price: number = 20;
const discount: number = 5;

const total = price + discount;
console.log(total);`;

const empty = `const books: { title: string }[] = [];

console.log(books[0].title);`;

const past = `const scores: number[] = [12, 7];
const third = scores[2];

console.log(third);
console.log(third * 2);`;

const shared = `const cookies = 12;
const people = 0;
const each = cookies / people;

console.log(each);`;

const huge = `const big = 9007199254740992;

console.log(big + 1 === big);
console.log(0.1 + 0.2 === 0.3);`;

const agesStart = `const ages: number[] = [14, -3, 40, 200];
let impossible = 0;

`;

export const whatTypesCantCheck: Lesson = {
  id: "T6",
  title: "What types can't check",
  goal: "Know which mistakes TypeScript finds for you, and which ones you have to look for yourself.",
  typed: true,

  explain: [
    { kind: "text", text: "Types catch a lot of mistakes, but a program without red lines can still be wrong. This shop gives a discount of 5. What does it print, and is that right?" },
    {
      kind: "code", code: discount,
      then: [{ kind: "text", text: "The customer pays more because of the discount. Every type is right, because adding two numbers gives a number. But the program should have subtracted. TypeScript knows **which kind of value** you have. It doesn't know **what you meant**." }],
    },
    { kind: "text", text: "It helps to know that a mistake can be found at three moments:\n\n- **Before the program runs.** This is known as static checking. A red line belongs here, for example when a word is misspelled or a value has the wrong type.\n- **While the program runs.** This is known as dynamic checking. The program stops with an error.\n- **Not at all.** The program goes on with a wrong value, and you have to notice it yourself.\n\nEarlier is better. With a red line, you know about the mistake while you're still typing. With a wrong value, you may only hear about it from a customer." },
    { kind: "text", text: "Here's one that's only found while the program runs. There's no red line, so run it and read the error. Then put a book in the array to repair it, such as `{ title: \"Dune\" }`." },
    {
      kind: "code", code: empty, repaired: empty.replace("= [];", "= [{ title: \"Dune\" }];"),
      then: [{ kind: "text", text: "The type says what each value in the array looks like, but not **how many** there are. So TypeScript couldn't know that the first position was empty. JavaScript found out when it got there, and stopped." }],
    },
    { kind: "text", text: "And this is the third kind, where nobody warns you. The array has two scores, and we ask for a third one." },
    {
      kind: "code", code: past,
      then: [{ kind: "text", text: "TypeScript thinks that `third` is a number, because it comes from an array of numbers. In fact it's `undefined`, and multiplying that gives `NaN`. The program doesn't stop. It just keeps calculating with a value that means nothing." }],
    },
    { kind: "text", text: "The rule behind all of this is that a type describes a **whole group of values**, and TypeScript can't check what depends on **one particular value** in that group. Dividing is a good example, because it works for every number except one." },
    {
      kind: "code", code: shared,
      then: [{ kind: "text", text: "`0` is a perfectly good number, so the types are right. In some languages, like Python, the program would stop here with an error. JavaScript gives you `Infinity` and goes on. So before you divide, ask yourself whether the number could be 0." }],
    },
    { kind: "text", text: "Numbers have one more surprise. A computer has a limited amount of space for each number, so very large numbers and many decimals are rounded. What do you expect here?" },
    {
      kind: "code", code: huge,
      then: [{ kind: "text", text: "The first line says that adding 1 made no difference. Above roughly 9 quadrillion, JavaScript can't store every whole number anymore. The second one is `false`, because 0.1 and 0.2 can't be stored exactly, so there's a tiny difference.\n\nThis isn't special to JavaScript. Most languages store decimals in the same way. For everyday numbers it rarely matters, but it's a good reason to count money in cents." }],
    },
    { kind: "text", text: "Remember also that the types are taken out before the program runs. If your data comes from a file, or from something that a person typed, nothing checks that it really has the type you wrote down. Your program has to do that." },
    { kind: "text", text: "**So what can you do about the rest?** Write down what you're assuming, and check it.\n\n- A type is an assumption that the computer checks for you, so write types that are as precise as they can be.\n- For what a type can't say, such as \"an age is never below 0\", use an `if`.\n- For what the program is meant to do, use test cases. You'll write your own at the end of this chapter." },
  ],

  examples: [
    {
      kind: "predict", id: "wrong-average", title: "The average",
      text: "This should print the average of two numbers. What does it really print?",
      code: `const first: number = 4;
const second: number = 8;

console.log(first + second / 2);`,
      output: ["8"],
      why: "Dividing comes before adding, so this is 4 plus 4. The average should be 6. The types are fine, because the wrong answer is a number too.",
      change: {
        text: "Make it print `6`, the real average. Keep both numbers as they are.",
        output: ["6"], uses: [],
        solution: `const first: number = 4;
const second: number = 8;

console.log((first + second) / 2);`,
      },
    },
    {
      kind: "predict", id: "past-the-end", title: "Past the end",
      text: "What does this print?",
      code: `const names: string[] = ["Ana", "Ben"];
const last = names[names.length];

console.log(last);`,
      output: ["undefined"],
      why: "The length is 2, but the last position is 1. TypeScript believes that `last` is a string, so it doesn't warn you.",
      change: {
        text: "Make it print `Ben`, by fixing the position. It should also work if someone adds more names.",
        output: ["Ben"], uses: ["list"],
        solution: `const names: string[] = ["Ana", "Ben"];
const last = names[names.length - 1];

console.log(last);`,
      },
    },
    {
      kind: "predict", id: "no-visitors", title: "Nobody came",
      text: "What does this print?",
      code: `const visitors: number[] = [];
let total = 0;

for (const count of visitors) {
  total = total + count;
}
console.log(total);
console.log(total / visitors.length);`,
      output: ["0", "NaN"],
      why: "The total is 0, which is right. But then the program divides 0 by 0, and that has no answer, so you get `NaN`. An empty array is a value that's easy to forget.",
      change: {
        text: "Make it print `6` and `3`, by adding numbers to the array.",
        output: ["6", "3"], uses: ["list"],
        solution: `const visitors: number[] = [2, 4];
let total = 0;

for (const count of visitors) {
  total = total + count;
}
console.log(total);
console.log(total / visitors.length);`,
      },
    },
  ],

  use: [
    {
      kind: "write", id: "impossible-ages", title: "Impossible ages",
      text: "`ages` is an array of numbers, but some of them can't be the age of a person. Use a loop to count the ages that are below 0 or above 130, and store that **number** in `impossible`. We've already created it for you.",
      code: agesStart,
      checks: [
        { name: "-3 and 200 are impossible", holds: { impossible: 2 } },
        { name: "0 and 130 are possible", given: { ages: [0, 130, 131] }, holds: { impossible: 1 } },
        { name: "it works when they're all fine", given: { ages: [8, 35] }, holds: { impossible: 0 } },
      ],
      hints: ["The question has two parts, and one of them is enough. Which sign means \"or\" between conditions?", "The condition is `age < 0 || age > 130`."],
      solution: `${agesStart}for (const age of ages) {
  if (age < 0 || age > 130) {
    impossible = impossible + 1;
  }
}
`,
    },
    {
      kind: "write", id: "safe-share", title: "Share the cookies",
      text: "`each` should say how many cookies everyone gets. It's a **number** if there are people, and `null` if there are none, because then the question has no answer. Right now, it's `Infinity` when `people` is 0. Fix that.",
      code: "const cookies: number = 12;\nconst people: number = 4;\nlet each: number | null = null;\n\neach = cookies / people;\n",
      checks: [
        { name: "with 4 people, everyone gets 3", holds: { each: 3 } },
        { name: "without any people, there's no answer", given: { people: 0 }, holds: { each: null } },
        { name: "without any cookies, everyone gets 0", given: { cookies: 0 }, holds: { each: 0 } },
      ],
      hints: ["`each` is already `null`. When should it get another value?", "Put the last line inside `if (people > 0) { }`."],
      solution: "const cookies: number = 12;\nconst people: number = 4;\nlet each: number | null = null;\n\nif (people > 0) {\n  each = cookies / people;\n}\n",
    },
    {
      kind: "write", id: "newest-message", title: "The newest message",
      text: "`newest` should be the last message in the array, which is a **string**. If there are no messages, it should be `\"no messages\"`. This program works for some arrays, but not for all of them. TypeScript doesn't warn you, so think about which array causes the problem, and fix the program.",
      code: "const messages: string[] = [\"Hi!\", \"Are you there?\"];\n\nconst newest = messages[messages.length - 1];\nconsole.log(newest);\n",
      checks: [
        { name: "Are you there? is the newest", holds: { newest: "Are you there?" } },
        { name: "it works when there's only one", given: { messages: ["Hello"] }, holds: { newest: "Hello" } },
        { name: "it works when there are none", given: { messages: [] }, holds: { newest: "no messages" } },
      ],
      hints: ["What's in `newest` when the array is empty? Try it out.", "It's `undefined` then, so you can use `??` with a default."],
      solution: "const messages: string[] = [\"Hi!\", \"Are you there?\"];\n\nconst newest = messages[messages.length - 1] ?? \"no messages\";\nconsole.log(newest);\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "average-steps", title: "Steps per day", needs: ["Q4", "D2", "D5", "T4", "T6"],
        text: "`steps` is an array of numbers, one for each day. The loop already adds them up. Store the average in `average`, which is a **number**. If the array is empty, there's no average, so it should be `null`.",
        code: "const steps: number[] = [4000, 8000];\nlet total = 0;\nlet average: number | null = null;\n\nfor (const count of steps) {\n  total = total + count;\n}\n\n",
        checks: [
          { name: "the average of 4000 and 8000 is 6000", holds: { average: 6000 } },
          { name: "it works for one day", given: { steps: [500] }, holds: { average: 500 } },
          { name: "without any days, there's no average", given: { steps: [] }, holds: { average: null } },
          { name: "a day without steps still counts", given: { steps: [0, 0] }, holds: { average: 0 } },
        ],
        hints: ["What would you divide by if the array is empty?", "Only divide if `steps.length` is greater than 0."],
        solution: "const steps: number[] = [4000, 8000];\nlet total = 0;\nlet average: number | null = null;\n\nfor (const count of steps) {\n  total = total + count;\n}\n\nif (steps.length > 0) {\n  average = total / steps.length;\n}\n",
      },
      {
        kind: "write", id: "price-per-item", title: "The price of one", needs: ["Q4", "D2", "D5", "T4", "T6"],
        text: "Each number in `boxes` says how many pens a box has. The loop already adds them up. All the pens together cost `cost`. Store the price of one pen in `each`, which is a **number**. If there are no pens, there's no price, so it should be `null`.",
        code: "const boxes: number[] = [10, 15];\nconst cost: number = 50;\nlet pens = 0;\nlet each: number | null = null;\n\nfor (const box of boxes) {\n  pens = pens + box;\n}\n\n",
        checks: [
          { name: "25 pens for 50 cost 2 each", holds: { each: 2 } },
          { name: "it works for one box", given: { boxes: [5] }, holds: { each: 10 } },
          { name: "without any boxes, there's no price", given: { boxes: [] }, holds: { each: null } },
          { name: "if the boxes are empty, there's no price either", given: { boxes: [0, 0] }, holds: { each: null } },
        ],
        hints: ["What would you divide by if there are no pens?", "Boxes can be empty, so look at `pens` and not at how many boxes there are."],
        solution: "const boxes: number[] = [10, 15];\nconst cost: number = 50;\nlet pens = 0;\nlet each: number | null = null;\n\nfor (const box of boxes) {\n  pens = pens + box;\n}\n\nif (pens > 0) {\n  each = cost / pens;\n}\n",
      },
    ],
    [
      {
        kind: "choice", id: "when-is-it-found", title: "When is it found?", needs: ["T1", "T6"],
        text: "`ages` has the type `number[]`, and a program has the line `ages.push(\"14\");`. When is this mistake found?",
        options: [
          { text: "Before the program runs", best: true, why: "It's about the kind of value: the array takes numbers, and this is a string. That's exactly what types are for." },
          { text: "While the program runs", why: "It never gets that far, because the program doesn't compile." },
          { text: "Not at all", why: "That's what would happen in JavaScript without types. The string would simply go into the array." },
        ],
      },
      {
        kind: "choice", id: "when-is-it-found-2", title: "When is it found?", needs: ["T1", "T6"],
        text: "A program works out the area of a room with `width + length`, but it should multiply them. Both are numbers. When is this mistake found?",
        options: [
          { text: "Before the program runs", why: "The types are right, because adding two numbers is allowed and gives a number." },
          { text: "While the program runs", why: "Nothing goes wrong for JavaScript, so there's no error. It just works out another number." },
          { text: "Not at all", best: true, why: "Only someone who knows what the area should be can see it. A test case with a known answer would find it right away." },
        ],
      },
    ],
    [
      {
        kind: "choice", id: "month-type", title: "What's the best check?", needs: ["Q3", "T3", "T6"],
        text: "A program stores a month as a number from 1 to 12, and the number is typed in by a person. How do you make sure that it's a real month?",
        options: [
          { text: "Give it the type `number`", why: "That allows 13 and -1 as well. And the types are gone when the person starts typing." },
          { text: "Check it with an `if` while the program runs", best: true, why: "What a person types is only known while the program runs, so that's when you have to check it." },
          { text: "Nothing, because nobody would type 13", why: "Someone will, if only by mistake. It's better if your program expects it." },
        ],
      },
      {
        kind: "choice", id: "level-type", title: "What's the best check?", needs: ["Q3", "T3", "T6"],
        text: "In your own code, you write in several places that a level is easy, normal or hard. How do you make sure that you never misspell one of them?",
        options: [
          { text: "Give it the type `\"easy\" | \"normal\" | \"hard\"`", best: true, why: "You write the values in the code yourself, so TypeScript can see them all, and it finds the mistake before the program runs." },
          { text: "Check it with an `if` while the program runs", why: "This can work, but you'd only find the mistake when the program gets to that line. A type finds it while you're typing." },
          { text: "Give it the type `string`", why: "That allows every string, so `\"esay\"` is fine too." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "count-letter", title: "Count a letter", needs: ["Q4", "D1"],
        text: "`word` is a string in lowercase letters. Use a loop to count how often the letter `\"a\"` is in it, and store that **number** in `count`.",
        code: "const word = \"banana\";\n\n",
        checks: [
          { name: "banana has 3", holds: { count: 3 } },
          { name: "tree has none", given: { word: "tree" }, holds: { count: 0 } },
          { name: "apple has 1", given: { word: "apple" }, holds: { count: 1 } },
        ],
        hints: ["A `for...of` loop can go through the letters of a string.", "Create `count` before the loop, and add 1 when the letter is `\"a\"`."],
        solution: "const word = \"banana\";\n\nlet count = 0;\nfor (const letter of word) {\n  if (letter === \"a\") {\n    count = count + 1;\n  }\n}\n",
      },
      {
        kind: "write", id: "hide-digits", title: "Without spaces", needs: ["Q4", "D1"],
        text: "`phone` is a string with spaces in it. Use a loop to build the same string without the spaces, and store it in `short`, which is a **string**.",
        code: "const phone = \"555 01 34\";\n\n",
        checks: [
          { name: "555 01 34 becomes 5550134", holds: { short: "5550134" } },
          { name: "it works without any spaces", given: { phone: "112" }, holds: { short: "112" } },
          { name: "it works for only spaces", given: { phone: "  " }, holds: { short: "" } },
        ],
        hints: ["Create `short` before the loop, as an empty string.", "Add each character to it, unless it's `\" \"`."],
        solution: "const phone = \"555 01 34\";\n\nlet short = \"\";\nfor (const character of phone) {\n  if (character !== \" \") {\n    short = short + character;\n  }\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [{ title: "Based on: MIT 6.102, Reading 1: Static Checking (CC BY-SA 4.0)", url: "https://web.mit.edu/6.102/www/sp25/classes/01-static-checking/" }] },
};
