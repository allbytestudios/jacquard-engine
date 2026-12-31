import { describe, expect, it } from "vitest";
import { explainTypeError } from "../errors";
import libs from "../generated/type-libs";
import { createTypeChecker } from "./check";

const check = createTypeChecker(libs);
const problems = (source: string, above?: string[]) => check({ source, ...(above && { above }) }).problems;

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
