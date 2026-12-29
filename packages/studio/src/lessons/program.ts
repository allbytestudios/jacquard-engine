import type { Plain } from "@jacquard-engine/lessons";
import { parse, type Pattern } from "acorn";
import { transform } from "sucrase";
import { compile } from "../compile";
import program from "../generated/program";

export interface Problem {
  message: string;
  line?: number;
}

/** What a program did. */
export interface ProgramResult {
  /** The lines it printed. */
  output: string[];
  /** What its own variables held at the end. Empty when it didn't get there. */
  values: Record<string, { text: string; value?: unknown }>;
  /** Why it could not start, or why it stopped. */
  error?: Problem;
}

/**
 * Turns a learner's program into a script for the sandbox. `given` replaces what variables start with, so that a
 * program can be tried with other values. Line numbers stay the same.
 */
export function prepare(source: string, given: Record<string, Plain> = {}): { script: string } | { error: Problem } {
  const compiled = compile(source);
  if ("error" in compiled) return { error: { message: compiled.error, ...(compiled.line && { line: compiled.line }) } };

  let { code } = transform(source, { transforms: ["typescript"], disableESTransforms: true });
  const { body } = parse(code, { ecmaVersion: "latest", sourceType: "module" });
  if (body.some(({ type }) => /^(Import|Export)/.test(type))) {
    return { error: { message: "This program is one file on its own, so it can't use import or export." } };
  }
  const names: string[] = [];
  const starts = new Map<string, { start: number; end: number }>();
  for (const node of body) {
    if (node.type === "FunctionDeclaration") names.push(node.id.name);
    if (node.type !== "VariableDeclaration") continue;
    for (const { id, init } of node.declarations) {
      names.push(...declared(id));
      if (id.type === "Identifier" && init) starts.set(id.name, init);
    }
  }

  const changes = Object.entries(given).map(([name, value]) => ({ name, value, at: starts.get(name) }));
  const missing = changes.find(({ at }) => !at);
  if (missing) return { error: { message: `Keep the line that gives \`${missing.name}\` its first value. The checks change that value.` } };
  for (const { value, at } of changes.sort((a, b) => b.at!.start - a.at!.start)) {
    const lines = code.slice(at!.start, at!.end).split("\n").length - 1;
    code = code.slice(0, at!.start) + JSON.stringify(value) + "\n".repeat(lines) + code.slice(at!.end);
  }

  const before = program.split("\n").length;
  return { script: `${program}\n__jqProgram(${before},function(){"use strict";${code}\nreturn {${[...new Set(names)].join(",")}};});` };
}

function declared(pattern: Pattern): string[] {
  switch (pattern.type) {
    case "Identifier": return [pattern.name];
    case "ArrayPattern": return pattern.elements.flatMap((item) => (item ? declared(item) : []));
    case "ObjectPattern": return pattern.properties.flatMap((item) => declared(item.type === "RestElement" ? item : item.value));
    case "RestElement": return declared(pattern.argument);
    case "AssignmentPattern": return declared(pattern.left);
    default: return [];
  }
}

/** The result comes from a place where learner code runs, so it could be anything. */
export function parseProgramResult(data: unknown): ProgramResult {
  const fail = (message: string): ProgramResult => ({ output: [], values: {}, error: { message } });
  if (data === "timeout") return fail("It took too long. Is there an endless loop?");
  const { output, values, error } = (typeof data === "object" && data !== null ? data : {}) as Record<string, any>;
  if (typeof error === "string") return fail(error.slice(0, 300)); // the script itself could not start
  if (!Array.isArray(output) || !output.every((line) => typeof line === "string")) return fail("The program could not run.");
  const lines = output.slice(0, 201).map((line) => line.slice(0, 1000));
  if (error !== undefined) {
    const line = Number.isInteger(error?.line) && error.line > 0 ? { line: error.line as number } : {};
    return { output: lines, values: {}, error: { message: String(error?.message).slice(0, 300), ...line } };
  }
  if (!Array.isArray(values)) return fail("The program could not run.");
  const kept = values
    .filter((item) => typeof item?.[0] === "string" && typeof item[1]?.text === "string")
    .map(([name, { text, ...rest }]) => [name, { text: text.slice(0, 1000), ...("value" in rest && { value: rest.value }) }]);
  return { output: lines, values: Object.fromEntries(kept) };
}
