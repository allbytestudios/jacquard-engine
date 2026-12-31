// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

const phoneStart = `const person: { name: string; phone: string | null } = { name: "Ana", phone: "555 0134" };

console.log(person.phone.length);`;
const phoneChecked = `const person: { name: string; phone: string | null } = { name: "Ana", phone: "555 0134" };

if (person.phone !== null) {
  console.log(person.phone.length);
}`;

const mixed = `const answers: (number | string)[] = [5, "none", 3];
let total = 0;

for (const answer of answers) {
  if (typeof answer === "number") {
    total = total + answer;
  }
}
console.log(total);`;

const zero = `const match: { team: string; goals: number | null } = { team: "Reds", goals: 0 };

if (match.goals) {
  console.log("played");
} else {
  console.log("not played yet");
}`;

const guests = `const guests: { name: string; table?: number }[] = [
  { name: "Ana", table: 4 },
  { name: "Ben" },
];

for (const guest of guests) {
  console.log(guest.table ?? "no table");
}`;

const lengths = `const names: (string | null)[] = ["Ana", null, "Ben"];
let letters = 0;

for (const name of names) {
  if (name !== null) {
    letters = letters + name.length;
  }
}
console.log(letters);`;

const readings = `const readings: (number | null)[] = [21, null, 0, 19];
let measured = 0;

`;

const label = `const book: { title: string; subtitle?: string } = { title: "Emma" };

const size = book.subtitle.length;
console.log(size);
`;

