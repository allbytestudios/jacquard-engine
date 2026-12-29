import { expect, it } from "vitest";
import { compile } from "./compile";
import { parseFrameMessage } from "./sandbox/messages";

it("compiles away types and type imports, keeping line numbers", () => {
  const result = compile('import type { Board } from "./types";\n\nexport function f(b: Board): number { return b.length; }');
  if ("error" in result) throw new Error(result.error);
  expect(result.code.split("\n")[2]).toContain("function f(b)");
  expect(result.code).not.toContain("types");
});

it("reports the line of a syntax error", () => {
  expect(compile("const a = 1;\nconst b = ;\n")).toEqual({ error: expect.any(String), line: 2 });
});

it("accepts only well-formed messages from the frame", () => {
  expect(parseFrameMessage({ type: "ready", extra: 1 })).toEqual({ type: "ready" });
  const error = { type: "error", message: "Oops", file: "a.ts", line: 3 };
  expect(parseFrameMessage(error)).toEqual(error);
  expect(parseFrameMessage({ ...error, line: "3" })).toEqual({ type: "error", message: "Oops", file: "a.ts" });
  for (const bad of [null, "ready", { type: "error" }, { type: "log", message: {} }, { type: "other" }]) {
    expect(parseFrameMessage(bad)).toBeUndefined();
  }

  const step = { file: "a.ts", line: 1, name: "f", variables: [["a", { text: "[1]", children: [["0", { text: "1" }]] }]], callers: [] };
  const paused = (steps: unknown[], start: unknown = 0) => ({ type: "paused", recording: { steps, start, truncated: false } });
  expect(parseFrameMessage(paused([step]))).toEqual(paused([step]));
  for (const bad of [
    paused([step], 1), paused([]), paused([{ ...step, callers: [0] }]), paused([{ ...step, line: 0 }]),
    paused([{ ...step, variables: [["a", { text: 1 }]] }]), paused([{ ...step, variables: "a" }]),
  ]) {
    expect(parseFrameMessage(bad)).toBeUndefined();
  }
});
