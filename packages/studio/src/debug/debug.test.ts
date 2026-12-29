import { expect, it } from "vitest";
import { compile } from "../compile";
import { Recorder } from "./recorder";
import { nextStep, type Recording } from "./steps";

/** Compiles code for debugging, calls its exported `main`, and returns what it returned and what was recorded. */
async function debug(source: string, breakpoints: number[] = []) {
  const compiled = compile(source, true);
  if ("error" in compiled) throw new Error(compiled.error);
  const recordings: Recording[] = [];
  const recorder = new Recorder((recording) => recordings.push(recording));
  recorder.breakpoints = new Set(breakpoints.map((line) => `a.ts:${line}`));
  const exports: Record<string, () => unknown> = {};
  new Function("exports", "__jq", compiled.code)(exports, recorder.forFile("a.ts"));
  let result: unknown;
  let error: unknown;
  try { result = exports.main!(); } catch (e) { error = e; }
  await Promise.resolve();
  return { result, error, recording: recordings[0], lines: compiled.lines };
}

const variables = (recording: Recording, index: number) =>
  Object.fromEntries(recording.steps[index]!.variables.map(([name, value]) => [name, value.text]));

const SUM = `function add(a: number, b: number): number {
  const sum = a + b;
  return sum;
}
export function main(): number {
  let total = 0;
  for (const n of [1, 2]) {
    total = add(total, n);
  }
  return total;
}`;

it("records nothing to show without a breakpoint", async () => {
  expect(await debug(SUM)).toMatchObject({ result: 3, recording: undefined });
});

it("stops at a breakpoint with the variables and callers of that moment", async () => {
  const { result, recording } = await debug(SUM, [3]);
  expect(result).toBe(3);
  const { steps, start } = recording!;
  expect(steps[start]).toMatchObject({ line: 3, name: "add" });
  expect(variables(recording!, start)).toEqual({ a: "0", b: "1", sum: "1" });
  const caller = steps[start]!.callers[0]!;
  expect(steps[caller]).toMatchObject({ line: 8, name: "main" });
  expect(variables(recording!, caller)).toEqual({ total: "0", n: "1" });
});

it("steps over, into, out, back and on to the next stop", async () => {
  const breakpoints = new Set(["a.ts:8"]);
  const { recording } = await debug(SUM, [8]);
  const { steps, start } = recording!;
  const go = (from: number, move: Parameters<typeof nextStep>[2]) => nextStep(steps, from, move, breakpoints);
  const line = (index: number | undefined) => index === undefined ? undefined : steps[index]!.line;
  const inside = go(start, "into")!;
  expect(line(inside)).toBe(2);
  expect(go(inside, "back")).toBe(start);
  const second = go(start, "over")!;
  expect(variables(recording!, second)).toEqual({ total: "1", n: "2" });
  expect(go(start, "continue")).toBe(second);
  expect(go(inside, "out")).toBe(second);
  expect(go(second, "continue")).toBeUndefined();
  expect(steps.at(-1)).toMatchObject({ line: 10, returned: { text: "3" } });
});

it("copies values, so later changes don't alter earlier steps", async () => {
  const { recording } = await debug(`export function main() {
  const board = ["X", null];
  board[1] = "O";
  return board;
}`, [3]);
  expect(variables(recording!, recording!.start)).toEqual({ board: '["X", null]' });
  expect(variables(recording!, recording!.start + 1)).toEqual({ board: '["X", "O"]' });
});

it("stops where an error was thrown, but not for errors the code handles", async () => {
  const thrown = await debug("export function main() {\n  const a = 1;\n  throw new Error('Boom');\n}");
  expect(thrown.error).toEqual(new Error("Boom"));
  expect(thrown.recording).toMatchObject({ error: "Boom" });
  expect(thrown.recording!.steps[thrown.recording!.start]!.line).toBe(3);
  const handled = await debug("const f = () => { throw 1; };\nexport function main() { try { f(); } catch { return 2; } }");
  expect(handled).toMatchObject({ result: 2, recording: undefined });
});

it("ends endless loops", async () => {
  for (const loop of ["while (true);", "for (;;) {}", "let i = 0; do i++; while (true)"]) {
    const { error, recording } = await debug(`export function main() { ${loop} }`);
    expect(String(error)).toContain("endless loop");
    expect(recording!.steps.length).toBeGreaterThan(0);
  }
});

it("does not change what code does", async () => {
  const { result, error, lines } = await debug(`export function main() {
  "use strict";
  const out: unknown[] = [];
  const early = later();
  let after = 1;
  function later() { return typeof later; }
  class Pet { name = "cat"; #n = 2; get twice() { return this.#n * 2; } say = () => this.name; }
  const pet = new Pet();
  const { a, b: [c, ...rest], d = 4 } = { a: 1, b: [2, 3], d: undefined };
  outer: for (let i = 0; i < 3; i++) {
    for (const j in { x: 1 }) if (i === 1) continue outer; else out.push(i + j);
  }
  switch (a) { case 1: const z = 1; out.push(z); case 2: out.push("two"); break; default: out.push("no"); }
  try { throw new Error("e"); } catch ({ message }) { out.push(message); } finally { out.push("f"); }
  const object = [1, 2].map((n) => ({ n }));
  const pick = (n: number) => n > 1 ? "big" : "small";
  const comma = (() => { return 1, 2; })();
  if (after) out.push(pick(2)); else if (d) out.push("x");
  function* ids() { yield 1; yield 2; }
  return JSON.stringify([out, early, pet.twice, pet.say(), c, rest, d, object, comma, [...ids()]]);
}`);
  expect(error).toBeUndefined();
  expect(JSON.parse(result as string)).toEqual([
    ["0x", "2x", 1, "two", "e", "f", "big"], "function", 4, "cat", 2, [3], 4, [{ n: 1 }, { n: 2 }], 2, [1, 2],
  ]);
  expect(lines.has(4)).toBe(true);
});
