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
  // `not (a > 1)` reads as calling a function.
  if (message === "not is not defined") return 'To say "not", JavaScript and TypeScript use `!`, like C, C++, Java and C#. The word `not` comes from other languages, such as Python.';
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
  if (found) return `A \`for...of\` loop needs an array or a string to go through, and \`${found[1]}\` isn't one.`;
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

/** The same for a type error. TypeScript's own message stays on the screen too. */
export function explainTypeError({ code, message }: { code: number; message: string }): string | undefined {
  // A long message ends with its most precise line.
  const found = (pattern: RegExp) => message.split("\n").reverse().map((line) => line.trim().match(pattern)).find(Boolean);
  let parts = found(/^Property '(.+)' is missing in type .* but required in type/);
  if (parts) return `This object needs a property named \`${parts[1]}\`, but it doesn't have one.`;
  parts = found(/^Type .* is missing the following properties from type .*: (.+)$/);
  if (parts) return `This value doesn't have everything that its type asks for. These are missing: ${parts[1]}.`;
  parts = found(/^Object literal may only specify known properties, (?:and|but) '(.+?)' does not exist in type/);
  if (parts) return `The type doesn't have a property named \`${parts[1]}\`. Check the spelling, or leave it out.`;
  if (code === 2322 || code === 2345 || code === 2820) {
    parts = found(/^(?:Type|Argument of type) '(.+?)' is not assignable to (?:type|parameter of type) '(.+?)'\.(?: Did you mean '(.+)'\?)?$/);
    if (parts) return `This needs a value of type \`${parts[2]}\`, but it gets one of type \`${parts[1]}\`.${parts[3] ? ` Did you mean \`${parts[3]}\`?` : ""}`;
  }
  parts = found(/^Property '(.+?)' (?:does not exist|may not exist) on type '(.+?)'\.(?: Did you mean '(.+)'\?)?/);
  if (parts) return `A value of type \`${parts[2]}\` doesn't have \`${parts[1]}\`.${parts[3] ? ` Did you mean \`${parts[3]}\`?` : ""}`;
  parts = found(/^Cannot find name '(.+?)'\./);
  if (parts) return /^(String|Number|Boolean)$/i.test(parts[1]!) || !message.includes("Did you mean")
    ? `There's nothing named \`${parts[1]}\` here. Check the spelling, and that a line above creates it.`
    : `There's nothing named \`${parts[1]}\` here. Did you mean \`${message.match(/Did you mean '(.+)'/)?.[1]}\`?`;
  parts = found(/^(?:'(.+)'|Object) is possibly '(.+)'\.$/);
  if (parts) return `${parts[1] ? `\`${parts[1]}\`` : "This value"} can be \`${parts[2]!.replace("' or '", "\` or \`")}\` here, so check for that first.`;
  parts = found(/^Cannot assign to '(.+)' because it is a read-only property\.$/);
  if (parts) return `\`${parts[1]}\` is read-only, so it can't get a new value.`;
  if (code === 2588) return "This variable was created with `const`, so it can't get a new value. Use `let` if it should change.";
  if (code === 2367) return "These two types have nothing in common, so the answer would always be the same. Is one of the values misspelled, or of the wrong type?";
  if (code === 2362 || code === 2363) return "You can only calculate with numbers, and this value isn't one.";
  if (code === 7006 || code === 7031) return "TypeScript can't work out the type here, so you have to write it, as in `age: number`.";
  if (code === 2678) return "This `case` can never match, because the type doesn't allow that value. Check the spelling.";
  if (code === 2355) return "This function says that it gives something back, but it doesn't have a `return` yet.";
  if (code === 2366) return "This function can reach its end without a `return`, so sometimes it wouldn't give back what it says.";
  if (code === 2454) return "This variable doesn't have a value yet at this point.";
  parts = found(/^Expected (.+) arguments?, but got (\d+)\.$/);
  if (parts) return `This function needs ${parts[1]} ${parts[1] === "1" ? "value" : "values"} between its parentheses, but it gets ${parts[2]}.`;
  return undefined;
}

/** What to say at a red line, as plain text. */
export const redLine = (message: string) =>
  `JavaScript can't read the code here. ${(explainError(message) ?? `${message}.`).replaceAll("`", "")} The mistake could also be just before this.`;
