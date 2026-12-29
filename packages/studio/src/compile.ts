import { parse } from "acorn";
import { transform } from "sucrase";
import { instrument } from "./debug/instrument";

export type CompileResult =
  /** `lines` are the lines that can hold a breakpoint; only filled in for debugging. */
  | { code: string; lines: Set<number> }
  | { error: string; line?: number };

/**
 * Turns a TypeScript file into JavaScript that uses `require` and `exports`, keeping line numbers. Finds syntax
 * errors but does not check types. With `debug`, the code also records what it does.
 */
export function compile(source: string, debug = false): CompileResult {
  try {
    let { code } = transform(source, { transforms: ["typescript"], disableESTransforms: true });
    let lines = new Set<number>();
    const program = parse(code, { ecmaVersion: "latest", sourceType: "module", locations: true, preserveParens: true });
    if (debug) ({ code, lines } = instrument(code, program));
    return { code: transform(code, { transforms: ["imports"], disableESTransforms: true }).code, lines };
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    const at = text.match(/^(?:Error transforming [^:]*: )?(.*?)\s*\((\d+):\d+\)$/s);
    return at ? { error: at[1]!, line: Number(at[2]) } : { error: text };
  }
}
