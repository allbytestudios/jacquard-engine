import type { Lesson } from "./lesson";
import { lists } from "./texts/d2-lists";

export { before, course, type Group, type Milestone, type Topic } from "./course";
export type * from "./lesson";
export { glossary } from "./texts/glossary";

/** The lessons written so far, by topic. */
export const lessons: Record<string, Lesson> = Object.fromEntries([lists].map((lesson) => [lesson.id, lesson]));
