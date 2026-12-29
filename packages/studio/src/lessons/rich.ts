import { element } from "../ui";

/** Shows `code` and **bold** in a text as such. */
export function rich(text: string): Node[] {
  return text.split(/(`[^`]*`|\*\*[^*]+\*\*)/).filter(Boolean).map((part) => {
    if (part.startsWith("**")) return element("strong", "", part.slice(2, -2));
    return part.startsWith("`") ? element("code", "", part.slice(1, -1)) : document.createTextNode(part);
  });
}
