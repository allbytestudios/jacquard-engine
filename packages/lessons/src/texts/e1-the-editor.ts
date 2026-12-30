// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";

export const theEditor: Lesson = {
  id: "E1",
  title: "The editor",
  goal: "Learn your way around: how to run and change programs, and how to get help when you're stuck.",

  explain: [
    { kind: "text", text: "Below is your first program. Click inside it and press **Shift+Enter**, or press the **Run** button, which is the triangle in the toolbar." },
    {
      kind: "code", code: "console.log(\"Hello!\");",
      then: [{ kind: "text", text: "`console.log` prints whatever is inside its parentheses. Notice that the `[ ]:` next to the program now has a number in it, which counts the programs you've run. Shift+Enter also moves you on to the next cell. If you'd rather stay where you are, use Ctrl+Enter." }],
    },
    { kind: "text", text: "**Now make it yours.** Replace `Hello!` with your own name in the program above, and run it again. You can't break anything here, so feel free to experiment. **Ctrl+Z** undoes your last change, and **Start again**, the round arrow, brings back the original program. Your changes are saved automatically in this browser." },
    { kind: "text", text: "**What you need to know already.** You don't need any programming experience. We do expect that you:\n\n- can type, including symbols like `\"`, `(`, `{` and `;`\n- know what files, folders and tabs are\n- can do simple math, like 3 × 4 + 1\n\nIf you already know variables, `if` and loops, feel free to go straight to the milestone at the end of this book, because every lesson is optional. A milestone is the last chapter of a book, and it's a small game that you build yourself. Completing it opens the next book." },
    { kind: "text", text: "**Where you are.** Programmers write code in an **IDE**. That's a program that puts an editor, a way to run code, and help all in one place. VS Code is a well-known example. What you see here is a small IDE that runs in your browser:\n\n- On the left is the **book** you're in. Each folder is a chapter, and each file is a lesson. The percentages show how much you've finished.\n- Above the lesson are **tabs**, one for each file you have open.\n- Below the tabs is the **toolbar**. Hover over a button to see what it does." },
    { kind: "text", text: "**The numbers.** Software has version numbers, like 2.4.1. The three parts are called **major**, **minor** and **patch**. When a new version comes out, one of them goes up: major for a major change, minor for a minor change, and patch for a very small change, such as a repair. We number this course the same way: book, chapter, lesson. So 1.1.3 is the third lesson of Chapter 1.1, in Book 1.0. These aren't decimal numbers, so 1.10 comes after 1.9." },
    { kind: "text", text: "**How a lesson works.** Lessons work like a **Jupyter notebook**, a tool that many scientists and data analysts use. A notebook is made of cells. Some cells contain text, and others contain a program. You run one program at a time, and whatever it prints appears right below it.\n\nThe next program has three lines, numbered on the left. Click on line 2 and press **Ctrl+/**. Then run the program." },
    {
      kind: "code", code: "console.log(\"one\");\nconsole.log(\"two\");\nconsole.log(\"three\");",
      then: [{ kind: "text", text: "Did you see `//` appear? It turns the line into a **comment**, which is a note for people that JavaScript ignores. That's why `two` wasn't printed. Press Ctrl+/ again to bring the line back. Programmers use comments to explain their code, or to turn off a line for a moment." }],
    },
    { kind: "text", text: "This program stores a number in a variable called `visitors`. Run it, then run the one below." },
    { kind: "code", code: "const visitors = 3;\n\nconsole.log(visitors);" },
    {
      kind: "code", code: "console.log(visitors + 1);",
      then: [{ kind: "text", text: "The second program never says what `visitors` is. It uses the one from the program above, just like in Jupyter. This works for programs under the same heading, which is **Explain** here. The examples, exercises and test problems each stand on their own.\n\nThere is one difference. Jupyter remembers everything you ran earlier. Here, every run starts fresh, so it never matters in which order you run things." }],
    },
    { kind: "text", text: "**Reading code.** Here are a few things you'll see in every program:\n\n- `const` is a **keyword**, which means it's part of the language itself. `visitors` is a name that the programmer chose. Text inside quotes is called a **string**. The editor shows each kind in its own color.\n- `;` ends an instruction, like the period at the end of a sentence. JavaScript often works without it, but we always write it.\n- A dot gives you something that belongs to whatever comes before it. `console.log` is the `log` that belongs to `console`, and `word.length` is the length of `word`. For now, you only need to recognize these two. We'll explain the dot properly in the lesson about objects, in Book 2.0.\n\nThe rules for writing code are called **syntax**. These lessons use proper syntax, but we won't spend much time on it, and you don't have to memorize it. Try to recognize it when you see it, and let the editor's colors and suggestions help you write it." },
    { kind: "text", text: "**When you're stuck,** there are three ways to get help:\n\n- **Hint** gives you a push in the right direction. Each time you press it, you get a bigger one. Only exercises have hints, and using them costs you nothing.\n- **What's this?** explains the word or symbol where your cursor is. You can also press F1, or right-click a word. To right-click on a trackpad, click with two fingers. On a Mac, you can also hold Control and click.\n- **Guide** lists everything used in the program and explains each part.\n\nTry it on this program by right-clicking `length`." },
    {
      kind: "code", code: "const word = \"notebook\";\nconst size = word.length;\n\nconsole.log(size);",
      then: [{ kind: "text", text: "Now hold Ctrl and click `size` in the last line. That takes you to the place where `size` is created. Ctrl+click it there, and you'll see every place that uses it. In a long program, this is a great way to find your way around.\n\nThe editor also helps you while you type. Write `word.` on a new line, and it suggests what can come after the dot. You can press **Ctrl+Space** to ask for suggestions anywhere." }],
    },
    { kind: "text", text: "**What you've finished** gets a green edge and the word **Cleared**, and it folds away when you move on to something later. You can click the arrow next to a heading to open or fold it yourself, or turn off **Auto-hide cleared** in the toolbar.\n\nEvery lesson has four steps: **Explain**, **Examples**, **Use it** and **Final test**. In the examples, you say what you think a program will print before you run it. It's fine to guess wrong, because that shows you what to look at more closely." },
  ],

  examples: [
    {
      kind: "predict", id: "top-to-bottom", title: "From top to bottom",
      text: "JavaScript runs a program one line at a time, from top to bottom. Type what you think this prints, then press Run.",
      code: "console.log(\"red\");\nconsole.log(\"green\");",
      output: ["red", "green"],
      why: "The first line runs first. Each `console.log` prints on its own line, and the quotes aren't printed.",
      change: {
        text: "Make it print `red`, `green` and `blue`.",
        output: ["red", "green", "blue"],
        uses: [],
        solution: "console.log(\"red\");\nconsole.log(\"green\");\nconsole.log(\"blue\");",
      },
    },
    {
      kind: "predict", id: "names", title: "Names for numbers",
      text: "In code, `*` means multiply. What does this print?",
      code: "const tickets = 3;\nconst price = 4;\nconst total = tickets * price;\n\nconsole.log(total);",
      output: ["12"],
      why: "`tickets` is 3 and `price` is 4, so `total` is 3 times 4. The program prints the value of `total`, not the word itself.",
      change: {
        text: "Make it print `20`. There's more than one way to do it.",
        output: ["20"],
        uses: [],
        solution: "const tickets = 5;\nconst price = 4;\nconst total = tickets * price;\n\nconsole.log(total);",
      },
    },
  ],

  use: [
    {
      kind: "write", id: "change-a-value", title: "Change a value",
      text: "The variable `color` contains a **string**, which is text inside quotes. Change the program so that `color` is `\"green\"`, then run it.",
      code: "const color = \"blue\";\n\nconsole.log(color);\n",
      checks: [{ name: "color is green", holds: { color: "green" } }],
      hints: ["You only need to change the text inside the quotes.", "Keep both quotes: `const color = \"green\";`"],
      solution: "const color = \"green\";\n\nconsole.log(color);\n",
    },
    {
      kind: "write", id: "ask-for-a-hint", title: "Ask for a hint",
      text: "`word` is a string. Set `size` to the number of letters in `word`. The result should be a **number**, and it should work for any word, so don't count the letters yourself. If you don't know how to do this yet, that's fine! Press **Hint** in the toolbar.",
      code: "const word = \"elephant\";\nconst size = 0;\n\nconsole.log(size);\n",
      checks: [
        { name: "elephant has 8 letters", holds: { size: 8 } },
        { name: "it works for another word", given: { word: "cat" }, holds: { size: 3 } },
      ],
      hints: ["One of the programs in **Explain** did the same thing with a different word.", "A string knows how long it is. Type its name and a dot, and see what the editor suggests.", "Replace the `0` with `word.length`."],
      solution: "const word = \"elephant\";\nconst size = word.length;\n\nconsole.log(size);\n",
    },
  ],

  test: [
    [
      {
        kind: "write", id: "make-ten", title: "Change the program", needs: ["E1"],
        text: "`sum` is a **number**: `first` plus `second`. Change the program so that `sum` is 10. There are many ways to do it.",
        code: "const first = 2;\nconst second = 3;\nconst sum = first + second;\n\nconsole.log(sum);\n",
        checks: [{ name: "sum is 10", holds: { sum: 10 } }],
        hints: ["Which two numbers add up to 10?", "Change the number on line 1, on line 2, or both."],
        solution: "const first = 7;\nconst second = 3;\nconst sum = first + second;\n\nconsole.log(sum);\n",
      },
      {
        kind: "write", id: "make-hundred", title: "Change the program", needs: ["E1"],
        text: "`score` is a **number**: `rounds` times `points`. Change the program so that `score` is 100. There are many ways to do it.",
        code: "const rounds = 4;\nconst points = 5;\nconst score = rounds * points;\n\nconsole.log(score);\n",
        checks: [{ name: "score is 100", holds: { score: 100 } }],
        hints: ["Which two numbers give you 100 when you multiply them?", "Change the number on line 1, on line 2, or both."],
        solution: "const rounds = 20;\nconst points = 5;\nconst score = rounds * points;\n\nconsole.log(score);\n",
      },
    ],
    [
      {
        kind: "predict", id: "order-of-lines", title: "What does it print?", needs: ["E1"],
        text: "Read the program line by line. What will it print?",
        code: "const first = 10;\nconst second = first + 5;\n\nconsole.log(second);\nconsole.log(first);",
        output: ["15", "10"],
        why: "`second` is 10 + 5. It's printed first because its `console.log` comes first.",
      },
      {
        kind: "predict", id: "order-of-names", title: "What does it print?", needs: ["E1"],
        text: "Read the program line by line. What will it print?",
        code: "const small = 2;\nconst big = small * 10;\n\nconsole.log(small);\nconsole.log(big);",
        output: ["2", "20"],
        why: "`big` is 2 times 10. The program runs from top to bottom, so `small` is printed first.",
      },
    ],
    [
      {
        kind: "choice", id: "unknown-word", title: "Where would you look?", needs: ["E1"],
        text: "You're reading a program and don't know what the word `const` means. What's the fastest way to find out?",
        options: [
          { text: "Right-click the word.", best: true, why: "This explains the word right where you see it. F1 and **What's this?** do the same for the word at your cursor." },
          { text: "Press **Hint**.", why: "A hint helps you solve an exercise, but it doesn't explain a word." },
          { text: "Press **Start again**.", why: "This brings back the original program. You'd lose your changes, and you still wouldn't know what the word means." },
        ],
      },
      {
        kind: "choice", id: "where-made", title: "Where would you look?", needs: ["E1"],
        text: "A long program uses the name `total` in its last line, and you want to see where `total` is created. What's the fastest way to find it?",
        options: [
          { text: "Read the program from the top.", why: "This works, but it takes a while, and it's easy to miss the line." },
          { text: "Ctrl+click the name.", best: true, why: "This takes you straight to the line that creates it. Ctrl+click it there to see everything that uses it." },
          { text: "Press **Run**.", why: "This shows you what the program prints, not where a name comes from." },
        ],
      },
    ],
  ],

  more: { examples: [], practice: [], links: [{ title: "Project Jupyter, the inspiration for these notebooks", url: "https://jupyter.org/" }] },
};
