// Licensed under CC BY-SA 4.0, unlike the code around it: see LICENSE.md in this folder.
import type { Lesson } from "../lesson";
import { nothing } from "./d5-null-and-undefined";

// The programs of the released version keep their order, because progress is shared. New ones come after them.
const [, unset, , seats, , guest, , , visitors] = nothing.explain;

/** "null and undefined", with why there are two, why 0 isn't nothing, and NaN. To release it, move it to d5-null-and-undefined.ts: see drafts.ts. */
export const nothingNew: Lesson = {
  ...nothing,
  title: "null, undefined and NaN",

  explain: [
    { kind: "text", text: "Some questions have no answer. Who's sitting in an empty seat? What's the highest number in an empty array? A program still has to store something there, so most languages have a special value that means **there is no value**. Java, C# and SQL call it `null`, and Python calls it `None`.\n\nMost languages have just one such value. JavaScript has two: `undefined` and `null`. You've already seen the first one." },
    unset!,
    { kind: "text", text: "The second one is `null`. You'll rarely get it from JavaScript itself. Programmers write it to say, **on purpose**, that there's nothing here." },
    {
      ...(seats as Extract<Lesson["explain"][number], { kind: "code" }>),
      then: [{ kind: "text", text: "The second seat exists, but nobody is sitting in it, and that's exactly what `null` says. You can compare with it just like any other value." }],
    },
    { kind: "text", text: "**Why does JavaScript have both?** Mostly because of its history. It was made in 1995 and took `null` from Java, where it means \"no object\". But JavaScript also allows things that Java doesn't, like asking for a property that doesn't exist. It needed an answer for those, and that became `undefined`.\n\nYou can think of it like a form:\n\n- `undefined`: the question was never filled in.\n- `null`: someone filled in \"none\".\n\nMany programmers think that one of the two would have been enough. When you learn another language, you'll probably only need `null`." },
    { kind: "text", text: "**Why not just use 0?** Because 0 is an answer. In math, 0 is a number like any other. It has its own place between -1 and 1, and you can add it and compare it. `null` isn't a number at all, so it has no place on that line. If the temperature is 0, that's a real temperature. If it's `null`, nobody measured it.\n\nMixing them up gives wrong results. Say three students take a test. Two of them score 8 and 7, and the third is sick:\n\n- With `null`, the program can leave out the sick student. The average is 15 / 2, which is 7.5.\n- With 0, it looks as if that student got everything wrong. The average is 15 / 3, which is 5.\n\nThe second result is wrong, and no error tells you so. Some older programs do use 0 or -1 for \"nothing\". That only works if the number can never be a real answer, and if everyone remembers what it means." },
    { kind: "text", text: "`null` doesn't have any properties, so if you ask it for one, your program stops. That's what happens here. Run it and read the message." },
    guest!,
    { kind: "text", text: "This is one of the most common errors in any kind of program. Tony Hoare, who came up with this kind of `null` in 1965, later called it his \"billion-dollar mistake\", because of all the errors it has caused. To prevent it, **check first**. Fix the program above by putting the last line inside `if (guest !== null) { }`, and run it again." },
    { kind: "text", text: "You can use `&&` to ask both questions at once. If the left side is false, JavaScript doesn't even look at the right side. So it only checks the age when there is a visitor." },
    visitors!,
    { kind: "text", text: "**When a calculation has no answer.** How many apples does each child get if there are 0 apples and 0 children? In math, 0 / 0 has no answer. JavaScript gives you `NaN`, which stands for **not a number**." },
    {
      kind: "code", code: "const apples = 0;\nconst children = 0;\nconst each = apples / children;\n\nconsole.log(each);\nconsole.log(\"seven\" * 2);\nconsole.log(each === NaN);\nconsole.log(Number.isNaN(each));",
      then: [{ kind: "text", text: "Multiplying the word `\"seven\"` has no answer either, so that's `NaN` too.\n\nThe third line may surprise you: `NaN` isn't equal to anything, not even to itself. Two calculations without an answer don't have the same answer. That's why you check for it with `Number.isNaN(...)`.\n\n`NaN` doesn't stop your program, and it spreads: `NaN + 1` is `NaN` again. If you see it on the screen, look for the first calculation that went wrong.\n\nWatch out for `null` here. In a calculation, JavaScript treats it as 0, so `null + 1` is 1. That's another reason to check first." }],
    },
    { kind: "text", text: "**Which is which?**\n\n- `0` is a number, and a real answer.\n- `null` means there's no value, on purpose. Write it when something in your own data can be empty.\n- `undefined` means that nothing was ever filled in. Leave it to JavaScript.\n- `NaN` means that a calculation had no answer. It's usually a sign of a mistake." },
  ],

  examples: [
    ...nothing.examples,
    {
      kind: "predict", id: "average-without-null", title: "The average",
      text: "Three students took a test, but one of them was sick and has no score. What does this print?",
      code: "const scores = [8, null, 7];\nlet total = 0;\nlet count = 0;\n\nfor (const score of scores) {\n  if (score !== null) {\n    total = total + score;\n    count = count + 1;\n  }\n}\nconsole.log(total / count);",
      output: ["7.5"],
      why: "The sick student is skipped, so it's 15 divided by 2.",
      change: {
        text: "Now see what goes wrong if you store the number 0 for the sick student. Make it print `5`. You still need to use an array and a loop.",
        output: ["5"], uses: ["list", "loop"],
        solution: "const scores = [8, 0, 7];\nlet total = 0;\nlet count = 0;\n\nfor (const score of scores) {\n  if (score !== null) {\n    total = total + score;\n    count = count + 1;\n  }\n}\nconsole.log(total / count);",
      },
    },
  ],
};
