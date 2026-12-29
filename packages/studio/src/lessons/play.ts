// Playing rock, paper, scissors with the learner's own program, and the stand-ins for its buttons while it is being built.
import type { ProjectCheck } from "@jacquard-engine/lessons";
import { parse } from "acorn";
import { Hand, HandFist, Play, Scissors } from "lucide";
import { transform } from "sucrase";
import { compile } from "../compile";
import { button, element, icon } from "../ui";
import { explainError } from "./errors";
import type { Problem } from "./program";
import { rich } from "./rich";

/** How long the program may take between two choices, before it is taken to be stuck in a loop. */
const LIMIT_MS = 3000;

const CHOICES = { rock: HandFist, paper: Hand, scissors: Scissors };
type Choice = keyof typeof CHOICES;
const isChoice = (value: unknown): value is Choice => typeof value === "string" && Object.hasOwn(CHOICES, value);

/**
 * The game's own functions as a program that goes above the learner's. Every choice is fixed beforehand, and asking for
 * more of them is an error: that is how a loop that goes on too long is noticed.
 */
export const fixedRounds = (rounds: ProjectCheck["rounds"]) => `const { playerChooses, computerChooses, showRound } = (() => {
  const rounds = ${JSON.stringify(rounds)};
  const turns = [0, 0];
  const last = ["", ""];
  const choose = (who) => {
    if (turns[who] === rounds.length) throw new Error("Your program asked for another choice, but the game should be over by now.");
    return (last[who] = rounds[turns[who]++][who]);
  };
  return {
    playerChooses: () => choose(0),
    computerChooses: () => choose(1),
    showRound: (result, player, computer) => console.log(last[0] + " against " + last[1] + ": " + (result === "" ? "(no result yet)" : result) + ", " + player + " to " + computer),
  };
})();`;

/** Turns the learner's program into one that waits: `playerChooses()` becomes `(await playerChooses())`. */
export function waiting(source: string): { code: string } | { error: Problem } {
  const compiled = compile(source);
  if ("error" in compiled) return { error: { message: compiled.error, ...(compiled.line && { line: compiled.line }) } };
  let { code } = transform(source, { transforms: ["typescript"], disableESTransforms: true });
  const calls: { start: number; end: number }[] = [];
  let inFunction = false;
  const visit = (node: any, inside: boolean): void => {
    if (Array.isArray(node)) return node.forEach((item) => visit(item, inside));
    if (typeof node?.type !== "string") return;
    if (node.type === "CallExpression" && node.callee.name === "playerChooses") {
      calls.push(node);
      inFunction ||= inside;
    }
    const within = inside || /Function/.test(node.type);
    for (const value of Object.values(node)) if (typeof value === "object") visit(value, within);
  };
  visit(parse(code, { ecmaVersion: "latest", sourceType: "module" }).body, false);
  if (inFunction) return { error: { message: "In this game, you can't use `playerChooses()` inside a function of your own." } };
  for (const { start, end } of calls.sort((a, b) => b.start - a.start)) code = `${code.slice(0, start)}(await ${code.slice(start, end)})${code.slice(end)}`;
  return { code };
}

const workerCode = (code: string) => `const __send = postMessage.bind(self);
let __next = () => {};
onmessage = (event) => __next(event.data);
console.log = () => {};
const playerChooses = () => new Promise((resolve) => { __next = resolve; __send({ kind: "ask" }); });
const computerChooses = () => {
  const choice = ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
  __send({ kind: "computer", choice });
  return choice;
};
const showRound = (result, player, computer) => __send({ kind: "round", result: String(result), player: Number(player), computer: Number(computer) });
(async () => { "use strict"; {${code}
} })().then(() => __send({ kind: "end" }), (error) => __send({ kind: "error", message: String(error?.message ?? error) }));`;

/** Runs one worker, and passes messages on in both directions. */
const PAGE = `<!doctype html><script>
let worker;
addEventListener("message", (event) => {
  if (event.source !== parent) return;
  if (worker) return worker.postMessage(event.data);
  worker = new Worker(URL.createObjectURL(new Blob([event.data], { type: "text/javascript" })));
  worker.onmessage = (event) => parent.postMessage(event.data, "*");
  worker.onerror = (event) => { event.preventDefault(); parent.postMessage({ kind: "error", message: String(event.message) }, "*"); };
});
parent.postMessage({ kind: "ready" }, "*");
</script>`;

