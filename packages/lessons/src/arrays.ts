/** Fields that people read. Everything else, like code and ids, stays as it is. */
const READ = new Set(["title", "goal", "text", "why", "name", "what", "hints"]);

/** Says "array" where a text says "list", but not in the code inside it, between backticks. */
export const arrayWords = (text: string): string => text.split(/(`[^`]*`)/).map((part, i) => (i % 2 === 1 ? part : part
  .replace(/\b(a|A) list\b/g, (_, a: string) => `${a}n array`)
  .replace(/\blist(s?)\b/g, "array$1")
  .replace(/\bList(s?)\b/g, "Array$1")
  // Last, because these two say what an array is.
  .replace("A **array** solves this. It's one variable that contains many values, in order. JavaScript calls an array an **array**, and you'll see us use both words.",
    "An **array** solves this. It's a list of values: one variable that contains many of them, in order. Some other languages call it a list.")
  .replace("form an array. JavaScript calls it an **array**.", "form an **array**, which is a list of values."))).join("");

/**
 * A released lesson or glossary with "array" in its texts, which the owner chose on 2026-12-30. Visitors keep "list" until the
 * new version is released. Then the texts themselves can change, and this file can go.
 */
export function sayArray<Item>(item: Item, field = ""): Item {
  if (typeof item === "string") return (READ.has(field) ? arrayWords(item) : item) as Item;
  if (Array.isArray(item)) return item.map((value) => sayArray(value, field)) as Item;
  if (typeof item !== "object" || item === null) return item;
  // The name of a drawn list and the values in a check are part of a program. Links keep the titles of their pages.
  const isDrawn = "kind" in item && item.kind === "list";
  return Object.fromEntries(Object.entries(item).map(([key, value]) =>
    [key, isDrawn || ["given", "holds", "output", "items", "links"].includes(key) ? value : sayArray(value, key)])) as Item;
}
