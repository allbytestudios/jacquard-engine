// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

const sizes = `type Size = "small" | "medium" | "large";
const orders: Size[] = ["small", "large", "small"];
let small = 0;

for (const order of orders) {
  if (order === "small") {
    small = small + 1;
  }
}
console.log(small);`;

const elevator = `type Direction = "up" | "down";
const moves: Direction[] = ["up", "up", "down"];
let floor = 0;

for (const move of moves) {
  if (move === "up") {
    floor = floor + 1;
  } else {
    floor = floor - 1;
  }
}
console.log(floor);`;

const crossing = `type Light = "red" | "yellow" | "green";
const crossing: { street: string; light: Light } = { street: "Main Street", light: "yellow" };

switch (crossing.light) {
  case "red":
    console.log("stop");
    break;
  case "yellow":
    console.log("slow down");
    break;
  case "green":
    console.log("go");
    break;
}`;

const pizzas = `type Size = "small" | "medium" | "large";
const orders: Size[] = ["small", "lagre", "medium"];
let total = 0;

for (const order of orders) {
  if (order === "small") {
    total = total + 8;
  } else if (order === "medium") {
    total = total + 10;
  } else {
    total = total + 13;
  }
}
console.log(total);
`;

const days = `const days = ["sun", "rain", "sun"];
let sunny = 0;

`;
const daysSolution = `type Weather = "sun" | "rain" | "snow";
const days: Weather[] = ["sun", "rain", "sun"];
let sunny = 0;

for (const day of days) {
  if (day === "sun") {
    sunny = sunny + 1;
  }
}
`;

