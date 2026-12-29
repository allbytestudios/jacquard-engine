// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const nothing: Lesson = {
  id: "D5",
  title: "null and undefined",
  goal: "Work with values that are missing, without your program stopping.",

  explain: [
    { kind: "text", text: "Sometimes there is no value. Maybe nobody is sitting in a seat, or a list is shorter than you thought. JavaScript has two words for \"nothing\", and you've already seen the first one: `undefined`." },
    {
      kind: "code", code: "const names = [\"Ana\", \"Ben\"];\nconst book = { title: \"Dune\" };\nlet winner;\n\nconsole.log(names[5]);\nconsole.log(book.pages);\nconsole.log(winner);",
      then: [{ kind: "text", text: "All three are `undefined`. The first is a position that doesn't exist, the second is a property that doesn't exist, and the third is a variable that never got a value. JavaScript gives you `undefined` **automatically**. It's often a sign of a mistake, like a misspelled property." }],
    },
    { kind: "text", text: "The second word is `null`. You'll rarely get it from JavaScript itself. Programmers write it to say, **on purpose**, that there's nothing here." },
    {
      kind: "code", code: "const seats = [\"Ana\", null, \"Cleo\"];\n\nfor (const person of seats) {\n  if (person === null) {\n    console.log(\"free\");\n  } else {\n    console.log(person);\n  }\n}",
      then: [{ kind: "text", text: "The second seat exists, but nobody is sitting in it, and that's exactly what `null` says. You can compare with it just like any other value.\n\nKeep in mind that `null` isn't the same as `0` or `\"\"`. If the temperature is 0, that's a real temperature. If it's `null`, nobody measured it." }],
    },
    { kind: "text", text: "`null` doesn't have any properties, so if you ask it for one, your program stops. That's what happens here. Run it and read the message." },
    {
      kind: "code", code: "const guest = null;\n\nconsole.log(guest.name);",
      repaired: "const guest = null;\n\nif (guest !== null) {\n  console.log(guest.name);\n}",
      then: [{ kind: "text", text: "Now the program doesn't print anything, but it doesn't stop with an error either." }],
    },
    { kind: "text", text: "This is one of the most common errors in any kind of program. To prevent it, **check first**. Fix the program above by putting the last line inside `if (guest !== null) { }`, and run it again." },
    { kind: "text", text: "You can use `&&` to ask both questions at once. If the left side is false, JavaScript doesn't even look at the right side. So it only checks the age when there is a visitor." },
    {
      kind: "code", code: "const visitors = [{ name: \"Ana\", age: 14 }, null, { name: \"Ben\", age: 40 }];\n\nfor (const visitor of visitors) {\n  if (visitor !== null && visitor.age >= 18) {\n    console.log(visitor.name);\n  }\n}",
      then: [{ kind: "text", text: "The order matters here. If `visitor.age >= 18` were on the left, the program would stop at the second visitor." }],
    },
    { kind: "text", text: "**Which one should you use?** Write `null` when something in your own data can be empty. Leave `undefined` to JavaScript." },
  ],

  examples: [
    {
      kind: "predict", id: "missing", title: "What is missing?",
      text: "What does this print?",
      code: "const colors = [\"red\", null];\nconst car = { color: \"blue\", owner: null };\n\nconsole.log(colors[1]);\nconsole.log(colors[2]);\nconsole.log(car.owner);\nconsole.log(car.wheels);",
      output: ["null", "undefined", "null", "undefined"],
      why: "We wrote `null` on purpose, twice. Position 2 and the property `wheels` don't exist, so JavaScript gives us `undefined` for those.",
      change: {
        text: "Make it print `null`, `green`, `null` and `4`. You can change anything you like, as long as you still use an array.",
        output: ["null", "green", "null", "4"], uses: ["list"],
        solution: "const colors = [\"red\", null, \"green\"];\nconst car = { color: \"blue\", owner: null, wheels: 4 };\n\nconsole.log(colors[1]);\nconsole.log(colors[2]);\nconsole.log(car.owner);\nconsole.log(car.wheels);",
      },
    },
    {
      kind: "predict", id: "zero-or-nothing", title: "Zero or nothing",
      text: "Someone measured the temperature on four days, but one day the thermometer was broken. What does this print?",
      code: "const readings = [5, 0, null, 7];\nlet measured = 0;\n\nfor (const reading of readings) {\n  if (reading !== null) {\n    measured = measured + 1;\n  }\n}\nconsole.log(measured);",
      output: ["3"],
      why: "0 is a real measurement, so it counts. Only `null` is skipped.",
      change: {
        text: "Make it print how many measurements are missing, which is `1`. You still need to use an array and a loop.",
        output: ["1"], uses: ["list", "loop"],
        solution: "const readings = [5, 0, null, 7];\nlet measured = 0;\n\nfor (const reading of readings) {\n  if (reading === null) {\n    measured = measured + 1;\n  }\n}\nconsole.log(measured);",
      },
    },
    {
      kind: "predict", id: "ask-first", title: "Check first",
      text: "What does this print?",
      code: "const first = { name: \"Ana\" };\nconst second = null;\n\nif (first !== null) {\n  console.log(first.name);\n}\nif (second !== null) {\n  console.log(second.name);\n} else {\n  console.log(\"nobody\");\n}",
      output: ["Ana", "nobody"],
      why: "`second` is `null`, so the program never asks for its name.",
      change: {
        text: "Make it print `Ana` and `Ben`.",
        output: ["Ana", "Ben"], uses: [],
        solution: "const first = { name: \"Ana\" };\nconst second = { name: \"Ben\" };\n\nif (first !== null) {\n  console.log(first.name);\n}\nif (second !== null) {\n  console.log(second.name);\n} else {\n  console.log(\"nobody\");\n}",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "free-places", title: "Free seats",
      text: "`seats` is an array. Each value is a string with someone's name, or `null` if the seat is free. Use a loop to count the free seats, and store that **number** in `free`. We've already created `free` for you.",
      code: "const seats = [\"Ana\", null, \"Ben\", null];\nlet free = 0;\n\n",
      checks: [
        { name: "2 seats are free", holds: { free: 2 } },
        { name: "it works when every seat is taken", given: { seats: ["Cleo", "Dev"] }, holds: { free: 0 } },
        { name: "it works when every seat is free", given: { seats: [null, null, null] }, holds: { free: 3 } },
      ],
      hints: ["Go through the seats and count, just like you did with other lists.", "For each seat, check whether `seat === null`."],
      solution: "const seats = [\"Ana\", null, \"Ben\", null];\nlet free = 0;\n\nfor (const seat of seats) {\n  if (seat === null) {\n    free = free + 1;\n  }\n}\n",
    },
    {
      kind: "write", id: "borrowed-by", title: "Who has the book?",
      text: "`book` is an object with a `title` and a `reader`. The reader is an object with a `name`, or `null` if nobody has borrowed the book. Create a variable named `status` with the reader's name, or `free` if nobody has the book. It should be a **string**.",
      code: "const book = { title: \"Dune\", reader: { name: \"Ana\" } };\n\n",
      checks: [
        { name: "Ana has it", holds: { status: "Ana" } },
        { name: "nobody has it", given: { book: { title: "Emma", reader: null } }, holds: { status: "free" } },
        { name: "it works for another reader", given: { book: { title: "Momo", reader: { name: "Ben" } } }, holds: { status: "Ben" } },
      ],
      hints: ["Create `status` with `let` and start with `\"free\"`. Then you only need to change it when there is a reader.", "Check first: `if (book.reader !== null)`."],
      solution: "const book = { title: \"Dune\", reader: { name: \"Ana\" } };\n\nlet status = \"free\";\nif (book.reader !== null) {\n  status = book.reader.name;\n}\n",
    },
    {
      kind: "write", id: "find-or-null", title: "Found or not",
      text: "`people` is an array of objects with a `name`, which is a string, and an `age`, which is a number. `wanted` is the name we're looking for, as a string. Use a loop to find that person, and store their age, a **number**, in `found`. We've already created `found` for you, and it starts as `null`. If nobody has that name, it should stay `null`.",
      code: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }];\nconst wanted = \"Ben\";\nlet found = null;\n\n",
      checks: [
        { name: "Ben is 40", holds: { found: 40 } },
        { name: "Ana is 14", given: { wanted: "Ana" }, holds: { found: 14 } },
        { name: "there is no Cleo", given: { wanted: "Cleo" }, holds: { found: null } },
      ],
      hints: ["Compare the name of each person with `wanted`.", "Only change `found` when the names are the same. If nobody matches, it stays `null` without any extra work."],
      solution: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }];\nconst wanted = \"Ben\";\nlet found = null;\n\nfor (const person of people) {\n  if (person.name === wanted) {\n    found = person.age;\n  }\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "repair-guests", title: "Find the mistake", needs: ["E2", "D4", "D5"],
        text: "`guests` is an array. Each value is an object with a `name` and an `age`, or `null` for someone who canceled. This program uses a loop to add up the ages, and it should store that **number** in `total`. But it stops with an error. Run it and fix it.",
        code: "const guests = [{ name: \"Ana\", age: 14 }, null, { name: \"Ben\", age: 40 }];\nlet total = 0;\n\nfor (const guest of guests) {\n  total = total + guest.age;\n}\n\nconsole.log(total);\n",
        checks: [
          { name: "the ages add up to 54", holds: { total: 54 } },
          { name: "it works when nobody canceled", given: { guests: [{ name: "Cleo", age: 9 }] }, holds: { total: 9 } },
          { name: "it works when everyone canceled", given: { guests: [null, null] }, holds: { total: 0 } },
        ],
        hints: ["Which guest doesn't have an age?", "Only add the age `if (guest !== null)`."],
        solution: "const guests = [{ name: \"Ana\", age: 14 }, null, { name: \"Ben\", age: 40 }];\nlet total = 0;\n\nfor (const guest of guests) {\n  if (guest !== null) {\n    total = total + guest.age;\n  }\n}\n\nconsole.log(total);\n",
      },
      {
        kind: "write", id: "repair-parcels", title: "Find the mistake", needs: ["E2", "D4", "D5"],
        text: "`shelves` is an array. Each value is an object with a `weight`, which is a number, or `null` if the shelf is empty. This program uses a loop to count the parcels that weigh more than 5 kilos, and it should store that **number** in `heavy`. But it stops with an error. Run it and fix it.",
        code: "const shelves = [{ weight: 8 }, { weight: 2 }, null];\nlet heavy = 0;\n\nfor (const parcel of shelves) {\n  if (parcel.weight > 5) {\n    heavy = heavy + 1;\n  }\n}\n\nconsole.log(heavy);\n",
        checks: [
          { name: "one parcel is heavy", holds: { heavy: 1 } },
          { name: "it works when no shelf is empty", given: { shelves: [{ weight: 6 }, { weight: 9 }] }, holds: { heavy: 2 } },
          { name: "it works when every shelf is empty", given: { shelves: [null, null] }, holds: { heavy: 0 } },
        ],
        hints: ["Which shelf doesn't have a weight?", "Check whether there is a parcel first: `parcel !== null && ...`"],
        solution: "const shelves = [{ weight: 8 }, { weight: 2 }, null];\nlet heavy = 0;\n\nfor (const parcel of shelves) {\n  if (parcel !== null && parcel.weight > 5) {\n    heavy = heavy + 1;\n  }\n}\n\nconsole.log(heavy);\n",
      },
    ],
    [
      {
        kind: "choice", id: "keep-no-score", title: "How would you store it?", needs: ["D5"],
        text: "A program stores a test score from 0 to 100 for each student. One student was sick and doesn't have a score yet. What would you store for them?",
        options: [
          { text: "`0`", why: "That's a real score. It would look like the student failed, and the average would be too low." },
          { text: "`null`", best: true, why: "This says, on purpose, that there is no score. The program can check for it and leave this student out of the average." },
          { text: "`-1`", why: "This isn't a real score, so it could work. But everyone who reads the code has to know what it means, and if you forget to check for it even once, the average is wrong and there's no error to warn you." },
        ],
      },
      {
        kind: "choice", id: "keep-no-phone", title: "How would you store it?", needs: ["D5"],
        text: "A program stores a phone number for each customer, as a string. Some customers don't have a phone. What would you store for them?",
        options: [
          { text: "`\"none\"`", why: "This is a string like any other, so the program might try to call it. And someone else might write `\"no\"` or `\"-\"` instead." },
          { text: "`null`", best: true, why: "Nobody can mistake this for a phone number, and it's easy to check for: `phone === null`." },
          { text: "`\"000000\"`", why: "This looks like a real phone number, and nobody can tell that it isn't." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "longest-word", title: "The longest word", needs: ["Q3", "D1", "D2"],
        text: "`words` is an array of strings. Use a loop to find the longest word, and store that **string** in `longest`. We've already created `longest` for you, as an empty string. If two words are equally long, choose the earlier one.",
        code: "const words = [\"sun\", \"cloud\", \"storm\"];\nlet longest = \"\";\n\n",
        checks: [
          { name: "cloud is the first of the two longest words", holds: { longest: "cloud" } },
          { name: "it works for other words", given: { words: ["a", "bb", "ccc"] }, holds: { longest: "ccc" } },
          { name: "it stays empty when there are no words", given: { words: [] }, holds: { longest: "" } },
        ],
        hints: ["Remember the longest word so far, and compare every word with it.", "Compare their lengths: `word.length > longest.length`."],
        solution: "const words = [\"sun\", \"cloud\", \"storm\"];\nlet longest = \"\";\n\nfor (const word of words) {\n  if (word.length > longest.length) {\n    longest = word;\n  }\n}\n",
      },
      {
        kind: "write", id: "with-letter", title: "Words with an e", needs: ["Q3", "D1", "D2"],
        text: "`words` is an array of strings in lowercase letters. We've already created `withE` for you, as an empty array. Use a loop to add every word that contains an `e`, in the same order, so that `withE` becomes an array of **strings**.",
        code: "const words = [\"tree\", \"moon\", \"lake\"];\nconst withE = [];\n\n",
        checks: [
          { name: "tree and lake have an e", holds: { withE: ["tree", "lake"] } },
          { name: "it works for other words", given: { words: ["sky", "sea"] }, holds: { withE: ["sea"] } },
          { name: "there might not be any", given: { words: ["sun"] }, holds: { withE: [] } },
        ],
        hints: ["A string can tell you whether it contains something.", "Use `word.includes(\"e\")` as your question."],
        solution: "const words = [\"tree\", \"moon\", \"lake\"];\nconst withE = [];\n\nfor (const word of words) {\n  if (word.includes(\"e\")) {\n    withE.push(word);\n  }\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
