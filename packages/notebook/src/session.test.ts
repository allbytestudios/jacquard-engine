import { describe, expect, it } from "vitest";
import { browserStore, memoryStore, progressIn, readBlocks, readInline, readNotebook, Session } from "./index";

const block = (name: string, code: string) => `\`\`\`${name}\n${code}\n\`\`\`\n`;
const test = block("test", "it is 1\n  expect a is 1");
const notebook = readNotebook(`---\njnote: 1\nid: dummy\ntitle: A dummy\n---
## A {#a}
${block("ts", "let b = 1;")}${block("ts", "let a = b;")}${test}
## B {#b}
${block("ts", "let a = 0;")}${test}${block("ts", "let a = 5;")}${test}
${block("test game.ts", "it is 1\n  expect a is 1")}
## C {#c} {optional}
${block("ts", "let a = 0;")}${test}`).notebook!;

describe("a session", () => {
  it("saves a tested program under the name of its title, and others by their first code", async () => {
    const { items, progress } = await Session.open(notebook);
    expect(items.map(({ key, counts }) => [key.replace(/~\w+/, "~"), counts])).toEqual([["~", false], ["a", true], ["b/2", true], ["b/3", true], ["b", true], ["c", false]]);
    expect(progress).toEqual({ passed: 0, total: 4, keys: [] });
  });

  it("keeps changes and passed tests in the store, and counts what isn't optional", async () => {
    const store = memoryStore();
    const session = await Session.open(notebook, store);
    const [first, a, , , , c] = session.items as [any, any, any, any, any, any];
    session.change(first, "let b = 2;");
    expect([session.pass(a), session.pass(a), session.pass(c)]).toEqual([true, false, true]);
    const again = await Session.open(notebook, store);
    expect([again.codeOf(again.items[0]!), again.isChanged(again.items[0]!), again.progress]).toEqual(["let b = 2;", true, { passed: 1, total: 4, keys: ["a", "c"] }]);
    expect(await progressIn(notebook, store)).toEqual(again.progress);
    again.change(again.items[0]!, "let b = 1;");
    expect((await store.load("dummy"))!.programs).toEqual({});
  });

  it("knows which programs depend on a change", async () => {
    const session = await Session.open(notebook);
    const [first, a] = session.items;
    expect(session.dependingOn(first!)).toEqual([a]);
    session.change(a!, "let a = 1;");
    expect(session.dependingOn(first!)).toEqual([]);
  });

  it("survives a damaged store, and tells when one can't be read", async () => {
    const damaged = { load: async () => ({ programs: { a: 5, b: "x" }, passed: ["a", "a", 3] }) as any, save() {} };
    expect((await Session.open(notebook, damaged)).progress.keys).toEqual(["a"]);
    await expect(Session.open(notebook, { load: () => Promise.reject(new Error("no")), save() {} })).rejects.toThrow("no");
  });

  it("keeps people apart in the browser", async () => {
    const kept = new Map<string, unknown>();
    const records = { lasting: false, all: async (start: string) => Object.fromEntries([...kept].filter(([name]) => name.startsWith(start)).map(([name, value]) => [name.slice(start.length), value])), put: async (name: string, value: unknown) => void kept.set(name, value), remove: async () => {} };
    const [one, two] = [await browserStore("one", records), await browserStore("two", records)];
    await one.save("d", { programs: {}, passed: ["a"] });
    await one.save("d2", { programs: {}, passed: ["b"] });
    expect([(await one.load("d"))?.passed, await two.load("d")]).toEqual([["a"], undefined]);
  });
});

describe("text", () => {
  const kinds = (text: string) => readInline(text).map((part) => ("text" in part ? `${part.kind}:${part.text}` : `${part.kind}:${"address" in part ? part.address : "file" in part || "name" in part ? `${part.file ?? ""}#${part.name ?? ""}` : part.inside.map((one) => ("text" in one ? one.text : one.kind)).join("|")}`));

  it("has paragraphs, lists and tables", () => {
    expect(readBlocks("one\ntwo\n- a\n  goes on\n- b\n1. c\n| A | B |\n|---|:-:|\n| `x|y` | z \\| w |\n| only |\nend")).toEqual([
      { kind: "paragraph", text: "one two" }, { kind: "list", ordered: false, items: ["a goes on", "b"] }, { kind: "list", ordered: true, items: ["c"] },
      { kind: "table", head: ["A", "B"], rows: [["`x|y`", "z | w"], ["only", ""]] }, { kind: "paragraph", text: "end" },
    ]);
  });

  it("has code, bold, italic and links, and leaves the rest alone", () => {
    expect(kinds("a **b `c`** *d* `**e**` 2 * 3 * 4")).toEqual(["text:a ", "bold:b |c", "text: ", "italic:d", "text: ", "code:**e**", "text: 2 * 3 * 4"]);
    expect(kinds("`Map<string, number>` <b>x</b>")).toEqual(["code:Map<string, number>", "text: <b>x</b>"]);
    expect(kinds("[p](https://a.b/c_(d)) [n](x.jnote#y) [t](#z)")).toEqual(["page:https://a.b/c_(d)", "text: ", "open:x.jnote#y", "text: ", "open:#z"]);
  });

  it("makes no link of anything else", () => {
    for (const address of ["javascript:alert(1)", "data:text/html,x", "http://a.b", "//a.b", "../x.jnote", "https:///x"]) expect(kinds(`[a](${address})`).join("")).not.toMatch(/page|open/);
  });
});
