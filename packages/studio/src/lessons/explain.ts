import { typescriptLanguage } from "@codemirror/lang-javascript";
import { glossary, type GlossaryEntry } from "@jacquard-engine/lessons";
import type { SyntaxNode } from "@lezer/common";
import { madeNames } from "@jacquard-engine/studio/src/tools";

export interface Explained extends GlossaryEntry {
  /** Where it stands in the code. */
  from: number;
  to: number;
}

/** Names that come with a game, with their explanations. */
type Names = Record<string, GlossaryEntry>;

/** Explains the word or sign at a position in a program: one of JavaScript's own, or a name the program made. */
export function explainAt(code: string, at: number, above: string[] = [], names: Names = {}): Explained | undefined {
  const node = read(code).resolveInner(at, 1);
  if (node.firstChild && !["String", "TemplateString"].includes(node.name)) return undefined; // between the words
  const entry = explainNode(code, node, above, names);
  // The parser names keywords after themselves.
  const isKeyword = /^[a-z]+$/.test(node.name) && node.name === code.slice(node.from, node.to);
  return entry && { ...entry, ...(isKeyword && { what: `This is a **keyword**, so it's part of the language itself. ${entry.what}` }), from: node.from, to: node.to };
}

/** Everything in a program that has an explanation, once each, in the order it first appears. */
export function explainAll(code: string, above: string[] = [], names: Names = {}): Explained[] {
  const found = new Map<string, Explained>();
  read(code).cursor().iterate((ref) => {
    const { node } = ref;
    if (node.firstChild && node.name !== "TemplateString") return;
    const entry = explainNode(code, node, above, names);
    if (entry && !found.has(entry.title)) found.set(entry.title, { ...entry, from: node.from, to: node.to });
  });
  return [...found.values()];
}

/** The last program that was read, because one is usually asked about word by word. */
let last: { code: string; node: SyntaxNode } | undefined;
const read = (code: string): SyntaxNode => {
  if (last?.code !== code) last = { code, node: typescriptLanguage.parser.parse(code).topNode };
  return last.node;
};

function explainNode(code: string, node: SyntaxNode, above: string[], names: Names): GlossaryEntry | undefined {
  const text = code.slice(node.from, node.to);
  const parent = node.parent?.name ?? "";
  switch (node.name) {
    case "Number": return glossary.number;
    case "String": return glossary[parent === "LiteralType" ? "type text" : "text"];
    case "TemplateString": case "InterpolationStart": case "InterpolationEnd": return glossary.template;
    case "LineComment": case "BlockComment": return glossary.comment;
    case "PropertyName": case "PropertyDefinition": return (node.name === "PropertyName" && known(`.${text}`)) || { ...glossary.property!, title: text, what: `\`${text}\` is a **property**: a value with a name that belongs to an object.` };
    case "VariableName": case "VariableDefinition": return (Object.hasOwn(names, text) ? names[text] : undefined) ?? explainName(code, text) ?? explainAbove(above, text) ?? known(text) ?? {
      title: text,
      what: `Nothing in this program creates \`${text}\`. It could be a spelling mistake, or a part of JavaScript that we don't explain here yet.`,
    };
    case "Equals": return glossary[parent === "TypeAliasDeclaration" ? "type =" : "set ="];
    case "TypeDefinition": case "TypeName": return known(`type ${text}`) ?? explainType(code, text) ?? above.map((other) => explainType(other, text)).find(Boolean);
    case "Optional": return glossary["type ?"];
    case "[": case "]": return glossary[parent === "ArrayType" ? "type [" : parent === "MemberExpression" ? "position [" : "list ["];
    case "{": case "}": return glossary[parent === "ObjectType" ? "type {" : parent.startsWith("Object") ? "object {" : "block {"];
    case "(": case ")": return glossary[parent === "ArgList" ? "call (" : parent === "ParamList" ? "input (" : parent === "ParenthesizedType" ? "type (" : "group ("];
    case ";": return glossary[parent === "ObjectType" ? "type ;" : parent === "ForSpec" || node.parent?.parent?.name === "ForSpec" ? "in-between ;" : "end ;"];
    case "for": return glossary[node.parent?.getChild("ForOfSpec") ? "for of" : "for"];
    case ":": return parent === "TypeAnnotation" && node.parent?.parent?.name === "FunctionDeclaration" ? glossary["result :"] : parent === "TypeAnnotation" ? glossary["type :"] : parent === "Property" ? glossary["property :"] : parent.endsWith("Label") ? glossary["case :"] : parent === "ConditionalExpression" ? glossary["?"] : undefined;
    default: return parent === "ConditionalExpression" && text === ":" ? glossary["?"] : known(text);
  }
}

/** A type that the program gave a name. */
function explainType(code: string, name: string): GlossaryEntry | undefined {
  const made = code.match(new RegExp(`\\btype ${name} = ([^;\\n]+)`));
  return made ? { title: name, what: `\`${name}\` is a name that the programmer chose for a type. It means \`${made[1]!.trim()}\`.`, topic: "T3" } : undefined;
}

/** A name from a program above. */
function explainAbove(above: string[], name: string): GlossaryEntry | undefined {
  const source = [...above].reverse().find((program) => madeNames(program).includes(name));
  const entry = source && explainName(source, name);
  return entry ? { ...entry, what: `This comes from one of the programs above. ${entry.what}` } : undefined;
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
  const kind = `\`${name}\` is a name that the programmer chose`;
  if (spec.name === "ForOfSpec") {
    const list = textOf(spec.getChild("of")?.nextSibling);
    return { title: name, what: `${kind}. In each round of the loop, it's the next value of \`${list}\`.`, topic: "Q4" };
  }
  if (spec.name === "FunctionDeclaration") return { title: name, what: `${kind} for a function. It's created on line ${line(made.from)}, and its lines only run when the function is called.`, topic: "F1" };
  if (spec.name === "ParamList" && spec.parent?.name === "FunctionDeclaration") {
    return { title: name, what: `${kind} for an input of the function \`${textOf(spec.parent.getChild("VariableDefinition"))}\`. It gets its value when that function is called.`, topic: "F1" };
  }
  if (spec.name !== "VariableDeclaration") return { title: name, what: `${kind}, on line ${line(made.from)}.` };
  const equals = made.nextSibling?.name === "Equals" ? made.nextSibling : made.nextSibling?.nextSibling;
  const start = equals?.name === "Equals" ? textOf(equals.nextSibling) : "";
  const short = start.replace(/\s+/g, " ");
  const lines = [...changed].sort((a, b) => a - b);
  return {
    title: name,
    what: [
      `${kind} for a variable. It's created on line ${line(made.from)}`,
      start ? ` and starts as \`${short.length > 60 ? `${short.slice(0, 59)}…` : short}\`.` : ", without a value yet.",
      lines.length > 0 ? ` It changes on line ${lines.join(" and ")}.` : "",
    ].join(""),
    topic: "Q1",
  };
}
