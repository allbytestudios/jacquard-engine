import { typescriptLanguage } from "@codemirror/lang-javascript";
import { glossary, type GlossaryEntry } from "@jacquard-engine/lessons";
import type { SyntaxNode } from "@lezer/common";

export interface Explained extends GlossaryEntry {
  /** Where it stands in the code. */
  from: number;
  to: number;
}

/** Explains the word or sign at a position in a program: one of JavaScript's own, or a name the program made. */
export function explainAt(code: string, at: number): Explained | undefined {
  const node = read(code).resolveInner(at, 1);
  if (node.firstChild && !["String", "TemplateString"].includes(node.name)) return undefined; // between the words
  const entry = explainNode(code, node);
  return entry && { ...entry, from: node.from, to: node.to };
}

/** Everything in a program that has an explanation, once each, in the order it first appears. */
export function explainAll(code: string): Explained[] {
  const found = new Map<string, Explained>();
  read(code).cursor().iterate((ref) => {
    const { node } = ref;
    if (node.firstChild && node.name !== "TemplateString") return;
    const entry = explainNode(code, node);
    if (entry && !found.has(entry.title)) found.set(entry.title, { ...entry, from: node.from, to: node.to });
  });
  return [...found.values()];
}

const read = (code: string) => typescriptLanguage.parser.parse(code).topNode;

function explainNode(code: string, node: SyntaxNode): GlossaryEntry | undefined {
  const text = code.slice(node.from, node.to);
  const parent = node.parent?.name ?? "";
  switch (node.name) {
    case "Number": return glossary.number;
    case "String": case "TemplateString": return glossary.text;
    case "LineComment": case "BlockComment": return glossary.comment;
    case "PropertyName": return known(`.${text}`);
    case "VariableName": case "VariableDefinition": return explainName(code, text) ?? known(text);
    case "Equals": return glossary["set ="];
    case "[": case "]": return glossary[parent === "MemberExpression" ? "position [" : "list ["];
    case "{": case "}": return glossary[parent.startsWith("Object") ? "object {" : "block {"];
    case "(": case ")": return glossary[parent === "ArgList" ? "call (" : "group ("];
    case ";": return glossary[parent === "ForSpec" || node.parent?.parent?.name === "ForSpec" ? "in-between ;" : "end ;"];
    case "for": return glossary[node.parent?.getChild("ForOfSpec") ? "for of" : "for"];
    default: return known(text);
  }
}

const known = (key: string) => (Object.hasOwn(glossary, key) ? glossary[key] : undefined);

/** Says where a variable of this program comes from and where it changes. It never says what the value will be later. */
function explainName(code: string, name: string): GlossaryEntry | undefined {
  const line = (at: number) => code.slice(0, at).split("\n").length;
  const textOf = (node: SyntaxNode | null | undefined) => (node ? code.slice(node.from, node.to) : "");
  let made: SyntaxNode | undefined;
  const changed = new Set<number>();
  read(code).cursor().iterate(({ node }) => {
    if (node.name === "VariableDefinition" && textOf(node) === name) made ??= node;
    const target = node.firstChild;
    const whole = textOf(target) === name;
    const inside = target?.name === "MemberExpression" && textOf(target.firstChild) === name;
    if (node.name === "AssignmentExpression" && (whole || inside)) changed.add(line(node.from));
    if (node.name === "PostfixExpression" && (whole || inside)) changed.add(line(node.from));
    if (node.name === "CallExpression" && inside && textOf(target?.lastChild) === "push") changed.add(line(node.from));
  });
  if (!made) return undefined;
  const spec = made.parent!;
  const kind = `\`${name}\` is a name this program made up`;
  if (spec.name === "ForOfSpec") {
    const list = textOf(spec.getChild("of")?.nextSibling);
    return { title: name, what: `${kind}. Each time round the loop, it holds the next value of \`${list}\`.`, topic: "Q4" };
  }
  if (spec.name !== "VariableDeclaration") return { title: name, what: `${kind}, on line ${line(made.from)}.` };
  const equals = made.nextSibling?.name === "Equals" ? made.nextSibling : made.nextSibling?.nextSibling;
  const start = equals?.name === "Equals" ? textOf(equals.nextSibling) : "";
  const short = start.replace(/\s+/g, " ");
  const lines = [...changed].sort((a, b) => a - b);
  return {
    title: name,
    what: [
      `${kind}, for a variable. It is made on line ${line(made.from)}`,
      start ? ` and starts as \`${short.length > 60 ? `${short.slice(0, 59)}…` : short}\`.` : ", without a value yet.",
      lines.length > 0 ? ` It changes on line ${lines.join(" and ")}.` : "",
    ].join(""),
    topic: "Q1",
  };
}
