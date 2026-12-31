import { lessons, projects, showDrafts, type PredictTask, type WriteTask } from "@jacquard-engine/lessons";
import { describe, expect, it } from "vitest";
import libs from "../generated/type-libs";
import { explainTypeError } from "../lessons/errors";
import { judgeTypes, linesToTry } from "../lessons/judge";
import { neededPrograms } from "../lessons/share";
import { createTypeChecker } from "./check";

showDrafts();
const check = createTypeChecker(libs);
const problems = (source: string, above?: string[]) => check({ source, ...(above && { above }) }).problems;
const judge = ({ types = [] }: Pick<WriteTask, "types">, source: string) => judgeTypes(types, check({ source, lines: linesToTry(types) }));
const passes = (task: Pick<WriteTask, "types">, source: string) => judge(task, source).every(({ passed }) => passed);

/** The same program with `any` for every type: in variables, in types with a name, and in functions. */
const withAny = (source: string) => source
  .replace(/^(function \w+)\((.*)\): .* \{$/gm, (_, start: string, inputs: string) => `${start}(${inputs.replace(/: [^,]+/g, ": any")}): any {`)
  .replace(/^type (\w+) = .*;$/gm, "type $1 = any;")
  .replace(/: [^=;\n]*?(\{[^}]*\})?(\[\])?(?=;| = )/g, ": any");

describe("finding type errors", () => {
  it("says where they are, counted from the program's own start", () => {
    const source = "let age: number = 14;\nage = \"old\";";
    const [first, ...rest] = problems(source);
    expect(first).toMatchObject({ line: 2, message: "Type 'string' is not assignable to type 'number'." });
    expect([source.slice(first!.from, first!.to), rest]).toEqual(["age", []]);
  });

  it("knows JavaScript's own functions, and leaves names from web pages free", () => {
    expect(problems("const name = \"Ana\";\nconst status = [3, 1].at(-1);\nconsole.log(name.toUpperCase(), status, new Set([1]).size, structuredClone({ a: 1 }).a);")).toEqual([]);
    expect(problems("\"a\".toUppercase();")).toHaveLength(1);
  });

  it("uses the programs above, but only shows this program's errors", () => {
    const above = ["const scores: number[] = [1];\nconst wrong: number = \"a\";", "scores.push(2);"];
    expect(problems("console.log(scores[0] * 2);", above)).toEqual([]);
    expect(problems("const other = 1;\nscores.push(\"a\");", above)).toMatchObject([{ line: 2 }]);
    expect(problems("const scores = \"a\";\nconsole.log(scores.length); // the end", above)).toEqual([]);
  });

  it("tries lines one by one, without their errors ending up in the program", () => {
    const report = check({ source: "let a: number = 1; // a number", lines: ["a = 2;", "a = \"b\";", "nope = 1;"] });
    expect(report).toEqual({ problems: [], lines: [null, "Type 'string' is not assignable to type 'number'.", "Cannot find name 'nope'."] });
  });
});

describe("judging types", () => {
  const task = { types: [{ name: "`age` can only be a number", allows: ["age = 5;"], refuses: ["age = \"5\";"] }] };
  const details = (source: string) => judge(task, source).map(({ passed, detail }) => detail ?? passed);

  it("accepts every right way, and nothing that only hides mistakes", () => {
    for (const source of ["let age: number = 1;", "let age = 1;", "type Age = number;\nlet age: Age;"]) expect(passes(task, source), source).toBe(true);
    expect(details("let age: any = 1;")).toEqual([true, "`age = \"5\";` should be a type error, but your code allows it."]);
    expect(details("let age;")).toEqual([true, "`age = \"5\";` should be a type error, but your code allows it."]);
    expect(details("let age: string = \"1\";")).toEqual([true, "`age = 5;` should be allowed, but it's a type error with your code."]);
    expect(passes(task, "let years = 1;")).toBe(false);
    expect(details("let age: number = \"1\";")[0]).toBe("There's one on line 1.");
  });
});

