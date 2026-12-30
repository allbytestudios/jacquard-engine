// What differs between the games of the milestones: the functions a game gives the learner's program, once with everything
// picked beforehand (for the steps) and once for playing, and what is on the table.
import type { Picks } from "@jacquard-engine/lessons";
import { Hand, HandFist, Scissors } from "lucide";
import { element, icon } from "../ui";

/** Asking for more than was picked beforehand is an error: that is how a loop that goes on too long is noticed. */
const TOO_MANY = "but the game should be over by now.";

/**
 * The game's own functions as a program that goes above the learner's, with fixed picks. So a check never depends on chance.
 */
export const fixedGame = (picks: Picks): string => ("rounds" in picks ? `const { playerChooses, computerChooses, showRound } = (() => {
  const rounds = ${JSON.stringify(picks.rounds)};
  const turns = [0, 0];
  const last = ["", ""];
  const choose = (who) => {
    if (turns[who] === rounds.length) throw new Error("Your program asked for another choice, ${TOO_MANY}");
    return (last[who] = rounds[turns[who]++][who]);
  };
  return {
    playerChooses: () => choose(0),
    computerChooses: () => choose(1),
    showRound: (result, player, computer) => console.log(last[0] + " against " + last[1] + ": " + (result === "" ? "(no result yet)" : result) + ", " + player + " to " + computer),
  };
})();` : `const { pickWord, playerGuesses, showGame } = (() => {
  const guesses = ${JSON.stringify(picks.guesses)};
  let turn = 0;
  let picked = false;
  return {
    pickWord: () => {
      if (picked) throw new Error("Your program picked a second word. Pick the word only once, before the loop.");
      picked = true;
      return ${JSON.stringify(picks.word)};
    },
    playerGuesses: () => {
      if (turn === guesses.length) throw new Error("Your program asked for another guess, ${TOO_MANY}");
      return guesses[turn++];
    },
    showGame: (shown, wrong, result) => console.log((shown === "" ? "(no word yet)" : shown) + ", " + wrong + " wrong, " + (result === null ? "still going" : result)),
  };
})();`);

/** What is on the table, and how it follows the learner's program. */
export interface Board {
  /** The function that waits for the player. */
  asks: string;
  /** Said at the first turn. */
  prompt: string;
  /** The game's functions for playing. `__send` tells the board something, and `__ask()` waits for the player. */
  functions: string;
  /** Above what is said, and below it. */
  top: HTMLElement[];
  bottom: HTMLElement;
  /** Everything as it is before the first turn. */
  reset(): void;
  /** Whether the player can choose now. */
  allow(can: boolean): void;
  /** Something the functions sent, which could be anything. Gives back what to say, if that changes. */
  show(data: Record<string, unknown>): string | undefined;
  /** Said when the program has ended. */
  over(): string;
}

/** `choose` passes on what the player picked. */
export type MakeBoard = (choose: (value: string) => void) => Board;

const choiceButton = (className: string, onClick: () => void, ...content: (string | Node)[]) => {
  const item = element("button", className, ...content);
  item.type = "button";
  item.disabled = true;
  item.addEventListener("click", onClick);
  return item;
};

const CHOICES = { rock: HandFist, paper: Hand, scissors: Scissors };
type Choice = keyof typeof CHOICES;
const isChoice = (value: unknown): value is Choice => typeof value === "string" && Object.hasOwn(CHOICES, value);

