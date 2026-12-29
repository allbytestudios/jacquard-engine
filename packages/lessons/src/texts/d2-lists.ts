// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const lists: Lesson = {
  id: "D2",
  title: "Lists",
  goal: "Store many values in one variable, get any one of them, and loop through them all.",

  explain: [
    { kind: "text", text: "Suppose your program needs to remember five scores. You could make five variables, but then every new score means another variable and more code, and you can't loop through them. A **list** solves this. It's one variable that contains many values, in order. JavaScript calls a list an **array**, and you'll see us use both words." },
    { kind: "text", text: "What do you think this program prints? Run it to find out." },
    {
      kind: "code", code: "const scores = [12, 7, 30];\n\nconsole.log(scores);\nconsole.log(scores.length);",
      then: [{ kind: "text", text: "First you see the whole list, and then its `length`, which is the number of values in it. This is the same dot as in `word.length`: it gives you something that belongs to `scores`." }],
    },
    { kind: "text", text: "Every value in a list has a position. To get a value, write its position inside square brackets. This program uses `scores` from the program above. Which score do you think it prints?" },
    {
      kind: "code", code: "console.log(scores[1]);",
      then: [
        { kind: "text", text: "You get the second value, not the first, because **positions start at 0**." },
        { kind: "list", name: "scores", items: [12, 7, 30] },
        { kind: "text", text: "This list has 3 values, but its last position is 2. So to get the last value of any list, you can write `scores[scores.length - 1]`. Try it in the program above." },
      ],
    },
    { kind: "text", text: "You can replace a value in a list, or add a new one with `push`. Read the program line by line. What's in the list at the end?" },
    {
      kind: "code", code: "scores[1] = 8;\nscores.push(15);\n\nconsole.log(scores);",
      then: [
        { kind: "text", text: "`scores[1] = 8` replaced the 7, and `push` added 15 to the end. A list grows whenever it needs to." },
        { kind: "text", text: "You might wonder why `const` allows this. `const` only means that `scores` will always be this same list. The values inside the list can still change." },
      ],
    },
    { kind: "text", text: "A loop can go through every value, no matter how many there are. Here are two ways to do that. How is their output different?" },
    {
      kind: "code", code: "const names = [\"Ana\", \"Ben\"];\n\nfor (const name of names) {\n  console.log(name);\n}\n\nfor (let i = 0; i < names.length; i++) {\n  console.log(i, names[i]);\n}",
      then: [{ kind: "text", text: "Use `for...of` when you only need the values. Use the counting loop when you also need to know the position of each value." }],
    },
    { kind: "text", text: "Lists work best for values that are **the same kind of thing**, like scores, names or prices. If two values mean different things, like a name and an age, separate variables make it clearer what each one is." },
  ],

  examples: [
    {
      kind: "predict", id: "positions", title: "Positions",
      text: "What does this print?",
      code: "const colors = [\"red\", \"green\", \"blue\"];\n\nconsole.log(colors[0]);\nconsole.log(colors[2]);\nconsole.log(colors.length);",
      output: ["red", "blue", "3"],
      why: "Positions start at 0, so position 2 is the third value. `length` counts all the values, and there are 3.",
      change: {
        text: "Make it print `red`, `yellow` and `4`. You can change anything you like, as long as you still use an array.",
        output: ["red", "yellow", "4"],
        uses: ["list"],
        solution: "const colors = [\"red\", \"green\", \"blue\", \"yellow\"];\n\nconsole.log(colors[0]);\nconsole.log(colors[3]);\nconsole.log(colors.length);",
      },
    },
    {
      kind: "predict", id: "changing", title: "Changing a list",
      text: "Read the program line by line. What's in the list at the end?",
      code: "const queue = [\"Ana\", \"Ben\"];\nqueue.push(\"Cleo\");\nqueue[0] = \"Dev\";\n\nconsole.log(queue);",
      output: ["[\"Dev\", \"Ben\", \"Cleo\"]"],
      why: "`push` adds Cleo to the end. Then position 0 gets a new value, so Ana is gone. The list still has three values.",
      change: {
        text: "Make it print `[\"Dev\", \"Ben\", \"Cleo\", \"Eli\"]`. You can change anything you like, as long as you still use an array.",
        output: ["[\"Dev\", \"Ben\", \"Cleo\", \"Eli\"]"],
        uses: ["list"],
        solution: "const queue = [\"Ana\", \"Ben\"];\nqueue.push(\"Cleo\");\nqueue[0] = \"Dev\";\nqueue.push(\"Eli\");\n\nconsole.log(queue);",
      },
    },
    {
      kind: "predict", id: "counting", title: "Looping through a list",
      text: "What does this print?",
      code: "const temperatures = [18, 21, 16];\nlet warm = 0;\n\nfor (const temperature of temperatures) {\n  if (temperature > 17) {\n    warm = warm + 1;\n  }\n}\n\nconsole.log(warm);",
      output: ["2"],
      why: "The loop looks at 18, then 21, then 16. Two of them are above 17, so `warm` goes up twice.",
      change: {
        text: "Make it print `8`. You can change anything you like, as long as you still use an array and a loop.",
        output: ["8"],
        uses: ["list", "loop", "each value"],
        solution: "const temperatures = [18, 21, 16, 20, 25, 19, 22, 30, 18];\nlet warm = 0;\n\nfor (const temperature of temperatures) {\n  if (temperature > 17) {\n    warm = warm + 1;\n  }\n}\n\nconsole.log(warm);",
      },
    },
    {
      kind: "predict", id: "past-the-end", title: "Past the end",
      text: "One of these positions doesn't exist. What does JavaScript print for it?",
      code: "const days = [\"Mon\", \"Tue\"];\n\nconsole.log(days[days.length - 1]);\nconsole.log(days[2]);",
      output: ["Tue", "undefined"],
      why: "The last position is 1, so there's nothing at position 2. JavaScript tells you that with `undefined`. The program doesn't stop, which makes this mistake easy to miss.",
      change: {
        text: "Make it print `Wed` twice, without any `undefined`. You can change anything you like, as long as you still use an array.",
        output: ["Wed", "Wed"],
        uses: ["list"],
        solution: "const days = [\"Mon\", \"Tue\", \"Wed\"];\n\nconsole.log(days[days.length - 1]);\nconsole.log(days[2]);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "first-and-last", title: "First and last",
      text: "`names` is an array of strings. Create two variables:\n\n- `first` should be the first name, as a **string**.\n- `last` should be the last name in the list, as a **string**.\n\nYour code should work for a list of any length, as long as there's at least one name in it.",
      code: "const names = [\"Ana\", \"Ben\", \"Cleo\"];\n\n",
      checks: [
        { name: "it works for the three names", holds: { first: "Ana", last: "Cleo" } },
        { name: "it works for a longer list", given: { names: ["Dev", "Eli", "Fay", "Gus", "Hal"] }, holds: { first: "Dev", last: "Hal" } },
        { name: "with one name, that name is both first and last", given: { names: ["Ivy"] }, holds: { first: "Ivy", last: "Ivy" } },
      ],
      hints: [
        "Positions start at 0.",
        "The last position depends on how many names there are. How can you find out how many that is?",
        "The last position is `names.length - 1`.",
      ],
      solution: "const names = [\"Ana\", \"Ben\", \"Cleo\"];\n\nconst first = names[0];\nconst last = names[names.length - 1];\n",
    },
    {
      kind: "write", id: "total", title: "Add them up",
      text: "`prices` is an array of numbers. We've already created `total` for you. Use a loop to add up all the prices, and store the result, a **number**, in `total`.",
      code: "const prices = [4, 10, 6];\nlet total = 0;\n\n",
      checks: [
        { name: "4, 10 and 6 add up to 20", holds: { total: 20 } },
        { name: "it works for other prices", given: { prices: [3, 3, 1, 5, 8] }, holds: { total: 20 } },
        { name: "with one price, the total is that price", given: { prices: [7] }, holds: { total: 7 } },
        { name: "with no prices, the total is 0", given: { prices: [] }, holds: { total: 0 } },
      ],
      hints: [
        "You need every price but not its position, so `for...of` is a good choice: `for (const price of prices) { }`",
        "In each round, add one price to `total`.",
        "Inside the loop: `total = total + price;`",
      ],
      solution: "const prices = [4, 10, 6];\nlet total = 0;\n\nfor (const price of prices) {\n  total = total + price;\n}\n",
    },
    {
      kind: "write", id: "passed", title: "Build a new list",
      text: "`scores` is an array of numbers, and a score of 50 or more is a pass. We've already created `passed` for you, as an empty array. Use a loop to add every passing score to it, in the same order, so that `passed` becomes an array of **numbers**. Don't change `scores` itself.",
      code: "const scores = [45, 80, 50, 92];\nconst passed = [];\n\n",
      checks: [
        { name: "it keeps 80, 50 and 92", holds: { passed: [80, 50, 92] } },
        { name: "49 isn't enough, but 50 is", given: { scores: [49, 50, 51] }, holds: { passed: [50, 51] } },
        { name: "the same score can appear twice", given: { scores: [70, 70, 10] }, holds: { passed: [70, 70] } },
        { name: "if nobody passed, the list stays empty", given: { scores: [1, 2] }, holds: { passed: [] } },
        { name: "scores itself does not change", given: { scores: [60, 20] }, holds: { scores: [60, 20], passed: [60] } },
      ],
      hints: [
        "Go through `scores` with `for...of`, and use `if` to decide about one score at a time.",
        "`push` adds a value to the end of a list.",
        "Inside the loop, use `passed.push(score)` if the score is at least 50.",
      ],
      solution: "const scores = [45, 80, 50, 92];\nconst passed = [];\n\nfor (const score of scores) {\n  if (score >= 50) {\n    passed.push(score);\n  }\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "busiest-day", title: "The busiest day", needs: ["Q3", "Q4", "D2"],
        text: "`visitors` is an array of numbers that says how many visitors a shop had each day. Find the busiest day and store its number in `busiest`. The first day is day 1, so the result is a **number** from 1 up. If two days are equally busy, choose the earlier one.\n\nWe've already written a loop that goes through all the days. Write what happens inside it.",
        code: "const visitors = [31, 58, 40];\nlet busiest = 1;\n\nfor (let i = 0; i < visitors.length; i++) {\n  // Is this day busier than the busiest day so far?\n}\n",
        checks: [
          { name: "day 2 is the busiest", holds: { busiest: 2 } },
          { name: "it can be the first day", given: { visitors: [90, 12, 15, 60] }, holds: { busiest: 1 } },
          { name: "it can be the last day", given: { visitors: [5, 6, 7, 8] }, holds: { busiest: 4 } },
          { name: "if two days are equal, it's the earlier one", given: { visitors: [10, 44, 44] }, holds: { busiest: 2 } },
          { name: "it works when nobody came", given: { visitors: [0, 0] }, holds: { busiest: 1 } },
        ],
        hints: [
          "`busiest` starts at 1, because before you've looked any further, day 1 is the busiest day so far. Whenever you find a busier day, replace it.",
          "`i` is a position, and positions start at 0. So `visitors[i]` belongs to day `i + 1`, and you can find the visitors of the busiest day so far at `visitors[busiest - 1]`.",
          "Compare those two with `if`. When this day has more visitors, write `busiest = i + 1;`",
        ],
        solution: "const visitors = [31, 58, 40];\nlet busiest = 1;\n\nfor (let i = 0; i < visitors.length; i++) {\n  if (visitors[i] > visitors[busiest - 1]) {\n    busiest = i + 1;\n  }\n}\n",
      },
      {
        kind: "write", id: "coldest-night", title: "The coldest night", needs: ["Q3", "Q4", "D2"],
        text: "`nights` is an array of numbers with the temperature on each night. Find the coldest night and store its number in `coldest`. The first night is night 1, so the result is a **number** from 1 up. If two nights are equally cold, choose the earlier one.\n\nWe've already written a loop that goes through all the nights. Write what happens inside it.",
        code: "const nights = [4, -2, 3];\nlet coldest = 1;\n\nfor (let i = 0; i < nights.length; i++) {\n  // Is this night colder than the coldest night so far?\n}\n",
        checks: [
          { name: "night 2 is the coldest", holds: { coldest: 2 } },
          { name: "it can be the first night", given: { nights: [-9, 0, 5] }, holds: { coldest: 1 } },
          { name: "it can be the last night", given: { nights: [12, 11, 10, 9] }, holds: { coldest: 4 } },
          { name: "if two nights are equal, it's the earlier one", given: { nights: [6, 1, 1] }, holds: { coldest: 2 } },
          { name: "it works when every night is above zero", given: { nights: [8, 20] }, holds: { coldest: 1 } },
        ],
        hints: [
          "`coldest` starts at 1, because before you've looked any further, night 1 is the coldest night so far. Whenever you find a colder night, replace it.",
          "`i` is a position, and positions start at 0. So `nights[i]` belongs to night `i + 1`, and you can find the temperature of the coldest night so far at `nights[coldest - 1]`.",
          "Compare those two with `if`. When this night is colder, write `coldest = i + 1;`",
        ],
        solution: "const nights = [4, -2, 3];\nlet coldest = 1;\n\nfor (let i = 0; i < nights.length; i++) {\n  if (nights[i] < nights[coldest - 1]) {\n    coldest = i + 1;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "halving", title: "Half and half again", needs: ["Q1", "Q4"],
        text: "Someone has taken a medicine. `amount` is how much of it is in their body, as a number. Every hour, half of what's left disappears. How many hours does it take until there is **less than 1** left? Use a loop, where each round is one hour, and store the answer, a **number**, in a new variable named `hours`.",
        code: "const amount = 10;\n\n",
        checks: [
          { name: "10 takes 4 hours", holds: { hours: 4 } },
          { name: "100 takes 7 hours", given: { amount: 100 }, holds: { hours: 7 } },
          { name: "exactly 1 still takes an hour", given: { amount: 1 }, holds: { hours: 1 } },
          { name: "less than 1 takes no time", given: { amount: 0.5 }, holds: { hours: 0 } },
        ],
        hints: [
          "You don't know in advance how many rounds you need. That's what `while` is for, because it keeps going as long as something is true.",
          "Before the loop, create two variables with `let`: one for how much is left now, and `hours`, which starts at 0.",
          "Keep going while there's at least 1 left. In each round, divide it by 2 and add 1 to `hours`.",
        ],
        solution: "const amount = 10;\n\nlet left = amount;\nlet hours = 0;\nwhile (left >= 1) {\n  left = left / 2;\n  hours = hours + 1;\n}\n",
      },
      {
        kind: "write", id: "doubling", title: "Double and double again", needs: ["Q1", "Q4"],
        text: "A plant is growing on a pond. `pond` is the size of the pond in square meters, as a number. The plant covers 1 square meter today, and it doubles in size every day. How many days does it take until it covers the whole pond? Use a loop, where each round is one day, and store the answer, a **number**, in a new variable named `days`.",
        code: "const pond = 20;\n\n",
        checks: [
          { name: "20 takes 5 days", holds: { days: 5 } },
          { name: "exactly 16 takes 4 days", given: { pond: 16 }, holds: { days: 4 } },
          { name: "17 takes one more day", given: { pond: 17 }, holds: { days: 5 } },
          { name: "a pond of 1 is covered right away", given: { pond: 1 }, holds: { days: 0 } },
        ],
        hints: [
          "You don't know in advance how many rounds you need. That's what `while` is for, because it keeps going as long as something is true.",
          "Before the loop, create two variables with `let`: one for the size of the plant, which starts at 1, and `days`, which starts at 0.",
          "Keep going while the plant is smaller than the pond. In each round, double its size and add 1 to `days`.",
        ],
        solution: "const pond = 20;\n\nlet size = 1;\nlet days = 0;\nwhile (size < pond) {\n  size = size * 2;\n  days = days + 1;\n}\n",
      },
    ],
    [
      {
        kind: "choice", id: "one-person", title: "How would you store it?", needs: ["Q1", "D2"],
        text: "A program needs to remember three facts about **one** person: their name, their age, and whether they've paid. All of these work. Which one is the best choice?",
        options: [
          { text: "`const person = [\"Ana\", 14, true];`", why: "This works, but `person[1]` doesn't tell you that it's an age, and you'd never need to loop through these three. Lists are better for values of the same kind." },
          { text: "`const name = \"Ana\";`\n`const age = 14;`\n`const paid = true;`", best: true, why: "Each value means something different, and its name tells you what. Soon you'll learn about objects, which keep these names and also hold the three values together." },
          { text: "`const names = [\"Ana\"];`\n`const ages = [14];`\n`const paid = [true];`", why: "This works, but with only one value in each list, all you get is an extra `[0]` everywhere. It would make more sense with many people." },
        ],
      },
      {
        kind: "choice", id: "latest-reading", title: "How would you store it?", needs: ["Q1", "D2"],
        text: "A thermometer sends a new temperature every second. The program only ever shows the **latest** one. All of these work. Which one is the best choice?",
        options: [
          { text: "A list. Add each temperature with `push`, and show the last one.", why: "This shows the right temperature, but the list grows by 86,400 values a day that nobody uses. Use a list when you need the older values too." },
          { text: "One variable made with `let`. Replace its value each time.", best: true, why: "You only need one value at a time, so one variable is enough. That could change if the program later has to show a graph or the highest temperature of the day." },
          { text: "A list with one value. Replace `readings[0]` each time.", why: "This works, and the list doesn't grow. But a list with one value is just a variable that's harder to read." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-long-words", title: "Find the mistake", needs: ["Q4", "D2"],
        text: "`words` is an array of strings. This program uses a loop to count the words with more than 4 letters, and it should store that **number** in `long`. But the program stops with an error. Run it, find the mistake, and fix it.",
        code: "const words = [\"apple\", \"fig\", \"banana\"];\nlet long = 0;\n\nfor (let i = 0; i <= words.length; i++) {\n  if (words[i].length > 4) {\n    long = long + 1;\n  }\n}\n\nconsole.log(long);\n",
        checks: [
          { name: "it finds 2 long words", holds: { long: 2 } },
          { name: "a word with 4 letters isn't long", given: { words: ["pear", "grape"] }, holds: { long: 1 } },
          { name: "it works when there are no words", given: { words: [] }, holds: { long: 0 } },
        ],
        hints: ["The error message says that something is `undefined`. When does a list give you `undefined`?", "Write down every value that `i` gets. Which one is too high?"],
        solution: "const words = [\"apple\", \"fig\", \"banana\"];\nlet long = 0;\n\nfor (let i = 0; i < words.length; i++) {\n  if (words[i].length > 4) {\n    long = long + 1;\n  }\n}\n\nconsole.log(long);\n",
      },
      {
        kind: "write", id: "repair-steps", title: "Find the mistake", needs: ["Q4", "D2"],
        text: "`steps` is an array of numbers that says how many steps someone took each day. This program uses a loop to add them all up, and it should store that **number** in `total`. But the answer is too low. Run it, find the mistake, and fix it.",
        code: "const steps = [5000, 7000, 1000];\nlet total = 0;\n\nfor (let i = 1; i < steps.length; i++) {\n  total = total + steps[i];\n}\n\nconsole.log(total);\n",
        checks: [
          { name: "the total is 13000", holds: { total: 13000 } },
          { name: "it works for a single day", given: { steps: [400] }, holds: { total: 400 } },
          { name: "it works when there are no days", given: { steps: [] }, holds: { total: 0 } },
        ],
        hints: ["How much is missing from the total? Which day is that?", "Write down every value that `i` gets. Which position is never used?"],
        solution: "const steps = [5000, 7000, 1000];\nlet total = 0;\n\nfor (let i = 0; i < steps.length; i++) {\n  total = total + steps[i];\n}\n\nconsole.log(total);\n",
      },
    ],
    [
      {
        kind: "predict", id: "double-and-add", title: "What does it print?", needs: ["Q4", "D2"],
        text: "Read the program line by line. What will it print?",
        code: "const numbers = [1, 2, 3];\n\nfor (let i = 0; i < numbers.length; i++) {\n  numbers[i] = numbers[i] * 2;\n}\nnumbers.push(numbers[0]);\n\nconsole.log(numbers);",
        output: ["[2, 4, 6, 2]"],
        why: "The loop doubles every value first. After that, the first value, which is now 2, is added to the end.",
      },
      {
        kind: "predict", id: "swap-ends", title: "What does it print?", needs: ["Q1", "D2"],
        text: "Read the program line by line. What will it print?",
        code: "const letters = [\"a\", \"b\", \"c\"];\nconst kept = letters[0];\nletters[0] = letters[2];\nletters[2] = kept;\nletters.push(letters[1]);\n\nconsole.log(letters);",
        output: ["[\"c\", \"b\", \"a\", \"b\"]"],
        why: "`kept` remembers \"a\" before it's replaced, so the first and last letters switch places. Then \"b\", from position 1, is added to the end.",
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
        why: "The last position is 3 - 1 = 2. Replacing a value doesn't change how many values there are.",
      change: {
        text: "Make it print `[6, 8, 9]` and `3`. You can change anything you like, as long as you still use an array.",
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
        why: "It prints `i`, which is the position, not the pet. The cats are at positions 0 and 2.",
      change: {
        text: "Make it print only the position of the dog, which is `1`. You can change anything you like, as long as you still use an array and a loop.",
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
        why: "The list is empty, so the loop has nothing to go through. Only the last line prints something.",
      change: {
        text: "Make it print `Hello` and then `1`. You can change anything you like, as long as you still use an array and a loop.",
        output: ["Hello", "1"],
        uses: ["list", "loop"],
        solution: "const messages = [\"Hello\"];\n\nfor (const message of messages) {\n  console.log(message);\n}\nconsole.log(messages.length);",
      },
      },
    ],
    practice: [
      {
        kind: "write", id: "more-highest", title: "The highest value",
        text: "`numbers` is an array of numbers. Use a loop to find the highest one, and store that **number** in a new variable named `highest`. There's always at least one number, and they could all be below zero.",
        code: "const numbers = [3, 9, 4];\n\n",
        checks: [
          { name: "the highest is 9", holds: { highest: 9 } },
          { name: "it can be the first number", given: { numbers: [8, 1] }, holds: { highest: 8 } },
          { name: "it works when they're all below zero", given: { numbers: [-7, -3, -5] }, holds: { highest: -3 } },
        ],
        hints: ["Remember the highest number so far, and compare every number with it.", "Which number can you safely start with? 0 doesn't work if they're all below zero."],
        solution: "const numbers = [3, 9, 4];\n\nlet highest = numbers[0];\nfor (const number of numbers) {\n  if (number > highest) {\n    highest = number;\n  }\n}\n",
      },
      {
        kind: "write", id: "more-reverse", title: "Back to front",
        text: "`letters` is an array of strings. We've already created `backwards` for you, as an empty array. Use a loop to add the letters to it in the opposite order, so that `backwards` becomes an array of **strings**. Don't change `letters` itself.",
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
      { title: "MDN: Array, a reference of everything a list can do", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
    ],
  },
};
