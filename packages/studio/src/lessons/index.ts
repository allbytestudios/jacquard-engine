// Everything a page needs to show lessons: see docs/LESSONS.md.
export { course, lessons, projects } from "@jacquard-engine/lessons";
export type * from "@jacquard-engine/lessons";
export type { CheckOutcome } from "./judge";
export type { Problem, ProgramResult } from "./program";
export { mountCodeBox, type CodeBox, type CodeBoxOptions } from "./code-box";
export { mountNotebook, type Notebook, type NotebookOptions } from "./notebook";
export { Device, NOBODY, type Person } from "./device";
export { LessonProgress, type ProgressStore, type StepName, type TopicRecord, type TopicStatus } from "./progress";
export { checkChange, checkChoice, checkPrediction, checkProgram, runProgram, type TaskResult } from "./run";