export const optionalValues: Lesson = {
  id: "T4",
  title: "Optional values and narrowing",
  goal: "Say in a type that a value can be missing, and check for it before you use it.",
  typed: true,

  explain: [
    { kind: "text", text: "Values are often missing. Not everyone has a phone number, and a match that hasn't been played doesn't have a score. You know `null` and `undefined` for that. Now you'll say it in the type, so that nobody forgets.\n\nA value that can be missing is called **optional**. You already have what you need to write it down: a union with `null`." },
    {
      kind: "code", code: `const person: { name: string; phone: string | null } = { name: "Ana", phone: null };

console.log(person.phone);`,
      then: [{ kind: "text", text: "`string | null` says that the phone number is a string, or that there isn't one. If the type were only `string`, TypeScript wouldn't allow `null` here." }],
    },
    { kind: "text", text: "The useful part comes when you use the value. This time Ana does have a phone number, but the program doesn't compile. Point at the red line to see why. To fix it, put the last line inside `if (person.phone !== null) { }`." },
    {
      kind: "code", code: phoneStart, repaired: phoneChecked,
      then: [{ kind: "text", text: "`null` has no length, so without the check, the program would stop with an error for everyone who doesn't have a phone. TypeScript makes you think about those people **before** the program runs.\n\nInside the `if`, TypeScript knows that the value can't be `null` anymore. The type `string | null` has become just `string`. That's called **narrowing**: with each check, fewer values are possible." }],
    },
    { kind: "text", text: "Narrowing works for every union. When a value can be a number or a string, ask for its type with `typeof`. What does this print?" },
    {
      kind: "code", code: mixed,
      then: [{ kind: "text", text: "Inside the `if`, `answer` is a number, so you can calculate with it. Without the check, `total + answer` would be a type error, because one of the answers could be a string." }],
    },
    { kind: "text", text: "You don't always want an `if`. Sometimes you just need another value to use when there isn't one. For that you write `??`, with the other value after it, which is known as the **default**." },
    {
      kind: "code", code: `const person: { name: string; phone: string | null } = { name: "Ben", phone: null };

const shown = person.phone ?? "no phone";
console.log(shown);`,
      then: [{ kind: "text", text: "`??` gives you the value on the left, unless that's `null` or `undefined`. Then you get the one on the right. So `shown` is always a string, and you can use it without another check." }],
    },
    { kind: "text", text: "An object can also leave a property out completely. Put a `?` after the property's name to allow that. What do you get when you read a property that was left out?" },
    {
      kind: "code", code: `const book: { title: string; subtitle?: string } = { title: "Emma" };

console.log(book.title);
console.log(book.subtitle);`,
      then: [{ kind: "text", text: "You get `undefined`, just like when you go past the end of an array. So TypeScript treats the type of `subtitle` as `string | undefined`, and you have to check it before you use it." }],
    },
    { kind: "text", text: "**Which one should you choose?**\n\n- Use `| null` when there's always a place for the value, but it can be empty. Whoever creates the object has to write `null`, so it's clear that they thought about it.\n- Use `?` when most objects won't have the property, and it's fine not to mention it.\n- If there's a value that always makes sense, use neither. A new game can start with 0 points, so nothing is missing.\n\nOther languages have the same idea. Kotlin and Swift write `String?` for a string that can be missing, and Rust and Java have a type called `Option` or `Optional`." },
  ],

  examples: [
    {
      kind: "predict", id: "letters-in-names", title: "Skip what's missing",
      text: "What does this print?",
      code: lengths,
      output: ["6"],
      why: "The check skips `null`, so the program adds the 3 letters of Ana and the 3 letters of Ben.",
      change: {
        text: "Make it print `9`, by changing the array.",
        output: ["9"], uses: ["list"],
        solution: lengths.replace("null, \"Ben\"]", "\"Eva\", \"Ben\"]"),
      },
    },
    {
      kind: "predict", id: "zero-goals", title: "Zero goals",
      text: "The Reds have played, and they scored 0 goals. What does this print?",
      code: zero,
      output: ["not played yet"],
      why: "That's wrong, and it's a common mistake. In a condition, JavaScript treats 0 as false, just like `null`. The same goes for an empty string. But 0 goals is a real result, and `null` means that there's no result.",
      change: {
        text: "Make it print `played`, by changing the condition. Ask whether the goals are `null`, as you did before.",
        output: ["played"], uses: [],
        solution: zero.replace("(match.goals)", "(match.goals !== null)"),
      },
    },
    {
      kind: "predict", id: "no-table", title: "A property that's left out",
      text: "What does this print?",
      code: guests,
      output: ["4", "no table"],
      why: "Ben's object doesn't have a `table`, so `guest.table` is `undefined`, and `??` gives you the default.",
      change: {
        text: "Make it print `4` and `2`, by giving Ben a table.",
        output: ["4", "2"], uses: ["loop"],
        solution: guests.replace("{ name: \"Ben\" }", "{ name: \"Ben\", table: 2 }"),
      },
    },
  ],

  use: [
    {
      kind: "write", id: "nickname-type", title: "Maybe a nickname",
      text: "Give `nickname` a type. It's a **string**, but it's `null` for someone who doesn't have a nickname.",
      code: "let nickname;\n\nnickname = null;\n",
      checks: [{ name: "there's no nickname yet", holds: { nickname: null } }],
      types: [{ name: "`nickname` can be a string or `null`, and nothing else", allows: ["nickname = \"Al\";", "nickname = null;"], refuses: ["nickname = 5;", "nickname = undefined;"] }],
      hints: ["Join two types with `|`.", "One of them is `string`, and the other is `null`."],
      solution: "let nickname: string | null;\n\nnickname = null;\n",
    },
    {
      kind: "write", id: "movie-type", title: "Maybe a rating",
      text: "`movies` is an array of objects. Every movie has a `title`, which is a **string**. A movie can also have a `rating`, which is a **number**, but that property can be left out. Write the type of the array.",
      code: "const movies = [];\n\nmovies.push({ title: \"Up\" });\n",
      checks: [{ name: "the array has one movie", holds: { movies: [{ title: "Up" }] } }],
      types: [
        { name: "a movie can have a rating or leave it out", allows: ["movies.push({ title: \"Up\" });", "movies.push({ title: \"Coco\", rating: 8 });"], refuses: ["movies.push({ title: \"Coco\", rating: \"good\" });"] },
        { name: "every movie needs a title", allows: ["movies.push({ title: \"Up\" });"], refuses: ["movies.push({ rating: 8 });"] },
      ],
      hints: ["Start with the type of one movie, between `{ }`, and put `[]` after it.", "For the property that can be left out, write `rating?: number`."],
      solution: "const movies: { title: string; rating?: number }[] = [];\n\nmovies.push({ title: \"Up\" });\n",
    },
    {
      kind: "write", id: "count-readings", title: "Count what's there",
      text: "A thermometer was read four times, but one reading failed, so it's `null`. Use a loop to count the readings that did work, and store that **number** in `measured`. We've already created it for you. Remember that 0 degrees is a real reading.",
      code: readings,
      checks: [
        { name: "three of the readings worked", holds: { measured: 3 } },
        { name: "it works when they all failed", given: { readings: [null, null] }, holds: { measured: 0 } },
        { name: "0 degrees counts", given: { readings: [0, 0, null] }, holds: { measured: 2 } },
      ],
      hints: ["In the loop, ask whether the reading is `null`.", "`if (reading)` would skip 0 as well. Use `if (reading !== null)`."],
      solution: `${readings}for (const reading of readings) {
  if (reading !== null) {
    measured = measured + 1;
  }
}
`,
    },
    {
      kind: "write", id: "default-subtitle", title: "Follow the red line",
      text: "`size` should be the length of the subtitle, which is a **number**. But the subtitle can be missing, so this program doesn't compile. Fix it, so that `size` is 0 for a book without a subtitle. Don't change the type of `book`.",
      code: label,
      checks: [
        { name: "without a subtitle, the size is 0", holds: { size: 0 } },
        { name: "the subtitle A Novel has 7 characters", given: { book: { title: "Emma", subtitle: "A Novel" } }, holds: { size: 7 } },
      ],
      types: [{ name: "the subtitle can still be left out", allows: ["const other: typeof book = { title: \"Dune\" };"], refuses: ["const other: typeof book = { title: 5 };"] }],
      hints: ["Which string could you use when there's no subtitle? It should have a length of 0.", "First create a variable that's always a string: `const subtitle = book.subtitle ?? \"\";`"],
      solution: label.replace("const size = book.subtitle.length;", "const subtitle = book.subtitle ?? \"\";\nconst size = subtitle.length;"),
    },
  ],

  test: [
    [
      {
        kind: "write", id: "average-grade", title: "Add up the grades", needs: ["Q4", "D2", "T4"],
        text: "`grades` is an array with a number for each test, or `null` for a test that wasn't taken. Use the loop to add up the grades that are there, and store the result in `total`, a **number**.",
        code: "const grades: (number | null)[] = [8, null, 6];\nlet total = 0;\n\nfor (const grade of grades) {\n  \n}\n",
        checks: [
          { name: "8 and 6 add up to 14", holds: { total: 14 } },
          { name: "it works when nothing is missing", given: { grades: [5, 5, 7] }, holds: { total: 17 } },
          { name: "it works when everything is missing", given: { grades: [null, null] }, holds: { total: 0 } },
        ],
        hints: ["You can only add a grade after you've checked that it isn't `null`.", "Write `if (grade !== null) { }` inside the loop."],
        solution: "const grades: (number | null)[] = [8, null, 6];\nlet total = 0;\n\nfor (const grade of grades) {\n  if (grade !== null) {\n    total = total + grade;\n  }\n}\n",
      },
      {
        kind: "write", id: "total-letters", title: "Everything that was written", needs: ["Q4", "D1", "D2", "T4"],
        text: "`replies` is an array with a string for each question, or `null` for a question that wasn't answered. Use the loop to join the replies that are there into `story`, which is a **string**.",
        code: "const replies: (string | null)[] = [\"on\", null, \"off\"];\nlet story = \"\";\n\nfor (const reply of replies) {\n  \n}\n",
        checks: [
          { name: "on and off become onoff", holds: { story: "onoff" } },
          { name: "it works when nothing is missing", given: { replies: ["a", "b", "c"] }, holds: { story: "abc" } },
          { name: "it works when everything is missing", given: { replies: [null] }, holds: { story: "" } },
        ],
        hints: ["If you add `null` to a string, you get the word null in it. So check first.", "Write `if (reply !== null) { }` inside the loop."],
        solution: "const replies: (string | null)[] = [\"on\", null, \"off\"];\nlet story = \"\";\n\nfor (const reply of replies) {\n  if (reply !== null) {\n    story = story + reply;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "choice", id: "type-of-return-date", title: "Which type fits best?", needs: ["D5", "T3", "T4"],
        text: "A library keeps track of when each book was brought back, as a string like `\"May 4\"`. While someone still has the book, there's no date. Which type fits best?",
        options: [
          { text: "`string`, with `\"\"` while there's no date", why: "This works, but nothing reminds you to check for the empty string. Sooner or later, a page shows an empty date." },
          { text: "`string | null`", best: true, why: "The type says that there may be no date, and TypeScript makes you check before you use it." },
          { text: "`string | boolean`", why: "You could use `false` for no date, but then `true` is allowed too, and that doesn't mean anything." },
        ],
      },
      {
        kind: "choice", id: "type-of-volume", title: "Which type fits best?", needs: ["D5", "T3", "T4"],
        text: "A music player has a volume from 0 to 100. A new player starts at 50, and the volume is always set to something. Which type fits best?",
        options: [
          { text: "`number | null`", why: "The volume is never missing, so `null` has no meaning here. You'd have to check for it everywhere, for nothing." },
          { text: "`number | undefined`", why: "There's a good value to start with, so the volume never has to be `undefined`." },
          { text: "`number`", best: true, why: "There's always a volume, because it starts at 50. A type shouldn't allow something that never happens." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-zero-points", title: "Find the mistake", needs: ["Q2", "Q4", "D2", "T4"],
        text: "Each value in `results` is the number of points someone got, or `null` if they didn't play. The loop should count everyone who played, and store that **number** in `players`. But the count is wrong. Run the program and fix it.",
        code: "const results: (number | null)[] = [3, 0, null, 7];\nlet players = 0;\n\nfor (const result of results) {\n  if (result) {\n    players = players + 1;\n  }\n}\nconsole.log(players);\n",
        checks: [
          { name: "three people played", holds: { players: 3 } },
          { name: "it works when everyone got 0 points", given: { results: [0, 0] }, holds: { players: 2 } },
          { name: "it works when nobody played", given: { results: [null, null, null] }, holds: { players: 0 } },
        ],
        hints: ["Who played, but isn't counted?", "In a condition, 0 is treated as false. Ask whether the result is `null` instead."],
        solution: "const results: (number | null)[] = [3, 0, null, 7];\nlet players = 0;\n\nfor (const result of results) {\n  if (result !== null) {\n    players = players + 1;\n  }\n}\nconsole.log(players);\n",
      },
      {
        kind: "write", id: "repair-empty-note", title: "Find the mistake", needs: ["Q2", "Q4", "D1", "D2", "T4"],
        text: "Each value in `forms` is what someone wrote on a form, or `null` if they didn't hand it in. An empty form is `\"\"`, and it counts as handed in. The loop should count all the forms that were handed in, and store that **number** in `received`. But the count is wrong. Run the program and fix it.",
        code: "const forms: (string | null)[] = [\"yes\", \"\", null, \"no\"];\nlet received = 0;\n\nfor (const form of forms) {\n  if (form) {\n    received = received + 1;\n  }\n}\nconsole.log(received);\n",
        checks: [
          { name: "three forms were handed in", holds: { received: 3 } },
          { name: "it works when they're all empty", given: { forms: ["", ""] }, holds: { received: 2 } },
          { name: "it works when nobody handed one in", given: { forms: [null] }, holds: { received: 0 } },
        ],
        hints: ["Which form was handed in, but isn't counted?", "In a condition, an empty string is treated as false. Ask whether the form is `null` instead."],
        solution: "const forms: (string | null)[] = [\"yes\", \"\", null, \"no\"];\nlet received = 0;\n\nfor (const form of forms) {\n  if (form !== null) {\n    received = received + 1;\n  }\n}\nconsole.log(received);\n",
      },
    ],
    [
      {
        kind: "write", id: "ticket-kind", title: "Which ticket?", needs: ["Q3"],
        text: "`age` is a number. Store the right **string** in `ticket`: `\"child\"` for anyone younger than 12, `\"senior\"` for anyone who is 65 or older, and `\"adult\"` for everyone else.",
        code: "const age = 30;\n\n",
        checks: [
          { name: "someone who is 30 is an adult", holds: { ticket: "adult" } },
          { name: "someone who is 11 is a child", given: { age: 11 }, holds: { ticket: "child" } },
          { name: "someone who is 12 is an adult", given: { age: 12 }, holds: { ticket: "adult" } },
          { name: "someone who is 65 is a senior", given: { age: 65 }, holds: { ticket: "senior" } },
        ],
        hints: ["Create `ticket` with `let` before the `if`, so that it still exists after it.", "Start with `\"adult\"`, and change it in the two other cases."],
        solution: "const age = 30;\n\nlet ticket = \"adult\";\nif (age < 12) {\n  ticket = \"child\";\n} else if (age >= 65) {\n  ticket = \"senior\";\n}\n",
      },
      {
        kind: "write", id: "wind-kind", title: "How windy is it?", needs: ["Q3"],
        text: "`speed` is a number. Store the right **string** in `wind`: `\"calm\"` below 10, `\"storm\"` from 75 up, and `\"breeze\"` for everything between them.",
        code: "const speed = 40;\n\n",
        checks: [
          { name: "40 is a breeze", holds: { wind: "breeze" } },
          { name: "9 is calm", given: { speed: 9 }, holds: { wind: "calm" } },
          { name: "10 is a breeze", given: { speed: 10 }, holds: { wind: "breeze" } },
          { name: "75 is a storm", given: { speed: 75 }, holds: { wind: "storm" } },
        ],
        hints: ["Create `wind` with `let` before the `if`, so that it still exists after it.", "Start with `\"breeze\"`, and change it in the two other cases."],
        solution: "const speed = 40;\n\nlet wind = \"breeze\";\nif (speed < 10) {\n  wind = \"calm\";\n} else if (speed >= 75) {\n  wind = \"storm\";\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [{ title: "Narrowing in the TypeScript handbook", url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html" }] },
};
