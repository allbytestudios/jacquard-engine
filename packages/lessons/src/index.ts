import { course } from "./course";
import { draftIds } from "./drafts";
import type { Lesson, Project } from "./lesson";
import { text } from "./texts/d1-text";
import { lists } from "./texts/d2-lists";
import { listsOfLists } from "./texts/d3-lists-of-lists";
import { objects } from "./texts/d4-objects";
import { nothing } from "./texts/d5-null-and-undefined";
import { inputsAndResults } from "./texts/f1-inputs-and-results";
import { scope } from "./texts/f4-scope";
import { theEditor } from "./texts/e1-the-editor";
import { theEditorNew } from "./texts/e1-the-editor-new";
import { mistakes } from "./texts/e2-mistakes";
import { types } from "./texts/t1-types";
import { variables } from "./texts/q1-variables";
import { comparing } from "./texts/q2-comparing";
import { choices } from "./texts/q3-choices";
import { loops } from "./texts/q4-loops";
import { guessTheWord } from "./texts/guess-the-word";
import { rockPaperScissors } from "./texts/rock-paper-scissors";

export { course, topicsOf, type Book, type Chapter, type Milestone, type Topic } from "./course";
export type * from "./lesson";
export { glossary } from "./texts/glossary";

type ById<Item> = Record<string, Item>;
const byId = <Item extends { id: string }>(items: Item[], draft: boolean): ById<Item> =>
  Object.fromEntries(items.filter(({ id }) => draftIds.includes(id) === draft).map((item) => [item.id, item]));

const allLessons = [theEditor, mistakes, variables, comparing, choices, loops, text, lists, listsOfLists, objects, nothing, types, inputsAndResults, scope];
const allProjects = [rockPaperScissors, guessTheWord];

/** The released lessons, by topic. After `showDrafts` also the others. */
export const lessons: ById<Lesson> = byId(allLessons, false);

/** The released milestones that can be played, by id. After `showDrafts` also the others. */
export const projects: ById<Project> = byId(allProjects, false);

/**
 * New versions of released lessons. Visitors keep the old one, and a preview shows this one. Progress is shared, so the
 * programs in the explanation must stay the same and in the same order.
 */
export const revisions: ById<Lesson> = byId([theEditorNew], false);

/** What is written but not released yet. For making its pages: a visitor should only see it with the preview on. */
export const drafts: { lessons: ById<Lesson>; projects: ById<Project> } = { lessons: byId(allLessons, true), projects: byId(allProjects, true) };

const setReady = () => {
  for (const { milestone } of course) {
    if (projects[milestone.id]) milestone.ready = true;
    else delete milestone.ready;
  }
};
setReady();

/** Adds the drafts and the new versions to `lessons`, `projects` and the course, for as long as the page is open. */
export function showDrafts(): void {
  Object.assign(lessons, drafts.lessons, revisions);
  Object.assign(projects, drafts.projects);
  setReady();
}
