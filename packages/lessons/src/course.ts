// The topics and their order. Only topics the owner has approved belong here: see docs/CURRICULUM.md, section 3.0.

export interface Topic {
  id: string;
  title: string;
}

/** Something to build with what was learnt. Completing it opens the groups that follow. */
export interface Milestone {
  id: string;
  title: string;
  /** It can be played. Until then it locks nothing. */
  ready?: true;
}

export interface Group {
  id: string;
  title: string;
  topics: Topic[];
  /** What to build after this group. The lessons are optional, but the next group opens when these are completed. */
  milestones?: Milestone[];
}

export const course: Group[] = [
  {
    id: "1.1",
    title: "Intro to data",
    topics: [
      { id: "D1", title: "Text" },
      { id: "D2", title: "Lists" },
      { id: "D3", title: "Lists of lists" },
      { id: "D4", title: "Objects" },
      { id: "D5", title: "null and undefined" },
    ],
  },
  {
    id: "1.2",
    title: "Intro to types",
    topics: [
      { id: "T1", title: "Types of values, lists and objects" },
      { id: "T2", title: "type and interface" },
      { id: "T3", title: "Unions and enumerations" },
      { id: "T4", title: "Optional values and narrowing" },
      { id: "T5", title: "Read-only data" },
      { id: "T6", title: "What types can't check" },
    ],
  },
  {
    id: "1.3",
    title: "Intro to functions",
    topics: [
      { id: "F1", title: "Inputs and results" },
      { id: "F2", title: "Types for inputs and results" },
      { id: "F3", title: "Schema design" },
      { id: "F4", title: "Scope" },
      { id: "F5", title: "What a test is" },
      { id: "F6", title: "Test coverage" },
    ],
  },
  {
    id: "1.4",
    title: "Reading and debugging",
    topics: [
      { id: "R1", title: "Error messages" },
      { id: "R2", title: "Finding a bug step by step" },
      { id: "R3", title: "The debugger" },
      { id: "R4", title: "Unfamiliar code" },
    ],
    milestones: [
      { id: "guess-the-number", title: "Guess the number" },
      { id: "cinema-seats", title: "Cinema seats" },
    ],
  },
];

/** What learners are expected to know before the course. Tests may use it, and point back to it. */
export const before: Topic[] = [
  { id: "Q1", title: "Values and variables" },
  { id: "Q2", title: "Comparing and logic" },
  { id: "Q3", title: "if, switch and ? :" },
  { id: "Q4", title: "Loops" },
];
