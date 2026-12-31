// The books, their chapters and lessons, in order, numbered like versions: book.chapter.lesson. Only topics the owner has approved belong here: see docs/CURRICULUM.md, 3.0.
// `course` is what visitors see. `programming101` is the new division (2026-12-30): one book, with today's books as its chapters. `showDrafts` puts
// it in `course`, so each of its chapters is a `Book` here, until it is released and the old one can go.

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
  /** What to call it, such as "Book 3.0", or "Chapter 3" in the new division. */
  label: string;
  title: string;
  /** The chapters to practise with, without the milestone. */
  chapters: Chapter[];
  milestone: Milestone;
}

type Entry = [id: string, title: string];

function book(id: number, title: string, chapters: Record<string, Entry[]>, [game, name]: Entry): Book {
  const last = `${id}.${Object.keys(chapters).length + 1}`;
  return {
    id: String(id), number: `${id}.0`, label: `Book ${id}.0`, title,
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

/** A chapter of the new division. Its lessons are numbered on through its parts, and the milestone comes last. */
function chapter(id: number, title: string, parts: Record<string, Entry[]>, [game, name]: Entry): Book {
  let count = 0;
  const next = () => `1.${id}.${++count}`;
  return {
    id: String(id), number: String(id), label: `Chapter ${id}`, title,
    chapters: Object.entries(parts).map(([part, entries]) => ({
      number: "", title: part,
      topics: entries.map(([topic, about]) => ({ id: topic, title: about, number: next() })),
    })),
    milestone: { id: game, title: name, chapter: "", number: next() },
  };
}

/** The first book in the new division, decided by the owner on 2026-12-30. Its last chapter is completed with Snake. */
export const programming101: { title: string; about: string; chapters: Book[] } = {
  title: "Software Development Fundamentals",
  about: "Introduction to programming",
  chapters: [
    chapter(1, "First steps", {
      Lessons: [
        ["E1", "The editor"],
        ["E2", "Mistakes and errors"],
        ["Q1", "Values and variables"],
        ["Q2", "Comparing and logic"],
        ["Q3", "if, switch and ? :"],
        ["Q4", "Loops"],
      ],
    }, ["rock-paper-scissors", "Rock, paper, scissors"]),
    chapter(2, "Strings and arrays", {
      Lessons: [
        ["D1", "Strings"],
        ["D2", "Arrays"],
        ["D3", "Arrays of arrays"],
        ["D4", "Objects"],
        ["D5", "null, undefined and NaN"],
      ],
    }, ["guess-the-word", "Guess the word"]),
    chapter(3, "Types and functions", {
      Types: [
        ["T1", "Types"],
        ["T3", "Unions and enumerations"],
        ["T4", "Optional values and narrowing"],
        ["T6", "What types can't check"],
      ],
      Functions: [
        ["F1", "Inputs and results"],
        ["F2", "Types for inputs and results"],
        ["F4", "Scope"],
        ["F5", "Writing test cases"],
      ],
    }, ["guess-the-number", "Guess the number"]),
    chapter(4, "Interfaces and objects", {
      Interfaces: [
        ["O1", "Maps"],
        ["T2", "Interfaces"],
        ["F3", "The shape of your data"],
        ["T5", "Read-only data"],
      ],
      Objects: [
        ["O2", "Functions inside objects"],
        ["B4", "Many objects of one kind"],
        ["O3", "Keeping the inside private"],
        ["O4", "Testing from the outside"],
      ],
    }, ["battleship", "Battleship"]),
    chapter(5, "Reading and debugging", {
      Lessons: [
        ["R1", "Error messages"],
        ["R2", "Finding a bug step by step"],
        ["R3", "The debugger"],
        ["R4", "Unfamiliar code"],
      ],
    }, ["broken-game", "A broken game to repair"]),
    chapter(6, "Two larger games", {
      Lessons: [["D6", "Making a copy"]],
      Games: [["tic-tac-toe", "Tic-tac-toe"]],
    }, ["snake", "Snake"]),
  ],
};

/** The lessons of a book, in order. */
export const topicsOf = ({ chapters }: Pick<Book, "chapters">): Topic[] => chapters.flatMap(({ topics }) => topics);
