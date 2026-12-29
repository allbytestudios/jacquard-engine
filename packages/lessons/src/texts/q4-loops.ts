// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const loops: Lesson = {
  id: "Q4",
  title: "Loops",
  goal: "Repeat lines of code, either a fixed number of times or until something happens.",

  explain: [
    { kind: "text", text: "Computers are good at repeating things. A **loop** runs the lines between `{` and `}` again and again. A `while` loop keeps going as long as its question is true. Keep an eye on `count`. What does this print?" },
    {
      kind: "code", code: "let count = 1;\n\nwhile (count <= 3) {\n  console.log(count);\n  count = count + 1;\n}\nconsole.log(\"done\");",
      then: [{ kind: "text", text: "The loop asks its question again before every round. After the third round, `count` is 4, so the answer is false and the program continues below the loop.\n\nThe last line inside the loop is important. Without it, `count` would stay 1 and the loop would never end. If that ever happens to you, press **Stop**." }],
    },
    { kind: "text", text: "Counting is so common that it has its own loop, called `for`. Inside its parentheses are three parts: where to start, how long to keep going, and what to do after each round. `i++` is a short way to write `i = i + 1`." },
    {
      kind: "code", code: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
      then: [{ kind: "text", text: "The loop ran three times, with `i` as 0, 1 and 2. Programmers usually start counting at 0. You'll see why when we get to strings and lists." }],
    },
    { kind: "text", text: "We often use a loop to work something out bit by bit. To do that, create a variable **before** the loop and change it in every round. Keep an eye on `total` here." },
    {
      kind: "code", code: "let total = 0;\n\nfor (let i = 1; i <= 4; i++) {\n  total = total + i;\n}\nconsole.log(total);",
      then: [{ kind: "text", text: "`total` becomes 1, then 3, then 6, and finally 10. We create it before the loop because otherwise it would start at 0 again in every round." }],
    },
    { kind: "text", text: "You can put an `if` inside a loop, so that something only happens in some of the rounds. What does this print?" },
    {
      kind: "code", code: "for (let i = 1; i <= 5; i++) {\n  if (i > 3) {\n    console.log(i);\n  }\n}",
      then: [{ kind: "text", text: "The loop runs five times, but the `if` only lets two of those rounds print something." }],
    },
    { kind: "text", text: "**Which loop should you use?** Use `for` when you know how many rounds you need. Use `while` when you want to keep going until something happens, like a player reaching 3 points." },
  ],

  examples: [
    {
      kind: "predict", id: "how-often", title: "How many times?",
      text: "What does this print?",
      code: "for (let i = 0; i < 4; i++) {\n  console.log(\"hop\");\n}",
      output: ["hop", "hop", "hop", "hop"],
      why: "`i` is 0, 1, 2 and 3, which makes four rounds. When `i` is 4, `i < 4` is false and the loop stops.",
      change: {
        text: "Make it print `hop` twice. You can change anything you like, as long as you still use a loop.",
        output: ["hop", "hop"], uses: ["loop"],
        solution: "for (let i = 0; i < 2; i++) {\n  console.log(\"hop\");\n}",
      },
    },
    {
      kind: "predict", id: "halving-loop", title: "Until it is small",
      text: "Keep track of `left` in every round. What does this print?",
      code: "let left = 20;\nlet rounds = 0;\n\nwhile (left > 5) {\n  left = left / 2;\n  rounds = rounds + 1;\n}\nconsole.log(rounds);",
      output: ["2"],
      why: "`left` goes from 20 to 10, and then to 5. Since 5 isn't greater than 5, there's no third round.",
      change: {
        text: "Make it print `3`. You can change anything you like, as long as you still use a loop.",
        output: ["3"], uses: ["loop"],
        solution: "let left = 40;\nlet rounds = 0;\n\nwhile (left > 5) {\n  left = left / 2;\n  rounds = rounds + 1;\n}\nconsole.log(rounds);",
      },
    },
    {
      kind: "predict", id: "count-some", title: "Counting some of them",
      text: "What does this print?",
      code: "let found = 0;\n\nfor (let i = 1; i <= 10; i++) {\n  if (i >= 8) {\n    found = found + 1;\n  }\n}\nconsole.log(found);",
      output: ["3"],
      why: "There are ten rounds, but only 8, 9 and 10 are 8 or more.",
      change: {
        text: "Make it print `6`. You can change anything you like, as long as you still use a loop.",
        output: ["6"], uses: ["loop"],
        solution: "let found = 0;\n\nfor (let i = 1; i <= 10; i++) {\n  if (i >= 5) {\n    found = found + 1;\n  }\n}\nconsole.log(found);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "add-up-to", title: "Add them up",
      text: "`last` is a number. Add up all the numbers from 1 to `last`, including `last` itself, and store the result, a **number**, in `sum`. We've already created `sum` and written the loop for you, so you only need to write what happens inside it.",
      code: "const last = 5;\nlet sum = 0;\n\nfor (let i = 1; i <= last; i++) {\n\n}\n",
      checks: [
        { name: "1 to 5 adds up to 15", holds: { sum: 15 } },
        { name: "1 to 3 adds up to 6", given: { last: 3 }, holds: { sum: 6 } },
        { name: "when `last` is 0, there's nothing to add", given: { last: 0 }, holds: { sum: 0 } },
      ],
      hints: ["In each round, `i` is the next number you need to add.", "Inside the loop: `sum = sum + i;`"],
      solution: "const last = 5;\nlet sum = 0;\n\nfor (let i = 1; i <= last; i++) {\n  sum = sum + i;\n}\n",
    },
    {
      kind: "write", id: "row-of-stars", title: "A row of stars",
      text: "`length` is a number. Use a loop to make a row of that many stars, and store it in `row` as a **string**. For example, if `length` is 4, `row` should be `****`. We've already created `row` for you, as an empty string.",
      code: "const length = 4;\nlet row = \"\";\n\n",
      checks: [
        { name: "4 stars", holds: { row: "****" } },
        { name: "7 stars", given: { length: 7 }, holds: { row: "*******" } },
        { name: "no stars", given: { length: 0 }, holds: { row: "" } },
      ],
      hints: ["You know how many rounds you need, so use `for`.", "In each round, add one star to the end: `row = row + \"*\";`"],
      solution: "const length = 4;\nlet row = \"\";\n\nfor (let i = 0; i < length; i++) {\n  row = row + \"*\";\n}\n",
    },
    {
      kind: "write", id: "save-up", title: "Saving up",
      text: "You start with nothing and save 15 each week. How many weeks does it take to have at least `goal`? We've already created `weeks` for you. Use a loop, where each round is one week, and store the answer, a **number**, in `weeks`.",
      code: "const goal = 50;\nlet saved = 0;\nlet weeks = 0;\n\n",
      checks: [
        { name: "50 takes 4 weeks", holds: { weeks: 4 } },
        { name: "exactly 30 takes 2 weeks", given: { goal: 30 }, holds: { weeks: 2 } },
        { name: "with a goal of 0, you're done right away", given: { goal: 0 }, holds: { weeks: 0 } },
      ],
      hints: ["You keep going until something happens, so use `while`.", "Keep going as long as `saved` is less than `goal`.", "In each round, add 15 to `saved` and 1 to `weeks`."],
      solution: "const goal = 50;\nlet saved = 0;\nlet weeks = 0;\n\nwhile (saved < goal) {\n  saved = saved + 15;\n  weeks = weeks + 1;\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "cold-days", title: "Skipping some", needs: ["Q3", "Q4"],
        text: "`last` is a number. Add up all the numbers from 1 to `last`, including `last` itself, but skip the number 3. Store the result, a **number**, in `total`.\n\nWe've already created `total` and written the loop for you, so you only need to write what happens inside it.",
        code: "const last = 5;\nlet total = 0;\n\nfor (let i = 1; i <= last; i++) {\n  // Should this number be added?\n}\n",
        checks: [
          { name: "1 + 2 + 4 + 5 is 12", holds: { total: 12 } },
          { name: "up to 2, there's no 3 to skip", given: { last: 2 }, holds: { total: 3 } },
          { name: "up to 3, it's 1 + 2", given: { last: 3 }, holds: { total: 3 } },
        ],
        hints: ["Use `if` to ask a question about `i`.", "`!==` means \"is different from\"."],
        solution: "const last = 5;\nlet total = 0;\n\nfor (let i = 1; i <= last; i++) {\n  if (i !== 3) {\n    total = total + i;\n  }\n}\n",
      },
      {
        kind: "write", id: "big-ones", title: "Only the big ones", needs: ["Q3", "Q4"],
        text: "`last` is a number. Go through all the numbers from 1 to `last`, including `last` itself, but only add up the ones that are greater than 3. Store the result, a **number**, in `total`.\n\nWe've already created `total` and written the loop for you, so you only need to write what happens inside it.",
        code: "const last = 6;\nlet total = 0;\n\nfor (let i = 1; i <= last; i++) {\n  // Should this number be added?\n}\n",
        checks: [
          { name: "4 + 5 + 6 is 15", holds: { total: 15 } },
          { name: "up to 4, it's only 4", given: { last: 4 }, holds: { total: 4 } },
          { name: "up to 3, there's nothing to add", given: { last: 3 }, holds: { total: 0 } },
        ],
        hints: ["Use `if` to ask a question about `i`.", "\"Greater than 3\" doesn't include 3 itself."],
        solution: "const last = 6;\nlet total = 0;\n\nfor (let i = 1; i <= last; i++) {\n  if (i > 3) {\n    total = total + i;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "climb", title: "The snail", needs: ["Q4"],
        text: "A snail is climbing a wall. `wall` is the height of the wall in meters, as a number, and the snail climbs 3 meters every day. How many days does it take to reach the top? Use a loop, where each round is one day, and store the answer, a **number**, in a new variable named `days`.",
        code: "const wall = 10;\nlet height = 0;\n\n",
        checks: [
          { name: "10 meters takes 4 days", holds: { days: 4 } },
          { name: "exactly 6 meters takes 2 days", given: { wall: 6 }, holds: { days: 2 } },
          { name: "a wall of 0 takes no time", given: { wall: 0 }, holds: { days: 0 } },
        ],
        hints: ["Create `days` before the loop, with `let`.", "Keep going `while` the snail is lower than the top of the wall."],
        solution: "const wall = 10;\nlet height = 0;\nlet days = 0;\n\nwhile (height < wall) {\n  height = height + 3;\n  days = days + 1;\n}\n",
      },
      {
        kind: "write", id: "candle", title: "The candle", needs: ["Q4"],
        text: "A candle is burning. `candle` is its length in centimeters, as a number, and it gets 4 centimeters shorter every hour. How many hours does it take until nothing is left? Use a loop, where each round is one hour, and store the answer, a **number**, in a new variable named `hours`.",
        code: "let candle = 18;\n\n",
        checks: [
          { name: "18 centimeters takes 5 hours", holds: { hours: 5 } },
          { name: "exactly 8 centimeters takes 2 hours", given: { candle: 8 }, holds: { hours: 2 } },
          { name: "a candle of 0 takes no time", given: { candle: 0 }, holds: { hours: 0 } },
        ],
        hints: ["Create `hours` before the loop, with `let`.", "Keep going `while` the candle is longer than 0."],
        solution: "let candle = 18;\n\nlet hours = 0;\nwhile (candle > 0) {\n  candle = candle - 4;\n  hours = hours + 1;\n}\n",
      },
    ],
    [
      {
        kind: "predict", id: "loop-and-if", title: "What does it print?", needs: ["Q3", "Q4"],
        text: "Read the program and go through the loop one round at a time. What will it print?",
        code: "let points = 0;\n\nfor (let i = 1; i <= 4; i++) {\n  if (i === 2) {\n    points = points + 10;\n  } else {\n    points = points + 1;\n  }\n}\nconsole.log(points);",
        output: ["13"],
        why: "Rounds 1, 3 and 4 each add 1. Round 2 adds 10.",
      },
      {
        kind: "predict", id: "loop-and-reset", title: "What does it print?", needs: ["Q3", "Q4"],
        text: "Read the program and go through the loop one round at a time. What will it print?",
        code: "let points = 0;\n\nfor (let i = 1; i <= 4; i++) {\n  points = points + 2;\n  if (i === 3) {\n    points = 0;\n  }\n}\nconsole.log(points);",
        output: ["2"],
        why: "After round 3, `points` goes back to 0. Round 4 adds 2.",
      },
    ],
    [
      {
        kind: "write", id: "winner", title: "Who is ahead?", needs: ["Q2", "Q3"],
        text: "`red` and `blue` are the points of two teams, as numbers. Set `ahead` to the **string** `red` or `blue`, depending on which team has more points, or to `nobody` if they have the same number of points. We've already created `ahead` for you, as an empty string.",
        code: "const red = 3;\nconst blue = 5;\nlet ahead = \"\";\n\n",
        checks: [
          { name: "3 against 5 is blue", holds: { ahead: "blue" } },
          { name: "7 against 5 is red", given: { red: 7 }, holds: { ahead: "red" } },
          { name: "5 against 5 is nobody", given: { red: 5 }, holds: { ahead: "nobody" } },
        ],
        hints: ["Nothing repeats here, so you don't need a loop.", "To choose between three answers, use `if`, `else if` and `else`."],
        solution: "const red = 3;\nconst blue = 5;\nlet ahead = \"\";\n\nif (red > blue) {\n  ahead = \"red\";\n} else if (blue > red) {\n  ahead = \"blue\";\n} else {\n  ahead = \"nobody\";\n}\n",
      },
      {
        kind: "write", id: "guess-check", title: "Too high, too low", needs: ["Q2", "Q3"],
        text: "Someone is guessing a secret number. `secret` and `guess` are both numbers. Set `answer` to the right **string**: `too low` if the guess is below the secret number, `too high` if it's above, and `right` if they're the same. We've already created `answer` for you, as an empty string.",
        code: "const secret = 12;\nconst guess = 20;\nlet answer = \"\";\n\n",
        checks: [
          { name: "20 is too high for 12", holds: { answer: "too high" } },
          { name: "3 is too low", given: { guess: 3 }, holds: { answer: "too low" } },
          { name: "12 is right", given: { guess: 12 }, holds: { answer: "right" } },
        ],
        hints: ["Nothing repeats here, so you don't need a loop.", "To choose between three answers, use `if`, `else if` and `else`."],
        solution: "const secret = 12;\nconst guess = 20;\nlet answer = \"\";\n\nif (guess < secret) {\n  answer = \"too low\";\n} else if (guess > secret) {\n  answer = \"too high\";\n} else {\n  answer = \"right\";\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