export const unions: Lesson = {
  id: "T3",
  title: "Unions and enumerations",
  goal: "Write a type that allows exactly the values you want, and no others.",
  typed: true,

  explain: [
    { kind: "text", text: "The type `string` allows every string there is. Often, that's more than you want. A T-shirt, for example, only comes in a few sizes. This program has a spelling mistake in one of them. Does TypeScript notice?" },
    {
      kind: "code", code: `let size: string = "small";
size = "lagre";

console.log(size);`,
      then: [{ kind: "text", text: "It doesn't. `\"lagre\"` is a string like any other, so the type is right and the program runs. Nobody told TypeScript which sizes there are." }],
    },
    { kind: "text", text: "You can tell it, by writing down the values that are allowed, with a `|` between them. Read that sign as \"or\". Now the same mistake gets a red line. Fix it, and run the program." },
    {
      kind: "code", code: `let size: "small" | "medium" | "large" = "small";
size = "lagre";

console.log(size);`,
      repaired: `let size: "small" | "medium" | "large" = "small";
size = "large";

console.log(size);`,
      then: [{ kind: "text", text: "A type is really a set of values: all the values that are allowed. `string` is the set of all strings, and `\"small\"` is a set with a single value in it. With `|` you join several sets into one. Mathematics calls that a **union**, and so do programmers.\n\nBe careful not to mix up the two signs. Between types you write a single `|`. Between two conditions you write `||`, as before." }],
    },
    { kind: "text", text: "A union can get long, and you often need it in more than one place. So you can give it a name with `type`. The names of types usually start with a capital letter, which makes them easy to tell from variables." },
    {
      kind: "code", code: sizes,
      then: [{ kind: "text", text: "`Size` now means the same as the whole union, and `Size[]` is an array of sizes. If the shop adds a size later, there's only one line to change." }],
    },
    { kind: "text", text: "Once TypeScript knows which values are possible, it also checks your questions. This program asks for a size that doesn't exist. Find the mistake and fix it." },
    {
      kind: "code", code: `type Size = "small" | "medium" | "large";
const shirt: { color: string; size: Size } = { color: "blue", size: "medium" };

if (shirt.size === "medum") {
  console.log("fits");
}`,
      repaired: `type Size = "small" | "medium" | "large";
const shirt: { color: string; size: Size } = { color: "blue", size: "medium" };

if (shirt.size === "medium") {
  console.log("fits");
}`,
      then: [{ kind: "text", text: "With `string` as the type, this mistake would have been hard to find. The condition would just be false every time, without any error." }],
    },
    { kind: "text", text: "A type that lists all of its possible values is also called an **enumeration**, because to enumerate means to list things one by one. The days of the week, the suits in a deck of cards and the states of a traffic light are good examples.\n\nMost languages have enumerations. Java, C++ and C# have a special word for them, `enum`, and TypeScript has that word too. But a union of strings does the same job in TypeScript, and the values are still ordinary strings when the program runs. So that's what most people write, and what we'll use." },
    { kind: "text", text: "You can also join whole types. Some houses have a number like 12, and others have one like 12a, which has to be a string." },
    {
      kind: "code", code: `const houses: (number | string)[] = [12, "12a", 14];

houses.push("14b");
console.log(houses.length);`,
      then: [{ kind: "text", text: "The parentheses show what belongs together: every value in the array is a number or a string. Without them, `number | string[]` would mean one number, or an array of strings.\n\nThere's a price for this. TypeScript only lets you do things that work for both types, so you can't calculate with a value like this until you've checked which one it is. That's what the next lesson is about." }],
    },
    { kind: "text", text: "**How precise should a type be?** Ask yourself whether you could write down all the values today.\n\n- If you can, and there are only a few, use a union. It shows the reader every possible value, and it catches spelling mistakes.\n- If there are only two values and they mean yes and no, use a `boolean`.\n- If it could be anything, like someone's name, use `string`. A list of allowed names would shut people out." },
  ],

  examples: [
    {
      kind: "predict", id: "elevator", title: "The elevator",
      text: "The elevator starts at floor 0. What does this print?",
      code: elevator,
      output: ["1"],
      why: "It goes up twice and down once. `move` can only be `\"up\"` or `\"down\"`, so if it isn't `\"up\"`, the `else` knows what it must be.",
      change: {
        text: "Make it print `3`, by changing the moves.",
        output: ["3"], uses: ["list"],
        solution: elevator.replace(`["up", "up", "down"]`, `["up", "up", "up"]`),
      },
    },
    {
      kind: "predict", id: "traffic-light", title: "The traffic light",
      text: "What does this print?",
      code: crossing,
      output: ["slow down"],
      why: "The light is `\"yellow\"`, so the second `case` matches. A `switch` works well with a union, because you can write one `case` for each possible value. If you misspell one of them, you get a red line.",
      change: {
        text: "Make it print `go`. You only have to change one word.",
        output: ["go"], uses: [],
        solution: crossing.replace(`light: "yellow" }`, `light: "green" }`),
      },
    },
    {
      kind: "predict", id: "seven-or-seven", title: "A number or a string",
      text: "What does this print?",
      code: `const codes: (number | string)[] = [7, "7"];

console.log(codes.length);
console.log(codes[0] === codes[1]);`,
      output: ["2", "false"],
      why: "The type allows both values, but that doesn't make them the same. One is a number and the other is a string, so `===` says `false`.",
      change: {
        text: "Make it print `2` and `true`, by changing one of the values.",
        output: ["2", "true"], uses: [],
        solution: `const codes: (number | string)[] = [7, 7];

console.log(codes.length);
console.log(codes[0] === codes[1]);`,
      },
    },
  ],

  use: [
    {
      kind: "write", id: "light-type", title: "Three lights",
      text: "Write a type for `light` that allows exactly three **strings**: `\"red\"`, `\"yellow\"` and `\"green\"`. The last line already gives it its first value.",
      code: "let light;\n\nlight = \"red\";\n",
      checks: [{ name: "the light is red", holds: { light: "red" } }],
      types: [{ name: "`light` can be red, yellow or green, and nothing else", allows: ["light = \"red\";", "light = \"yellow\";", "light = \"green\";"], refuses: ["light = \"blue\";", "light = 3;"] }],
      hints: ["The type goes after the name, with a colon between them, as in `let light: string;`.", "Write the three values with their quotes, and a `|` between them."],
      solution: "let light: \"red\" | \"yellow\" | \"green\";\n\nlight = \"red\";\n",
    },
    {
      kind: "write", id: "house-type", title: "House numbers",
      text: "`house` can be a **number**, like 12, or a **string**, like `\"12a\"`. Write its type.",
      code: "let house;\n\nhouse = 12;\nhouse = \"12a\";\n",
      checks: [{ name: "the house ends up as 12a", holds: { house: "12a" } }],
      types: [{ name: "`house` can be a number or a string, and nothing else", allows: ["house = 7;", "house = \"7b\";"], refuses: ["house = true;"] }],
      hints: ["This time you join two whole types, so you don't need quotes.", "Write `number`, then `|`, then `string`."],
      solution: "let house: number | string;\n\nhouse = 12;\nhouse = \"12a\";\n",
    },
    {
      kind: "write", id: "weather-type", title: "A type with a name",
      text: "Create a type named `Weather` that allows the **strings** `\"sun\"`, `\"rain\"` and `\"snow\"`. Use it to give the array `days` a type. Then use a loop to count the days with sun, and store that **number** in `sunny`. We've already created it for you.",
      code: days,
      checks: [
        { name: "two of the days are sunny", holds: { sunny: 2 } },
        { name: "it works for other days", given: { days: ["snow", "sun", "rain", "snow"] }, holds: { sunny: 1 } },
      ],
      types: [
        { name: "`Weather` has exactly these three values", allows: ["const a: Weather = \"sun\"; const b: Weather = \"rain\"; const c: Weather = \"snow\";"], refuses: ["const a: Weather = \"fog\";"] },
        { name: "`days` can only have those values", allows: ["days.push(\"snow\");"], refuses: ["days.push(\"fog\");"] },
      ],
      hints: ["The first line starts with `type Weather =`, followed by the three values.", "An array of them has the type `Weather[]`.", "In the loop, compare each day with `\"sun\"`."],
      solution: daysSolution,
    },
    {
      kind: "write", id: "pizza-sizes", title: "Follow the red line",
      text: "This program uses a loop to add up the prices of the pizzas, and the result should be a **number** in `total`. But it doesn't compile. Find the mistake and fix it, without changing the type.",
      code: pizzas,
      checks: [
        { name: "a small, a large and a medium pizza cost 31", holds: { total: 31 } },
        { name: "it works for other orders", given: { orders: ["medium", "medium"] }, holds: { total: 20 } },
      ],
      types: [{ name: "there are still only three sizes", allows: ["orders.push(\"large\");"], refuses: ["orders.push(\"lagre\");", "orders.push(\"huge\");"] }],
      hints: ["Point at the red line to read what's wrong.", "Compare the spelling with the first line."],
      solution: pizzas.replace("lagre", "large"),
    },
  ],

  test: [
    [
      {
        kind: "write", id: "seat-type", title: "On the train", needs: ["D2", "T3"],
        text: "Create a type named `Seat` that allows the **strings** `\"window\"`, `\"middle\"` and `\"aisle\"`. Then give the array `seats` a type, so that it can only have those values.",
        code: "const seats = [];\n\nseats.push(\"window\");\n",
        checks: [{ name: "the array has one seat", holds: { seats: ["window"] } }],
        types: [
          { name: "`Seat` has exactly these three values", allows: ["const a: Seat = \"window\"; const b: Seat = \"middle\"; const c: Seat = \"aisle\";"], refuses: ["const a: Seat = \"door\";"] },
          { name: "`seats` can only have those values", allows: ["seats.push(\"aisle\");"], refuses: ["seats.push(\"door\");"] },
        ],
        hints: ["Give the union a name with `type`.", "The type of an array is the type of its values, followed by `[]`."],
        solution: "type Seat = \"window\" | \"middle\" | \"aisle\";\nconst seats: Seat[] = [];\n\nseats.push(\"window\");\n",
      },
      {
        kind: "write", id: "suit-type", title: "A deck of cards", needs: ["D2", "T3"],
        text: "Create a type named `Suit` that allows the **strings** `\"hearts\"`, `\"diamonds\"`, `\"clubs\"` and `\"spades\"`. Then give the array `drawn` a type, so that it can only have those values.",
        code: "const drawn = [];\n\ndrawn.push(\"clubs\");\n",
        checks: [{ name: "the array has one suit", holds: { drawn: ["clubs"] } }],
        types: [
          { name: "`Suit` has exactly these four values", allows: ["const a: Suit = \"hearts\"; const b: Suit = \"diamonds\"; const c: Suit = \"clubs\"; const d: Suit = \"spades\";"], refuses: ["const a: Suit = \"stars\";"] },
          { name: "`drawn` can only have those values", allows: ["drawn.push(\"spades\");"], refuses: ["drawn.push(\"stars\");"] },
        ],
        hints: ["Give the union a name with `type`.", "The type of an array is the type of its values, followed by `[]`."],
        solution: "type Suit = \"hearts\" | \"diamonds\" | \"clubs\" | \"spades\";\nconst drawn: Suit[] = [];\n\ndrawn.push(\"clubs\");\n",
      },
    ],
    [
      {
        kind: "choice", id: "type-of-order", title: "Which type fits best?", needs: ["T1", "T3"],
        text: "A web shop keeps track of every order. An order is new, paid, or sent. All of these types can work, but which one fits best?",
        options: [
          { text: "`string`", why: "This works, but it also allows `\"payed\"`. A reader can't see which values are possible either." },
          { text: "`\"new\" | \"paid\" | \"sent\"`", best: true, why: "There are only three values and we know them all. Now the reader sees them too, and a spelling mistake gets a red line." },
          { text: "`boolean`", why: "A boolean only has two values, but an order can be in three states." },
          { text: "`number`, with 1 for new, 2 for paid and 3 for sent", why: "This works, but everyone has to remember what the numbers mean, and nothing stops you from writing 4." },
        ],
      },
      {
        kind: "choice", id: "type-of-city", title: "Which type fits best?", needs: ["T1", "T3"],
        text: "On a form, people type the name of the city where they were born. All of these types can work, but which one fits best?",
        options: [
          { text: "`\"Rome\" | \"Paris\" | \"London\"`", why: "This would shut out everyone who was born somewhere else. You can't write down all the cities, so a union doesn't fit here." },
          { text: "`string`", best: true, why: "It could be any city, also one you've never heard of. More precise isn't always better." },
          { text: "`string | number`", why: "It would work, but the name of a city is never a number. Now you'd have to check for one everywhere." },
          { text: "`string[]`", why: "That's an array of cities, but you're born in only one." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "score-coins", title: "Heads or tails", needs: ["Q4", "D2", "T3"],
        text: "`tosses` is an array of strings, and each one is `\"heads\"` or `\"tails\"`. Use a loop to work out `score`, a **number** that starts at 0. Heads adds 2 to it, and tails subtracts 1.",
        code: "type Side = \"heads\" | \"tails\";\nconst tosses: Side[] = [\"heads\", \"tails\", \"heads\"];\n\n",
        checks: [
          { name: "heads, tails, heads gives 3", holds: { score: 3 } },
          { name: "only tails gives a score below 0", given: { tosses: ["tails", "tails"] }, holds: { score: -2 } },
          { name: "without any tosses, the score is 0", given: { tosses: [] }, holds: { score: 0 } },
        ],
        hints: ["Create `score` before the loop, with `let`.", "There are only two sides, so you need one `if` and an `else`."],
        solution: "type Side = \"heads\" | \"tails\";\nconst tosses: Side[] = [\"heads\", \"tails\", \"heads\"];\n\nlet score = 0;\nfor (const toss of tosses) {\n  if (toss === \"heads\") {\n    score = score + 2;\n  } else {\n    score = score - 1;\n  }\n}\n",
      },
      {
        kind: "write", id: "bank-moves", title: "In and out", needs: ["Q4", "D2", "D4", "T3"],
        text: "`payments` is an array of objects. Each has a `kind`, which is `\"in\"` or `\"out\"`, and an `amount`, which is a number. Use a loop to work out `balance`, a **number** that starts at 0. Money that comes in is added, and money that goes out is subtracted.",
        code: "type Kind = \"in\" | \"out\";\nconst payments: { kind: Kind; amount: number }[] = [\n  { kind: \"in\", amount: 50 },\n  { kind: \"out\", amount: 20 },\n];\n\n",
        checks: [
          { name: "50 in and 20 out leaves 30", holds: { balance: 30 } },
          { name: "the balance can go below 0", given: { payments: [{ kind: "out", amount: 15 }] }, holds: { balance: -15 } },
          { name: "without any payments, the balance is 0", given: { payments: [] }, holds: { balance: 0 } },
        ],
        hints: ["Create `balance` before the loop, with `let`.", "In the loop, look at `payment.kind` to see whether to add or subtract `payment.amount`."],
        solution: "type Kind = \"in\" | \"out\";\nconst payments: { kind: Kind; amount: number }[] = [\n  { kind: \"in\", amount: 50 },\n  { kind: \"out\", amount: 20 },\n];\n\nlet balance = 0;\nfor (const payment of payments) {\n  if (payment.kind === \"in\") {\n    balance = balance + payment.amount;\n  } else {\n    balance = balance - payment.amount;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "coldest-day", title: "The coldest day", needs: ["Q4", "D2"],
        text: "`temperatures` is an array of numbers. Use a loop to find the lowest one, and store it in `coldest`, a **number**. There's always at least one temperature.",
        code: "const temperatures = [4, -2, 7];\n\n",
        checks: [
          { name: "-2 is the lowest", holds: { coldest: -2 } },
          { name: "it works when they're all above 0", given: { temperatures: [12, 9, 15] }, holds: { coldest: 9 } },
          { name: "it works when there's only one", given: { temperatures: [30] }, holds: { coldest: 30 } },
        ],
        hints: ["If you start at 0, you never find 9 as the lowest of 12, 9 and 15. Which value can you start with?", "Start with the first temperature: `let coldest = temperatures[0];`"],
        solution: "const temperatures = [4, -2, 7];\n\nlet coldest = temperatures[0];\nfor (const temperature of temperatures) {\n  if (temperature < coldest) {\n    coldest = temperature;\n  }\n}\n",
      },
      {
        kind: "write", id: "highest-point", title: "The highest point", needs: ["Q4", "D2"],
        text: "`heights` is an array of numbers. Some are below 0, because they're below the level of the sea. Use a loop to find the highest one, and store it in `highest`, a **number**. There's always at least one height.",
        code: "const heights = [-30, -5, -12];\n\n",
        checks: [
          { name: "-5 is the highest", holds: { highest: -5 } },
          { name: "it works above the sea", given: { heights: [120, 340, 80] }, holds: { highest: 340 } },
          { name: "it works when there's only one", given: { heights: [-8] }, holds: { highest: -8 } },
        ],
        hints: ["If you start at 0, no height below the sea is ever higher. Which value can you start with?", "Start with the first height: `let highest = heights[0];`"],
        solution: "const heights = [-30, -5, -12];\n\nlet highest = heights[0];\nfor (const height of heights) {\n  if (height > highest) {\n    highest = height;\n  }\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [{ title: "Union types in the TypeScript handbook", url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types" }] },
};
