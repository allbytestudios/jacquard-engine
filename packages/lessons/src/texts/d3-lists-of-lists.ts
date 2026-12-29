// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const listsOfLists: Lesson = {
  id: "D3",
  title: "Lists of lists",
  goal: "Store things with rows and columns, like a game board, and get any value from them.",

  explain: [
    { kind: "text", text: "A chessboard, a movie theater and a timetable all have **rows and columns**. A normal list only goes in one direction. But a list can contain any kind of value, and that includes other lists. So we can make a list where every value is a whole row." },
    { kind: "text", text: "Here's a small board with 2 rows and 3 columns. The first `console.log` prints one row. What does the second one print?" },
    {
      kind: "code", code: "const board = [\n  [\"a\", \"b\", \"c\"],\n  [\"d\", \"e\", \"f\"],\n];\n\nconsole.log(board[1]);\nconsole.log(board.length);",
      then: [{ kind: "text", text: "`board` contains 2 values, and each of them is a list. So its length is 2, which is the number of **rows**, not the number of letters." }],
    },
    { kind: "text", text: "`board[1]` is a list, so you can add another pair of square brackets to get a value from it. The first number picks the row, and the second picks the place in that row." },
    {
      kind: "code", code: "console.log(board[1][2]);\nconsole.log(board[0][1]);",
      then: [{ kind: "text", text: "Read it from left to right. `board[1]` is the second row, and `[2]` is the third value in that row, because both start at 0. You could also put the columns first, but nearly everyone uses **row first, then column**." }],
    },
    { kind: "text", text: "You can change a value the same way. `board[0].length` tells you how many columns there are." },
    {
      kind: "code", code: "board[0][0] = \"X\";\n\nconsole.log(board);\nconsole.log(board[0].length);",
      then: [{ kind: "text", text: "Only that one place changed. The other row is still the same." }],
    },
    { kind: "text", text: "To visit every place on the board, you need a loop **inside** a loop. The outer loop goes through the rows, and the inner loop goes through the values in that row. In what order do you think these are printed?" },
    {
      kind: "code", code: "const seats = [\n  [1, 2],\n  [3, 4],\n];\n\nfor (const row of seats) {\n  for (const seat of row) {\n    console.log(seat);\n  }\n  console.log(\"end of row\");\n}",
      then: [{ kind: "text", text: "In each round of the outer loop, the inner loop runs from start to finish. `end of row` is only in the outer loop, so it's printed once for each row.\n\nIf you need the positions too, use counting loops instead. It helps to call the counters `row` and `column`, because those names are easier to follow than `i` and `j`." }],
    },
  ],

  examples: [
    {
      kind: "predict", id: "row-and-column", title: "Row and column",
      text: "What does this print?",
      code: "const grid = [\n  [5, 6],\n  [7, 8],\n  [9, 10],\n];\n\nconsole.log(grid[2][0]);\nconsole.log(grid[0][1]);\nconsole.log(grid.length);",
      output: ["9", "6", "3"],
      why: "`grid[2]` is the third row, and its first value is 9. There are 3 rows, so the length is 3.",
      change: {
        text: "Make it print `8`, `7` and `3` by changing only the positions.",
        output: ["8", "7", "3"], uses: ["list"],
        solution: "const grid = [\n  [5, 6],\n  [7, 8],\n  [9, 10],\n];\n\nconsole.log(grid[1][1]);\nconsole.log(grid[1][0]);\nconsole.log(grid.length);",
      },
    },
    {
      kind: "predict", id: "change-a-place", title: "Changing one place",
      text: "Read the program line by line. What's on the board at the end?",
      code: "const board = [\n  [\"-\", \"-\"],\n  [\"-\", \"-\"],\n];\nboard[1][0] = \"X\";\nboard[0][1] = \"O\";\n\nconsole.log(board[0]);\nconsole.log(board[1]);",
      output: ["[\"-\", \"O\"]", "[\"X\", \"-\"]"],
      why: "`board[1][0]` is the first place in the second row. `board[0][1]` is the second place in the first row.",
      change: {
        text: "Make it print `[\"X\", \"-\"]` and `[\"-\", \"O\"]`.",
        output: ["[\"X\", \"-\"]", "[\"-\", \"O\"]"], uses: ["list"],
        solution: "const board = [\n  [\"-\", \"-\"],\n  [\"-\", \"-\"],\n];\nboard[0][0] = \"X\";\nboard[1][1] = \"O\";\n\nconsole.log(board[0]);\nconsole.log(board[1]);",
      },
    },
    {
      kind: "predict", id: "loop-in-loop", title: "A loop inside a loop",
      text: "What does this print?",
      code: "const rows = [\n  [1, 2],\n  [10],\n  [3, 4],\n];\nlet total = 0;\n\nfor (const row of rows) {\n  total = total + row[0];\n  for (const value of row) {\n    total = total + value;\n  }\n}\nconsole.log(total);",
      output: ["34"],
      why: "The inner loop adds up all the values: 1, 2, 10, 3 and 4 make 20. The outer loop also adds the first value of each row one more time: 1, 10 and 3 make 14.",
      change: {
        text: "Make it print `20` with the same rows. You still need to use an array and a loop.",
        output: ["20"], uses: ["list", "loop"],
        solution: "const rows = [\n  [1, 2],\n  [10],\n  [3, 4],\n];\nlet total = 0;\n\nfor (const row of rows) {\n  for (const value of row) {\n    total = total + value;\n  }\n}\nconsole.log(total);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "corner", title: "The corner",
      text: "`board` is an array of rows, and each row is an array of strings. All the rows have the same length. Create a variable named `corner` with the value in the last place of the last row. It should be a **string**, and your code should work for a board of any size.",
      code: "const board = [[\"a\", \"b\"], [\"c\", \"d\"]];\n\n",
      checks: [
        { name: "the corner is d", holds: { corner: "d" } },
        { name: "it works for one row", given: { board: [["x", "y", "z"]] }, holds: { corner: "z" } },
        { name: "it works for three rows", given: { board: [["a"], ["b"], ["c"]] }, holds: { corner: "c" } },
      ],
      hints: ["Start by getting the last row, which is at `board.length - 1`.", "Store that row in a variable. It's a normal list, so you already know how to get its last value."],
      solution: "const board = [[\"a\", \"b\"], [\"c\", \"d\"]];\n\nconst lastRow = board[board.length - 1];\nconst corner = lastRow[lastRow.length - 1];\n",
    },
    {
      kind: "write", id: "count-crosses", title: "Count the crosses",
      text: "`board` is an array of rows, and each row is an array of strings. Count how many places have an `X`, and store that **number** in `crosses`.\n\nWe've already created `crosses` and written both loops for you. Write what happens inside the inner loop.",
      code: "const board = [[\"X\", \"O\"], [\"-\", \"X\"]];\nlet crosses = 0;\n\nfor (const row of board) {\n  for (const place of row) {\n\n  }\n}\n",
      checks: [
        { name: "there are 2", holds: { crosses: 2 } },
        { name: "it works for another board", given: { board: [["X", "X", "X"], ["O", "X", "O"]] }, holds: { crosses: 4 } },
        { name: "there may be none", given: { board: [["-", "-"]] }, holds: { crosses: 0 } },
      ],
      hints: ["`place` is one value on the board, like `X`.", "Only add 1 `if (place === \"X\")`."],
      solution: "const board = [[\"X\", \"O\"], [\"-\", \"X\"]];\nlet crosses = 0;\n\nfor (const row of board) {\n  for (const place of row) {\n    if (place === \"X\") {\n      crosses = crosses + 1;\n    }\n  }\n}\n",
    },
    {
      kind: "write", id: "row-totals", title: "A total for each row",
      text: "`weeks` is an array of weeks, and each week is an array of numbers that says how much someone spent each day. We've already created `totals` for you, as an empty array. Use a loop inside a loop to add up each week, and add the results to `totals` in the same order, so that it becomes an array of **numbers**.",
      code: "const weeks = [[4, 6], [1, 2, 3]];\nconst totals = [];\n\n",
      checks: [
        { name: "the totals are 10 and 6", holds: { totals: [10, 6] } },
        { name: "it works for other weeks", given: { weeks: [[5], [0, 0], [2, 9]] }, holds: { totals: [5, 0, 11] } },
      ],
      hints: ["The outer loop goes through the weeks. Each week needs its own total that starts at 0.", "Write `let total = 0;` inside the outer loop, before the inner loop.", "After the inner loop, use `push` to add the total to the list."],
      solution: "const weeks = [[4, 6], [1, 2, 3]];\nconst totals = [];\n\nfor (const week of weeks) {\n  let total = 0;\n  for (const amount of week) {\n    total = total + amount;\n  }\n  totals.push(total);\n}\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "free-seats", title: "Sold out", needs: ["Q3", "Q4", "D3"],
        text: "`rows` is an array of rows in a movie theater, and each row is an array of strings that are either `free` or `taken`. Count how many rows have no free seats, and store that **number** in `fullRows`. You'll need a loop inside a loop.\n\nWe've already created `fullRows` and written the outer loop for you. Write what happens inside it.",
        code: "const rows = [[\"taken\", \"taken\"], [\"free\", \"taken\"]];\nlet fullRows = 0;\n\nfor (const row of rows) {\n  let free = 0;\n  // How many free seats does this row have?\n}\n",
        checks: [
          { name: "one row is full", holds: { fullRows: 1 } },
          { name: "it works when every row is full", given: { rows: [["taken"], ["taken"], ["taken"]] }, holds: { fullRows: 3 } },
          { name: "it works when no row is full", given: { rows: [["free", "free"], ["taken", "free"]] }, holds: { fullRows: 0 } },
        ],
        hints: ["Use a second loop to go through the seats in the row and count the free ones.", "After the inner loop, check whether `free` is still 0."],
        solution: "const rows = [[\"taken\", \"taken\"], [\"free\", \"taken\"]];\nlet fullRows = 0;\n\nfor (const row of rows) {\n  let free = 0;\n  for (const seat of row) {\n    if (seat === \"free\") {\n      free = free + 1;\n    }\n  }\n  if (free === 0) {\n    fullRows = fullRows + 1;\n  }\n}\n",
      },
      {
        kind: "write", id: "good-weeks", title: "Good weeks", needs: ["Q3", "Q4", "D3"],
        text: "`weeks` is an array of weeks, and each week is an array of numbers that says how many kilometers someone ran each day. In a good week, they run 10 kilometers or more. Count the good weeks, and store that **number** in `goodWeeks`. You'll need a loop inside a loop.\n\nWe've already created `goodWeeks` and written the outer loop for you. Write what happens inside it.",
        code: "const weeks = [[5, 5], [2, 3, 1]];\nlet goodWeeks = 0;\n\nfor (const week of weeks) {\n  let distance = 0;\n  // How far did they run in this week?\n}\n",
        checks: [
          { name: "one week is good", holds: { goodWeeks: 1 } },
          { name: "it works when every week is good", given: { weeks: [[12], [4, 4, 4]] }, holds: { goodWeeks: 2 } },
          { name: "it works when no week is good", given: { weeks: [[9], [], [1, 1]] }, holds: { goodWeeks: 0 } },
        ],
        hints: ["Use a second loop to go through the days of the week and add them up.", "After the inner loop, check whether `distance` is 10 or more."],
        solution: "const weeks = [[5, 5], [2, 3, 1]];\nlet goodWeeks = 0;\n\nfor (const week of weeks) {\n  let distance = 0;\n  for (const day of week) {\n    distance = distance + day;\n  }\n  if (distance >= 10) {\n    goodWeeks = goodWeeks + 1;\n  }\n}\n",
      },
    ],
    [
      {
        kind: "predict", id: "follow-grid", title: "What does it print?", needs: ["D2", "D3"],
        text: "Read the program line by line. What will it print?",
        code: "const grid = [\n  [1, 2],\n  [3, 4],\n];\ngrid.push([5, 6]);\ngrid[0][1] = grid[2][0];\n\nconsole.log(grid[0]);\nconsole.log(grid.length);",
        output: ["[1, 5]", "3"],
        why: "`push` adds a third row. Then the first value of that row, 5, goes into the second place of the first row.",
      },
      {
        kind: "predict", id: "follow-teams", title: "What does it print?", needs: ["D2", "D3"],
        text: "Read the program line by line. What will it print?",
        code: "const teams = [\n  [\"Ana\"],\n  [\"Ben\", \"Cleo\"],\n];\nteams[0].push(\"Dev\");\nteams[1][0] = teams[0][0];\n\nconsole.log(teams[1]);\nconsole.log(teams.length);",
        output: ["[\"Ana\", \"Cleo\"]", "2"],
        why: "`teams[0].push` adds Dev to the first team, so there are still 2 teams. Then Ana takes the first place on the second team.",
      },
    ],
    [
      {
        kind: "write", id: "short-names", title: "Say it louder", needs: ["D1", "D2"],
        text: "`names` is an array of strings. We've already created `loud` for you, as an empty array. Use a loop to add every name to it in capitals, in the same order, so that `loud` becomes an array of **strings**.",
        code: "const names = [\"Ana\", \"Ben\"];\nconst loud = [];\n\n",
        checks: [
          { name: "the names are in capitals", holds: { loud: ["ANA", "BEN"] } },
          { name: "it works for other names", given: { names: ["cleo"] }, holds: { loud: ["CLEO"] } },
          { name: "an empty list stays empty", given: { names: [] }, holds: { loud: [] } },
        ],
        hints: ["You only need one loop, because this is a normal list.", "`toUpperCase()` gives you a new string. Use `push` to add that one to the list."],
        solution: "const names = [\"Ana\", \"Ben\"];\nconst loud = [];\n\nfor (const name of names) {\n  loud.push(name.toUpperCase());\n}\n",
      },
      {
        kind: "write", id: "first-letters", title: "First letters", needs: ["D1", "D2"],
        text: "`words` is an array of strings, and none of them are empty. Use a loop to put the first letters of all the words together, and store the result, a **string**, in `short`. We've already created `short` for you, as an empty string.",
        code: "const words = [\"see\", \"you\", \"later\"];\nlet short = \"\";\n\n",
        checks: [
          { name: "it is syl", holds: { short: "syl" } },
          { name: "it works for other words", given: { words: ["by", "the", "way"] }, holds: { short: "btw" } },
          { name: "it stays empty when there are no words", given: { words: [] }, holds: { short: "" } },
        ],
        hints: ["You only need one loop, because this is a normal list.", "The first letter of a word is `word[0]`."],
        solution: "const words = [\"see\", \"you\", \"later\"];\nlet short = \"\";\n\nfor (const word of words) {\n  short = short + word[0];\n}\n",
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
