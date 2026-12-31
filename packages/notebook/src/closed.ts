// Closed programs: others can use what they make, but a page only shows what someone needs to know for that. Needs no page.
import { typescriptLanguage } from "@codemirror/lang-javascript";

export interface Outline {
  /** What is shown: each function with the comment above it and without its lines, and types as they are. */
  text: string;
  /** Lines that don't belong in a closed program, because nobody would see that they are there. Counted from 1. */
  other: number[];
}

export function outlineOf(code: string): Outline {
  const shown: string[] = [], other: number[] = [];
  /** Where the comment above the next function begins, and where it ends. */
  let comment: { from: number; to: number } | undefined;
  for (let node = typescriptLanguage.parser.parse(code).topNode.firstChild; node; node = node.nextSibling) {
    const follows = comment && /^[^\S\n]*\n?[^\S\n]*$/.test(code.slice(comment.to, node.from));
    if (node.name === "LineComment" || node.name === "BlockComment") {
      comment = { from: follows ? comment!.from : node.from, to: node.to };
      continue;
    }
    const from = follows ? comment!.from : node.from;
    comment = undefined;
    const lines = node.name === "FunctionDeclaration" ? node.getChild("Block") : undefined;
    if (lines) shown.push(`${code.slice(from, lines.from)}{ /* … */ }`);
    else if (node.name === "InterfaceDeclaration" || node.name === "TypeAliasDeclaration") shown.push(code.slice(from, node.to));
    else if (node.name !== ";") other.push(code.slice(0, node.from).split("\n").length);
  }
  return { text: shown.join("\n\n"), other };
}
