import type { Lesson, Project } from "./lesson";
import { text } from "./texts/d1-text";
import { lists } from "./texts/d2-lists";
import { listsOfLists } from "./texts/d3-lists-of-lists";
import { objects } from "./texts/d4-objects";
import { nothing } from "./texts/d5-null-and-undefined";
import { theEditor } from "./texts/e1-the-editor";
import { mistakes } from "./texts/e2-mistakes";
import { variables } from "./texts/q1-variables";
import { comparing } from "./texts/q2-comparing";
import { choices } from "./texts/q3-choices";
import { loops } from "./texts/q4-loops";
import { rockPaperScissors } from "./texts/rock-paper-scissors";

export { course, topicsOf, type Book, type Chapter, type Milestone, type Topic } from "./course";
export type * from "./lesson";
export { glossary } from "./texts/glossary";

/** The lessons written so far, by topic. */
export const lessons: Record<string, Lesson> = Object.fromEntries([theEditor, mistakes, variables, comparing, choices, loops, text, lists, listsOfLists, objects, nothing].map((lesson) => [lesson.id, lesson]));

/** The milestones that can be played so far, by id. */
export const projects: Record<string, Project> = { [rockPaperScissors.id]: rockPaperScissors };
