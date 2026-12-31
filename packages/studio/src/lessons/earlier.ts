import type { ProgressStore, TopicRecord } from "./progress";

/** What a notebook keeps: the same as `Saved` in the notebook package. */
interface Saved {
  programs: Record<string, string>;
  passed: string[];
}
interface Store {
  load(id: string): Promise<Saved | undefined>;
  save(id: string, saved: Saved): void | Promise<void>;
}

/**
 * Lets a notebook go on from what someone did in the lesson with the same id, before it was a notebook. Its titles have the names of the old tasks. The old progress stays
 * where it is and is only read. `versions` has the ids of test problems that stood in for each other, by lesson: passing one of them counts for all.
 */
export function withEarlier(store: Store, earlier: Pick<ProgressStore, "load">, versions: Readonly<Record<string, readonly (readonly string[])[]>> = {}): Store {
  let topics: Promise<Record<string, TopicRecord>> | undefined;
  return {
    async load(id) {
      const [saved, all] = await Promise.all([store.load(id), (topics ??= Promise.resolve(earlier.load()))]);
      const before = Object.hasOwn(all, id) ? fromLesson(all[id], versions[id]) : undefined;
      if (!before) return saved;
      // Once there is something of the notebook itself, its programs are the newest. An old one that someone has put back to the start mustn't return.
      return { programs: saved ? saved.programs : before.programs, passed: [...new Set([...(saved?.passed ?? []), ...before.passed])] };
    },
    save: (id, saved) => store.save(id, saved),
  };
}

/** The change that belonged to an example had an id of its own. In a notebook, the example and its change are one program. */
const nameOf = (id: string) => id.replace(/-change$/, "");

function fromLesson(record: unknown, versions: readonly (readonly string[])[] = []): Saved | undefined {
  if (typeof record !== "object" || record === null) return undefined;
  const { tasks, code } = record as Partial<TopicRecord>;
  const passed = new Set(Object.entries(tasks ?? {}).filter(([, right]) => right === true).map(([id]) => nameOf(id)));
  for (const group of versions) if (group.some((id) => passed.has(id))) for (const id of group) passed.add(id);
  const programs = Object.entries(code ?? {}).filter(([, text]) => typeof text === "string").map(([id, text]) => [nameOf(id), text]);
  return { programs: Object.fromEntries(programs), passed: [...passed] };
}
