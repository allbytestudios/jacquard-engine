// The books, their chapters and lessons, in order, numbered like versions: book.chapter.lesson. Only topics the owner has approved belong here: see docs/CURRICULUM.md, 3.0.

export interface Topic {
  /** Progress is saved under it and addresses use it, so it never changes. */
  id: string;
  title: string;
  /** Its book, its chapter and its place in there, such as "3.2.1". Only for showing: it changes when the course does. */
  number: string;
}

export interface Chapter {
  /** Its book and its place in there, such as "3.2". */
  number: string;
  title: string;
  topics: Topic[];
}

/** A small game that uses what was learnt. It is the last chapter of its book, and completing it opens the next book. */
export interface Milestone extends Topic {
  /** The number of its chapter. */
  chapter: string;
  /** It can be played: filled in by `index.ts`, from the games that are written and released. It locks what follows either way. */
  ready?: true;
}

export interface Book {
  /** "1" and up. */
  id: string;
  /** Its number for showing, such as "3.0". */
  number: string;
  title: string;
  /** The chapters to practise with, without the milestone. */
  chapters: Chapter[];
  milestone: Milestone;
}

type Entry = [id: string, title: string];

function book(id: number, title: string, chapters: Record<string, Entry[]>, [game, name]: Entry): Book {
  const last = `${id}.${Object.keys(chapters).length + 1}`;
  return {
    id: String(id), number: `${id}.0`, title,
    chapters: Object.entries(chapters).map(([text, entries], i) => ({
      number: `${id}.${i + 1}`, title: text,
      topics: entries.map(([topic, about], j) => ({ id: topic, title: about, number: `${id}.${i + 1}.${j + 1}` })),
    })),
    milestone: { id: game, title: name, chapter: last, number: `${last}.1` },
  };
}

export const course: Book[] = [
  book(1, "First steps", {
    "First steps": [
      ["E1", "The editor"],
      ["E2", "Mistakes and errors"],
      ["Q1", "Values and variables"],
      ["Q2", "Comparing and logic"],
      ["Q3", "if, switch and ? :"],
      ["Q4", "Loops"],
    ],
  }, ["rock-paper-scissors", "Rock, paper, scissors"]),
  book(2, "Intro to data", {
    "Intro to data": [
      ["D1", "Text"],
      ["D2", "Lists"],
      ["D3", "Lists of lists"],
      ["D4", "Objects"],
      ["D5", "null and undefined"],
    ],
  }, ["guess-the-word", "Guess the word"]),
  book(3, "Types and functions", {
    "Intro to types": [
      ["T1", "Types of values, lists and objects"],
      ["T2", "type and interface"],
      ["T3", "Unions and enumerations"],
      ["T4", "Optional values and narrowing"],
      ["T5", "Read-only data"],
      ["T6", "What types can't check"],
    ],
    "Intro to functions": [
      ["F1", "Inputs and results"],
      ["F2", "Types for inputs and results"],
      ["F3", "Schema design"],
      ["F4", "Scope"],
      ["F5", "What a test is"],
      ["F6", "Test coverage"],
    ],
  }, ["guess-the-number", "Guess the number"]),
  book(4, "Reading and debugging", {
    "Reading and debugging": [
      ["R1", "Error messages"],
      ["R2", "Finding a bug step by step"],
      ["R3", "The debugger"],
      ["R4", "Unfamiliar code"],
    ],
  }, ["battleship", "Battleship"]),
];

/** The lessons of a book, in order. */
export const topicsOf = ({ chapters }: Pick<Book, "chapters">): Topic[] => chapters.flatMap(({ topics }) => topics);
