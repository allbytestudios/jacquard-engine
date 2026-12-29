/**
 * Says in plain words what an error means, with `line` as the line of code it is about. JavaScript's own message stays
 * on the screen too, because that is what learners meet everywhere else.
 */
export function explainError(message: string, line = ""): string | undefined {
  let found = message.match(/^Cannot (read|set) properties of (undefined|null) \((?:reading|setting) '(.+)'\)$/);
  if (found) {
    const [, does, nothing, property] = found;
    const owners = new Set([...line.matchAll(/([\w$]+(?:\.[\w$]+|\[[^\]]*\])*)\.([\w$]+)/g)].filter((match) => match[2] === property).map((match) => match[1]!));
    const [owner] = owners;
    const action = `JavaScript can't ${does} its \`${property}\``;
    if (owners.size !== 1) return `Something on this line is \`${nothing}\`, which means there's no value. That's why ${action}.`;
    const list = owner!.match(/^(.+)\[[^\]]*\]$/)?.[1];
    if (!list) return `\`${owner}\` is \`${nothing}\` here, which means it has no value. That's why ${action}.`;
    return `\`${owner}\` is \`${nothing}\` here: \`${list}\` exists, but it doesn't have a value at that position. That's why ${action}.`;
  }
  found = message.match(/^(.+) is not defined$/);
  if (found) return `There's no variable named \`${found[1]}\` here. Check that you spelled it the same way everywhere, and that a line above creates it with \`const\` or \`let\`.`;
  found = message.match(/^Cannot access '(.+)' before initialization$/);
  if (found) return `\`${found[1]}\` is used before the line that creates it. Move that line up.`;
  if (message === "Assignment to constant variable.") {
    // One `=` where a question belongs. Changing `const` to `let` would only hide that.
    if (/\b(if|while)\s*\(.*[^=!<>]=(?![=>])/.test(line)) return "This line has a single `=`, which gives a variable a new value. To ask whether two values are the same, use `===`.";
    return "This line gives a new value to a variable that was created with `const`. If you want the value to change, create the variable with `let` instead.";
  }
  found = message.match(/^(.+) is not a function$/);
  if (found) return `The parentheses after \`${found[1]}\` try to run it as a function, but it isn't one. Did you spell the name right?`;
  found = message.match(/^(.+) is not iterable$/);
  if (found) return `A \`for...of\` loop needs a list to go through, and \`${found[1]}\` isn't one.`;
  return explainSyntax(message);
}

/** The same for code that can't be read. The parser only knows where it got stuck, so this names the usual causes. */
function explainSyntax(message: string): string | undefined {
  if (message === "Unterminated string constant") return "A string starts here, but the closing quote is missing.";
  if (message === "Unterminated template") return "A template starts here, but the closing backtick is missing.";
  if (message === "Missing initializer in const declaration") return "A `const` needs a value right away, as in `const size = 5;`.";
  const again = message.match(/^Identifier '(.+)' has already been declared$/);
  if (again) return `There's already a variable named \`${again[1]}\`. If you want to give it a new value, leave out \`const\` or \`let\`. Otherwise, choose a different name.`;
  const expected = message.match(/^Unexpected token, expected "(.+)"$/)?.[1];
  if (expected === ",") return "Something is missing here. It's often a closing `)` or `]`, or a comma between two values.";
  if (expected === ";") return "JavaScript expected this line to end sooner. You may be missing a symbol, like `=` or `+`, or have one bracket too many.";
  if (expected) return `A \`${expected}\` is missing here.`;
  if (message === "Unexpected token") return "Something doesn't fit here. You may be missing a word or symbol, or a bracket further up may never be closed.";
  return undefined;
}

/** What to say at a red line, as plain text. */
export const redLine = (message: string) =>
  `JavaScript can't read the code here. ${(explainError(message) ?? `${message}.`).replaceAll("`", "")} The mistake could also be just before this.`;
