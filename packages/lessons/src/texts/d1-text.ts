// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const text: Lesson = {
  id: "D1",
  title: "Text",
  goal: "Get letters from a string, search in it, and build new strings.",

  explain: [
    { kind: "text", text: "Names, messages, passwords, addresses: a lot of what programs work with is text. You already know that text goes inside quotes and is called a **string**. A string is a row of **characters**. Those can be letters, but also digits, spaces and punctuation." },
    { kind: "text", text: "Every character in a string has a position. To get a character, write its position inside square brackets. Which two do you think this prints?" },
    {
      kind: "code", code: "const city = \"Paris\";\n\nconsole.log(city[1]);\nconsole.log(city[city.length - 1]);",
      then: [
        { kind: "text", text: "`city[1]` is the second character, because **positions start at 0**. That also means the last position is always one less than the length. Here there are 5 characters, and the last one is at position 4." },
        { kind: "list", name: "city", items: ["P", "a", "r", "i", "s"] },
      ],
    },
    { kind: "text", text: "Strings also come with some useful tools. To use one, write a dot, its name, and parentheses. This program uses `city` from the program above." },
    {
      kind: "code", code: "console.log(city.toUpperCase());\nconsole.log(city.includes(\"ri\"));\nconsole.log(city.slice(0, 3));\nconsole.log(city);",
      then: [{ kind: "text", text: "- `toUpperCase()` gives you the string in capitals, and `toLowerCase()` in lowercase letters.\n- `includes(\"ri\")` tells you whether the string contains `ri`.\n- `slice(0, 3)` gives you a piece of the string, from position 0 up to position 3, but **not including** position 3.\n\nNow look at the last line. `city` hasn't changed, because strings never change. You always get a **new** string, so store it in a variable if you need it later." }],
    },
    { kind: "text", text: "You can join strings with `+`, but with several pieces, a **template** is easier to read. Write it inside backticks instead of quotes. Whatever you put inside `${ }` is worked out first." },
    {
      kind: "code", code: "const name = \"Ana\";\nconst points = 7;\n\nconsole.log(name + \" has \" + points + \" points\");\nconsole.log(`${name} has ${points} points`);\nconsole.log(`Next round: ${points + 1}`);",
      then: [{ kind: "text", text: "The first two lines print the same thing. With backticks, you can write the sentence the way it will look, including the spaces. On many keyboards, you'll find the backtick at the top left, below Esc." }],
    },
    { kind: "text", text: "A loop can go through a string one character at a time. It can also build a new string, by adding a little in every round. What does this print?" },
    {
      kind: "code", code: "const word = \"loop\";\nlet result = \"\";\n\nfor (let i = 0; i < word.length; i++) {\n  result = result + word[i] + \"-\";\n}\nconsole.log(result);",
      then: [{ kind: "text", text: "`result` starts as an empty string and gets longer in every round: first `l-`, then `l-o-`, and so on. It's the same idea as starting at 0 and adding up numbers.\n\nWhen you don't need the position, you can use a shorter loop: `for (const letter of word)`. In each round, `letter` is the next character." }],
    },
  ],

  examples: [
    {
      kind: "predict", id: "letters", title: "Positions in a string",
      text: "What does this print?",
      code: "const fruit = \"melon\";\n\nconsole.log(fruit[0]);\nconsole.log(fruit[3]);\nconsole.log(fruit.length);",
      output: ["m", "o", "5"],
      why: "Position 0 is the first character, so position 3 is the fourth.",
      change: {
        text: "Make it print `l`, `n` and `5` by changing only the positions.",
        output: ["l", "n", "5"], uses: [],
        solution: "const fruit = \"melon\";\n\nconsole.log(fruit[2]);\nconsole.log(fruit[4]);\nconsole.log(fruit.length);",
      },
    },
    {
      kind: "predict", id: "stays-the-same", title: "Does it change?",
      text: "Look closely at what gets stored in a variable. Capitals matter here. What does this print?",
      code: "const pet = \"cat\";\npet.toUpperCase();\nconst loud = pet.toUpperCase();\n\nconsole.log(pet);\nconsole.log(loud);",
      output: ["cat", "CAT"],
      capitals: true,
      why: "Line 2 makes a new string, but it isn't stored anywhere, and `pet` never changes. Line 3 does store the new string, in `loud`.",
      change: {
        text: "Make it print `cat` and `ca`. Use `slice`.",
        output: ["cat", "ca"], uses: [],
        solution: "const pet = \"cat\";\nconst loud = pet.slice(0, 2);\n\nconsole.log(pet);\nconsole.log(loud);",
      },
    },
    {
      kind: "predict", id: "count-letters", title: "Looping through a string",
      text: "What does this print?",
      code: "const word = \"banana\";\nlet count = 0;\n\nfor (const letter of word) {\n  if (letter === \"a\") {\n    count = count + 1;\n  }\n}\nconsole.log(`${count} times`);",
      output: ["3 times"],
      why: "The loop has six rounds, one for each letter, and in three of them the letter is an `a`.",
      change: {
        text: "Make it print `2 times` with the same word. You still need to use a loop.",
        output: ["2 times"], uses: ["loop"],
        solution: "const word = \"banana\";\nlet count = 0;\n\nfor (const letter of word) {\n  if (letter === \"n\") {\n    count = count + 1;\n  }\n}\nconsole.log(`${count} times`);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "initials", title: "Initials",
      text: "`first` and `last` are strings with someone's first and last name. Create a variable named `initials` with the first letter of each name, and a dot after both, like `A.B.` It should be a **string**.",
      code: "const first = \"Ana\";\nconst last = \"Berg\";\n\n",
      checks: [
        { name: "Ana Berg is A.B.", holds: { initials: "A.B." } },
        { name: "it works for other names", given: { first: "Dev", last: "Cole" }, holds: { initials: "D.C." } },
      ],
      hints: ["The first letter is at position 0.", "With a template, `${first[0]}.` gives you the first half."],
      solution: "const first = \"Ana\";\nconst last = \"Berg\";\n\nconst initials = `${first[0]}.${last[0]}.`;\n",
    },
    {
      kind: "write", id: "same-word", title: "Capitals or not",
      text: "Someone typed an answer, which is stored in the string `answer`. Create a variable named `agreed` that says whether they typed `yes`. It should be a **boolean**, and it shouldn't matter whether they used capitals.",
      code: "const answer = \"Yes\";\n\n",
      checks: [
        { name: "Yes counts", holds: { agreed: true } },
        { name: "YES counts", given: { answer: "YES" }, holds: { agreed: true } },
        { name: "yes counts", given: { answer: "yes" }, holds: { agreed: true } },
        { name: "no doesn't", given: { answer: "no" }, holds: { agreed: false } },
      ],
      hints: ["Turn the answer into lowercase letters first. Then you only have one thing to compare it with.", "`answer.toLowerCase()` gives you a string, so you can compare it with `===`."],
      solution: "const answer = \"Yes\";\n\nconst agreed = answer.toLowerCase() === \"yes\";\n",
    },
    {
      kind: "write", id: "hide-letters", title: "Hide the letters",
      text: "`password` is a string. We want to hide it by showing a `*` for every character. We've already created `hidden` for you, as an empty string, and written the loop. Write what happens inside the loop, so that `hidden` becomes a **string** with the right number of stars.",
      code: "const password = \"tiger\";\nlet hidden = \"\";\n\nfor (const letter of password) {\n\n}\n",
      checks: [
        { name: "tiger becomes 5 stars", holds: { hidden: "*****" } },
        { name: "it works for another password", given: { password: "secret99" }, holds: { hidden: "********" } },
        { name: "an empty password stays empty", given: { password: "" }, holds: { hidden: "" } },
      ],
      hints: ["The loop has one round for each character. What should you add in each round?", "Inside the loop: `hidden = hidden + \"*\";`"],
      solution: "const password = \"tiger\";\nlet hidden = \"\";\n\nfor (const letter of password) {\n  hidden = hidden + \"*\";\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "without-spaces", title: "Without spaces", needs: ["Q3", "Q4", "D1"],
        text: "`phone` is a string with a phone number that has spaces in it. Use a loop to copy it without the spaces, and store the result, a **string**, in `digits`. We've already created `digits` for you, as an empty string.",
        code: "const phone = \"06 12 34\";\nlet digits = \"\";\n\n",
        checks: [
          { name: "the spaces are gone", holds: { digits: "061234" } },
          { name: "it works for another number", given: { phone: "1 2 3" }, holds: { digits: "123" } },
          { name: "a number without spaces stays the same", given: { phone: "555" }, holds: { digits: "555" } },
        ],
        hints: ["Go through the characters with `for (const character of phone)`.", "Only add a character when it isn't a space: `character !== \" \"`."],
        solution: "const phone = \"06 12 34\";\nlet digits = \"\";\n\nfor (const character of phone) {\n  if (character !== \" \") {\n    digits = digits + character;\n  }\n}\n",
      },
      {
        kind: "write", id: "dots-to-dashes", title: "Dots become dashes", needs: ["Q3", "Q4", "D1"],
        text: "`date` is a string, like `1.5.2030`. Use a loop to copy it with a `-` instead of every dot, and store the result, a **string**, in `dashed`. We've already created `dashed` for you, as an empty string.",
        code: "const date = \"1.5.2030\";\nlet dashed = \"\";\n\n",
        checks: [
          { name: "the dots are now dashes", holds: { dashed: "1-5-2030" } },
          { name: "it works for another date", given: { date: "24.12.1999" }, holds: { dashed: "24-12-1999" } },
          { name: "a date without dots stays the same", given: { date: "2030" }, holds: { dashed: "2030" } },
        ],
        hints: ["Go through the characters with `for (const character of date)`.", "Add one character in each round. If the character is a dot, add a `-`. Otherwise, add the character itself."],
        solution: "const date = \"1.5.2030\";\nlet dashed = \"\";\n\nfor (const character of date) {\n  if (character === \".\") {\n    dashed = dashed + \"-\";\n  } else {\n    dashed = dashed + character;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "capital-first", title: "Capital first", needs: ["D1"],
        text: "`name` is a string with at least two letters, but the capitals may be wrong. Create a variable named `tidy` with the same name, starting with a capital and followed by lowercase letters. It should be a **string**.",
        code: "const name = \"bEN\";\n\n",
        checks: [
          { name: "bEN becomes Ben", holds: { tidy: "Ben" } },
          { name: "ana becomes Ana", given: { name: "ana" }, holds: { tidy: "Ana" } },
          { name: "CLEO becomes Cleo", given: { name: "CLEO" }, holds: { tidy: "Cleo" } },
        ],
        hints: ["Work with two pieces: the first letter, and everything after it.", "`name.slice(1, name.length)` gives you everything after the first letter."],
        solution: "const name = \"bEN\";\n\nconst tidy = name[0].toUpperCase() + name.slice(1, name.length).toLowerCase();\n",
      },
      {
        kind: "write", id: "hide-card", title: "The last four", needs: ["D1"],
        text: "`card` is a string with the number of a bank card, which has at least four digits. Create a variable named `shown` that only shows the last four, like `ends in 7890`. It should be a **string**.",
        code: "const card = \"1234567890\";\n\n",
        checks: [
          { name: "it ends in 7890", holds: { shown: "ends in 7890" } },
          { name: "it works for another card", given: { card: "555566" }, holds: { shown: "ends in 5566" } },
          { name: "it works for exactly four digits", given: { card: "4321" }, holds: { shown: "ends in 4321" } },
        ],
        hints: ["At which position do the last four digits start? That depends on the length.", "The piece starts at `card.length - 4` and ends at `card.length`."],
        solution: "const card = \"1234567890\";\n\nconst shown = `ends in ${card.slice(card.length - 4, card.length)}`;\n",
      },
    ],
    [
      {
        kind: "write", id: "repair-discount", title: "Find the mistake", needs: ["Q3", "E2"],
        text: "`price` is a number. Customers get 5 off when the price is 50 or more, and `pay` should be the **number** they have to pay. The program runs, but someone whose price is exactly 50 pays too much. Fix it.",
        code: "const price = 50;\nlet pay = price;\n\nif (price > 50) {\n  pay = price - 5;\n}\n\nconsole.log(pay);\n",
        checks: [
          { name: "50 becomes 45", holds: { pay: 45 } },
          { name: "80 becomes 75", given: { price: 80 }, holds: { pay: 75 } },
          { name: "49 stays 49", given: { price: 49 }, holds: { pay: 49 } },
        ],
        hints: ["When the price is 50, is the answer to the `if` question true or false?", "\"50 or more\" is `>= 50`."],
        solution: "const price = 50;\nlet pay = price;\n\nif (price >= 50) {\n  pay = price - 5;\n}\n\nconsole.log(pay);\n",
      },
      {
        kind: "write", id: "repair-countdown", title: "Find the mistake", needs: ["Q4", "E2"],
        text: "`start` is a number. This program uses a loop to add up `start` and every number below it, down to 1. The result, a **number**, goes in `sum`. The program runs, but it leaves out the 1. Fix it.",
        code: "const start = 4;\nlet sum = 0;\n\nfor (let i = start; i > 1; i = i - 1) {\n  sum = sum + i;\n}\n\nconsole.log(sum);\n",
        checks: [
          { name: "4 + 3 + 2 + 1 is 10", holds: { sum: 10 } },
          { name: "it works for other starting numbers", given: { start: 6 }, holds: { sum: 21 } },
          { name: "starting at 1 gives 1", given: { start: 1 }, holds: { sum: 1 } },
        ],
        hints: ["When `i` is 1, is the answer to the loop's question true or false?", "Keep going while `i >= 1`."],
        solution: "const start = 4;\nlet sum = 0;\n\nfor (let i = start; i >= 1; i = i - 1) {\n  sum = sum + i;\n}\n\nconsole.log(sum);\n",
      },
    ],
  ],

  more: {
    examples: [],
    practice: [
      {
        kind: "write", id: "more-palindrome", title: "The same both ways",
        text: "Some words, like `level`, read the same forwards and backwards. `word` is a string. First, use a loop to store the word back to front in `backwards`, as a **string**. We've already created that variable for you. Then create a variable named `same` that says whether the word reads the same both ways. It should be a **boolean**.",
        code: "const word = \"level\";\nlet backwards = \"\";\n\n",
        checks: [
          { name: "level reads the same both ways", holds: { backwards: "level", same: true } },
          { name: "loop doesn't", given: { word: "loop" }, holds: { backwards: "pool", same: false } },
        ],
        hints: ["Go through the letters from front to back, but put each new letter **before** what you already have.", "Inside the loop: `backwards = letter + backwards;`"],
        solution: "const word = \"level\";\nlet backwards = \"\";\n\nfor (const letter of word) {\n  backwards = letter + backwards;\n}\nconst same = word === backwards;\n",
      },
    ],
    links: [],
  },
};
