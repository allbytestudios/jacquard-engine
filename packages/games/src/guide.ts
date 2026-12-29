// The shape of a game's built-in documentation and checks.

/** One thing a learner's function must do. */
export interface Check {
  /** Completes the sentence "Check that...". Shown in the list of tests, and when the check fails. */
  name: string;
  /** For a special case: why it is worth testing, or the mistake it catches. */
  why?: string;
  args: unknown[];
  returns: unknown;
  /** Shown in the guide as an example. */
  example?: true;
  /** Calling the function twice must give two separate arrays or objects. */
  fresh?: true;
}

export interface FunctionGuide {
  /** What it does, in a sentence or two. Text in backticks is code. */
  what: string;
  /** When the game uses it. */
  when: string;
  /** How to build it, one step at a time. */
  steps: string[];
  /** Shown one by one, each giving away more than the last. */
  hints: string[];
  checks: Check[];
}

export interface FileGuide {
  /** What the file is for. */
  what: string;
  /** The named things in the file, in order. Not needed for files with taught functions, which have their own pages. */
  parts?: { name: string; what: string }[];
}

/** One arrow in the diagram of what happens: `from` and `to` are positions in `lanes`. */
export interface FlowStep {
  from: number;
  to: number;
  /** What is passed along, in a few words. */
  label: string;
  text: string;
}

export interface GameGuide {
  /** How the game works, in a few short paragraphs. */
  intro: string[];
  /** What happens, in order, when the player does something. */
  flow: { title: string; lanes: string[]; steps: FlowStep[] };
  /** How the code is divided up, and which of that is a rule and which is a choice. */
  structure: {
    intro: string[];
    groups: { name: string; question: string; what: string }[];
    choices: { what: string; kind: "Language rule" | "Common habit" | "Our choice"; why: string }[];
  };
  /** Lists with this many cells are drawn as a grid in the tests. */
  grid?: { cells: number; columns: number };
  files: Record<string, FileGuide>;
  /** In the order they are taught. */
  functions: Record<string, FunctionGuide>;
}
