import { changedNames, freeNames, madeNames } from "@jacquard-engine/studio/src/tools";

/**
 * Programs in one part of a lesson can use variables from the ones above, as in Jupyter. Nothing stays in memory,
 * though: every run starts clean, and brings along the programs above that it needs. So it never matters what was run
 * before, or how often. Gives those programs, in order.
 */
export function neededPrograms(source: string, above: string[]): string[] {
  const made = above.map((program) => new Set(madeNames(program)));
  const wanted = new Set(freeNames(source));
  const needed: string[] = [];
  for (let i = above.length - 1; i >= 0; i--) {
    const program = above[i]!;
    const makes = [...made[i]!].filter((name) => wanted.has(name));
    const changes = changedNames(program).some((name) => wanted.has(name) && made.slice(0, i).some((names) => names.has(name)));
    if (makes.length === 0 && !changes) continue;
    needed.unshift(program);
    for (const name of makes) wanted.delete(name);
    for (const name of freeNames(program)) wanted.add(name);
  }
  return needed;
}
