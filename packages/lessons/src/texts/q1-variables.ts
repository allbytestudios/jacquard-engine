// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Block, Lesson } from "../lesson";

/** The end of the explanation in the preview. */
export const primitives: Block = {
  kind: "text",
  text: "Numbers and strings are two of the **primitive types**. These are the basic kinds of value that everything else is built from, and you'll find them in nearly every programming language. There are a few more. The next lesson has **booleans**, which are just `true` and `false`, and chapter 2 has `null` and `undefined`, for when there's no value at all.",
};

export const variables: Lesson = {
  id: "Q1",
  title: "Values and variables",
  goal: "Store numbers and strings in variables, calculate with them, and change them.",

  explain: [
    { kind: "text", text: "Programs work with **values**. Numbers are written as they are, like `12` or `1.5`. Text goes inside quotes, like `\"Ana\"`, and programmers call it a **string**." },
    { kind: "text", text: "A **variable** gives a value a name, so you can use it again later. To create one, write `const`, a name, `=`, and the value. What do you think this prints?" },
    {
      kind: "code", code: "const price = 4;\nconst name = \"Ana\";\n\nconsole.log(price);\nconsole.log(name);\nconsole.log(\"name\");",
      then: [{ kind: "text", text: "Without quotes, `name` is the variable, so the program prints its value. With quotes, `\"name\"` is just a string." }],
    },
    { kind: "text", text: "You can calculate with numbers. Use `+` to add, `-` to subtract, `*` to multiply and `/` to divide. Just like in math, multiplying and dividing happen first, unless you use parentheses." },
    {
      kind: "code", code: "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(7 / 2);",
      then: [{ kind: "text", text: "Without parentheses, JavaScript works out 3 times 4 first. With them, it starts with 2 plus 3." }],
    },
    { kind: "text", text: "When you use `+` with strings, it does something else. Look closely at the quotes on the second line." },
    {
      kind: "code", code: "console.log(\"Hello \" + \"Ana\");\nconsole.log(\"2\" + \"3\");\nconsole.log(2 + 3);",
      then: [{ kind: "text", text: "`+` joins strings together. `\"2\"` looks like a number, but it's a string because of the quotes. That's why `\"2\" + \"3\"` gives you `23`." }],
    },
    { kind: "text", text: "A variable made with `const` always keeps the same value. If we want a variable to change, we use `let` instead. After that, we can give it a new value with `=`. We only write `let` the first time, when we create the variable. Read this program line by line and keep track of `score`." },
    {
      kind: "code", code: "let score = 0;\nscore = 5;\nscore = score + 1;\n\nconsole.log(score);",
      then: [{ kind: "text", text: "In code, `=` doesn't mean \"is equal to\". It means \"work out the right side, then store it in the variable on the left\". So `score = score + 1` takes the old value, 5, adds 1, and stores 6." }],
    },
    { kind: "text", text: "Use `const` unless you know the value will change. That way, anyone reading your code can see what stays the same. Pick names that describe the value, too: `price` says more than `p`." },
  ],

  examples: [
    {
      kind: "predict", id: "new-value", title: "A new value",
      text: "Read the program line by line and keep track of `lives`. What does it print?",
      code: "let lives = 3;\nlives = lives - 1;\nconsole.log(lives);\nlives = 10;\nconsole.log(lives);",
      output: ["2", "10"],
      why: "First, `lives` becomes 3 minus 1, which is 2. Then 10 replaces that, and the old value is gone.",
      change: {
        text: "Make it print `2` and then `4`. Use `lives * 2` in the line that changes `lives` last.",
        output: ["2", "4"], uses: [],
        solution: "let lives = 3;\nlives = lives - 1;\nconsole.log(lives);\nlives = lives * 2;\nconsole.log(lives);",
      },
    },
    {
      kind: "predict", id: "a-copy", title: "Two variables",
      text: "`b` gets the value of `a`, and after that, `a` changes. What does this print?",
      code: "let a = 1;\nconst b = a;\na = 5;\n\nconsole.log(a);\nconsole.log(b);",
      output: ["5", "1"],
      why: "Line 2 gives `b` the value that `a` has at that moment. If `a` changes later, `b` stays the same.",
      change: {
        text: "Make it print `5` and `5` by moving just one line.",
        output: ["5", "5"], uses: [],
        solution: "let a = 1;\na = 5;\nconst b = a;\n\nconsole.log(a);\nconsole.log(b);",
      },
    },
    {
      kind: "predict", id: "text-or-number", title: "String or number",
      text: "Look closely at the quotes. What does this print?",
      code: "const tickets = 2;\nconst label = \"2\";\n\nconsole.log(tickets + 1);\nconsole.log(label + \"1\");",
      output: ["3", "21"],
      why: "`tickets` is a number, so `+` adds. `label` is a string, so `+` joins the two strings together.",
      change: {
        text: "Make it print `5` and `41`.",
        output: ["5", "41"], uses: [],
        solution: "const tickets = 4;\nconst label = \"4\";\n\nconsole.log(tickets + 1);\nconsole.log(label + \"1\");",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "make-variable", title: "Create a variable",
      text: "`price` and `amount` are numbers. Create a variable named `total` and set it to the price times the amount. The result should be a **number**.",
      code: "const price = 3;\nconst amount = 4;\n\n",
      checks: [
        { name: "4 times 3 is 12", holds: { total: 12 } },
        { name: "it works for other numbers", given: { price: 5, amount: 6 }, holds: { total: 30 } },
      ],
      hints: ["Start your line with `const total =`.", "Use the names `price` and `amount` instead of the numbers 3 and 4."],
      solution: "const price = 3;\nconst amount = 4;\n\nconst total = price * amount;\n",
    },
    {
      kind: "write", id: "greeting", title: "A greeting",
      text: "`name` is a string. Create a variable named `greeting` that says hello to this person. It should be a **string**: the word `Hello`, a space, and then the name.",
      code: "const name = \"Ana\";\n\n",
      checks: [
        { name: "it says Hello Ana", holds: { greeting: "Hello Ana" } },
        { name: "it works for another name", given: { name: "Ben" }, holds: { greeting: "Hello Ben" } },
      ],
      hints: ["`+` joins two strings together.", "Put the space inside the quotes: `\"Hello \"`."],
      solution: "const name = \"Ana\";\n\nconst greeting = \"Hello \" + name;\n",
    },
    {
      kind: "write", id: "add-points", title: "Change a variable",
      text: "`score` and `bonus` are numbers. Add the `bonus` to the `score`, and store the result, a **number**, in `score` again. You don't need a new variable for this.",
      code: "let score = 10;\nconst bonus = 5;\n\n",
      checks: [
        { name: "10 plus 5 is 15", holds: { score: 15 } },
        { name: "it works for other numbers", given: { score: 2, bonus: 7 }, holds: { score: 9 } },
      ],
      hints: ["`score` already exists, so don't write `let` or `const` in front of it.", "Use the old value on the right side: `score = score + ...`"],
      solution: "let score = 10;\nconst bonus = 5;\n\nscore = score + bonus;\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "travel-cost", title: "The trip", needs: ["Q1"],
        text: "A group of people is going on a trip. `people` is the number of travelers, and `ticket` is the price of one ticket. They also pay 6 for parking, once for the whole group. Create a variable named `cost` and set it to the price of the whole trip, as a **number**.",
        code: "const people = 3;\nconst ticket = 8;\n\n",
        checks: [
          { name: "3 tickets at 8, plus parking, cost 30", holds: { cost: 30 } },
          { name: "it works for other numbers", given: { people: 5, ticket: 2 }, holds: { cost: 16 } },
        ],
        hints: ["Start by working out what all the tickets cost together.", "Add the 6 for parking once, not once per person."],
        solution: "const people = 3;\nconst ticket = 8;\n\nconst cost = people * ticket + 6;\n",
      },
      {
        kind: "write", id: "money-left", title: "Money left", needs: ["Q1"],
        text: "`money` is how much money you have, and `drinks` is how many drinks you buy. Both are numbers, and one drink costs 2. Create a variable named `left` and set it to the amount of money you have left, as a **number**.",
        code: "const money = 20;\nconst drinks = 3;\n\n",
        checks: [
          { name: "20 minus 3 drinks at 2 leaves 14", holds: { left: 14 } },
          { name: "it works for other numbers", given: { money: 11, drinks: 5 }, holds: { left: 1 } },
        ],
        hints: ["Start by working out what the drinks cost together.", "Then subtract that from `money`."],
        solution: "const money = 20;\nconst drinks = 3;\n\nconst left = money - drinks * 2;\n",
      },
    ],
    [
      {
        kind: "predict", id: "follow-steps", title: "What does it print?", needs: ["Q1"],
        text: "Read the program line by line. What will it print?",
        code: "let steps = 4;\nconst start = steps;\nsteps = steps * 2;\nsteps = steps + start;\n\nconsole.log(steps);",
        output: ["12"],
        why: "`start` stays 4 the whole time. `steps` becomes 8, and then 8 plus 4.",
      },
      {
        kind: "predict", id: "follow-coins", title: "What does it print?", needs: ["Q1"],
        text: "Read the program line by line. What will it print?",
        code: "let coins = 10;\nconst before = coins;\ncoins = coins - 3;\ncoins = before - coins;\n\nconsole.log(coins);",
        output: ["3"],
        why: "`before` stays 10 the whole time. `coins` becomes 7, and then 10 minus 7.",
      },
    ],
    [
      {
        kind: "write", id: "repair-const", title: "Find the mistake", needs: ["E2"],
        text: "This program should add one to `count`, so that `count` is a **number** that's one higher than it was at the start. But the program stops with an error. Run it, read the message, and fix the program.",
        code: "const count = 1;\ncount = count + 1;\n\nconsole.log(count);\n",
        checks: [
          { name: "1 becomes 2", holds: { count: 2 } },
          { name: "it works for other starting values", given: { count: 8 }, holds: { count: 9 } },
        ],
        hints: ["Which keyword says that a variable never changes?", "Create `count` with `let` instead."],
        solution: "let count = 1;\ncount = count + 1;\n\nconsole.log(count);\n",
      },
      {
        kind: "write", id: "repair-order", title: "Find the mistake", needs: ["E2"],
        text: "`half` should be a **number**: `whole` divided by 2. But this program stops with an error. Run it, read the message, and fix the program.",
        code: "const half = whole / 2;\nconst whole = 10;\n\nconsole.log(half);\n",
        checks: [
          { name: "half of 10 is 5", holds: { half: 5 } },
          { name: "it works for another number", given: { whole: 6 }, holds: { half: 3 } },
        ],
        hints: ["Programs run from top to bottom. Does `whole` already exist when line 1 needs it?", "Swap the first two lines."],
        solution: "const whole = 10;\nconst half = whole / 2;\n\nconsole.log(half);\n",
      },
    ],
  ],

  more: {
    examples: [],
    practice: [
      {
        kind: "write", id: "swap", title: "Swap two values",
        text: "`left` and `right` are strings. Swap them, so that each variable ends up with the **string** that was in the other one. Your code should work for any two strings.",
        code: "let left = \"tea\";\nlet right = \"milk\";\n\n",
        checks: [
          { name: "tea and milk have switched places", holds: { left: "milk", right: "tea" } },
          { name: "it works for other strings", given: { left: "a", right: "b" }, holds: { left: "b", right: "a" } },
        ],
        hints: ["Once you run `left = right;`, the old value of `left` is gone.", "Store the old value in a third variable first."],
        solution: "let left = \"tea\";\nlet right = \"milk\";\n\nconst kept = left;\nleft = right;\nright = kept;\n",
      },
    ],
    links: [],
  },
};
