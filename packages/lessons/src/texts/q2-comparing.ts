// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const comparing: Lesson = {
  id: "Q2",
  title: "Comparing and logic",
  goal: "Ask yes-or-no questions about values, and combine the answers.",

  explain: [
    { kind: "text", text: "Programs often have to make decisions. Is the player old enough? Is the answer right? Each decision starts with a yes-or-no question. In code, the answer is `true` or `false`, and we call that a **boolean**." },
    { kind: "text", text: "`>` means \"greater than\" and `<` means \"less than\". If you add an `=`, equal numbers count too: `>=` means \"greater than or equal to\", and `<=` means \"less than or equal to\". What do you think these three lines print?" },
    {
      kind: "code", code: "const age = 13;\n\nconsole.log(age > 12);\nconsole.log(age > 13);\nconsole.log(age >= 13);",
      then: [{ kind: "text", text: "13 isn't greater than 13, but it is greater than or equal to 13. It's a good habit to ask yourself what should happen when the two numbers are exactly the same." }],
    },
    { kind: "text", text: "To ask whether two values are the same, use **three** equals signs: `===`. A single `=` already has another job, because it stores a value in a variable. To ask whether two values are different, use `!==`." },
    {
      kind: "code", code: "const answer = \"yes\";\n\nconsole.log(answer === \"yes\");\nconsole.log(answer === \"Yes\");\nconsole.log(answer !== \"no\");",
      then: [{ kind: "text", text: "Two strings are only equal if every letter matches, including capitals." }],
    },
    { kind: "text", text: "The answer to a question is a value too, so you can store it in a variable. You can also combine answers:\n\n- `&&` means **and**. It's true when both sides are true.\n- `||` means **or**. It's true when at least one side is true.\n- `!` means **not**. It turns true into false, and false into true." },
    {
      kind: "code", code: "const hungry = true;\nconst hasFood = false;\n\nconsole.log(hungry && hasFood);\nconsole.log(hungry || hasFood);\nconsole.log(!hasFood);",
      then: [{ kind: "text", text: "Try reading it out loud. \"Hungry **and** has food\" isn't true, but \"hungry **or** has food\" is." }],
    },
    { kind: "text", text: "`&&` and `||` need a complete question on both sides. In English, you might ask \"is the age over 5 and under 10?\". In code, you have to write the variable's name in both questions." },
    {
      kind: "code", code: "const years = 7;\n\nconsole.log(years > 5 && years < 10);",
      then: [{ kind: "text", text: "Try changing `years` to 5, 10 and 12. Each time, decide what you think it will print before you run it." }],
    },
  ],

  examples: [
    {
      kind: "predict", id: "at-the-edge", title: "Right at the limit",
      text: "What does this print?",
      code: "const height = 120;\n\nconsole.log(height > 120);\nconsole.log(height <= 120);",
      output: ["false", "true"],
      why: "120 isn't greater than 120. But it is equal to 120, and that's enough for `<=`.",
      change: {
        text: "Make it print `true` and `false` by changing only the number on line 1.",
        output: ["true", "false"], uses: [],
        solution: "const height = 121;\n\nconsole.log(height > 120);\nconsole.log(height <= 120);",
      },
    },
    {
      kind: "predict", id: "and-or", title: "And, or",
      text: "What does this print?",
      code: "const sunny = true;\nconst weekend = false;\n\nconsole.log(sunny && weekend);\nconsole.log(sunny || weekend);\nconsole.log(sunny && !weekend);",
      output: ["false", "true", "true"],
      why: "Only one of the two is true, so \"and\" gives false and \"or\" gives true. In the last line, `!weekend` is true, so both sides are true.",
      change: {
        text: "Make it print `true`, `true` and `false`.",
        output: ["true", "true", "false"], uses: [],
        solution: "const sunny = true;\nconst weekend = true;\n\nconsole.log(sunny && weekend);\nconsole.log(sunny || weekend);\nconsole.log(sunny && !weekend);",
      },
    },
    {
      kind: "predict", id: "same-text", title: "The same?",
      text: "What does this print?",
      code: "const first = \"rock\";\nconst second = \"paper\";\n\nconsole.log(first === second);\nconsole.log(first === \"rock\" && second === \"paper\");",
      output: ["false", "true"],
      why: "The two strings are different, so the first line is false. But the first one is rock and the second one is paper, so both questions in the last line are true.",
      change: {
        text: "Make it print `true` and `false`.",
        output: ["true", "false"], uses: [],
        solution: "const first = \"rock\";\nconst second = \"rock\";\n\nconsole.log(first === second);\nconsole.log(first === \"rock\" && second === \"paper\");",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "may-enter", title: "Old enough",
      text: "`age` is a number. Create a variable named `allowed` that says whether this person can come in. It should be a **boolean**: true if they are 12 or older, and false if they're younger.",
      code: "const age = 15;\n\n",
      checks: [
        { name: "15 is allowed", holds: { allowed: true } },
        { name: "11 is not", given: { age: 11 }, holds: { allowed: false } },
        { name: "exactly 12 is allowed", given: { age: 12 }, holds: { allowed: true } },
      ],
      hints: ["The question itself gives you true or false, so you can store it in the variable directly.", "\"12 or older\" includes 12. Which symbol does that?"],
      solution: "const age = 15;\n\nconst allowed = age >= 12;\n",
    },
    {
      kind: "write", id: "same-choice", title: "The same choice",
      text: "`mine` and `yours` are strings. Create a variable named `same` that says whether they're equal. It should be a **boolean**.",
      code: "const mine = \"red\";\nconst yours = \"blue\";\n\n",
      checks: [
        { name: "red and blue are different", holds: { same: false } },
        { name: "blue and blue are the same", given: { mine: "blue" }, holds: { same: true } },
        { name: "it works for other strings", given: { mine: "green", yours: "green" }, holds: { same: true } },
      ],
      hints: ["You need three equals signs to compare.", "Compare the variables themselves, not the strings inside them: `mine === yours`."],
      solution: "const mine = \"red\";\nconst yours = \"blue\";\n\nconst same = mine === yours;\n",
    },
    {
      kind: "write", id: "in-between", title: "In between",
      text: "`temperature` is a number. Create a variable named `pleasant` that says whether it's nice outside. It should be a **boolean**: true from 18 to 25, including 18 and 25 themselves.",
      code: "const temperature = 20;\n\n",
      checks: [
        { name: "20 is pleasant", holds: { pleasant: true } },
        { name: "17 is too cold", given: { temperature: 17 }, holds: { pleasant: false } },
        { name: "26 is too warm", given: { temperature: 26 }, holds: { pleasant: false } },
        { name: "18 is pleasant", given: { temperature: 18 }, holds: { pleasant: true } },
        { name: "25 is pleasant", given: { temperature: 25 }, holds: { pleasant: true } },
      ],
      hints: ["There are two questions here, and both answers have to be true.", "Write `temperature` on both sides of `&&`."],
      solution: "const temperature = 20;\n\nconst pleasant = temperature >= 18 && temperature <= 25;\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "free-entry", title: "Free entry", needs: ["Q2"],
        text: "`age` is a number. Children under 6 get in for free, and so does everyone who is 65 or older. Create a variable named `free` that says whether this person gets in for free. It should be a **boolean**.",
        code: "const age = 4;\n\n",
        checks: [
          { name: "4 is free", holds: { free: true } },
          { name: "30 is not", given: { age: 30 }, holds: { free: false } },
          { name: "70 is free", given: { age: 70 }, holds: { free: true } },
          { name: "exactly 6 is not", given: { age: 6 }, holds: { free: false } },
          { name: "exactly 65 is", given: { age: 65 }, holds: { free: true } },
        ],
        hints: ["Only one of the two answers has to be true.", "\"Under 6\" doesn't include 6, but \"65 or older\" does include 65."],
        solution: "const age = 4;\n\nconst free = age < 6 || age >= 65;\n",
      },
      {
        kind: "write", id: "wrong-weather", title: "Not safe", needs: ["Q2"],
        text: "`wind` is a number that comes from a wind meter. A drone can't fly when the wind is 40 or more. It also can't fly when the number is below 0, because that means the meter is broken. Create a variable named `grounded` that says whether the drone has to stay on the ground. It should be a **boolean**.",
        code: "const wind = 55;\n\n",
        checks: [
          { name: "55 is too much", holds: { grounded: true } },
          { name: "20 is fine", given: { wind: 20 }, holds: { grounded: false } },
          { name: "-1 means the meter is broken", given: { wind: -1 }, holds: { grounded: true } },
          { name: "exactly 0 is fine", given: { wind: 0 }, holds: { grounded: false } },
          { name: "exactly 40 is too much", given: { wind: 40 }, holds: { grounded: true } },
        ],
        hints: ["Only one of the two answers has to be true.", "\"Below 0\" doesn't include 0, but \"40 or more\" does include 40."],
        solution: "const wind = 55;\n\nconst grounded = wind < 0 || wind >= 40;\n",
      },
    ],
    [
      {
        kind: "predict", id: "logic-door", title: "What does it print?", needs: ["Q2"],
        text: "Read the program line by line. What will it print?",
        code: "const hasKey = false;\nconst open = true;\n\nconsole.log(hasKey || open);\nconsole.log(!open || hasKey);",
        output: ["true", "false"],
        why: "In the first question, `open` is true, and one is enough for \"or\". In the second, `!open` and `hasKey` are both false.",
      },
      {
        kind: "predict", id: "logic-game", title: "What does it print?", needs: ["Q2"],
        text: "Read the program line by line. What will it print?",
        code: "const score = 10;\nconst lives = 0;\n\nconsole.log(score >= 10 && lives > 0);\nconsole.log(score > 10 || lives === 0);",
        output: ["false", "true"],
        why: "In the first question, `lives > 0` is false, and \"and\" needs both. In the second, `lives === 0` is true, and one is enough for \"or\".",
      },
    ],
    [
      {
        kind: "write", id: "add-shipping", title: "The order", needs: ["Q1"],
        text: "`price` and `amount` are numbers. Create a variable named `total` for the cost of the whole order: the price times the amount, plus 3 for shipping. It should be a **number**.",
        code: "const price = 5;\nconst amount = 2;\n\n",
        checks: [
          { name: "2 times 5, plus 3, is 13", holds: { total: 13 } },
          { name: "it works for other numbers", given: { price: 1, amount: 9 }, holds: { total: 12 } },
        ],
        hints: ["You don't need to compare anything here.", "Multiplying happens before adding, so you don't need parentheses."],
        solution: "const price = 5;\nconst amount = 2;\n\nconst total = price * amount + 3;\n",
      },
      {
        kind: "write", id: "add-label", title: "The label", needs: ["Q1"],
        text: "`size` and `color` are strings. Create a variable named `label` that joins them with a space in between, like `large red`. It should be a **string**.",
        code: "const size = \"large\";\nconst color = \"red\";\n\n",
        checks: [
          { name: "it is large red", holds: { label: "large red" } },
          { name: "it works for other strings", given: { size: "small", color: "blue" }, holds: { label: "small blue" } },
        ],
        hints: ["You don't need to compare anything here.", "A space can be a string too: `\" \"`."],
        solution: "const size = \"large\";\nconst color = \"red\";\n\nconst label = size + \" \" + color;\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
