// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const objects: Lesson = {
  id: "D4",
  title: "Objects",
  goal: "Store values that belong together in one variable, each with its own name.",

  explain: [
    { kind: "text", text: "A book has a title and a number of pages, and someone may have borrowed it. Those are three different kinds of values, but they all belong to one book. If we use three separate variables, nothing shows that they belong together. If we use a list, `book[1]` doesn't tell us that it's the number of pages.\n\nAn **object** solves this. It holds values together and gives each one a name. We call a value with a name a **property**." },
    {
      kind: "code", code: "const book = {\n  title: \"Dune\",\n  pages: 412,\n  lent: false,\n};\n\nconsole.log(book.title);\nconsole.log(book.pages + 1);",
      then: [{ kind: "text", text: "The properties go inside `{ }`. Each one has a name, a `:` and a value, and there are commas between them.\n\nThis is also what the dot is for. `book.title` gives you the `title` that belongs to `book`. You've been using properties all along: `word.length` is a property of a string, and `console` is an object that comes with JavaScript." }],
    },
    { kind: "text", text: "You can give a property a new value, just like a variable. What does this print?" },
    {
      kind: "code", code: "book.lent = true;\nbook.pages = book.pages + 10;\n\nconsole.log(book);",
      then: [{ kind: "text", text: "`const` allows this for the same reason it does with lists. `book` is still the same object, and only the values inside it have changed." }],
    },
    { kind: "text", text: "Objects are especially useful in lists. Here, each value in the list is one book, and all the books have the same properties. Which titles do you think this prints?" },
    {
      kind: "code", code: "const books = [\n  { title: \"Dune\", pages: 412 },\n  { title: \"Emma\", pages: 474 },\n  { title: \"Momo\", pages: 304 },\n];\n\nconsole.log(books[1].title);\n\nfor (const item of books) {\n  if (item.pages > 400) {\n    console.log(item.title);\n  }\n}",
      then: [{ kind: "text", text: "Read `books[1].title` from left to right: first you get the second book, and then its title. In the loop, `item` is a whole book, so `item.pages` is the number of pages in that book.\n\nA lot of the data in real programs looks like this: a list of objects." }],
    },
    { kind: "text", text: "A property can be any kind of value, even a list or another object. To go further in, just add another dot or square brackets." },
    {
      kind: "code", code: "const player = {\n  name: \"Ana\",\n  scores: [12, 7],\n  home: { city: \"Oslo\" },\n};\nplayer.scores.push(30);\n\nconsole.log(player.scores[2]);\nconsole.log(player.home.city);",
      then: [{ kind: "text", text: "Each step takes you one level deeper. If you get lost, print the steps one at a time: first `player`, then `player.home`." }],
    },
    { kind: "text", text: "**List or object?** Use a list for values of the same kind, when there could be any number of them. Use an object for different facts about **one** thing." },
  ],

  examples: [
    {
      kind: "predict", id: "properties", title: "Properties",
      text: "Read the program line by line. What does it print?",
      code: "const cat = { name: \"Tom\", age: 3 };\ncat.age = cat.age + 1;\ncat.name = \"Tim\";\n\nconsole.log(cat.name);\nconsole.log(cat.age);",
      output: ["Tim", "4"],
      why: "Both properties got a new value, and the old values are gone.",
      change: {
        text: "Make it print `Tom` and `6`.",
        output: ["Tom", "6"], uses: [],
        solution: "const cat = { name: \"Tom\", age: 3 };\ncat.age = cat.age * 2;\n\nconsole.log(cat.name);\nconsole.log(cat.age);",
      },
    },
    {
      kind: "predict", id: "list-of-objects", title: "A list of objects",
      text: "What does this print?",
      code: "const fruits = [\n  { name: \"apple\", price: 2 },\n  { name: \"melon\", price: 5 },\n  { name: \"plum\", price: 1 },\n];\nlet total = 0;\n\nfor (const fruit of fruits) {\n  if (fruit.price < 3) {\n    total = total + fruit.price;\n  }\n}\nconsole.log(total);\nconsole.log(fruits[2].name);",
      output: ["3", "plum"],
      why: "Only the apple and the plum cost less than 3, and together they cost 3. `fruits[2]` is the third fruit.",
      change: {
        text: "Make it print `8` and `apple` with the same fruits. You still need to use an array and a loop.",
        output: ["8", "apple"], uses: ["list", "loop"],
        solution: "const fruits = [\n  { name: \"apple\", price: 2 },\n  { name: \"melon\", price: 5 },\n  { name: \"plum\", price: 1 },\n];\nlet total = 0;\n\nfor (const fruit of fruits) {\n  total = total + fruit.price;\n}\nconsole.log(total);\nconsole.log(fruits[0].name);",
      },
    },
    {
      kind: "predict", id: "one-level-deeper", title: "One level deeper",
      text: "What does this print?",
      code: "const trip = {\n  from: \"Rome\",\n  stops: [\"Pisa\", \"Genoa\"],\n};\ntrip.stops.push(trip.from);\n\nconsole.log(trip.stops.length);\nconsole.log(trip.stops[2]);",
      output: ["3", "Rome"],
      why: "`trip.stops` is a list, so you can use `push` on it. That adds the value of `trip.from` to the end.",
      change: {
        text: "Make it print `2` and `Rome`. You can change anything you like, as long as you still use an array.",
        output: ["2", "Rome"], uses: ["list"],
        solution: "const trip = {\n  from: \"Rome\",\n  stops: [\"Pisa\"],\n};\ntrip.stops.push(trip.from);\n\nconsole.log(trip.stops.length);\nconsole.log(trip.stops[1]);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "make-an-object", title: "Create an object",
      text: "`name` is a string, and `age` is a number. Create a variable named `person` that contains an object with two properties: `name`, a **string**, and `age`, a **number**. Use the two variables for their values.",
      code: "const name = \"Ana\";\nconst age = 14;\n\n",
      checks: [
        { name: "it's Ana, who is 14", holds: { person: { name: "Ana", age: 14 } } },
        { name: "it works for someone else", given: { name: "Ben", age: 40 }, holds: { person: { name: "Ben", age: 40 } } },
      ],
      hints: ["Write the properties inside `{ }`, with a comma between them.", "In `name: name`, the first one is the name of the property, and the second one is your variable."],
      solution: "const name = \"Ana\";\nconst age = 14;\n\nconst person = { name: name, age: age };\n",
    },
    {
      kind: "write", id: "birthday", title: "Change an object",
      text: "`player` is an object with a `name`, which is a string, and `lives`, which is a number. The player loses one life. Change the object so that `player.lives` is a **number** that's one lower than before.",
      code: "const player = { name: \"Dev\", lives: 3 };\n\n",
      checks: [
        { name: "3 lives become 2", holds: { player: { name: "Dev", lives: 2 } } },
        { name: "it works for someone else", given: { player: { name: "Eli", lives: 1 } }, holds: { player: { name: "Eli", lives: 0 } } },
      ],
      hints: ["You don't need to create a new object. Just give one property a new value.", "Write the property on both sides of the `=`: `player.lives = player.lives - 1;`"],
      solution: "const player = { name: \"Dev\", lives: 3 };\n\nplayer.lives = player.lives - 1;\n",
    },
    {
      kind: "write", id: "adults", title: "Search a list of objects",
      text: "`people` is an array of objects. Each one has a `name`, which is a string, and an `age`, which is a number. We've already created `adults` for you, as an empty array. Use a loop to add the names of everyone who is 18 or older, in the same order, so that `adults` becomes an array of **strings**.",
      code: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }, { name: \"Cleo\", age: 18 }];\nconst adults = [];\n\n",
      checks: [
        { name: "Ben and Cleo are adults", holds: { adults: ["Ben", "Cleo"] } },
        { name: "it works for other people", given: { people: [{ name: "Dev", age: 17 }, { name: "Eli", age: 65 }] }, holds: { adults: ["Eli"] } },
        { name: "there might not be any", given: { people: [] }, holds: { adults: [] } },
      ],
      hints: ["Go through the list with `for (const person of people)`.", "Check `person.age`, but add `person.name` to the list."],
      solution: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }, { name: \"Cleo\", age: 18 }];\nconst adults = [];\n\nfor (const person of people) {\n  if (person.age >= 18) {\n    adults.push(person.name);\n  }\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "the-bill", title: "The bill", needs: ["Q4", "D2", "D4"],
        text: "`items` is an array of objects. Each one has a `price` and an `amount`, which are both numbers. Use a loop to work out what everything costs together, and store that **number** in `bill`. We've already created `bill` for you.",
        code: "const items = [{ price: 3, amount: 2 }, { price: 10, amount: 1 }];\nlet bill = 0;\n\n",
        checks: [
          { name: "the bill is 16", holds: { bill: 16 } },
          { name: "it works for other items", given: { items: [{ price: 5, amount: 4 }] }, holds: { bill: 20 } },
          { name: "with no items, the bill is 0", given: { items: [] }, holds: { bill: 0 } },
        ],
        hints: ["In each round, add the cost of one item to the bill.", "The cost of one item is its price times its amount."],
        solution: "const items = [{ price: 3, amount: 2 }, { price: 10, amount: 1 }];\nlet bill = 0;\n\nfor (const item of items) {\n  bill = bill + item.price * item.amount;\n}\n",
      },
      {
        kind: "write", id: "the-field", title: "All the fields", needs: ["Q4", "D2", "D4"],
        text: "`fields` is an array of objects. Each one has a `width` and a `depth` in meters, which are both numbers. Use a loop to work out how many square meters all the fields have together, and store that **number** in `area`. We've already created `area` for you.",
        code: "const fields = [{ width: 4, depth: 5 }, { width: 2, depth: 3 }];\nlet area = 0;\n\n",
        checks: [
          { name: "together they have 26 square meters", holds: { area: 26 } },
          { name: "it works for other fields", given: { fields: [{ width: 7, depth: 7 }] }, holds: { area: 49 } },
          { name: "with no fields, the area is 0", given: { fields: [] }, holds: { area: 0 } },
        ],
        hints: ["In each round, add the size of one field to the area.", "The size of one field is its width times its depth."],
        solution: "const fields = [{ width: 4, depth: 5 }, { width: 2, depth: 3 }];\nlet area = 0;\n\nfor (const field of fields) {\n  area = area + field.width * field.depth;\n}\n",
      },
    ],
    [
      {
        kind: "choice", id: "keep-contacts", title: "How would you store it?", needs: ["D2", "D4"],
        text: "A program needs to remember the names and phone numbers of all your friends. All of these work. Which one is the best choice?",
        options: [
          { text: "Two lists, `names` and `phones`, where the same position is always the same friend.", why: "This works until you remove a friend from only one of the lists. After that, the phone numbers belong to the wrong friends." },
          { text: "A list of objects: `[{ name: \"Ana\", phone: \"0612\" }]`", best: true, why: "Each friend is one object, so a name always stays with its number. And the list can hold as many friends as you like." },
          { text: "One object: `{ name1: \"Ana\", phone1: \"0612\", name2: \"Ben\" }`", why: "This works, but it's hard to loop through, and you need new property names for every new friend." },
        ],
      },
      {
        kind: "choice", id: "keep-weather", title: "How would you store it?", needs: ["D2", "D4"],
        text: "A program needs to remember the weather for **today**: the temperature, whether it's raining, and the direction of the wind. All of these work. Which one is the best choice?",
        options: [
          { text: "`const today = [18, false, \"west\"];`", why: "This works, but `today[1]` doesn't tell you what it means, and you'd never need to loop through these three." },
          { text: "`const today = { temperature: 18, rain: false, wind: \"west\" };`", best: true, why: "These are different facts about one thing, and each one has a name. `today.wind` explains itself." },
          { text: "`const today = \"18, dry, west\";`", why: "This is easy to print. But if you want to calculate with the temperature, you have to take the string apart first." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "count-vowels", title: "Count the vowels", needs: ["Q4", "D1"],
        text: "`word` is a string of lowercase letters. The vowels are `a`, `e`, `i`, `o` and `u`. Use a loop to count how many vowels are in the word, and store that **number** in `vowels`. We've already created `vowels` for you.",
        code: "const word = \"orange\";\nlet vowels = 0;\n\n",
        checks: [
          { name: "orange has 3", holds: { vowels: 3 } },
          { name: "tree has 2", given: { word: "tree" }, holds: { vowels: 2 } },
          { name: "rhythm has none", given: { word: "rhythm" }, holds: { vowels: 0 } },
        ],
        hints: ["Go through the word one letter at a time.", "`\"aeiou\".includes(letter)` tells you whether a letter is one of these five."],
        solution: "const word = \"orange\";\nlet vowels = 0;\n\nfor (const letter of word) {\n  if (\"aeiou\".includes(letter)) {\n    vowels = vowels + 1;\n  }\n}\n",
      },
      {
        kind: "write", id: "count-digits", title: "Count the digits", needs: ["Q4", "D1"],
        text: "`code` is a string. Use a loop to count how many of its characters are digits, from 0 to 9, and store that **number** in `digits`. We've already created `digits` for you.",
        code: "const code = \"A12-7\";\nlet digits = 0;\n\n",
        checks: [
          { name: "A12-7 has 3", holds: { digits: 3 } },
          { name: "2030 has 4", given: { code: "2030" }, holds: { digits: 4 } },
          { name: "hello has none", given: { code: "hello" }, holds: { digits: 0 } },
        ],
        hints: ["Go through the string one character at a time.", "`\"0123456789\".includes(character)` tells you whether a character is a digit."],
        solution: "const code = \"A12-7\";\nlet digits = 0;\n\nfor (const character of code) {\n  if (\"0123456789\".includes(character)) {\n    digits = digits + 1;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "write", id: "repair-oldest", title: "Find the mistake", needs: ["Q3", "D4"],
        text: "`people` is an array of objects with a `name` and an `age`. This program uses a loop to find the oldest person, which is the one whose `age` is the highest **number**, and store that person in `oldest`. But it always gives you the last person in the list. Run it, find the mistake, and fix it.",
        code: "const people = [{ name: \"Ana\", age: 50 }, { name: \"Ben\", age: 70 }, { name: \"Cleo\", age: 20 }];\nlet oldest = people[0];\n\nfor (const person of people) {\n  if (person.age > 0) {\n    oldest = person;\n  }\n}\n\nconsole.log(oldest.name);\n",
        checks: [
          { name: "Ben is the oldest", holds: { oldest: { name: "Ben", age: 70 } } },
          { name: "it works for other people", given: { people: [{ name: "Dev", age: 9 }, { name: "Eli", age: 8 }] }, holds: { oldest: { name: "Dev", age: 9 } } },
        ],
        hints: ["Every age is greater than 0. What should you compare each age with instead?", "`oldest` is a person too, so it also has an age: `oldest.age`."],
        solution: "const people = [{ name: \"Ana\", age: 50 }, { name: \"Ben\", age: 70 }, { name: \"Cleo\", age: 20 }];\nlet oldest = people[0];\n\nfor (const person of people) {\n  if (person.age > oldest.age) {\n    oldest = person;\n  }\n}\n\nconsole.log(oldest.name);\n",
      },
      {
        kind: "write", id: "repair-cheapest", title: "Find the mistake", needs: ["Q3", "D4"],
        text: "`shops` is an array of objects with a `name` and a `price`. This program uses a loop to find the cheapest shop, which is the one whose `price` is the lowest **number**, and store that shop in `cheapest`. But it gives you the most expensive one. Run it, find the mistake, and fix it.",
        code: "const shops = [{ name: \"North\", price: 8 }, { name: \"South\", price: 5 }, { name: \"West\", price: 9 }];\nlet cheapest = shops[0];\n\nfor (const shop of shops) {\n  if (shop.price > cheapest.price) {\n    cheapest = shop;\n  }\n}\n\nconsole.log(cheapest.name);\n",
        checks: [
          { name: "South is the cheapest", holds: { cheapest: { name: "South", price: 5 } } },
          { name: "it works for other shops", given: { shops: [{ name: "East", price: 2 }, { name: "Mid", price: 3 }] }, holds: { cheapest: { name: "East", price: 2 } } },
        ],
        hints: ["Say it in words: when should a shop replace the cheapest one so far?", "Look at the symbol in the question."],
        solution: "const shops = [{ name: \"North\", price: 8 }, { name: \"South\", price: 5 }, { name: \"West\", price: 9 }];\nlet cheapest = shops[0];\n\nfor (const shop of shops) {\n  if (shop.price < cheapest.price) {\n    cheapest = shop;\n  }\n}\n\nconsole.log(cheapest.name);\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
