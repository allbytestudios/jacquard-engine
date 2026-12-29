// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const choices: Lesson = {
  id: "Q3",
  title: "if, switch and ? :",
  goal: "Make a program choose what to do, depending on the answer to a question.",

  explain: [
    { kind: "text", text: "So far, every line in our programs has run. With `if`, we can run some lines only when the answer to a question is true. The question goes inside parentheses, and the lines go between `{` and `}`. What does this print?" },
    {
      kind: "code", code: "const age = 10;\n\nif (age < 12) {\n  console.log(\"child ticket\");\n}\nconsole.log(\"welcome\");",
      then: [{ kind: "text", text: "Change `age` to 30 and run it again. This time, the line inside the `{ }` is skipped. The last line is outside of them, so it always runs." }],
    },
    { kind: "text", text: "Use `else` for what should happen when the answer is false. If you have more questions, you can put `else if` in between. JavaScript goes from top to bottom and only runs the **first** part whose question is true. Which part is that here?" },
    {
      kind: "code", code: "const score = 80;\n\nif (score >= 90) {\n  console.log(\"excellent\");\n} else if (score >= 50) {\n  console.log(\"passed\");\n} else if (score >= 20) {\n  console.log(\"nearly\");\n} else {\n  console.log(\"try again\");\n}",
      then: [{ kind: "text", text: "80 is also more than 20, but JavaScript never gets to that question, because \"passed\" came first. That's why the order matters: put the strictest question at the top." }],
    },
    { kind: "text", text: "We often use `if` to decide what goes into a variable. Create the variable with `let` **before** the `if`, then give it a value inside. A variable created inside `{ }` only exists there." },
    {
      kind: "code", code: "const hour = 9;\nlet greeting = \"Good evening\";\n\nif (hour < 12) {\n  greeting = \"Good morning\";\n}\nconsole.log(greeting);",
      then: [{ kind: "text", text: "`greeting` starts with one value, and the `if` replaces it when it needs to." }],
    },
    { kind: "text", text: "There are two shorter ways to write certain choices. The first is `? :`, which picks one of two values. Write the question, then `?`, the value for true, `:`, and the value for false." },
    {
      kind: "code", code: "const points = 1;\nconst word = points === 1 ? \"point\" : \"points\";\n\nconsole.log(word);",
      then: [{ kind: "text", text: "This is handy for a simple choice between two values. For anything longer, `if` is easier to read." }],
    },
    { kind: "text", text: "The second is `switch`, which compares one value with several others. Each `case` ends with `break`, and `default` handles everything else." },
    {
      kind: "code", code: "const light = \"orange\";\n\nswitch (light) {\n  case \"green\":\n    console.log(\"go\");\n    break;\n  case \"orange\":\n    console.log(\"slow down\");\n    break;\n  default:\n    console.log(\"stop\");\n}",
      then: [{ kind: "text", text: "Delete the `break;` under \"slow down\" and run it again. Without the `break`, JavaScript just keeps going into the next part. Lots of programmers have made this mistake." }],
    },
  ],

  examples: [
    {
      kind: "predict", id: "first-true", title: "The first one that's true",
      text: "What does this print?",
      code: "const amount = 15;\n\nif (amount > 5) {\n  console.log(\"some\");\n} else if (amount > 10) {\n  console.log(\"many\");\n} else {\n  console.log(\"few\");\n}",
      output: ["some"],
      why: "15 is more than 5, so the first part runs and the rest is skipped. This program can never print \"many\", because every number over 10 is also over 5.",
      change: {
        text: "Make it print `many` without changing the 15.",
        output: ["many"], uses: [],
        solution: "const amount = 15;\n\nif (amount > 10) {\n  console.log(\"many\");\n} else if (amount > 5) {\n  console.log(\"some\");\n} else {\n  console.log(\"few\");\n}",
      },
    },
    {
      kind: "predict", id: "two-ifs", title: "Two separate questions",
      text: "There's no `else` here. What does this print?",
      code: "const speed = 60;\n\nif (speed > 30) {\n  console.log(\"fast\");\n}\nif (speed > 50) {\n  console.log(\"too fast\");\n}",
      output: ["fast", "too fast"],
      why: "Without `else`, these are two separate questions. JavaScript asks both of them, and both are true.",
      change: {
        text: "Make it print only `fast`.",
        output: ["fast"], uses: [],
        solution: "const speed = 40;\n\nif (speed > 30) {\n  console.log(\"fast\");\n}\nif (speed > 50) {\n  console.log(\"too fast\");\n}",
      },
    },
    {
      kind: "predict", id: "if-inside-if", title: "An if inside an if",
      text: "What does this print?",
      code: "const player = \"rock\";\nconst computer = \"scissors\";\n\nif (player === computer) {\n  console.log(\"draw\");\n} else {\n  if (computer === \"scissors\") {\n    console.log(\"rock wins\");\n  }\n}",
      output: ["rock wins"],
      why: "The strings are different, so the `else` part runs. Inside it is another question, and that one is true.",
      change: {
        text: "Make it print `draw`.",
        output: ["draw"], uses: [],
        solution: "const player = \"rock\";\nconst computer = \"rock\";\n\nif (player === computer) {\n  console.log(\"draw\");\n} else {\n  if (computer === \"scissors\") {\n    console.log(\"rock wins\");\n  }\n}",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "ticket-price", title: "The ticket price",
      text: "`age` is a number. We've already created `price` for you, and it starts at 10. Children under 12 only pay 6. Use `if` to make sure `price` is the right **number**.",
      code: "const age = 9;\nlet price = 10;\n\n",
      checks: [
        { name: "a child of 9 pays 6", holds: { price: 6 } },
        { name: "someone of 40 pays 10", given: { age: 40 }, holds: { price: 10 } },
        { name: "exactly 12 pays 10", given: { age: 12 }, holds: { price: 10 } },
      ],
      hints: ["The price is already right for everyone except children.", "Give `price` a new value inside the `{ }`. You don't need `let` for that."],
      solution: "const age = 9;\nlet price = 10;\n\nif (age < 12) {\n  price = 6;\n}\n",
    },
    {
      kind: "write", id: "sign-of-number", title: "Three answers",
      text: "`change` is a number that says how much the temperature changed. We've already created `trend` for you, as an empty string. Set it to the right **string**: `up` if the change is above 0, `down` if it's below 0, and `same` if it's exactly 0.",
      code: "const change = 3;\nlet trend = \"\";\n\n",
      checks: [
        { name: "3 is up", holds: { trend: "up" } },
        { name: "-2 is down", given: { change: -2 }, holds: { trend: "down" } },
        { name: "0 is the same", given: { change: 0 }, holds: { trend: "same" } },
      ],
      hints: ["To choose between three answers, use `if`, `else if` and `else`.", "You don't need a question for the last one. If the number isn't above or below 0, it has to be 0."],
      solution: "const change = 3;\nlet trend = \"\";\n\nif (change > 0) {\n  trend = \"up\";\n} else if (change < 0) {\n  trend = \"down\";\n} else {\n  trend = \"same\";\n}\n",
    },
    {
      kind: "write", id: "two-conditions", title: "Two things at once",
      text: "`day` is a string, and `raining` is a boolean. We've already created `plan` for you, and it starts as `work`. If it's `Sunday` and it isn't raining, change `plan` to the **string** `picnic`.",
      code: "const day = \"Sunday\";\nconst raining = false;\nlet plan = \"work\";\n\n",
      checks: [
        { name: "a dry Sunday is perfect for a picnic", holds: { plan: "picnic" } },
        { name: "a wet Sunday is not", given: { raining: true }, holds: { plan: "work" } },
        { name: "a dry Monday is not", given: { day: "Monday" }, holds: { plan: "work" } },
      ],
      hints: ["Both have to be true. Which symbol means \"and\"?", "`!raining` means \"not raining\"."],
      solution: "const day = \"Sunday\";\nconst raining = false;\nlet plan = \"work\";\n\nif (day === \"Sunday\" && !raining) {\n  plan = \"picnic\";\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "parcel", title: "Sending a parcel", needs: ["Q3"],
        text: "`weight` is the weight of a parcel in kilos, as a number. Sending it costs 4 if it weighs up to 2 kilos, 7 if it weighs up to 10 kilos, and 15 if it's any heavier. A parcel of exactly 2 or 10 kilos still gets the lower price.\n\nWe've already created `cost` and written the first question for you. Write the rest, so that `cost` is the right **number**.",
        code: "const weight = 5;\nlet cost = 0;\n\nif (weight <= 2) {\n  cost = 4;\n}\n",
        checks: [
          { name: "5 kilos cost 7", holds: { cost: 7 } },
          { name: "1 kilo costs 4", given: { weight: 1 }, holds: { cost: 4 } },
          { name: "exactly 2 kilos cost 4", given: { weight: 2 }, holds: { cost: 4 } },
          { name: "exactly 10 kilos cost 7", given: { weight: 10 }, holds: { cost: 7 } },
          { name: "20 kilos cost 15", given: { weight: 20 }, holds: { cost: 15 } },
        ],
        hints: ["Continue after the `}` with `else if`.", "You don't need a question for the heaviest parcels, just `else`."],
        solution: "const weight = 5;\nlet cost = 0;\n\nif (weight <= 2) {\n  cost = 4;\n} else if (weight <= 10) {\n  cost = 7;\n} else {\n  cost = 15;\n}\n",
      },
      {
        kind: "write", id: "swimming", title: "The right pool", needs: ["Q3"],
        text: "`height` is someone's height in centimeters, as a number. A swimming pool has three parts. People under 100 go where the water is 30 centimeters deep, people under 140 go where it's 90 centimeters deep, and everyone else goes where it's 200 centimeters deep.\n\nWe've already created `depth` and written the first question for you. Write the rest, so that `depth` is the right **number**.",
        code: "const height = 120;\nlet depth = 0;\n\nif (height < 100) {\n  depth = 30;\n}\n",
        checks: [
          { name: "120 goes to 90", holds: { depth: 90 } },
          { name: "80 goes to 30", given: { height: 80 }, holds: { depth: 30 } },
          { name: "exactly 100 goes to 90", given: { height: 100 }, holds: { depth: 90 } },
          { name: "exactly 140 goes to 200", given: { height: 140 }, holds: { depth: 200 } },
        ],
        hints: ["Continue after the `}` with `else if`.", "You don't need a question for everyone else, just `else`."],
        solution: "const height = 120;\nlet depth = 0;\n\nif (height < 100) {\n  depth = 30;\n} else if (height < 140) {\n  depth = 90;\n} else {\n  depth = 200;\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "repair-order-of-questions", title: "Find the mistake", needs: ["Q3", "E2"],
        text: "`medal` should be a **string**: `gold` for 90 points or more, `silver` for 70 or more, and `none` for anything less. The program runs, but someone with 95 points gets the wrong medal. Fix it.",
        code: "const points = 95;\nlet medal = \"none\";\n\nif (points >= 70) {\n  medal = \"silver\";\n} else if (points >= 90) {\n  medal = \"gold\";\n}\n\nconsole.log(medal);\n",
        checks: [
          { name: "95 points is gold", holds: { medal: "gold" } },
          { name: "75 points is silver", given: { points: 75 }, holds: { medal: "silver" } },
          { name: "10 points is none", given: { points: 10 }, holds: { medal: "none" } },
        ],
        hints: ["Which question does JavaScript ask first? Is it true for 95?", "Put the strictest question at the top."],
        solution: "const points = 95;\nlet medal = \"none\";\n\nif (points >= 90) {\n  medal = \"gold\";\n} else if (points >= 70) {\n  medal = \"silver\";\n}\n\nconsole.log(medal);\n",
      },
      {
        kind: "write", id: "repair-missing-else", title: "Find the mistake", needs: ["Q3", "E2"],
        text: "`size` should be a **string**: `large` for more than 20, `medium` for more than 10, and `small` for everything else. The program runs, but 25 gets the wrong size. Fix it.",
        code: "const amount = 25;\nlet size = \"small\";\n\nif (amount > 20) {\n  size = \"large\";\n}\nif (amount > 10) {\n  size = \"medium\";\n}\n\nconsole.log(size);\n",
        checks: [
          { name: "25 is large", holds: { size: "large" } },
          { name: "15 is medium", given: { amount: 15 }, holds: { size: "medium" } },
          { name: "5 is small", given: { amount: 5 }, holds: { size: "small" } },
        ],
        hints: ["For 25, JavaScript asks both questions. What does the second one do to `size`?", "JavaScript should only ask the second question when the answer to the first is false."],
        solution: "const amount = 25;\nlet size = \"small\";\n\nif (amount > 20) {\n  size = \"large\";\n} else if (amount > 10) {\n  size = \"medium\";\n}\n\nconsole.log(size);\n",
      },
    ],
    [
      {
        kind: "write", id: "can-ride", title: "The ride", needs: ["Q2"],
        text: "`height` is a number, and `withAdult` is a boolean. Anyone who is 140 or taller can go on the ride. Smaller people can too, as long as they're with an adult. Create a variable named `mayRide` that says whether this person can go on the ride. It should be a **boolean**.",
        code: "const height = 130;\nconst withAdult = true;\n\n",
        checks: [
          { name: "130 with an adult can ride", holds: { mayRide: true } },
          { name: "130 alone can't", given: { withAdult: false }, holds: { mayRide: false } },
          { name: "140 alone can ride", given: { height: 140, withAdult: false }, holds: { mayRide: true } },
        ],
        hints: ["You don't need `if` here, because the question itself gives you true or false.", "Only one of the two has to be true."],
        solution: "const height = 130;\nconst withAdult = true;\n\nconst mayRide = height >= 140 || withAdult;\n",
      },
      {
        kind: "write", id: "shop-open", title: "The shop", needs: ["Q2"],
        text: "`hour` is a number, and `holiday` is a boolean. The shop opens at 9, but it stays closed on holidays. Create a variable named `open` that says whether the shop is open. It should be a **boolean**. You can ignore closing time.",
        code: "const hour = 10;\nconst holiday = false;\n\n",
        checks: [
          { name: "10 on a normal day is open", holds: { open: true } },
          { name: "10 on a holiday is closed", given: { holiday: true }, holds: { open: false } },
          { name: "8 is too early", given: { hour: 8 }, holds: { open: false } },
          { name: "exactly 9 is open", given: { hour: 9 }, holds: { open: true } },
        ],
        hints: ["You don't need `if` here, because the question itself gives you true or false.", "Both have to be true: it's late enough, and it isn't a holiday."],
        solution: "const hour = 10;\nconst holiday = false;\n\nconst open = hour >= 9 && !holiday;\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
