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
    if (owners.size !== 1) return `Something on this line is \`${nothing}\`, which means that there is no value. So ${action}.`;
    const list = owner!.match(/^(.+)\[[^\]]*\]$/)?.[1];
    if (!list) return `\`${owner}\` is \`${nothing}\` here, which means that it has no value. So ${action}.`;
    return `\`${owner}\` is \`${nothing}\` here: \`${list}\` exists, but it has no value at that position. So ${action}.`;
  }
  found = message.match(/^(.+) is not defined$/);
  if (found) return `There is no variable named \`${found[1]}\` here. Is it spelled the same everywhere, and does a line above make it with \`const\` or \`let\`?`;
  found = message.match(/^Cannot access '(.+)' before initialization$/);
  if (found) return `\`${found[1]}\` is used before the line that makes it. Move that line up.`;
  if (message === "Assignment to constant variable.") return "This line gives a new value to a variable that was made with `const`. If its value has to change, make it with `let`.";
  found = message.match(/^(.+) is not a function$/);
  if (found) return `The brackets after \`${found[1]}\` try to use it as a function, but it isn't one. Is the name spelled right?`;
  found = message.match(/^(.+) is not iterable$/);
  if (found) return `A \`for...of\` loop needs a list to go through, and \`${found[1]}\` isn't one.`;
  return undefined;
}
