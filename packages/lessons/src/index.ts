import { sayArray } from "./arrays";
import { course, programming101 } from "./course";
import { draftIds } from "./drafts";
import type { Lesson, Project } from "./lesson";
import { text } from "./texts/d1-text";
import { lists } from "./texts/d2-lists";
import { listsOfLists } from "./texts/d3-lists-of-lists";
import { objects } from "./texts/d4-objects";
import { nothing } from "./texts/d5-null-and-undefined";
import { nothingNew } from "./texts/d5-null-and-undefined-new";
import { inputsAndResults } from "./texts/f1-inputs-and-results";
import { functionTypes } from "./texts/f2-types-for-functions";
import { scope } from "./texts/f4-scope";
import { testCases } from "./texts/f5-writing-test-cases";
import { glossary } from "./texts/glossary";
import { theEditor } from "./texts/e1-the-editor";
import { theEditorNew } from "./texts/e1-the-editor-new";
import { mistakes, whatCompilingMeans } from "./texts/e2-mistakes";
import { types } from "./texts/t1-types";
import { unions } from "./texts/t3-unions";
import { optionalValues } from "./texts/t4-optional-values";
import { whatTypesCantCheck } from "./texts/t6-what-types-cant-check";
import { primitives, variables } from "./texts/q1-variables";
import { comparing } from "./texts/q2-comparing";
import { choices } from "./texts/q3-choices";
import { loops } from "./texts/q4-loops";
import { guessTheNumber } from "./texts/guess-the-number";
import { guessTheWord } from "./texts/guess-the-word";
import { rockPaperScissors } from "./texts/rock-paper-scissors";
import { rockPaperScissorsNew } from "./texts/rock-paper-scissors-new";

export { course, programming101, topicsOf, type Book, type Chapter, type Milestone, type Topic } from "./course";
export type * from "./lesson";
export { glossary };

type ById<Item> = Record<string, Item>;
const byId = <Item extends { id: string }>(items: Item[], draft: boolean): ById<Item> =>
  Object.fromEntries(items.filter(({ id }) => draftIds.includes(id) === draft).map((item) => [item.id, item]));

const allLessons = [theEditor, mistakes, variables, comparing, choices, loops, text, lists, listsOfLists, objects, nothing,
  types, unions, optionalValues, whatTypesCantCheck, inputsAndResults, functionTypes, scope, testCases];
const allProjects = [rockPaperScissors, guessTheWord, guessTheNumber];

/** The released lessons, by topic. After `showDrafts` also the others. */
export const lessons: ById<Lesson> = byId(allLessons, false);

/** The released milestones that can be played, by id. After `showDrafts` also the others. */
export const projects: ById<Project> = byId(allProjects, false);

/** "Mistakes and errors", with what a red line means. */
const mistakesNew: Lesson = {
  ...mistakes,
  explain: mistakes.explain.flatMap((block, i) => (i === 2 ? [block, whatCompilingMeans] : [block])),
};

/**
 * New versions of released lessons. Visitors keep the old one, and a preview shows this one. Progress is shared, so the
 * programs in the explanation must stay the same and in the same order. New ones come after them.
 */
export const revisions: ById<Lesson> = byId([
  theEditorNew,
  mistakesNew,
  { ...variables, explain: [...variables.explain, primitives] },
  sayArray(loops),
  { ...sayArray(text), title: "Strings" },
  sayArray(lists),
  sayArray(listsOfLists),
  sayArray(objects),
  nothingNew,
], false);

/** The same for milestones. Their steps have other ids, because a program from the old version doesn't work in the new one. */
export const projectRevisions: ById<Project> = byId([rockPaperScissorsNew], false);

/** Whether what isn't released yet is shown: `showDrafts` was called. */
export const news = { shown: false };

/** What the four steps of a lesson are called. `showDrafts` gives them the names of professional work, which the owner chose on 2026-12-30. */
export const stepNames = { explain: "Explain", examples: "Examples", use: "Use it", test: "Final test" };

/** What is written but not released yet. For making its pages: a visitor should only see it with the preview on. */
export const drafts: { lessons: ById<Lesson>; projects: ById<Project> } = { lessons: byId(allLessons, true), projects: byId(allProjects, true) };

const setReady = () => {
  for (const { milestone } of [...course, ...programming101.chapters]) {
    if (projects[milestone.id]) milestone.ready = true;
    else delete milestone.ready;
  }
};
setReady();

/** Adds the drafts and the new versions to `lessons` and `projects`, and the new division and names, for as long as the page is open. */
export function showDrafts(): void {
  news.shown = true;
  Object.assign(lessons, drafts.lessons, revisions);
  Object.assign(projects, drafts.projects, projectRevisions);
  Object.assign(glossary, sayArray(glossary));
  Object.assign(stepNames, { explain: "Spec", examples: "Test cases", use: "Development", test: "Verify" });
  course.splice(0, course.length, ...programming101.chapters);
  setReady();
}
