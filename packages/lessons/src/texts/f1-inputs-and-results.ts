// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const inputsAndResults: Lesson = {
  id: "F1",
  title: "Inputs and results",
  goal: "Write your own function that takes values in and gives a result back.",

  explain: [
    { kind: "text", text: "You've been using functions for a while, like `console.log(...)` and `word.includes(...)`. A **function** is a piece of code with a name, and it does its job whenever you use that name. Now you'll write your own. What does this print?" },
    {
      kind: "code", code: "function double(value) {\n  return value * 2;\n}\n\nconsole.log(double(5));\nconsole.log(double(40));",
      then: [{ kind: "text", text: "The first line gives the function its name, `double`, and says that it needs one input, which we call `value`. An input like that is called a **parameter**. It's a variable that gets its value when you use the function, so it's 5 the first time and 40 the second time.\n\n`return` gives the result back to the place where you used the function. So `double(5)` becomes 10, and that's what gets printed." }],
    },
    { kind: "text", text: "Using a function is known as **calling** it. The lines inside don't run when you create the function, but only when you call it. In which order does this print its lines?" },
    {
      kind: "code", code: "function greet(name) {\n  console.log(`Hello ${name}`);\n}\n\nconsole.log(\"start\");\ngreet(\"Ana\");\ngreet(\"Ben\");",
      then: [{ kind: "text", text: "`start` comes first, even though the function is written above it. After that we call `greet` twice, and each call runs the line inside with a different name." }],
    },
    { kind: "text", text: "A function can have several inputs, with commas between them. The result is a value like any other, so you can store it in a variable and use it later." },
    {
      kind: "code", code: "function cost(amount, price) {\n  return amount * price;\n}\n\nconst apples = cost(3, 2);\nconst pears = cost(2, 5);\nconsole.log(apples + pears);",
      then: [{ kind: "text", text: "The order decides which value goes where. In `cost(3, 2)`, `amount` is 3 because it comes first, and `price` is 2. That makes 6 for the apples and 10 for the pears, which is 16 together." }],
    },
    { kind: "text", text: "`return` does one more thing: it ends the function right away, so the lines after it don't run. What do these two people pay?" },
    {
      kind: "code", code: "function ticket(age) {\n  if (age < 12) {\n    return 5;\n  }\n  return 9;\n}\n\nconsole.log(ticket(8));\nconsole.log(ticket(30));",
      then: [{ kind: "text", text: "For someone who is 8, the function gives back 5 and stops there. It only reaches `return 9` when the condition is false, and that's why we don't need an `else`." }],
    },
    { kind: "text", text: "Printing a value isn't the same as giving it back, although the two are easy to mix up. This function prints its answer, but it doesn't have a `return`. What do you think is in `sum`?" },
    {
      kind: "code", code: "function add(a, b) {\n  console.log(a + b);\n}\n\nconst sum = add(2, 3);\nconsole.log(sum);",
      then: [{ kind: "text", text: "The function prints 5, but `sum` is `undefined`. A function without a `return` gives you `undefined`, because there's no result to give back. The 5 is on the screen, but the program can't do anything with it anymore." }],
    },
    { kind: "text", text: "**Should you return a value or print it?** Usually, return it. Then whoever calls the function can print it, store it, compare it or calculate with it. Only print inside a function when showing something is its whole job, like `greet`." },
  ],

  examples: [
    {
      kind: "predict", id: "result-as-input", title: "A result as an input",
      text: "What does this print?",
      code: "function addTen(points) {\n  return points + 10;\n}\n\nconst first = addTen(5);\nconsole.log(first);\nconsole.log(addTen(first));",
      output: ["15", "25"],
      why: "The first call gives back 15, and we store that in `first`. The second call starts from 15, so it gives back 25.",
      change: {
        text: "Make it print `25` and `45`. One small change inside the function is enough.",
        output: ["25", "45"], uses: [],
        solution: "function addTen(points) {\n  return points + 20;\n}\n\nconst first = addTen(5);\nconsole.log(first);\nconsole.log(addTen(first));",
      },
    },
    {
      kind: "predict", id: "which-return", title: "Which return?",
      text: "What does this print?",
      code: "function size(boxes) {\n  if (boxes > 10) {\n    return \"big\";\n  }\n  return \"small\";\n}\n\nconsole.log(size(10));\nconsole.log(size(11));",
      output: ["small", "big"],
      why: "10 isn't greater than 10, so the first call goes on to the last line and gives back `\"small\"`. The second call gives back `\"big\"` and stops there.",
      change: {
        text: "Make it print `big` twice by changing the function, and leave the last two lines as they are.",
        output: ["big", "big"], uses: [],
        solution: "function size(boxes) {\n  if (boxes >= 10) {\n    return \"big\";\n  }\n  return \"small\";\n}\n\nconsole.log(size(10));\nconsole.log(size(11));",
      },
    },
    {
      kind: "predict", id: "print-and-return", title: "Printing and returning",
      text: "This function does both. What does the program print?",
      code: "function half(value) {\n  console.log(\"halving\");\n  return value / 2;\n}\n\nconst result = half(12);\nconsole.log(\"done\");\nconsole.log(result);",
      output: ["halving", "done", "6"],
      why: "The call prints `halving` and gives back 6. We store the 6 in `result`, and it only gets printed on the last line.",
      change: {
        text: "Make it print `halving`, `halving`, `done` and `3`. You don't have to change the function, only how it's used.",
        output: ["halving", "halving", "done", "3"], uses: [],
        solution: "function half(value) {\n  console.log(\"halving\");\n  return value / 2;\n}\n\nconst result = half(half(12));\nconsole.log(\"done\");\nconsole.log(result);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "to-fahrenheit", title: "Celsius to Fahrenheit",
      text: "Write the line inside `toFahrenheit`. Its input `celsius` is a number, and it should give back the same temperature in Fahrenheit, also as a **number**. To get it, multiply by 1.8 and then add 32, so 10 becomes 50. The last line already calls your function and stores what it gives back in `result`.",
      code: "const today = 10;\n\nfunction toFahrenheit(celsius) {\n  \n}\n\nconst result = toFahrenheit(today);\n",
      checks: [
        { name: "10 degrees becomes 50", holds: { result: 50 } },
        { name: "20 degrees becomes 68", given: { today: 20 }, holds: { result: 68 } },
        { name: "0 degrees becomes 32", given: { today: 0 }, holds: { result: 32 } },
      ],
      hints: ["The function has to give its answer back, so the line starts with `return`.", "Calculate with the input: `celsius * 1.8 + 32`."],
      solution: "const today = 10;\n\nfunction toFahrenheit(celsius) {\n  return celsius * 1.8 + 32;\n}\n\nconst result = toFahrenheit(today);\n",
    },
    {
      kind: "write", id: "larger", title: "The larger number",
      text: "Write the inside of `larger`. Its inputs `a` and `b` are numbers, and it should give back the larger of the two, as a **number**. If they're the same, it doesn't matter which one you give back. The last line stores what your function gives back in `result`.",
      code: "const left = 4;\nconst right = 9;\n\nfunction larger(a, b) {\n  \n}\n\nconst result = larger(left, right);\n",
      checks: [
        { name: "9 is larger than 4", holds: { result: 9 } },
        { name: "it works when the first number is larger", given: { left: 12 }, holds: { result: 12 } },
        { name: "it works when they're the same", given: { left: 5, right: 5 }, holds: { result: 5 } },
      ],
      hints: ["Compare the two inputs with an `if`.", "Return `a` inside the `if`. After it, you only get there when `a` isn't larger, so return `b`."],
      solution: "const left = 4;\nconst right = 9;\n\nfunction larger(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}\n\nconst result = larger(left, right);\n",
    },
    {
      kind: "write", id: "welcome", title: "A whole function",
      text: "This time, write the whole function yourself. Call it `welcome`. It has one input, a string with someone's name, and it should give back a **string** like `Welcome, Ana!`. The last line already calls it and stores what it gives back in `line`.",
      code: "const visitor = \"Ana\";\n\n\nconst line = welcome(visitor);\n",
      checks: [
        { name: "Ana gets a welcome", holds: { line: "Welcome, Ana!" } },
        { name: "it works for Ben", given: { visitor: "Ben" }, holds: { line: "Welcome, Ben!" } },
      ],
      hints: ["Start with `function welcome(name) {` and end with `}`.", "Inside, give back a template: a string between backticks, with `${name}` in it."],
      solution: "const visitor = \"Ana\";\n\nfunction welcome(name) {\n  return `Welcome, ${name}!`;\n}\n\nconst line = welcome(visitor);\n",
    },
    {
      kind: "write", id: "count-above", title: "One function, used twice",
      text: "Write the inside of `countAbove`. Its input `list` is an array of numbers and `limit` is a number. Use a loop to count the numbers in the array that are greater than the limit, and give back that **number**. We call your function twice, and store what it gives back in `good` and `great`.",
      code: "const scores = [45, 80, 60, 92];\n\nfunction countAbove(list, limit) {\n  \n}\n\nconst good = countAbove(scores, 50);\nconst great = countAbove(scores, 90);\n",
      checks: [
        { name: "3 scores are above 50, and 1 is above 90", holds: { good: 3, great: 1 } },
        { name: "a score of exactly 50 or 90 doesn't count", given: { scores: [50, 90, 91] }, holds: { good: 2, great: 1 } },
        { name: "it works for an empty array", given: { scores: [] }, holds: { good: 0, great: 0 } },
      ],
      hints: ["Create a variable for the count inside the function, before the loop.", "Go through the array with `for (const score of list)`, and compare each score with `limit`.", "Return the count after the loop has ended, so below its `}`."],
      solution: "const scores = [45, 80, 60, 92];\n\nfunction countAbove(list, limit) {\n  let count = 0;\n  for (const score of list) {\n    if (score > limit) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\n\nconst good = countAbove(scores, 50);\nconst great = countAbove(scores, 90);\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "museum-price", title: "At the museum", needs: ["Q3", "F1"],
        text: "Write the inside of `entryPrice`. Its input `age` is a number, and it should give back a price, also a **number**. The price is 5 for anyone younger than 12, 7 for anyone who is 65 or older, and 10 for everyone else. The last line stores what your function gives back in `price`.",
        code: "const visitorAge = 30;\n\nfunction entryPrice(age) {\n  \n}\n\nconst price = entryPrice(visitorAge);\n",
        checks: [
          { name: "someone who is 30 pays 10", holds: { price: 10 } },
          { name: "someone who is 11 pays 5", given: { visitorAge: 11 }, holds: { price: 5 } },
          { name: "someone who is 12 pays 10", given: { visitorAge: 12 }, holds: { price: 10 } },
          { name: "someone who is 65 pays 7", given: { visitorAge: 65 }, holds: { price: 7 } },
        ],
        hints: ["There are three possible prices, so you need three lines with `return`.", "Start with `if (age < 12)`, then `if (age >= 65)`."],
        solution: "const visitorAge = 30;\n\nfunction entryPrice(age) {\n  if (age < 12) {\n    return 5;\n  }\n  if (age >= 65) {\n    return 7;\n  }\n  return 10;\n}\n\nconst price = entryPrice(visitorAge);\n",
      },
      {
        kind: "write", id: "shipping-cost", title: "Sending a parcel", needs: ["Q3", "F1"],
        text: "Write the inside of `shippingCost`. Its input `weight` is a number of kilos, and it should give back a price, also a **number**. The price is 4 for a parcel of up to 2 kilos, 9 for a heavier one of up to 10 kilos, and 15 for anything heavier than that. The last line stores what your function gives back in `cost`.",
        code: "const parcel = 5;\n\nfunction shippingCost(weight) {\n  \n}\n\nconst cost = shippingCost(parcel);\n",
        checks: [
          { name: "5 kilos costs 9", holds: { cost: 9 } },
          { name: "exactly 2 kilos costs 4", given: { parcel: 2 }, holds: { cost: 4 } },
          { name: "exactly 10 kilos costs 9", given: { parcel: 10 }, holds: { cost: 9 } },
          { name: "11 kilos costs 15", given: { parcel: 11 }, holds: { cost: 15 } },
        ],
        hints: ["There are three possible prices, so you need three lines with `return`.", "Start with `if (weight <= 2)`. If that's false, the next question is whether the weight is at most 10."],
        solution: "const parcel = 5;\n\nfunction shippingCost(weight) {\n  if (weight <= 2) {\n    return 4;\n  }\n  if (weight <= 10) {\n    return 9;\n  }\n  return 15;\n}\n\nconst cost = shippingCost(parcel);\n",
      },
    ],
    [
      {
        kind: "choice", id: "average-design", title: "What should it do?", needs: ["F1"],
        text: "A program needs the average of an array of scores in two places. In one it shows the average on the screen, and in the other it compares it with last week's average. What should the function `average` do with its answer?",
        options: [
          { text: "Print it", why: "That works for showing it, but the function gives back `undefined`, so there's nothing to compare with last week." },
          { text: "Return it", best: true, why: "Now the program can do both. One place prints the result, and the other compares it." },
          { text: "Print it and return it", why: "Both places get their number, but now the average also shows up on the screen every time the program only wanted to compare it." },
        ],
      },
      {
        kind: "choice", id: "password-design", title: "What should it do?", needs: ["F1"],
        text: "Two pages of a website check whether a password is long enough. Each page shows its own message when it isn't. What should the function `isLongEnough` do with its answer?",
        options: [
          { text: "Print a message", why: "Then both pages would show the same message, and neither page can find out what the answer was." },
          { text: "Return a string, `\"yes\"` or `\"too short\"`", why: "This can work, but each page has to compare with exactly the right string. One spelling mistake and the check never works, without any error." },
          { text: "Return `true` or `false`", best: true, why: "It's a yes-or-no question, so each page can write `if (isLongEnough(password))` and show the message it wants." },
        ],
      },
    ],
    [
      {
        kind: "write", id: "repair-sum", title: "Find the mistake", needs: ["Q4", "D2", "F1"],
        text: "`sum` should use a loop to add up all the numbers in an array and give back the total, a **number**. The last line stores what it gives back in `total`. But the total is wrong. Run the program and fix it.",
        code: "const prices = [4, 10, 6];\n\nfunction sum(list) {\n  let result = 0;\n  for (const price of list) {\n    result = result + price;\n    return result;\n  }\n}\n\nconst total = sum(prices);\nconsole.log(total);\n",
        checks: [
          { name: "4, 10 and 6 add up to 20", holds: { total: 20 } },
          { name: "it works for a longer array", given: { prices: [1, 2, 3, 4] }, holds: { total: 10 } },
          { name: "an empty array adds up to 0", given: { prices: [] }, holds: { total: 0 } },
        ],
        hints: ["How many rounds does the loop get to do?", "`return` ends the function right away, also in the middle of a loop. When do you want it to end?"],
        solution: "const prices = [4, 10, 6];\n\nfunction sum(list) {\n  let result = 0;\n  for (const price of list) {\n    result = result + price;\n  }\n  return result;\n}\n\nconst total = sum(prices);\nconsole.log(total);\n",
      },
      {
        kind: "write", id: "repair-long-words", title: "Find the mistake", needs: ["Q4", "D1", "D2", "F1"],
        text: "`countLong` should use a loop to count the words with more than 4 letters, and give back that **number**. The last line stores what it gives back in `long`. But the count is wrong. Run the program and fix it.",
        code: "const words = [\"cloud\", \"sun\", \"storm\"];\n\nfunction countLong(list) {\n  let count = 0;\n  for (const word of list) {\n    if (word.length > 4) {\n      count = count + 1;\n      return count;\n    }\n  }\n}\n\nconst long = countLong(words);\nconsole.log(long);\n",
        checks: [
          { name: "cloud and storm are long", holds: { long: 2 } },
          { name: "it works for other words", given: { words: ["window", "chair", "table", "bed"] }, holds: { long: 3 } },
          { name: "it gives back 0 when every word is short", given: { words: ["sun", "sky"] }, holds: { long: 0 } },
        ],
        hints: ["What happens after the first long word?", "`return` ends the function right away, also in the middle of a loop. When do you want it to end?"],
        solution: "const words = [\"cloud\", \"sun\", \"storm\"];\n\nfunction countLong(list) {\n  let count = 0;\n  for (const word of list) {\n    if (word.length > 4) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\n\nconst long = countLong(words);\nconsole.log(long);\n",
      },
    ],
    [
      {
        kind: "write", id: "cheapest-book", title: "The cheapest book", needs: ["Q4", "D2", "D4"],
        text: "`books` is an array of objects with a `title`, which is a string, and a `price`, which is a number. Use a loop to find the book with the lowest price, and store its title, a **string**, in a variable named `cheapest`. There is always at least one book, and no two books have the same price.",
        code: "const books = [{ title: \"Dune\", price: 12 }, { title: \"Emma\", price: 8 }, { title: \"Momo\", price: 9 }];\n\n",
        checks: [
          { name: "Emma is the cheapest", holds: { cheapest: "Emma" } },
          { name: "it works when the first book is the cheapest", given: { books: [{ title: "Heidi", price: 3 }, { title: "Dune", price: 12 }] }, holds: { cheapest: "Heidi" } },
          { name: "it works when the last book is the cheapest", given: { books: [{ title: "Dune", price: 250 }, { title: "Emma", price: 140 }] }, holds: { cheapest: "Emma" } },
        ],
        hints: ["Before the loop, start with the first book: `let best = books[0];`", "In each round, compare the price of the book with `best.price`.", "After the loop, `best.title` is the string you need."],
        solution: "const books = [{ title: \"Dune\", price: 12 }, { title: \"Emma\", price: 8 }, { title: \"Momo\", price: 9 }];\n\nlet best = books[0];\nfor (const book of books) {\n  if (book.price < best.price) {\n    best = book;\n  }\n}\nconst cheapest = best.title;\n",
      },
      {
        kind: "write", id: "oldest-person", title: "The oldest person", needs: ["Q4", "D2", "D4"],
        text: "`people` is an array of objects with a `name`, which is a string, and an `age`, which is a number. Use a loop to find the oldest person, and store their name, a **string**, in a variable named `oldest`. There is always at least one person, and no two people have the same age.",
        code: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }, { name: \"Cleo\", age: 31 }];\n\n",
        checks: [
          { name: "Ben is the oldest", holds: { oldest: "Ben" } },
          { name: "it works when the first person is the oldest", given: { people: [{ name: "Dev", age: 70 }, { name: "Ana", age: 14 }] }, holds: { oldest: "Dev" } },
          { name: "it works when the last person is the oldest", given: { people: [{ name: "Ana", age: 1 }, { name: "Cleo", age: 2 }] }, holds: { oldest: "Cleo" } },
        ],
        hints: ["Before the loop, start with the first person: `let best = people[0];`", "In each round, compare the age of the person with `best.age`.", "After the loop, `best.name` is the string you need."],
        solution: "const people = [{ name: \"Ana\", age: 14 }, { name: \"Ben\", age: 40 }, { name: \"Cleo\", age: 31 }];\n\nlet best = people[0];\nfor (const person of people) {\n  if (person.age > best.age) {\n    best = person;\n  }\n}\nconst oldest = best.name;\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
