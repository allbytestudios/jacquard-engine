import type { Group, Milestone } from "@jacquard-engine/lessons";

/** Switches locking off everywhere, if it turns out not to help. */
const LOCKING = true;

/**
 * The milestone that must be completed before this group opens, or undefined when it is open. Only milestones count:
 * every lesson is optional. One that can't be played yet locks nothing, or nobody could get past it.
 */
export function lockedBy(groups: Group[], groupId: string, isDone: (milestoneId: string) => boolean): Milestone | undefined {
  if (!LOCKING) return undefined;
  const before = groups.slice(0, Math.max(0, groups.findIndex(({ id }) => id === groupId)));
  return before.flatMap(({ milestones = [] }) => milestones).find(({ id, ready }) => ready && !isDone(id));
}
