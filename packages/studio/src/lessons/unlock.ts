import type { Book, Milestone } from "@jacquard-engine/lessons";

/** Switches locking off everywhere, if it turns out not to help. */
const LOCKING = true;

/**
 * The milestone that must be completed before this book opens, or undefined when it is open. Only milestones count:
 * every lesson is optional. A game that can't be played yet locks what follows too, as the owner decided (2026-12-29).
 */
export function lockedBy(books: Pick<Book, "id" | "milestone">[], bookId: string, isDone: (milestoneId: string) => boolean): Milestone | undefined {
  if (!LOCKING) return undefined;
  const before = books.slice(0, Math.max(0, books.findIndex(({ id }) => id === bookId)));
  return before.map(({ milestone }) => milestone).find(({ id }) => !isDone(id));
}