export interface Table {
  node: HTMLElement;
  destroy(): void;
}

/** The game itself: buttons for the player, both choices, the points, and what the learner's program says about each round. */
export function mountTable(frames: HTMLElement, code: () => string): Table {
  let stop = () => {};
  let choose = (_: Choice) => {};

  const score = element("p", "jq-table-score");
  const hands = element("div", "jq-table-hands");
  const says = element("p", "jq-table-says");
  says.setAttribute("role", "status");
  const buttons = (Object.keys(CHOICES) as Choice[]).map((choice) => {
    const item = element("button", "jq-table-choice", icon(CHOICES[choice]), choice);
    item.type = "button";
    item.disabled = true;
    item.addEventListener("click", () => choose(choice));
    return item;
  });
  const start = button({ icon: Play, label: "Play", hint: "Play with your own program", variant: "brand", onClick: begin });
  const node = element("div", "jq-table", score, hands, says, element("div", "jq-table-choices", ...buttons), start);

  const allow = (canChoose: boolean) => {
    for (const item of buttons) item.disabled = !canChoose;
  };
  const showScore = (player: number, computer: number) => (score.textContent = `You ${player} : ${computer} Computer`);
  const hand = (who: string, choice?: Choice) =>
    element("div", "", element("span", "jq-quiet", who), ...(choice ? [icon(CHOICES[choice]), choice] : [element("span", "jq-table-empty", "?")]));
  const showHands = (player?: Choice, computer?: Choice) => hands.replaceChildren(hand("You", player), hand("Computer", computer));

  function begin(): void {
    stop();
    showScore(0, 0);
    showHands();
    const program = waiting(code());
    const fail = ({ message, line }: Problem) => {
      stop();
      says.replaceChildren(...rich(`Your program stopped${line ? ` at line ${line}` : ""}: ${explainError(message) ?? message}`));
      start.lastChild!.textContent = "Play again";
    };
    if ("error" in program) return fail(program.error);

    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.hidden = true;
    frame.srcdoc = PAGE;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let mine: Choice | undefined;
    let its: Choice | undefined;
    let points: [number, number] = [0, 0];
    let asking = false;
    const watch = () => {
      clearTimeout(timer);
      timer = setTimeout(() => fail({ message: "It took too long. Is there a loop that never ends?" }), LIMIT_MS);
    };
    // What comes back was made where learner code runs, so it could be anything.
    const listen = ({ source, data }: MessageEvent) => {
      if (source !== frame.contentWindow || typeof data !== "object" || data === null) return;
      if (data.kind === "ready") {
        watch();
        frame.contentWindow!.postMessage(workerCode(program.code), "*");
      } else if (data.kind === "ask") {
        clearTimeout(timer);
        asking = true;
        if (!says.textContent) says.textContent = "Make your choice.";
        allow(true);
      } else if (data.kind === "computer" && isChoice(data.choice)) {
        its = data.choice;
      } else if (data.kind === "round" && typeof data.result === "string") {
        points = [Number(data.player), Number(data.computer)];
        showHands(mine, its);
        showScore(...points);
        says.textContent = data.result.slice(0, 100);
      } else if (data.kind === "end") {
        stop();
        const [player, computer] = points;
        says.textContent = player === computer ? "The game is over." : player > computer ? "The game is over. You win!" : "The game is over. The computer wins.";
        start.lastChild!.textContent = "Play again";
      } else if (data.kind === "error") {
        fail({ message: String(data.message).slice(0, 300) });
      }
    };
    choose = (choice) => {
      if (!asking) return;
      asking = false;
      allow(false);
      mine = choice;
      watch();
      frame.contentWindow!.postMessage(choice, "*");
    };
    stop = () => {
      clearTimeout(timer);
      removeEventListener("message", listen);
      frame.remove(); // the worker stops with it, even when it is stuck
      allow(false);
      stop = () => {};
    };
    says.textContent = "";
    start.lastChild!.textContent = "Start again";
    addEventListener("message", listen);
    frames.append(frame);
  }

  showScore(0, 0);
  showHands();
  says.textContent = "Press Play to run your own program from step 4.";
  return { node, destroy: () => stop() };
}
