import { expect, it } from "vitest";
import { readNotebook, withoutWords, wordsFrom } from "./index";

const texts = Object.fromEntries(["const", "for", "for of", "of", "interface", "type", "type =", "type <", "type {", "type :", "type number", "type ;", "pair [", "position [", "list [", "set =", ",", "input (", "group (", "end ;", "number", ".set", "function", "<", "constructor"]
  .map((key) => [key, { title: key, what: `About ${key}.`, topic: `${key.replace(/\W+/g, "-")}.jnote` }]));
const words = wordsFrom(texts, { player: { title: "player", what: "Comes with the game." } });
const at = (code: string, part: string, above: string[] = []) => words.at(code, code.indexOf(part), above);

it("tells the meanings of a sign apart", () => {
  expect(at("for (const [name, age] of ages) {}", "[")!.title).toBe("pair [");
  expect([at("const a = [1];", "[")!.title, at("a[0];", "[")!.title]).toEqual(["list [", "position ["]);
  expect([at("const a: Map<string> = 1;", "<")!.title, at("a < 1;", "<")!.title]).toEqual(["type <", "<"]);
});

it("explains the names of a program from its code, and where to read more from the texts", () => {
  const pairs = "for (const [name, age] of ages) {}";
  expect(at(pairs, "name")).toMatchObject({ what: expect.stringContaining("the first part of the next pair in `ages`"), topic: "pair-.jnote" });
  expect(at(pairs, "age")!.what).toContain("second part");
  expect(at("interface Dog { age: number }", "Dog")).toMatchObject({ what: expect.stringContaining("**interface**"), topic: "interface.jnote" });
  expect(at("const b: $A = 1;", "$A", ["type $A = number;"])!.what).toContain("It means `number`");
  expect(at("const m = 1;\nm.set(1, 2);", "m")!.what).toContain("It changes on line 2");
  expect(at("player;", "player")!.what).toBe("Comes with the game.");
});

it("says when it knows nothing, also for names that every object has", () => {
  expect(at("toString;", "toString")).toMatchObject({ unknown: true });
  expect(at("const b: Cat = 1;", "Cat")).toMatchObject({ unknown: true });
  expect(wordsFrom({}).at("const a = 1;", 0)).toBeUndefined();
});

it("knows classes, their constructors and their methods", () => {
  const account = "class Account {\n  total = 0;\n  constructor(start: number) { this.total = start; }\n  add(more: number): void { this.total = more; }\n  get half() { return 1; }\n}";
  const mine = wordsFrom({ class: { title: "class", what: "A plan.", topic: "classes.jnote" }, constructor: { title: "constructor", what: "Runs once." }, ".push": { title: "push", what: "Adds." } });
  const about = (code: string, part: string, above: string[] = [], which = mine) => which.at(code, code.indexOf(part), above)!;
  expect(about("const all: Account[] = [];", "Account", [account])).toMatchObject({ title: "Account", what: expect.stringContaining("**class**"), topic: "classes.jnote" });
  expect(about(`${account}\nfunction show(one: Account) {}`, "Account)").what).toContain("`new Account`");
  expect(about(account, "Account").what).toContain("for a **class**");
  expect(about(account, "constructor").what).toBe("Runs once.");
  expect(about(account, "constructor", [], wordsFrom({})).what).toContain("The **constructor** is");
  expect(about(account, "start:").what).toContain("input of the constructor");
  expect(about(account, "more:").what).toContain("input of the method `add`");
  for (const [code, part] of [[account, "add("], ["interface A { add(): void }", "add"], ["const o = { add() { return 1; } };", "add"], ["o.add();", "add"], ["this.o.add(1);", "add"]] as const) {
    expect(about(code, part), code).toMatchObject({ title: "add", what: expect.stringContaining("**method**") });
  }
  for (const [code, part] of [[account, "total"], [account, "half"], ["interface A { add: number }", "add"], ["const o = { add: 1 };", "add"], ["show(o.add);", "add"], ["o.add.push(1);", "add"]] as const) {
    expect(about(code, part), code).toMatchObject({ what: expect.stringContaining("**property**") });
  }
  expect(about("o.push(1);", "push").what).toBe("Adds.");
  expect(about("o.add();", "add", [], wordsFrom({ method: { title: "A method", what: "My own text.", topic: "m.jnote" } }))).toMatchObject({ title: "add", what: "My own text.", topic: "m.jnote" });
});

it("wants explanations for what a closed program shows, and not for what it hides", () => {
  const { notebook } = readNotebook("---\njnote: 1\nid: a\ntitle: A\n---\n```ts closed\nfunction f(a: Cat) {\n  while (true) {}\n}\n```\n");
  const missing = withoutWords(notebook!, words).map(({ line, word }) => `${line} ${word}`);
  expect(missing).toContain("6 Cat");
  expect(missing).not.toContain("6 while");
});

it("lets a missing name be the mistake to find, when the solution doesn't have it", () => {
  const lesson = (first: string, solution: string) => withoutWords(readNotebook(`---\njnote: 1\nid: a\ntitle: A\n---\n## A {#a}\n\`\`\`ts\n${first}\n\`\`\`\n\`\`\`test\nit is 1\n  expect a is 1\n\`\`\`\n\`\`\`ts solution\n${solution}\n\`\`\`\n`).notebook!, words).map(({ word }) => word);
  expect(lesson("const a = pionts;", "const points = 1;\nconst a = points;")).toEqual([]);
  expect(lesson("const a = wow;", "const a = wow;")).toEqual(["wow"]);
});

it("lists what a notebook uses without an explanation", () => {
  const { notebook } = readNotebook("---\njnote: 1\nid: a\ntitle: A\n---\n```ts\nconst a = [1];\n```\n\n```ts\nconst b = a;\nwow(b);\n```\n");
  expect(withoutWords(notebook!, words).map(({ line, word }) => `${line} ${word}`)).toEqual(["12 wow", "12 (", "12 )"]);
  const later = readNotebook("---\njnote: 1\nid: a\ntitle: A\n---\n## A {#a}\n```ts\nconst a: Cat = 1;\n```\n```test\nit is 1\n  expect a is 1\n```\n```ts solution\ntype Cat = number;\nconst a: Cat = 1;\n```\n").notebook!;
  expect(withoutWords(later, words)).toEqual([]);
});
