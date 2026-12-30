// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Block, Lesson } from "../lesson";

/** Only in the new version of the lesson, after its first program. It becomes part of the lesson when that is released. */
export const whatCompilingMeans: Block = {
  kind: "text",
  text: "**What the red line means.** Before your program runs, the editor checks all of it, as a **compiler** does. A compiler translates code into something a computer can run, and it refuses code that breaks the rules. Programmers then say that the code \"doesn't compile\". So a red squiggly line always means the same thing here: this program won't run until you fix it.\n\nSome languages are compiled, others are **interpreted**, which means they're read and carried out as the program runs, and JavaScript is a bit of both. We'll discuss that in detail later in the course.",
};

export const mistakes: Lesson = {
  id: "E2",
  title: "Mistakes and errors",
  goal: "Recognize the three kinds of mistakes, and know where to look for each one.",

  explain: [
    { kind: "text", text: "Every programmer makes mistakes, all day long. What you learn over time is how to find them quickly. There are three kinds." },
    { kind: "text", text: "**1. JavaScript can't read the code.** This is called a **syntax error**. The editor marks it with a red squiggly line before you even run the program.\n\nHover over the red line to see what's wrong. Fix the program, watch the red line disappear, and then run it." },
    {
      kind: "code", code: "console.log(\"Hello);", repaired: "console.log(\"Hello\");",
      then: [{ kind: "text", text: "Quotes and brackets come in pairs. The editor helps you with this: when you type a `(` or a `\"`, it adds the second one for you." }],
    },
    { kind: "text", text: "The red line shows where JavaScript got stuck, but the actual mistake may be **just above it**. Here, the `{` on line 1 is never closed. Add a `}` on line 3, which is empty, and run the program." },
    {
      kind: "code", code: "if (3 > 2) {\n  console.log(\"yes\");\n\nconsole.log(\"done\");", repaired: "if (3 > 2) {\n  console.log(\"yes\");\n}\nconsole.log(\"done\");",
      then: [{ kind: "text", text: "Line 2 starts with two spaces. JavaScript doesn't need them, but they help people see that the line belongs inside the `{ }`. Press Tab to move a line to the right, and Shift+Tab to move it back. You'll learn what `if` does soon." }],
    },
    { kind: "text", text: "**2. The program stops while it's running.** This time there's no red line at first, because JavaScript can read the code. Run it and see what happens. The message tells you which line it stopped on, and below that we explain it in plain words. Then fix the program." },
    {
      kind: "code", code: "const total = 12;\n\nconsole.log(Total);", repaired: "const total = 12;\n\nconsole.log(total);",
      then: [{ kind: "text", text: "**Capitals matter:** `total` and `Total` are two different names. When you see this kind of error, check whether you spelled the name the same way everywhere." }],
    },
    { kind: "text", text: "**3. The program runs, but the answer is wrong.** Three tickets at 5 each should cost 15. Run this and see what you get." },
    {
      kind: "code", code: "const tickets = 3;\nconst price = 5;\nconst cost = tickets + price;\n\nconsole.log(cost);",
      then: [{ kind: "text", text: "There's no red line and no error, but 8 isn't 15. JavaScript does what the code says, not what you meant. That's why it helps to always ask yourself whether you got the answer you expected. In code, `*` means multiply. Use it to fix the program." }],
    },
    { kind: "text", text: "**One more thing.** Some programs never end by themselves. When that happens, press **Stop**, the square in the toolbar. If you don't, we'll stop the program for you after a few seconds." },
  ],

  examples: [
    {
      kind: "predict", id: "stops-halfway", title: "Halfway",
      text: "This program has a mistake on line 2. What does it print before it stops?",
      code: "console.log(\"start\");\nconsole.log(middle);\nconsole.log(\"end\");",
      output: ["start"],
      why: "Line 1 works, so it prints. Line 2 asks for a variable named `middle`, which doesn't exist, so the program stops there and never gets to line 3.",
      change: {
        text: "Make it print `start`, `middle` and `end`.",
        output: ["start", "middle", "end"],
        uses: [],
        solution: "console.log(\"start\");\nconsole.log(\"middle\");\nconsole.log(\"end\");",
      },
    },
    {
      kind: "predict", id: "capitals", title: "Two names", capitals: true,
      text: "Look closely at the capital letters. What does this print?",
      code: "const pet = \"cat\";\nconst Pet = \"dog\";\n\nconsole.log(Pet);\nconsole.log(pet);",
      output: ["dog", "cat"],
      why: "`Pet` and `pet` are two different variables. This works, but they're easy to mix up, so it's better to pick names that look more different.",
      change: {
        text: "Make it print `cat` and then `dog`.",
        output: ["cat", "dog"],
        uses: [],
        solution: "const pet = \"cat\";\nconst Pet = \"dog\";\n\nconsole.log(pet);\nconsole.log(Pet);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "red-line", title: "The red line",
      text: "`area` should be a **number**: `width` times `height`. The editor shows you where JavaScript got stuck. Fix the program.",
      code: "const width = 6;\nconst height = 4;\nconst area = (width * height;\n\nconsole.log(area);\n",
      checks: [
        { name: "6 times 4 is 24", holds: { area: 24 } },
        { name: "it works for another width", given: { width: 10 }, holds: { area: 40 } },
      ],
      hints: ["Hover over the red line.", "There's an opening parenthesis on line 3. Is it ever closed?"],
      solution: "const width = 6;\nconst height = 4;\nconst area = (width * height);\n\nconsole.log(area);\n",
    },
    {
      kind: "write", id: "read-the-error", title: "Read the error",
      text: "`total` should be a **number**: twice the `price`. But this program stops with an error. Run it, read the message, and fix the program.",
      code: "const price = 5;\nconst total = prise * 2;\n\nconsole.log(total);\n",
      checks: [
        { name: "twice 5 is 10", holds: { total: 10 } },
        { name: "it works for another price", given: { price: 7 }, holds: { total: 14 } },
      ],
      hints: ["Compare the name in the error with the names in the program, one letter at a time.", "Line 1 creates `price`, but line 2 asks for `prise`."],
      solution: "const price = 5;\nconst total = price * 2;\n\nconsole.log(total);\n",
    },
    {
      kind: "write", id: "wrong-answer", title: "The wrong answer",
      text: "`people` should be a **number**: all the adults and children together. The program runs, but the answer is wrong. Fix it.",
      code: "const adults = 2;\nconst children = 3;\nconst people = adults * children;\n\nconsole.log(people);\n",
      checks: [
        { name: "2 adults and 3 children make 5 people", holds: { people: 5 } },
        { name: "it works for other numbers", given: { adults: 1, children: 6 }, holds: { people: 7 } },
      ],
      hints: ["What did it print, and what did you expect?", "`*` means multiply. Which symbol adds two numbers?"],
      solution: "const adults = 2;\nconst children = 3;\nconst people = adults + children;\n\nconsole.log(people);\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "repair-quote", title: "Find the mistake", needs: ["E2"],
        text: "`city` should be a **string**, which is text inside quotes. Fix the program so that `city` is `Rome`.",
        code: "const city = \"Rome;\n\nconsole.log(city);\n",
        checks: [{ name: "city is Rome", holds: { city: "Rome" } }],
        hints: ["Hover over the red line to see what's wrong.", "A string needs a quote before it and another one after it."],
        solution: "const city = \"Rome\";\n\nconsole.log(city);\n",
      },
      {
        kind: "write", id: "repair-bracket", title: "Find the mistake", needs: ["E2"],
        text: "`sum` should be a **number**: add 2 and 3 first, then multiply by 4. Fix the program.",
        code: "const sum = (2 + 3 * 4;\n\nconsole.log(sum);\n",
        checks: [{ name: "2 plus 3, times 4, is 20", holds: { sum: 20 } }],
        hints: ["Hover over the red line to see what's wrong.", "Every opening parenthesis needs a closing one. Where should it go, so that 2 + 3 is worked out first?"],
        solution: "const sum = (2 + 3) * 4;\n\nconsole.log(sum);\n",
      },
    ],
    [
      {
        kind: "write", id: "repair-two-hours", title: "Find two mistakes", needs: ["E2"],
        text: "`minutes` should be a **number**: how many minutes there are in `hours`. This program has two mistakes, and you'll only see the second one after you fix the first. Fix them both.",
        code: "const hours = 3;\nconst minutes = Hours + 60;\n\nconsole.log(minutes);\n",
        checks: [
          { name: "3 hours is 180 minutes", holds: { minutes: 180 } },
          { name: "it works for another number of hours", given: { hours: 2 }, holds: { minutes: 120 } },
        ],
        hints: ["Start with the error that stops the program. Look at the capital letters.", "Now it runs. Is 63 the right answer for 3 hours?"],
        solution: "const hours = 3;\nconst minutes = hours * 60;\n\nconsole.log(minutes);\n",
      },
      {
        kind: "write", id: "repair-two-days", title: "Find two mistakes", needs: ["E2"],
        text: "`days` should be a **number**: how many days there are in `weeks`. This program has two mistakes, and you'll only see the second one after you fix the first. Fix them both.",
        code: "const weeks = 4;\nconst days = week + 7;\n\nconsole.log(days);\n",
        checks: [
          { name: "4 weeks is 28 days", holds: { days: 28 } },
          { name: "it works for another number of weeks", given: { weeks: 2 }, holds: { days: 14 } },
        ],
        hints: ["Start with the error that stops the program. Compare the names.", "Now it runs. Is 11 the right answer for 4 weeks?"],
        solution: "const weeks = 4;\nconst days = weeks * 7;\n\nconsole.log(days);\n",
      },
    ],
    [
      {
        kind: "choice", id: "original-back", title: "What would you press?", needs: ["E1"],
        text: "You've changed a program in lots of places, and now you want the original back. What's the quickest way to get it?",
        options: [
          { text: "**Start again**, in the toolbar.", best: true, why: "This brings back the whole original program with one click." },
          { text: "Ctrl+Z.", why: "This undoes your last change. It's great for one mistake, but here you'd have to press it many times." },
          { text: "Reload the page.", why: "Your changes are saved automatically, so they'll still be there after you reload." },
        ],
      },
      {
        kind: "choice", id: "run-and-go-on", title: "What would you press?", needs: ["E1"],
        text: "You want to run a program and move on to the next cell without using the mouse. What do you press?",
        options: [
          { text: "Ctrl+Enter.", why: "This runs the program, but you stay in the same cell." },
          { text: "Shift+Enter.", best: true, why: "This runs the program and moves on to the next cell, just like in Jupyter." },
          { text: "Ctrl+S.", why: "This saves your programs, which also happens automatically. It doesn't run anything." },
        ],
      },
    ],
  ],

  more: { examples: [], practice: [], links: [] },
};
