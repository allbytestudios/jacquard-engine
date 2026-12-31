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

it("lists what a notebook uses without an explanation", () => {
  const { notebook } = readNotebook("---\njnote: 1\nid: a\ntitle: A\n---\n```ts\nconst a = [1];\n```\n\n```ts\nconst b = a;\nwow(b);\n```\n");
  expect(withoutWords(notebook!, words).map(({ line, word }) => `${line} ${word}`)).toEqual(["12 wow", "12 (", "12 )"]);
  const later = readNotebook("---\njnote: 1\nid: a\ntitle: A\n---\n## A {#a}\n```ts\nconst a: Cat = 1;\n```\n```test\nit is 1\n  expect a is 1\n```\n```ts solution\ntype Cat = number;\nconst a: Cat = 1;\n```\n").notebook!;
  expect(withoutWords(later, words)).toEqual([]);
});
