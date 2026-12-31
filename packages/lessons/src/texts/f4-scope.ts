// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const scope: Lesson = {
  id: "F4",
  title: "Scope",
  goal: "Know where a variable exists, and choose the right place to create it.",

  explain: [
    { kind: "text", text: "A variable doesn't exist everywhere in your program. If you create it between `{` and `}`, it only exists there. The part of the program where a variable exists is called its **scope**. This program tries to use a variable outside its scope. Run it and read the message." },
    {
      kind: "code", code: "function area(width, height) {\n  const size = width * height;\n  return size;\n}\n\nconsole.log(area(3, 4));\nconsole.log(size);",
      repaired: "function area(width, height) {\n  const size = width * height;\n  return size;\n}\n\nconst size = area(3, 4);\nconsole.log(size);",
      then: [{ kind: "text", text: "The first line prints 12, so the function works. But `size` only exists inside the function, and on the last line JavaScript has never heard of it. The same goes for the inputs, `width` and `height`.\n\nThe result does get out, because `return` gives it back. Fix the program by storing it in a variable outside: `const size = area(3, 4);`. Then you can print that one." }],
    },
    { kind: "text", text: "It works differently the other way around: from inside a function, you can use what was created outside it." },
    {
      kind: "code", code: "const fee = 2;\n\nfunction withFee(price) {\n  return price + fee;\n}\n\nconsole.log(withFee(10));",
      then: [{ kind: "text", text: "JavaScript looks for `fee` inside the function first. It isn't there, so JavaScript looks around the function and finds it." }],
    },
    { kind: "text", text: "Because it looks inside first, two variables can have the same name without getting in each other's way. What does this print?" },
    {
      kind: "code", code: "let score = 10;\n\nfunction practice() {\n  let score = 0;\n  score = score + 1;\n  console.log(score);\n}\n\npractice();\nconsole.log(score);",
      then: [{ kind: "text", text: "The function has its own `score`, which becomes 1. The `score` outside is another variable, and it's still 10.\n\nThat's all because of the word `let` inside the function. Without it, there would be only one `score`, and calling the function would change it to 11. Try it: remove that `let score = 0;` line and run the program again." }],
    },
    { kind: "text", text: "Variables inside a function are also created again every time you call it. So if a function has to remember something from one call to the next, that variable has to be outside." },
    {
      kind: "code", code: "let visits = 0;\n\nfunction visit() {\n  visits = visits + 1;\n  return visits;\n}\n\nconsole.log(visit());\nconsole.log(visit());",
      then: [{ kind: "text", text: "`visits` is created once, so the second call continues where the first one stopped. If you move the first line into the function, both calls give you 1." }],
    },
    { kind: "text", text: "**Where should you create a variable?** As far inside as you can, in the smallest part of the program that needs it. Then nothing else can change it by accident, and you can understand the function without reading the rest of the program. If a function needs a value from outside, it's usually best to give it as an input." },
  ],

  examples: [
    {
      kind: "predict", id: "two-names", title: "Two variables, one name",
      text: "What does this print?",
      code: "const name = \"Ana\";\n\nfunction show() {\n  const name = \"Ben\";\n  console.log(name);\n}\n\nshow();\nconsole.log(name);",
      output: ["Ben", "Ana"],
      why: "Inside the function, `name` is the variable that was created there. The last line is outside the function, so it uses the first one.",
      change: {
        text: "Make it print `Ana` twice, without writing `Ana` a second time.",
        output: ["Ana", "Ana"], uses: [],
        solution: "const name = \"Ana\";\n\nfunction show() {\n  console.log(name);\n}\n\nshow();\nconsole.log(name);",
      },
    },
    {
      kind: "predict", id: "starts-again", title: "Three calls",
      text: "The function is called three times. What does this print?",
      code: "function count() {\n  let total = 0;\n  total = total + 1;\n  return total;\n}\n\ncount();\ncount();\nconsole.log(count());",
      output: ["1"],
      why: "Every call creates a new `total` that starts at 0, so every call gives back 1.",
      change: {
        text: "Make it print `3` by moving one line.",
        output: ["3"], uses: [],
        solution: "let total = 0;\n\nfunction count() {\n  total = total + 1;\n  return total;\n}\n\ncount();\ncount();\nconsole.log(count());",
      },
    },
    {
      kind: "predict", id: "inside-if", title: "Inside an if",
      text: "An `if` has curly braces too. What does this print?",
      code: "const points = 12;\nlet message = \"keep going\";\n\nif (points > 10) {\n  let message = \"well done\";\n}\nconsole.log(message);",
      output: ["keep going"],
      why: "The `let` between the curly braces creates a second `message`, which only exists there. The first one never changes.",
      change: {
        text: "Make it print `well done`. Taking out one word is enough.",
        output: ["well done"], uses: [],
        solution: "const points = 12;\nlet message = \"keep going\";\n\nif (points > 10) {\n  message = \"well done\";\n}\nconsole.log(message);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "out-of-reach", title: "Out of reach",
      text: "`sum` should use a loop to add up an array of numbers and give back the total, a **number**. The last line stores what it gives back in `result`. But the program stops with an error, because one variable was created in the wrong place. Run it and fix it.",
      code: "const prices = [4, 10];\n\nfunction sum(list) {\n  for (const price of list) {\n    let total = 0;\n    total = total + price;\n  }\n  return total;\n}\n\nconst result = sum(prices);\n",
      checks: [
        { name: "4 and 10 add up to 14", holds: { result: 14 } },
        { name: "it works for a longer array", given: { prices: [1, 2, 3] }, holds: { result: 6 } },
        { name: "an empty array adds up to 0", given: { prices: [] }, holds: { result: 0 } },
      ],
      hints: ["The error is about `total`. Between which curly braces does it exist?", "Create `total` inside the function, but before the loop."],
      solution: "const prices = [4, 10];\n\nfunction sum(list) {\n  let total = 0;\n  for (const price of list) {\n    total = total + price;\n  }\n  return total;\n}\n\nconst result = sum(prices);\n",
    },
    {
      kind: "write", id: "hidden-price", title: "The discount that disappears",
      text: "`ticketPrice` should give back 7 for anyone who is 65 or older, and 10 for everyone else, as a **number**. The last line stores what it gives back in `price`. But older visitors still pay 10. Find out why, and fix it.",
      code: "const visitorAge = 70;\n\nfunction ticketPrice(age) {\n  let amount = 10;\n  if (age >= 65) {\n    let amount = 7;\n  }\n  return amount;\n}\n\nconst price = ticketPrice(visitorAge);\n",
      checks: [
        { name: "someone who is 70 pays 7", holds: { price: 7 } },
        { name: "someone who is 30 pays 10", given: { visitorAge: 30 }, holds: { price: 10 } },
        { name: "someone who is 65 pays 7", given: { visitorAge: 65 }, holds: { price: 7 } },
      ],
      hints: ["How many variables named `amount` does this program create?", "Inside the `if`, change the variable that already exists instead of creating a new one."],
      solution: "const visitorAge = 70;\n\nfunction ticketPrice(age) {\n  let amount = 10;\n  if (age >= 65) {\n    amount = 7;\n  }\n  return amount;\n}\n\nconst price = ticketPrice(visitorAge);\n",
    },
    {
      kind: "write", id: "next-number", title: "The next number",
      text: "In a shop, everyone takes a number. `nextNumber` should give back the next **number** each time it's called. We start at `start`, which is 10, so the first three customers get 11, 12 and 13, and we store those in `first`, `second` and `third`. But right now everyone gets the same number. Fix it.",
      code: "const start = 10;\n\nfunction nextNumber() {\n  let last = start;\n  last = last + 1;\n  return last;\n}\n\nconst first = nextNumber();\nconst second = nextNumber();\nconst third = nextNumber();\n",
      checks: [
        { name: "the customers get 11, 12 and 13", holds: { first: 11, second: 12, third: 13 } },
        { name: "it works from another start", given: { start: 0 }, holds: { first: 1, second: 2, third: 3 } },
      ],
      hints: ["The function has to remember the last number between two calls.", "What's created inside the function starts again in every call. Move that one line."],
      solution: "const start = 10;\nlet last = start;\n\nfunction nextNumber() {\n  last = last + 1;\n  return last;\n}\n\nconst first = nextNumber();\nconst second = nextNumber();\nconst third = nextNumber();\n",
    },
  ],

  test: [
    [
      {
        kind: "predict", id: "ticket-sales", title: "What does it print?", needs: ["F1", "F4"],
        text: "What does this print?",
        code: "let tickets = 8;\n\nfunction sell(amount) {\n  tickets = tickets - amount;\n}\n\nfunction order() {\n  const tickets = 20;\n  return tickets;\n}\n\nsell(2);\norder();\nsell(1);\nconsole.log(tickets);",
        output: ["5"],
        why: "`sell` changes the `tickets` outside, from 8 to 6 and later to 5. `order` creates its own `tickets`, so it doesn't change the other one, and nobody uses what it gives back.",
      },
      {
        kind: "predict", id: "money-box", title: "What does it print?", needs: ["F1", "F4"],
        text: "What does this print?",
        code: "let money = 10;\n\nfunction save(amount) {\n  let money = 0;\n  money = money + amount;\n  return money;\n}\n\nfunction spend(amount) {\n  money = money - amount;\n}\n\nsave(5);\nspend(3);\nconsole.log(money);\nconsole.log(save(2));",
        output: ["7", "2"],
        why: "`save` has its own `money`, which starts at 0 in every call, so the money outside only changes in `spend`: from 10 to 7. The last call gives back its own `money`, which is 2.",
      },
    ],
    [
      {
        kind: "choice", id: "place-for-total", title: "Where would you create it?", needs: ["F4"],
        text: "A function uses a loop to add up an array of numbers, and then returns the total. The program calls it for several arrays. Where would you create the variable `total`, which starts at 0?",
        options: [
          { text: "Outside the function, at the top of the program", why: "The first array works. But `total` never goes back to 0, so the second array is added to the first one." },
          { text: "Inside the function, before the loop", best: true, why: "Every call starts at 0, the loop can change it in every round, and it still exists when you return it." },
          { text: "Inside the loop", why: "Then it starts at 0 again in every round, and it doesn't exist anymore when the loop has ended." },
        ],
      },
      {
        kind: "choice", id: "place-for-rounds", title: "Where would you create it?", needs: ["F4"],
        text: "A game calls the function `playRound` for every round. At the end, the game prints how many rounds were played. Where would you create the variable `rounds`, which starts at 0?",
        options: [
          { text: "Inside `playRound`", why: "Then every call starts at 0 again, and the last line of the program can't use it." },
          { text: "At the end, just before printing it", why: "By then all the rounds are over, so it would always be 0." },
          { text: "Outside `playRound`, before the first round", best: true, why: "It's created once, so it keeps counting from one call to the next. The last line can use it too." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-highest", title: "Find the mistake", needs: ["Q4", "D2", "F1", "F4"],
        text: "`highest` should use a loop to find the highest score in an array, and give back that **number**. The array is never empty. The last line stores what it gives back in `record`. But it doesn't work. Run the program and fix it.",
        code: "const scores = [45, 92, 80];\n\nfunction highest(list) {\n  let best = list[0];\n  for (const score of list) {\n    if (score > best) {\n      let best = score;\n    }\n  }\n  return best;\n}\n\nconst record = highest(scores);\nconsole.log(record);\n",
        checks: [
          { name: "92 is the highest", holds: { record: 92 } },
          { name: "it works when the last score is the highest", given: { scores: [1, 2, 3] }, holds: { record: 3 } },
          { name: "it works when the first score is the highest", given: { scores: [9, 4] }, holds: { record: 9 } },
        ],
        hints: ["Which `best` changes inside the `if`?", "One `let` too many creates a second variable."],
        solution: "const scores = [45, 92, 80];\n\nfunction highest(list) {\n  let best = list[0];\n  for (const score of list) {\n    if (score > best) {\n      best = score;\n    }\n  }\n  return best;\n}\n\nconst record = highest(scores);\nconsole.log(record);\n",
      },
      {
        kind: "write", id: "repair-initials", title: "Find the mistake", needs: ["Q4", "D1", "D2", "F1", "F4"],
        text: "`initials` should use a loop to join the first letter of every name, and give back that **string**. The last line stores what it gives back in `letters`. But it stops with an error. Run the program and fix it.",
        code: "const names = [\"Ana\", \"Ben\", \"Cleo\"];\n\nfunction initials(list) {\n  for (const name of list) {\n    let joined = \"\";\n    joined = joined + name[0];\n  }\n  return joined;\n}\n\nconst letters = initials(names);\nconsole.log(letters);\n",
        checks: [
          { name: "Ana, Ben and Cleo become ABC", holds: { letters: "ABC" } },
          { name: "it works for other names", given: { names: ["Dev", "Sam"] }, holds: { letters: "DS" } },
          { name: "without names, it's an empty string", given: { names: [] }, holds: { letters: "" } },
        ],
        hints: ["Between which curly braces does `joined` exist?", "It has to exist before the first round, and still be there after the last one."],
        solution: "const names = [\"Ana\", \"Ben\", \"Cleo\"];\n\nfunction initials(list) {\n  let joined = \"\";\n  for (const name of list) {\n    joined = joined + name[0];\n  }\n  return joined;\n}\n\nconst letters = initials(names);\nconsole.log(letters);\n",
      },
    ],
    [
      {
        kind: "write", id: "age-of", title: "Look someone up", needs: ["Q4", "D4", "D5", "F1"],
        text: "Write the inside of `ageOf`. Its input `list` is an array of objects with a `name`, which is a string, and an `age`, which is a number. Its input `name` is the string to look for. Use a loop to find that person and give back their age, a **number**. If nobody has that name, give back `null`. The last line stores what your function gives back in `found`.",
        code: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }];\nconst wanted = \"Ben\";\n\nfunction ageOf(list, name) {\n  \n}\n\nconst found = ageOf(people, wanted);\n",
        checks: [
          { name: "Ben is 40", holds: { found: 40 } },
          { name: "Ana is 14", given: { wanted: "Ana" }, holds: { found: 14 } },
          { name: "there is no Cleo", given: { wanted: "Cleo" }, holds: { found: null } },
        ],
        hints: ["Go through the array, and compare the name of each person with `name`.", "As soon as you find the person, you can return their age. That ends the function, and the loop with it.", "When do you know that nobody has that name? Only after the loop."],
        solution: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }];\nconst wanted = \"Ben\";\n\nfunction ageOf(list, name) {\n  for (const person of list) {\n    if (person.name === name) {\n      return person.age;\n    }\n  }\n  return null;\n}\n\nconst found = ageOf(people, wanted);\n",
      },
      {
        kind: "write", id: "price-of", title: "Look up a price", needs: ["Q4", "D4", "D5", "F1"],
        text: "Write the inside of `priceOf`. Its input `list` is an array of objects with a `name`, which is a string, and a `price`, which is a number. Its input `name` is the string to look for. Use a loop to find that product and give back its price, a **number**. If there's no product with that name, give back `null`. The last line stores what your function gives back in `found`.",
        code: "const products = [{ name: \"bread\", price: 3 }, { name: \"water\", price: 0 }];\nconst wanted = \"bread\";\n\nfunction priceOf(list, name) {\n  \n}\n\nconst found = priceOf(products, wanted);\n",
        checks: [
          { name: "bread costs 3", holds: { found: 3 } },
          { name: "water is free, so it costs 0", given: { wanted: "water" }, holds: { found: 0 } },
          { name: "there is no cheese", given: { wanted: "cheese" }, holds: { found: null } },
        ],
        hints: ["Go through the array, and compare the name of each product with `name`.", "As soon as you find the product, you can return its price. That ends the function, and the loop with it.", "When do you know that there's no such product? Only after the loop."],
        solution: "const products = [{ name: \"bread\", price: 3 }, { name: \"water\", price: 0 }];\nconst wanted = \"bread\";\n\nfunction priceOf(list, name) {\n  for (const product of list) {\n    if (product.name === name) {\n      return product.price;\n    }\n  }\n  return null;\n}\n\nconst found = priceOf(products, wanted);\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