const hands: MakeBoard = (choose) => {
  let mine: Choice | undefined;
  let its: Choice | undefined;
  let points: [number, number] = [0, 0];
  const score = element("p", "jq-table-score");
  const both = element("div", "jq-table-hands");
  const buttons = (Object.keys(CHOICES) as Choice[]).map((choice) => choiceButton("jq-table-choice", () => {
    mine = choice;
    choose(choice);
  }, icon(CHOICES[choice]), choice));
  const hand = (who: string, choice?: Choice) =>
    element("div", "", element("span", "jq-quiet", who), ...(choice ? [icon(CHOICES[choice]), choice] : [element("span", "jq-table-empty", "?")]));
  const draw = () => {
    score.textContent = `You ${points[0]} : ${points[1]} Computer`;
    both.replaceChildren(hand("You", mine), hand("Computer", its));
  };
  return {
    asks: "playerChooses",
    prompt: "Make your choice.",
    functions: `const playerChooses = __ask;
const computerChooses = () => {
  const choice = ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
  __send({ kind: "computer", choice });
  return choice;
};
const showRound = (result, player, computer) => __send({ kind: "round", result: String(result), player: Number(player), computer: Number(computer) });`,
    top: [score, both],
    bottom: element("div", "jq-table-choices", ...buttons),
    reset() {
      mine = its = undefined;
      points = [0, 0];
      draw();
    },
    allow(can) {
      for (const item of buttons) item.disabled = !can;
    },
    show(data) {
      if (data.kind === "computer" && isChoice(data.choice)) its = data.choice;
      if (data.kind !== "round" || typeof data.result !== "string") return;
      points = [Number(data.player), Number(data.computer)];
      draw();
      return data.result.slice(0, 100);
    },
    over() {
      const [player, computer] = points;
      return player === computer ? "The game is over." : player > computer ? "The game is over. You win!" : "The game is over. The computer wins.";
    },
  };
};

const WORDS = [
  "apple", "bread", "bridge", "candle", "castle", "circle", "cloud", "coffee", "desert", "engine", "forest", "garden", "guitar", "hammer",
  "island", "jacket", "kitchen", "ladder", "lemon", "letter", "market", "mirror", "monkey", "music", "orange", "paper", "pencil", "planet",
  "rabbit", "river", "rocket", "school", "silver", "spider", "summer", "table", "ticket", "tiger", "train", "tree", "violin", "window", "winter",
];

const letters: MakeBoard = (choose) => {
  let word = "";
  let shown = "";
  let wrong = 0;
  let result: unknown;
  const used = new Set<string>();
  const place = element("p", "jq-table-word");
  const count = element("p", "jq-quiet");
  const buttons = [..."abcdefghijklmnopqrstuvwxyz"].map((letter) => choiceButton("jq-table-letter", () => {
    used.add(letter);
    choose(letter);
  }, letter));
  const draw = () => {
    place.textContent = shown || "?";
    // Read aloud, a row of lines says nothing.
    place.setAttribute("aria-label", shown ? [...shown].map((sign) => (sign === "_" ? "blank" : sign)).join(", ") : "The word");
    count.textContent = `Wrong guesses: ${wrong} of 8`;
    for (const item of buttons) item.toggleAttribute("data-right", used.has(item.textContent!) && shown.includes(item.textContent!));
  };
  return {
    asks: "playerGuesses",
    prompt: "Guess a letter.",
    functions: `const pickWord = () => {
  const words = ${JSON.stringify(WORDS)};
  const word = words[Math.floor(Math.random() * words.length)];
  __send({ kind: "word", word });
  return word;
};
const playerGuesses = __ask;
const showGame = (shown, wrong, result) => __send({ kind: "game", shown: String(shown), wrong: Number(wrong), result: result === null ? null : String(result) });`,
    top: [place, count],
    bottom: element("div", "jq-table-letters", ...buttons),
    reset() {
      word = shown = "";
      wrong = 0;
      result = undefined;
      used.clear();
      draw();
    },
    allow(can) {
      for (const item of buttons) item.disabled = !can || used.has(item.textContent!);
    },
    show(data) {
      if (data.kind === "word" && typeof data.word === "string") {
        word = data.word.slice(0, 40);
        shown = "_".repeat(word.length);
        draw();
      }
      if (data.kind !== "game" || typeof data.shown !== "string") return;
      shown = data.shown.slice(0, 40);
      wrong = Number(data.wrong);
      result = data.result;
      draw();
      return "Guess another letter.";
    },
    over: () => (result === "won" ? "The game is over. You won!" : result === "lost" ? `The game is over. You lost. The word was "${word}".` : "The game is over."),
  };
};

/** The table of each game, by the milestone's id. */
export const boards: Record<string, MakeBoard> = { "rock-paper-scissors": hands, "guess-the-word": letters };
