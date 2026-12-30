// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";
import { theEditor } from "./e1-the-editor";

/** The editor, with the first program right at the start. To release it, move this explanation to e1-the-editor.ts: see drafts.ts. */
export const theEditorNew: Lesson = {
  ...theEditor,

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
};
