// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const lists: Lesson = {
  id: "D2",
  title: "Lists",
  goal: "Keep many values in one variable, reach any of them, and go through all of them.",

  explain: [
    { kind: "text", text: "Suppose a program needs five scores. With five variables, every new score means a new variable and more code, and a loop can't go through them. A **list** solves this: one variable that holds many values, in order. In JavaScript a list is called an **array**. You will see both words." },
    { kind: "text", text: "What do you think this program prints? Run it to find out." },
    {
      kind: "code", code: "const scores = [12, 7, 30];\n\nconsole.log(scores);\nconsole.log(scores.length);",
      then: [{ kind: "text", text: "First you see the whole list. Then its `length`, which is how many values it holds." }],
    },
    { kind: "text", text: "Each value has a position. Write the position between square brackets to reach a value. Which score do you expect here?" },
    {
      kind: "code", code: "const scores = [12, 7, 30];\n\nconsole.log(scores[1]);",
      then: [
        { kind: "text", text: "Not the first value but the second, because **positions start at 0**." },
        { kind: "list", name: "scores", items: [12, 7, 30] },
        { kind: "text", text: "This list has 3 values, but its last position is 2. That is why the last value of any list is at `scores[scores.length - 1]`. Try it in the program above." },
      ],
    },
    { kind: "text", text: "You can replace a value, or add one with `push`. Follow the lines one by one. What does the list hold at the end?" },
    {
      kind: "code", code: "const scores = [12, 7, 30];\nscores[1] = 8;\nscores.push(15);\n\nconsole.log(scores);",
      then: [
        { kind: "text", text: "`scores[1] = 8` replaced the 7, and `push` added 15 to the end. The list grows when it needs to." },
        { kind: "text", text: "`const` does not stop this. It means that `scores` will always be this same list. What is inside the list may still change." },
      ],
    },
    { kind: "text", text: "A loop can go through every value, however many there are. Here are two ways. What is the difference in what they print?" },
    {
      kind: "code", code: "const names = [\"Ana\", \"Ben\"];\n\nfor (const name of names) {\n  console.log(name);\n}\n\nfor (let i = 0; i < names.length; i++) {\n  console.log(i, names[i]);\n}",
      then: [{ kind: "text", text: "Use `for...of` when you only need the values. Count the positions yourself when you also need to know **where** a value is." }],
    },
    { kind: "text", text: "Use a list for values that are **the same kind of thing**: scores, names, prices. If two values mean different things, such as a name and an age, separate variables say more clearly what each one is." },
  ],

  examples: [
    {
      kind: "predict", id: "positions", title: "Positions",
      text: "What does this print?",
      code: "const colours = [\"red\", \"green\", \"blue\"];\n\nconsole.log(colours[0]);\nconsole.log(colours[2]);\nconsole.log(colours.length);",
      output: ["red", "blue", "3"],
      why: "Positions start at 0, so position 2 holds the third value. `length` counts the values: 3.",
      change: {
        text: "Make it print `red`, `yellow` and `4`. Change anything you like, as long as it still uses an array.",
        output: ["red", "yellow", "4"],
        uses: ["list"],
        solution: "const colours = [\"red\", \"green\", \"blue\", \"yellow\"];\n\nconsole.log(colours[0]);\nconsole.log(colours[3]);\nconsole.log(colours.length);",
      },
    },
    {
      kind: "predict", id: "changing", title: "Changing a list",
      text: "Follow the list line by line. What does it hold at the end?",
      code: "const queue = [\"Ana\", \"Ben\"];\nqueue.push(\"Cleo\");\nqueue[0] = \"Dev\";\n\nconsole.log(queue);",
      output: ["[\"Dev\", \"Ben\", \"Cleo\"]"],
      why: "`push` adds Cleo at the end. Then position 0 is replaced, so Ana is gone. The list still has three values.",
      change: {
        text: "Make it print `[\"Dev\", \"Ben\", \"Cleo\", \"Eli\"]`. Change anything you like, as long as it still uses an array.",
        output: ["[\"Dev\", \"Ben\", \"Cleo\", \"Eli\"]"],
        uses: ["list"],
        solution: "const queue = [\"Ana\", \"Ben\"];\nqueue.push(\"Cleo\");\nqueue[0] = \"Dev\";\nqueue.push(\"Eli\");\n\nconsole.log(queue);",
      },
    },
    {
      kind: "predict", id: "counting", title: "Going through a list",
      text: "What does this print?",
      code: "const temperatures = [18, 21, 16];\nlet warm = 0;\n\nfor (const temperature of temperatures) {\n  if (temperature > 17) {\n    warm = warm + 1;\n  }\n}\n\nconsole.log(warm);",
      output: ["2"],
      why: "The loop looks at 18, then 21, then 16. Two of them are above 17, so `warm` goes up twice.",
      change: {
        text: "Make it print `8`. Change anything you like, as long as it still uses an array and a loop.",
        output: ["8"],
        uses: ["list", "loop", "each value"],
        solution: "const temperatures = [18, 21, 16, 20, 25, 19, 22, 30, 18];\nlet warm = 0;\n\nfor (const temperature of temperatures) {\n  if (temperature > 17) {\n    warm = warm + 1;\n  }\n}\n\nconsole.log(warm);",
      },
    },
    {
      kind: "predict", id: "past-the-end", title: "Past the end",
      text: "One of these positions does not exist. What does JavaScript print for it?",
      code: "const days = [\"Mon\", \"Tue\"];\n\nconsole.log(days[days.length - 1]);\nconsole.log(days[2]);",
      output: ["Tue", "undefined"],
      why: "The last position is 1. There is nothing at position 2, and JavaScript says so with `undefined`. It does not stop the program, so this mistake is easy to miss.",
      change: {
        text: "Make it print `Wed` twice, without any `undefined`. Change anything you like, as long as it still uses an array.",
        output: ["Wed", "Wed"],
        uses: ["list"],
        solution: "const days = [\"Mon\", \"Tue\", \"Wed\"];\n\nconsole.log(days[days.length - 1]);\nconsole.log(days[2]);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "first-and-last", title: "First and last",
      text: "`names` is an array of strings (texts). Create two variables:\n\n- `first` must hold a **string**: the first name.\n- `last` must hold a **string**: the last name.\n\nIt must work for a list of any length, as long as there is at least one name.",
      code: "const names = [\"Ana\", \"Ben\", \"Cleo\"];\n\n",
      checks: [
        { name: "it works for the three names", holds: { first: "Ana", last: "Cleo" } },
        { name: "it works for a longer list", given: { names: ["Dev", "Eli", "Fay", "Gus", "Hal"] }, holds: { first: "Dev", last: "Hal" } },
        { name: "with one name, that name is both first and last", given: { names: ["Ivy"] }, holds: { first: "Ivy", last: "Ivy" } },
      ],
      hints: [
        "Positions start at 0.",
        "The last position depends on how many names there are. Which part of the list tells you that?",
        "The last position is `names.length - 1`.",
      ],
      solution: "const names = [\"Ana\", \"Ben\", \"Cleo\"];\n\nconst first = names[0];\nconst last = names[names.length - 1];\n",
    },
    {
      kind: "write", id: "total", title: "Add them up",
      text: "`prices` is an array of numbers. `total` is there already, and must end up holding a **number**: all the prices added up. Use a loop to go through the prices.",
      code: "const prices = [4, 10, 6];\nlet total = 0;\n\n",
      checks: [
        { name: "4, 10 and 6 make 20", holds: { total: 20 } },
        { name: "it works for other prices", given: { prices: [3, 3, 1, 5, 8] }, holds: { total: 20 } },
        { name: "one price is its own total", given: { prices: [7] }, holds: { total: 7 } },
        { name: "with no prices, the total is 0", given: { prices: [] }, holds: { total: 0 } },
      ],
      hints: [
        "You need every price but not its position, so `for...of` suits this: `for (const price of prices) { }`",
        "Each time round, add one price to `total`.",
        "Inside the loop: `total = total + price;`",
      ],
      solution: "const prices = [4, 10, 6];\nlet total = 0;\n\nfor (const price of prices) {\n  total = total + price;\n}\n",
    },
    {
      kind: "write", id: "passed", title: "Build a new list",
      text: "`scores` is an array of numbers. `passed` is there already, as an empty array. Use a loop to fill `passed` with **numbers**: every score of 50 or more, in the same order. Leave `scores` as it is.",
      code: "const scores = [45, 80, 50, 92];\nconst passed = [];\n\n",
      checks: [
        { name: "it keeps 80, 50 and 92", holds: { passed: [80, 50, 92] } },
        { name: "49 is not enough and 50 is", given: { scores: [49, 50, 51] }, holds: { passed: [50, 51] } },
        { name: "the same score can appear twice", given: { scores: [70, 70, 10] }, holds: { passed: [70, 70] } },
        { name: "if nobody passed, the list stays empty", given: { scores: [1, 2] }, holds: { passed: [] } },
        { name: "scores itself does not change", given: { scores: [60, 20] }, holds: { scores: [60, 20], passed: [60] } },
      ],
      hints: [
        "Go through `scores` with `for...of`, and decide about one score at a time with `if`.",
        "`push` adds a value to the end of a list.",
        "Inside the loop: if the score is at least 50, `passed.push(score)`.",
      ],
      solution: "const scores = [45, 80, 50, 92];\nconst passed = [];\n\nfor (const score of scores) {\n  if (score >= 50) {\n    passed.push(score);\n  }\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "busiest-day", title: "The busiest day", needs: ["Q3", "Q4", "D2"],
        text: "`visitors` is an array of numbers: how many visitors a shop had on each day. `busiest` must end up holding a **number**: the number of the busiest day. The first day is day 1. If two days are equally busy, use the earlier one.\n\nThe loop is there already, and goes through all the days. Write what happens inside it.",
        code: "const visitors = [31, 58, 40];\nlet busiest = 1;\n\nfor (let i = 0; i < visitors.length; i++) {\n  // Is this day busier than the busiest day so far?\n}\n",
        checks: [
          { name: "day 2 is the busiest", holds: { busiest: 2 } },
          { name: "it can be the first day", given: { visitors: [90, 12, 15, 60] }, holds: { busiest: 1 } },
          { name: "it can be the last day", given: { visitors: [5, 6, 7, 8] }, holds: { busiest: 4 } },
          { name: "for equal days, it is the earlier one", given: { visitors: [10, 44, 44] }, holds: { busiest: 2 } },
          { name: "it works when nobody came", given: { visitors: [0, 0] }, holds: { busiest: 1 } },
        ],
        hints: [
          "`busiest` starts at 1: before you look any further, day 1 is the busiest so far. When you find a busier day, replace it.",
          "`i` is a position, and positions start at 0. So `visitors[i]` belongs to day `i + 1`, and the visitors of the busiest day so far are at `visitors[busiest - 1]`.",
          "Compare those two with `if`. When this day has more visitors: `busiest = i + 1;`",
        ],
        solution: "const visitors = [31, 58, 40];\nlet busiest = 1;\n\nfor (let i = 0; i < visitors.length; i++) {\n  if (visitors[i] > visitors[busiest - 1]) {\n    busiest = i + 1;\n  }\n}\n",
      },
      {
        kind: "write", id: "coldest-night", title: "The coldest night", needs: ["Q3", "Q4", "D2"],
        text: "`nights` is an array of numbers: the temperature on each night. `coldest` must end up holding a **number**: the number of the coldest night. The first night is night 1. If two nights are equally cold, use the earlier one.\n\nThe loop is there already, and goes through all the nights. Write what happens inside it.",
        code: "const nights = [4, -2, 3];\nlet coldest = 1;\n\nfor (let i = 0; i < nights.length; i++) {\n  // Is this night colder than the coldest night so far?\n}\n",
        checks: [
          { name: "night 2 is the coldest", holds: { coldest: 2 } },
          { name: "it can be the first night", given: { nights: [-9, 0, 5] }, holds: { coldest: 1 } },
          { name: "it can be the last night", given: { nights: [12, 11, 10, 9] }, holds: { coldest: 4 } },
          { name: "for equal nights, it is the earlier one", given: { nights: [6, 1, 1] }, holds: { coldest: 2 } },
          { name: "it works when every night is above zero", given: { nights: [8, 20] }, holds: { coldest: 1 } },
        ],
        hints: [
          "`coldest` starts at 1: before you look any further, night 1 is the coldest so far. When you find a colder night, replace it.",
          "`i` is a position, and positions start at 0. So `nights[i]` belongs to night `i + 1`, and the temperature of the coldest night so far is at `nights[coldest - 1]`.",
          "Compare those two with `if`. When this night is colder: `coldest = i + 1;`",
        ],
        solution: "const nights = [4, -2, 3];\nlet coldest = 1;\n\nfor (let i = 0; i < nights.length; i++) {\n  if (nights[i] < nights[coldest - 1]) {\n    coldest = i + 1;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "halving", title: "Half and half again", needs: ["Q1", "Q4"],
        text: "`amount` is a number: how much of a medicine is in the body. Each hour, half of what is left leaves the body. Create a variable named `hours`. It must hold a **number**: how many hours it takes until **less than 1** is left. Use a loop, where each time round is one hour.",
        code: "const amount = 10;\n\n",
        checks: [
          { name: "10 takes 4 hours", holds: { hours: 4 } },
          { name: "100 takes 7 hours", given: { amount: 100 }, holds: { hours: 7 } },
          { name: "exactly 1 still takes an hour", given: { amount: 1 }, holds: { hours: 1 } },
          { name: "less than 1 takes no time", given: { amount: 0.5 }, holds: { hours: 0 } },
        ],
        hints: [
          "You don't know beforehand how often to repeat. A `while` loop suits that: it repeats as long as something is true.",
          "Before the loop, make two variables with `let`: what is left now, and `hours`, which starts at 0.",
          "Repeat while what is left is at least 1. Each time, halve it and add 1 to `hours`.",
        ],
        solution: "const amount = 10;\n\nlet left = amount;\nlet hours = 0;\nwhile (left >= 1) {\n  left = left / 2;\n  hours = hours + 1;\n}\n",
      },
      {
        kind: "write", id: "doubling", title: "Double and double again", needs: ["Q1", "Q4"],
        text: "`pond` is a number: the size of a pond in square metres. One plant covers 1 square metre of it, and doubles in size every day. Create a variable named `days`. It must hold a **number**: how many days it takes until the plant covers **at least** `pond` square metres. Use a loop, where each time round is one day.",
        code: "const pond = 20;\n\n",
        checks: [
          { name: "20 takes 5 days", holds: { days: 5 } },
          { name: "exactly 16 takes 4 days", given: { pond: 16 }, holds: { days: 4 } },
          { name: "17 takes a day more", given: { pond: 17 }, holds: { days: 5 } },
          { name: "a pond of 1 is covered at once", given: { pond: 1 }, holds: { days: 0 } },
        ],
        hints: [
          "You don't know beforehand how often to repeat. A `while` loop suits that: it repeats as long as something is true.",
          "Before the loop, make two variables with `let`: the size of the plant now, which starts at 1, and `days`, which starts at 0.",
          "Repeat while the plant is smaller than the pond. Each time, double its size and add 1 to `days`.",
        ],
        solution: "const pond = 20;\n\nlet size = 1;\nlet days = 0;\nwhile (size < pond) {\n  size = size * 2;\n  days = days + 1;\n}\n",
      },
    ],
    [
      {
        kind: "choice", id: "one-person", title: "How would you keep it?", needs: ["Q1", "D2"],
        text: "A program keeps three facts about **one** person: their name, their age, and whether they have paid. All of these work. Which is the best choice?",
        options: [
          { text: "`const person = [\"Ana\", 14, true];`", why: "It works, but `person[1]` doesn't say that it is an age, and nobody will ever loop over these three. A list suits values of the same kind." },
          { text: "`const name = \"Ana\";`\n`const age = 14;`\n`const paid = true;`", best: true, why: "Each value means something different, and its name says what. Soon you will meet objects, which keep the names and also hold the three together." },
          { text: "`const names = [\"Ana\"];`\n`const ages = [14];`\n`const paid = [true];`", why: "It works, but lists of one value only add `[0]` everywhere. This would make more sense with many people." },
        ],
      },
      {
        kind: "choice", id: "latest-reading", title: "How would you keep it?", needs: ["Q1", "D2"],
        text: "A thermometer sends a new temperature every second. The program only ever shows the **latest** one. All of these work. Which is the best choice?",
        options: [
          { text: "A list. Add each temperature with `push`, and show the last one.", why: "It shows the right thing, but the list grows by 86,400 values a day that nobody uses. Keep a list when you need the older values." },
          { text: "One variable made with `let`. Replace its value each time.", best: true, why: "Only one value matters at any moment, so one variable is enough. If the program later has to show today's highest or a graph, that may change." },
          { text: "A list with one value. Replace `readings[0]` each time.", why: "It works and doesn't grow, but the list adds nothing: it is a single variable that is harder to read." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-long-words", title: "Find the mistake", needs: ["Q4", "D2"],
        text: "`words` is an array of strings (texts). This program uses a loop to count the words with more than 4 letters. `long` must end up holding a **number**: how many there are. But the program stops with an error. Run it, find the mistake and repair it.",
        code: "const words = [\"apple\", \"fig\", \"banana\"];\nlet long = 0;\n\nfor (let i = 0; i <= words.length; i++) {\n  if (words[i].length > 4) {\n    long = long + 1;\n  }\n}\n\nconsole.log(long);\n",
        checks: [
          { name: "it finds 2 long words", holds: { long: 2 } },
          { name: "a word of 4 letters is not long", given: { words: ["pear", "grape"] }, holds: { long: 1 } },
          { name: "it works without any words", given: { words: [] }, holds: { long: 0 } },
        ],
        hints: ["The error message says that something is `undefined`. When does a list give you that?", "Write down each value of `i`. Which one is too many?"],
        solution: "const words = [\"apple\", \"fig\", \"banana\"];\nlet long = 0;\n\nfor (let i = 0; i < words.length; i++) {\n  if (words[i].length > 4) {\n    long = long + 1;\n  }\n}\n\nconsole.log(long);\n",
      },
      {
        kind: "write", id: "repair-steps", title: "Find the mistake", needs: ["Q4", "D2"],
        text: "`steps` is an array of numbers: the steps taken on each day. This program uses a loop to add them up. `total` must end up holding a **number**: all the steps together. But the answer is too low. Run it, find the mistake and repair it.",
        code: "const steps = [5000, 7000, 1000];\nlet total = 0;\n\nfor (let i = 1; i < steps.length; i++) {\n  total = total + steps[i];\n}\n\nconsole.log(total);\n",
        checks: [
          { name: "the total is 13000", holds: { total: 13000 } },
          { name: "it works for one day", given: { steps: [400] }, holds: { total: 400 } },
          { name: "it works without any days", given: { steps: [] }, holds: { total: 0 } },
        ],
        hints: ["How much is missing? Which day is that?", "Write down each value of `i`. Which position is never used?"],
        solution: "const steps = [5000, 7000, 1000];\nlet total = 0;\n\nfor (let i = 0; i < steps.length; i++) {\n  total = total + steps[i];\n}\n\nconsole.log(total);\n",
      },
    ],
    [
      {
        kind: "predict", id: "double-and-add", title: "What does it print?", needs: ["Q4", "D2"],
        text: "Follow it step by step.",
        code: "const numbers = [1, 2, 3];\n\nfor (let i = 0; i < numbers.length; i++) {\n  numbers[i] = numbers[i] * 2;\n}\nnumbers.push(numbers[0]);\n\nconsole.log(numbers);",
        output: ["[2, 4, 6, 2]"],
        why: "The loop replaces every value by its double. Only then is the first value, which is now 2, added to the end.",
      },
      {
        kind: "predict", id: "swap-ends", title: "What does it print?", needs: ["Q1", "D2"],
        text: "Follow it step by step.",
        code: "const letters = [\"a\", \"b\", \"c\"];\nconst kept = letters[0];\nletters[0] = letters[2];\nletters[2] = kept;\nletters.push(letters[1]);\n\nconsole.log(letters);",
        output: ["[\"c\", \"b\", \"a\", \"b\"]"],
        why: "`kept` remembers \"a\" before it is replaced, so the first and last letters swap. Then \"b\", from position 1, is added to the end.",
      },
    ],
  ],

  more: {
    examples: [
      {
        kind: "predict", id: "more-replace-last", title: "Replacing the last value",
        text: "What does this print?",
        code: "const marks = [6, 7, 5];\nmarks[marks.length - 1] = 9;\n\nconsole.log(marks);\nconsole.log(marks.length);",
        output: ["[6, 7, 9]", "3"],
        why: "The last position is 3 - 1 = 2. Replacing a value doesn't change how many there are.",
      change: {
        text: "Make it print `[6, 8, 9]` and `3`. Change anything you like, as long as it still uses an array.",
        output: ["[6, 8, 9]", "3"],
        uses: ["list"],
        solution: "const marks = [6, 7, 5];\nmarks[marks.length - 1] = 9;\nmarks[1] = 8;\n\nconsole.log(marks);\nconsole.log(marks.length);",
      },
      },
      {
        kind: "predict", id: "more-where", title: "Values and positions",
        text: "What does this print?",
        code: "const pets = [\"cat\", \"dog\", \"cat\"];\n\nfor (let i = 0; i < pets.length; i++) {\n  if (pets[i] === \"cat\") {\n    console.log(i);\n  }\n}",
        output: ["0", "2"],
        why: "It prints `i`, the position, and not the pet. The cats are at positions 0 and 2.",
      change: {
        text: "Make it print only the position of the dog: `1`. Change anything you like, as long as it still uses an array and a loop.",
        output: ["1"],
        uses: ["list", "loop"],
        solution: "const pets = [\"cat\", \"dog\", \"cat\"];\n\nfor (let i = 0; i < pets.length; i++) {\n  if (pets[i] === \"dog\") {\n    console.log(i);\n  }\n}",
      },
      },
      {
        kind: "predict", id: "more-empty", title: "An empty list",
        text: "What does this print?",
        code: "const messages = [];\n\nfor (const message of messages) {\n  console.log(message);\n}\nconsole.log(messages.length);",
        output: ["0"],
        why: "There is nothing to go through, so the inside of the loop never runs. Only the last line prints.",
      change: {
        text: "Make it print `Hello` and then `1`. Change anything you like, as long as it still uses an array and a loop.",
        output: ["Hello", "1"],
        uses: ["list", "loop"],
        solution: "const messages = [\"Hello\"];\n\nfor (const message of messages) {\n  console.log(message);\n}\nconsole.log(messages.length);",
      },
      },
    ],
    practice: [
      {
        kind: "write", id: "more-highest", title: "The highest value",
        text: "`numbers` is an array of numbers. Create a variable named `highest`. It must hold a **number**: the highest one in the array. Use a loop to look at all of them. There is always at least one number, and they may all be below zero.",
        code: "const numbers = [3, 9, 4];\n\n",
        checks: [
          { name: "the highest is 9", holds: { highest: 9 } },
          { name: "it can be the first number", given: { numbers: [8, 1] }, holds: { highest: 8 } },
          { name: "it works below zero", given: { numbers: [-7, -3, -5] }, holds: { highest: -3 } },
        ],
        hints: ["Remember the highest number so far, and compare each number with it.", "Which number can you safely start with? 0 goes wrong when all are below zero."],
        solution: "const numbers = [3, 9, 4];\n\nlet highest = numbers[0];\nfor (const number of numbers) {\n  if (number > highest) {\n    highest = number;\n  }\n}\n",
      },
      {
        kind: "write", id: "more-reverse", title: "Back to front",
        text: "`letters` is an array of strings (texts). `backwards` is there already, as an empty array. Use a loop to fill `backwards` with **strings**: the same letters in the opposite order. Leave `letters` as it is.",
        code: "const letters = [\"a\", \"b\", \"c\"];\nconst backwards = [];\n\n",
        checks: [
          { name: "a, b, c becomes c, b, a", holds: { backwards: ["c", "b", "a"] } },
          { name: "it works for four letters", given: { letters: ["w", "x", "y", "z"] }, holds: { backwards: ["z", "y", "x", "w"] } },
          { name: "it works for an empty list", given: { letters: [] }, holds: { backwards: [] } },
          { name: "letters itself does not change", given: { letters: ["p", "q"] }, holds: { letters: ["p", "q"], backwards: ["q", "p"] } },
        ],
        hints: ["A loop can also count down.", "Start at the last position, and stop after position 0."],
        solution: "const letters = [\"a\", \"b\", \"c\"];\nconst backwards = [];\n\nfor (let i = letters.length - 1; i >= 0; i--) {\n  backwards.push(letters[i]);\n}\n",
      },
    ],
    links: [
      { title: "MIT 6.100L, lecture 10: Lists and Mutability (video, in Python)", url: "https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/video_galleries/lecture-videos/" },
      { title: "MDN: Array, with everything a list can do", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
    ],
  },
};
