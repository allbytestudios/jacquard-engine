// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const types: Lesson = {
  id: "T1",
  title: "Types of values, lists and objects",
  goal: "Say which kind of value belongs in a variable, and let the editor find the mistakes.",
  typed: true,

  explain: [
    { kind: "text", text: "Every value has a **type**, which says what kind of value it is. You know three of them already: strings, numbers, and the values `true` and `false`, which are called booleans. If you write `typeof` in front of a value, you get the name of its type." },
    {
      kind: "code", code: "console.log(typeof \"Ana\");\nconsole.log(typeof 14);\nconsole.log(typeof true);",
      then: [{ kind: "text", text: "The type decides what you can do with a value. You can multiply a number, for example, but it doesn't make sense to multiply a name." }],
    },
    { kind: "text", text: "Until now, any value could go in any variable. You can also say which type belongs there, by writing a colon and the type after the variable's name. That's what TypeScript adds to JavaScript, and it's the language this editor uses." },
    {
      kind: "code", code: "let name: string = \"Ana\";\nlet age: number = 14;\nlet member: boolean = true;\n\nage = 15;\nconsole.log(name, age, member);",
      then: [{ kind: "text", text: "The program does the same as it would without the types. We can still give `age` a new value, because 15 is a number too." }],
    },
    { kind: "text", text: "Types become useful when something goes wrong. The next program puts a string in a variable that's meant for numbers. You'll see a red line before you even run it. Point at the red line to read what's wrong, and then run the program anyway." },
    {
      kind: "code", code: "let price: number = 5;\nprice = \"seven\";\n\nconsole.log(price * 2);",
      repaired: "let price: number = 5;\nprice = 7;\n\nconsole.log(price * 2);",
      then: [{ kind: "text", text: "This is called a **type error**. The program still ran, because the types are taken out before a program starts. They're only there to warn you. But the warning was right: `\"seven\" * 2` can't be worked out, so JavaScript printed `NaN`, which stands for \"not a number\".\n\nWithout the type, you would only find out by noticing the strange result. Change `\"seven\"` to `7` and the red line goes away." }],
    },
    { kind: "text", text: "You often don't have to write the type yourself. If a variable gets a value right away, TypeScript sees which type it has and remembers it. There's no type in this program, but it still has a red line." },
    {
      kind: "code", code: "let city = \"Rome\";\ncity = 5;\n\nconsole.log(city);",
      repaired: "let city = \"Rome\";\ncity = \"Paris\";\n\nconsole.log(city);",
      then: [{ kind: "text", text: "`city` starts as a string, so TypeScript expects a string from then on." }],
    },
    { kind: "text", text: "A list has a type too. Write the type of the values, and then `[]`. So `string[]` is a list of strings." },
    {
      kind: "code", code: "const guests: string[] = [];\n\nguests.push(\"Ana\");\nguests.push(\"Ben\");\nconsole.log(guests);",
      then: [{ kind: "text", text: "This is a good place to write the type yourself. The list is empty at first, so the reader can't see what belongs in it. Now it's clear, and `guests.push(5)` would be a type error." }],
    },
    { kind: "text", text: "For an object, you write the name of each property with its type, between curly braces." },
    {
      kind: "code", code: "const book: { title: string; pages: number } = { title: \"Dune\", pages: 412 };\n\nconsole.log(book.title);\nconsole.log(book.pages + 1);",
      then: [{ kind: "text", text: "Now TypeScript knows exactly what's in `book`. If you forget the pages, or write `book.titel` by mistake, you get a red line. Try it: change `book.title` to `book.titel`." }],
    },
    { kind: "text", text: "**When should you write a type?** Leave it out when the value is right there, as in `let count = 0`. Write it when there's no value yet, or when a list starts out empty." },
  ],

  examples: [
    {
      kind: "predict", id: "name-the-type", title: "Which type?",
      text: "What does this print?",
      code: "const age = \"14\";\nconst next = 15;\n\nconsole.log(typeof age);\nconsole.log(typeof next);\nconsole.log(typeof (next > 10));",
      output: ["string", "number", "boolean"],
      why: "`\"14\"` has quotes, so it's a string, even though it looks like a number. A comparison is either true or false, so its type is `boolean`.",
      change: {
        text: "Make it print `number`, `number` and `boolean`.",
        output: ["number", "number", "boolean"], uses: [],
        solution: "const age = 14;\nconst next = 15;\n\nconsole.log(typeof age);\nconsole.log(typeof next);\nconsole.log(typeof (next > 10));",
      },
    },
    {
      kind: "predict", id: "plus-by-type", title: "The same sign, two types",
      text: "What does this print?",
      code: "const first: string = \"2\";\nconst second: number = 2;\n\nconsole.log(first + first);\nconsole.log(second + second);",
      output: ["22", "4"],
      why: "`+` joins strings together and adds numbers, so the type decides what happens.",
      change: {
        text: "Make it print `4` and `4`, without any type errors. Only change the first line.",
        output: ["4", "4"], uses: [],
        solution: "const first: number = 2;\nconst second: number = 2;\n\nconsole.log(first + first);\nconsole.log(second + second);",
      },
    },
    {
      kind: "predict", id: "typed-list", title: "A list with a type",
      text: "What does this print?",
      code: "const parts: number[] = [];\n\nparts.push(8);\nparts.push(5);\nconsole.log(parts.length);\nconsole.log(parts[0] + parts[1]);",
      output: ["2", "13"],
      why: "The list has two values. Both are numbers, so `+` adds them.",
      change: {
        text: "Make it print `2` and `sunflower`, without any type errors. You still need to use an array.",
        output: ["2", "sunflower"], uses: ["list"],
        solution: "const parts: string[] = [];\n\nparts.push(\"sun\");\nparts.push(\"flower\");\nconsole.log(parts.length);\nconsole.log(parts[0] + parts[1]);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "three-types", title: "Three variables",
      text: "These variables only get their values later, so TypeScript can't see their types yet. Write the type after each name: `title` is a **string**, `pages` is a **number**, and `finished` is a **boolean**. You don't have to change anything else.",
      code: "let title;\nlet pages;\nlet finished;\n\ntitle = \"Dune\";\npages = 412;\nfinished = false;\n",
      checks: [{ name: "the variables still get their values", holds: { title: "Dune", pages: 412, finished: false } }],
      types: [
        { name: "`title` can only be a string", allows: ["title = \"Emma\";"], refuses: ["title = 5;"] },
        { name: "`pages` can only be a number", allows: ["pages = 90;"], refuses: ["pages = \"90\";"] },
        { name: "`finished` can only be true or false", allows: ["finished = true;"], refuses: ["finished = \"yes\";"] },
      ],
      hints: ["The type goes after the name, with a colon between them.", "The first line becomes `let title: string;`."],
      solution: "let title: string;\nlet pages: number;\nlet finished: boolean;\n\ntitle = \"Dune\";\npages = 412;\nfinished = false;\n",
    },
    {
      kind: "write", id: "empty-list", title: "An empty list",
      text: "`temperatures` starts out empty, so write its type: a list in which every value is a **number**. Then add 21 and 19 to it, in that order.",
      code: "const temperatures = [];\n\n",
      checks: [{ name: "the list has 21 and 19", holds: { temperatures: [21, 19] } }],
      types: [{ name: "the list can only have numbers", allows: ["temperatures.push(15);"], refuses: ["temperatures.push(\"warm\");"] }],
      hints: ["The type of a list is the type of its values, followed by `[]`.", "Add a value with `temperatures.push(21);`."],
      solution: "const temperatures: number[] = [];\n\ntemperatures.push(21);\ntemperatures.push(19);\n",
    },
    {
      kind: "write", id: "wrong-value", title: "Follow the red line",
      text: "This program uses a loop to add up the ages, and the result should be a **number** in `total`. But one of the ages has the wrong type, so the result is wrong too. Find it with the help of the red line, and fix that value.",
      code: "const ages: number[] = [14, \"15\", 16];\nlet total = 0;\n\nfor (const age of ages) {\n  total = total + age;\n}\nconsole.log(total);\n",
      checks: [
        { name: "14, 15 and 16 add up to 45", holds: { total: 45 } },
        { name: "it works for other ages", given: { ages: [30, 12] }, holds: { total: 42 } },
      ],
      types: [{ name: "the list can still only have numbers", allows: ["ages.push(17);"], refuses: ["ages.push(\"17\");"] }],
      hints: ["Point at the red line to read what's wrong.", "`\"15\"` is a string, because it has quotes."],
      solution: "const ages: number[] = [14, 15, 16];\nlet total = 0;\n\nfor (const age of ages) {\n  total = total + age;\n}\nconsole.log(total);\n",
    },
    {
      kind: "write", id: "list-of-objects", title: "A list of objects",
      text: "`movies` will be a list of objects. Each object has a `title`, which is a **string**, and `minutes`, which is a **number**. Write the type of the list. Then add one movie to it: `Up`, which takes 96 minutes.",
      code: "const movies = [];\n\n",
      checks: [{ name: "the list has one movie", holds: { movies: [{ title: "Up", minutes: 96 }] } }],
      types: [
        { name: "you can add another movie", allows: ["movies.push({ title: \"Coco\", minutes: 105 });"], refuses: ["movies.push(\"Coco\");"] },
        { name: "every movie needs its minutes, as a number", allows: ["movies.push({ title: \"Coco\", minutes: 105 });"], refuses: ["movies.push({ title: \"Coco\" });", "movies.push({ title: \"Coco\", minutes: \"105\" });"] },
      ],
      hints: ["First write the type of one movie, between curly braces: `{ title: string; minutes: number }`.", "Put `[]` after the closing brace to make it a list of them.", "Add the movie with `movies.push({ title: \"Up\", minutes: 96 });`."],
      solution: "const movies: { title: string; minutes: number }[] = [];\n\nmovies.push({ title: \"Up\", minutes: 96 });\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "library-types", title: "At the library", needs: ["D2", "T1"],
        text: "Write the types of these two variables. `reader` is a **string**, and `titles` is a list of **strings**. Then add `Emma` to the list.",
        code: "let reader;\nconst titles = [];\n\nreader = \"Ana\";\n",
        checks: [{ name: "the reader is Ana, and the list has Emma", holds: { reader: "Ana", titles: ["Emma"] } }],
        types: [
          { name: "`reader` can only be a string", allows: ["reader = \"Ben\";"], refuses: ["reader = 3;"] },
          { name: "`titles` can only have strings", allows: ["titles.push(\"Dune\");"], refuses: ["titles.push(3);"] },
        ],
        hints: ["A type goes after the name of the variable, with a colon between them.", "The type of a list ends with `[]`."],
        solution: "let reader: string;\nconst titles: string[] = [];\n\nreader = \"Ana\";\ntitles.push(\"Emma\");\n",
      },
      {
        kind: "write", id: "race-types", title: "After the race", needs: ["D2", "T1"],
        text: "Write the types of these two variables. `runners` is a **number**, and `times` is a list of **numbers**. Then add 58 to the list.",
        code: "let runners;\nconst times = [];\n\nrunners = 12;\n",
        checks: [{ name: "there are 12 runners, and the list has 58", holds: { runners: 12, times: [58] } }],
        types: [
          { name: "`runners` can only be a number", allows: ["runners = 9;"], refuses: ["runners = \"nine\";"] },
          { name: "`times` can only have numbers", allows: ["times.push(61);"], refuses: ["times.push(\"61\");"] },
        ],
        hints: ["A type goes after the name of the variable, with a colon between them.", "The type of a list ends with `[]`."],
        solution: "let runners: number;\nconst times: number[] = [];\n\nrunners = 12;\ntimes.push(58);\n",
      },
    ],
    [
      {
        kind: "choice", id: "type-of-people", title: "The right type", needs: ["D2", "D4", "T1"],
        text: "A program keeps its data like this: `[{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }]`. Which type fits?",
        options: [
          { text: "`{ name: string; age: number }`", why: "That's the type of one person. The data is a list of them." },
          { text: "`{ name: string; age: number }[]`", best: true, why: "Each value is an object with a name and an age, and `[]` says that it's a list of those objects." },
          { text: "`{ name: string[]; age: number[] }`", why: "That's one object with two lists in it: a list of names and a list of ages." },
        ],
      },
      {
        kind: "choice", id: "type-of-weather", title: "The right type", needs: ["D2", "D4", "T1"],
        text: "A program keeps its data like this: `{ city: \"Rome\", days: [21, 23, 19] }`. Which type fits?",
        options: [
          { text: "`{ city: string; days: number }`", why: "Here, `days` would be a single number, but the data has a list of them." },
          { text: "`{ city: string; days: number }[]`", why: "That's a list of objects, but the data is one object. The list is inside it." },
          { text: "`{ city: string; days: number[] }`", best: true, why: "It's one object. Its `city` is a string, and its `days` are a list of numbers." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-prices", title: "Find the mistake", needs: ["Q4", "D2", "D4", "T1"],
        text: "This program uses a loop to add up the prices, and the result should be a **number** in `total`. But the result is wrong. Find the value with the wrong type and fix it, without changing the type of the list.",
        code: "const items: { name: string; price: number }[] = [\n  { name: \"pen\", price: 2 },\n  { name: \"bag\", price: \"30\" },\n  { name: \"cup\", price: 5 },\n];\nlet total = 0;\n\nfor (const item of items) {\n  total = total + item.price;\n}\nconsole.log(total);\n",
        checks: [
          { name: "2, 30 and 5 add up to 37", holds: { total: 37 } },
          { name: "it works for other items", given: { items: [{ name: "hat", price: 12 }] }, holds: { total: 12 } },
        ],
        types: [{ name: "a price can still only be a number", allows: ["items.push({ name: \"hat\", price: 12 });"], refuses: ["items.push({ name: \"hat\", price: \"12\" });"] }],
        hints: ["Which line has the red line?", "A number doesn't have quotes."],
        solution: "const items: { name: string; price: number }[] = [\n  { name: \"pen\", price: 2 },\n  { name: \"bag\", price: 30 },\n  { name: \"cup\", price: 5 },\n];\nlet total = 0;\n\nfor (const item of items) {\n  total = total + item.price;\n}\nconsole.log(total);\n",
      },
      {
        kind: "write", id: "repair-trips", title: "Find the mistake", needs: ["Q4", "D2", "D4", "T1"],
        text: "This program uses a loop to add up the kilometers, and the result should be a **number** in `distance`. But the result is wrong. Find the value with the wrong type and fix it, without changing the type of the list.",
        code: "const trips: { to: string; km: number }[] = [\n  { to: \"Rome\", km: \"120\" },\n  { to: \"Pisa\", km: 80 },\n  { to: \"Siena\", km: 45 },\n];\nlet distance = 0;\n\nfor (const trip of trips) {\n  distance = distance + trip.km;\n}\nconsole.log(distance);\n",
        checks: [
          { name: "120, 80 and 45 add up to 245", holds: { distance: 245 } },
          { name: "it works for other trips", given: { trips: [{ to: "Bari", km: 300 }] }, holds: { distance: 300 } },
        ],
        types: [{ name: "a distance can still only be a number", allows: ["trips.push({ to: \"Bari\", km: 300 });"], refuses: ["trips.push({ to: \"Bari\", km: \"300\" });"] }],
        hints: ["Which line has the red line?", "A number doesn't have quotes."],
        solution: "const trips: { to: string; km: number }[] = [\n  { to: \"Rome\", km: 120 },\n  { to: \"Pisa\", km: 80 },\n  { to: \"Siena\", km: 45 },\n];\nlet distance = 0;\n\nfor (const trip of trips) {\n  distance = distance + trip.km;\n}\nconsole.log(distance);\n",
      },
    ],
    [
      {
        kind: "write", id: "longest-word", title: "The longest word", needs: ["Q4", "D1", "D2"],
        text: "`words` is an array of strings. Use a loop to find the longest word, and store it, as a **string**, in a variable named `longest`. No two words have the same length. If the list is empty, `longest` should be `\"\"`.",
        code: "const words = [\"sun\", \"thunder\", \"rain\"];\n\n",
        checks: [
          { name: "thunder is the longest", holds: { longest: "thunder" } },
          { name: "it works when the first word is the longest", given: { words: ["window", "door"] }, holds: { longest: "window" } },
          { name: "it works for an empty list", given: { words: [] }, holds: { longest: "" } },
        ],
        hints: ["Start with `let longest = \"\";` before the loop.", "In each round, compare `word.length` with `longest.length`."],
        solution: "const words = [\"sun\", \"thunder\", \"rain\"];\n\nlet longest = \"\";\nfor (const word of words) {\n  if (word.length > longest.length) {\n    longest = word;\n  }\n}\n",
      },
      {
        kind: "write", id: "names-on-a-line", title: "Names on one line", needs: ["Q4", "D1", "D2"],
        text: "`names` is an array of strings. Use a loop to join together the names that have more than 3 letters, with a space after each one, and store the result, a **string**, in a variable named `line`. If there aren't any, `line` should be `\"\"`.",
        code: "const names = [\"Ana\", \"Cleo\", \"Marta\"];\n\n",
        checks: [
          { name: "Cleo and Marta have more than 3 letters", holds: { line: "Cleo Marta " } },
          { name: "it works for other names", given: { names: ["Oscar", "Ben"] }, holds: { line: "Oscar " } },
          { name: "it works when every name is short", given: { names: ["Ana", "Ben"] }, holds: { line: "" } },
        ],
        hints: ["Start with `let line = \"\";` before the loop.", "Inside an `if`, add the name and a space: `line = line + name + \" \";`."],
        solution: "const names = [\"Ana\", \"Cleo\", \"Marta\"];\n\nlet line = \"\";\nfor (const name of names) {\n  if (name.length > 3) {\n    line = line + name + \" \";\n  }\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
