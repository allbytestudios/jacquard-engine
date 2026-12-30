// The shape of a lesson. Lessons are plain data: how they look is up to whoever shows them.

/** A value that can be written as JSON. */
export type Plain = string | number | boolean | null | Plain[] | { [key: string]: Plain };

/** Part of an explanation. In texts, words between backticks are code. */
export type Block =
  | { kind: "text"; text: string }
  /** A program to run. `then` appears once the learner has run it, so that no text gives its result away before. */
  | { kind: "code"; code: string; then?: Block[]; /** For a program that starts out broken: what it could look like once repaired. */ repaired?: string }
  /** A list, to be drawn as boxes with their positions. */
  | { kind: "list"; name: string; items: Plain[] };

interface TaskBase {
  /** Unique within the lesson. Progress is saved under it, so it must never change. */
  id: string;
  title: string;
  /** What to do. */
  text: string;
  /** Topics needed for it. Only the final test has them, for pointing back after a mistake. */
  needs?: string[];
}

/** "What will this program print?" */
export interface PredictTask extends TaskBase {
  kind: "predict";
  code: string;
  /** The lines it prints. */
  output: string[];
  /** Capitals are part of the question. Otherwise "dev" is as good as "Dev". */
  capitals?: true;
  /** Shown after answering, right or wrong. */
  why: string;
  /** What to change in the program afterwards. */
  change?: ChangeTask;
}

/**
 * Something a changed program must really use. Without it, the program must print something else: "list" empties its
 * lists, "loop" takes out its loops, and "each value" doubles its lists, for a result that counts or adds up.
 */
export type ProgramUse = "list" | "loop" | "each value";

/** "Now change the program so that it prints this." There are many right ways. */
export interface ChangeTask {
  text: string;
  /** The lines it must print. */
  output: string[];
  uses: ProgramUse[];
  /** One way to do it. */
  solution: string;
}

/** One thing a program must do. The program is run once for each. */
export interface ProgramCheck {
  /** Completes the sentence "Check that...". */
  name: string;
  /** Starts the program with other values in these variables, so that a fixed answer doesn't pass. */
  given?: Record<string, Plain>;
  /** What these variables must hold when the program has ended. */
  holds?: Record<string, Plain>;
  /** The lines it must print. */
  prints?: string[];
}

/** Write a program, or repair one. */
export interface WriteTask extends TaskBase {
  /** `text` says what the given data is, the name and type of what to make, and whether it needs a loop. */
  kind: "write";
  /** The code to start from. Early problems can start with the loop in place. */
  code: string;
  checks: ProgramCheck[];
  /** Shown one by one, each giving away more than the last. */
  hints: string[];
  /** One way to do it, for after the learner has passed. */
  solution: string;
}

/** Pick the best of several answers. Others may work too, so each one has its reason. */
export interface ChoiceTask extends TaskBase {
  kind: "choice";
  options: { text: string; best?: true; why: string }[];
}

export type Task = PredictTask | WriteTask | ChoiceTask;

/** What a word or sign of the language means, for "Explain this". */
export interface GlossaryEntry {
  title: string;
  what: string;
  example?: string;
  /** The topic that teaches it. */
  topic?: string;
}

export interface Lesson {
  /** The topic's id in the course, such as "D2". */
  id: string;
  title: string;
  /** What the learner can do afterwards. */
  goal: string;
  /** Step 1: what it is, and which problem it solves. */
  explain: Block[];
  /** Step 2: predict, then run and change. */
  examples: PredictTask[];
  /** Step 3: use this one concept. */
  use: WriteTask[];
  /**
   * Step 4: problems that need this topic, earlier ones, or both. Each problem comes in several
   * versions, so that trying again isn't remembering the answer.
   */
  test: Task[][];
  /** Extra help, for when the learner asks. */
  more: { examples: PredictTask[]; practice: WriteTask[]; links: { title: string; url: string }[] };
}

/** What a game's own functions give, picked beforehand, so that nothing depends on chance: the choices in each round, or the word and the guesses. */
export type Picks = { rounds: [player: string, computer: string][] } | { word: string; guesses: string[] };

/** A check on a game. */
export type ProjectCheck = ProgramCheck & Picks;

/** One step of a game. It goes on with the learner's own program from the step before. */
export interface ProjectStep extends Omit<WriteTask, "kind" | "code" | "checks"> {
  checks: ProjectCheck[];
}

/** A milestone: a small game, built step by step as one program, and then played. */
export interface Project {
  /** The milestone's id in the course. */
  id: string;
  title: string;
  goal: string;
  explain: Block[];
  /** The program the first step starts from. */
  code: string;
  /** What is picked when a program in `explain` runs. */
  sample: Picks;
  /** What the game itself gives the program to use. */
  names: Record<string, GlossaryEntry>;
  steps: ProjectStep[];
}