describe("explaining type errors in plain words", () => {
  it.each([
    ["let a: number = 1;\na = \"b\";", "This needs a value of type `number`, but it gets one of type `string`."],
    ["const b: { t: string; p: number } = { t: \"a\" };", "This object needs a property named `p`, but it doesn't have one."],
    ["const b: { t: string; p: number; q: number } = { t: \"a\" };", "This value doesn't have everything that its type asks for. These are missing: p, q."],
    ["const b: { t: string } = { t: \"a\", u: 1 };", "The type doesn't have a property named `u`. Check the spelling, or leave it out."],
    ["const b = { title: \"a\" };\nb.titel;", "A value of type `{ title: string; }` doesn't have `titel`. Did you mean `title`?"],
    ["const list: string[] = [];\nlist.push(5);", "This needs a value of type `string`, but it gets one of type `number`."],
    ["const l: { a: number }[] = [];\nl.push({ a: \"1\" });", "This needs a value of type `number`, but it gets one of type `string`."],
    ["const title = 1;\ntitel;", "There's nothing named `titel` here. Did you mean `title`?"],
    ["zebra;", "There's nothing named `zebra` here. Check the spelling, and that a line above creates it."],
    ["const f = (n: string | null) => n.length;", "`n` can be `null` here, so check for that first."],
    ["const a = 1;\na = 2;", "This variable was created with `const`, so it can't get a new value. Use `let` if it should change."],
    ["function f(a) { return a; }", "TypeScript can't work out the type here, so you have to write it, as in `age: number`."],
    ["function f(a: number) { return a; }\nf();", "This function needs 1 value between its parentheses, but it gets 0."],
    ["\"a\" * 2;", "You can only calculate with numbers, and this value isn't one."],
    ["let s: \"small\" | \"large\";\ns = \"lagre\";", "This needs a value of type `\"small\" | \"large\"`, but it gets one of type `\"lagre\"`. Did you mean `\"large\"`?"],
    ["function f(): number {\n}", "This function says that it gives something back, but it doesn't have a `return` yet."],
    ["function f(a: number): number {\n  if (a > 1) {\n    return 1;\n  }\n}", "This function can reach its end without a `return`, so sometimes it wouldn't give back what it says."],
    ["const o: { readonly a: number } = { a: 1 };\no.a = 2;", "`a` is read-only, so it can't get a new value."],
  ])("%s", (source, text) => expect(explainTypeError(problems(source)[0]!)).toBe(text));
});

describe.each(Object.values(lessons).filter(({ typed }) => typed))("types in lesson $id", (lesson) => {
  const all = [...lesson.examples, ...lesson.use, ...lesson.test.flat(), ...lesson.more.examples, ...lesson.more.practice];
  const written = all.filter((task): task is WriteTask => task.kind === "write");
  const predicted = all.filter((task): task is PredictTask => task.kind === "predict");

  it("has explanations without type errors, or with the one they are about", () => {
    const codes = lesson.explain.flatMap((block) => (block.kind === "code" ? [block.repaired ?? block.code] : []));
    codes.forEach((code, i) => expect(problems(code, neededPrograms(code, codes.slice(0, i))), code).toEqual([]));
    for (const block of lesson.explain) {
      if (block.kind !== "code" || !block.repaired) continue;
      for (const problem of problems(block.code)) expect(explainTypeError(problem), problem.message).toBeDefined();
    }
  });

  it.each(predicted)("$id: has no type errors, before and after the change", ({ code, change }) => {
    expect([problems(code), change && problems(change.solution)]).toEqual([[], change && []]);
  });

  it.each(written)("$id: the solution's types pass", (task) => {
    expect(judge(task, task.solution).filter(({ passed }) => !passed)).toEqual([]);
    for (const { allows, refuses } of task.types ?? []) expect([allows.length > 0, refuses.length > 0]).toEqual([true, true]);
  });

  it.each(written.filter(({ types }) => types))("$id: the start doesn't pass, and `any` doesn't either", (task) => {
    const startsWrong = task.checks.length === 0 || !passes(task, task.code);
    expect(startsWrong).toBe(true);
    expect(passes(task, withAny(task.solution))).toBe(false);
  });
});

describe.each(Object.values(projects).filter(({ typed }) => typed))("types in milestone $id", ({ code, steps }) => {
  it("pass in every step, but not with `any`", () => {
    expect(problems(code)).toEqual([]);
    for (const step of steps) {
      expect(judge(step, step.solution).filter(({ passed }) => !passed), step.id).toEqual([]);
      if (step.types) expect(passes(step, withAny(step.solution)), step.id).toBe(false);
    }
  });
});
