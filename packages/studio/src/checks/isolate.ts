import { parse, type Statement } from "acorn";
import { transform } from "sucrase";

/**
 * Turns a learner's file into JavaScript in which every taught function except `id` is replaced by the finished one
 * (from `__finished`), so a mistake in one function doesn't fail the checks of another. The learner's own helpers
 * stay. The file must be free of syntax errors.
 */
export function isolate(source: string, id: string, taught: string[]): string {
  const { code } = transform(source, { transforms: ["typescript"], disableESTransforms: true });
  const program = parse(code, { ecmaVersion: "latest", sourceType: "module" });
  let out = "";
  let last = 0;
  for (const node of program.body) {
    const item = node.type === "ExportNamedDeclaration" ? node.declaration : node;
    const name = item && declaredName(item as Statement);
    if (!item || !name || name === id || !taught.includes(name)) continue;
    out += `${code.slice(last, item.start)}function ${name}() { return __finished.${name}.apply(this, arguments); }`;
    last = item.end;
  }
  return transform(out + code.slice(last), { transforms: ["imports"], disableESTransforms: true }).code;
}

function declaredName(node: Statement): string | undefined {
  if (node.type === "FunctionDeclaration") return node.id.name;
  if (node.type !== "VariableDeclaration" || node.declarations.length !== 1) return undefined;
  const target = node.declarations[0]!.id;
  return target.type === "Identifier" ? target.name : undefined;
}
