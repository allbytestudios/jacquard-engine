// Playing a milestone's game with the learner's own program. What differs from game to game is in tables.ts.
import { parse } from "acorn";
import { Play } from "lucide";
import { transform } from "sucrase";
import { compile } from "../compile";
import { button, element } from "../ui";
import { explainError } from "./errors";
import type { Problem } from "./program";
import { rich } from "./rich";
import { boards } from "./tables";

/** How long the program may take between two turns, before it is taken to be stuck in a loop. */
const LIMIT_MS = 3000;

/** Turns the learner's program into one that waits: with `asks` "playerChooses", `playerChooses()` becomes `(await playerChooses())`. */
export function waiting(source: string, asks: string): { code: string } | { error: Problem } {
  const compiled = compile(source);
  if ("error" in compiled) return { error: { message: compiled.error, ...(compiled.line && { line: compiled.line }) } };
  let { code } = transform(source, { transforms: ["typescript"], disableESTransforms: true });
  const calls: { start: number; end: number }[] = [];
  let inFunction = false;
  const visit = (node: any, inside: boolean): void => {
    if (Array.isArray(node)) return node.forEach((item) => visit(item, inside));
    if (typeof node?.type !== "string") return;
    if (node.type === "CallExpression" && node.callee.name === asks) {
      calls.push(node);
      inFunction ||= inside;
    }
    const within = inside || /Function/.test(node.type);
    for (const value of Object.values(node)) if (typeof value === "object") visit(value, within);
  };
  visit(parse(code, { ecmaVersion: "latest", sourceType: "module" }).body, false);
  if (inFunction) return { error: { message: `In this game, you can't use \`${asks}()\` inside a function of your own.` } };
  for (const { start, end } of calls.sort((a, b) => b.start - a.start)) code = `${code.slice(0, start)}(await ${code.slice(start, end)})${code.slice(end)}`;
  return { code };
}

const workerCode = (functions: string, code: string) => `const __send = postMessage.bind(self);
let __next = () => {};
onmessage = (event) => __next(event.data);
console.log = () => {};
const __ask = () => new Promise((resolve) => { __next = resolve; __send({ kind: "ask" }); });
${functions}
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

/** The game itself, played with the learner's program: what is on the table, what it says, and Play. */
export function mountTable(frames: HTMLElement, game: string, code: () => string): Table {
  let stop = () => {};
  let choose = (_: string) => {};
  const board = boards[game]!((value) => choose(value));
  const says = element("p", "jq-table-says");
  says.setAttribute("role", "status");
  const start = button({ icon: Play, label: "Play", hint: "Play with your own program", variant: "brand", onClick: begin });
  const node = element("div", "jq-table", ...board.top, says, board.bottom, start);

  function begin(): void {
    stop();
    board.reset();
    const program = waiting(code(), board.asks);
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
        frame.contentWindow!.postMessage(workerCode(board.functions, program.code), "*");
      } else if (data.kind === "ask") {
        clearTimeout(timer);
        asking = true;
        if (!says.textContent) says.textContent = board.prompt;
        board.allow(true);
      } else if (data.kind === "end") {
        stop();
        says.textContent = board.over();
        start.lastChild!.textContent = "Play again";
      } else if (data.kind === "error") {
        fail({ message: String(data.message).slice(0, 300) });
      } else {
        const text = board.show(data);
        if (text !== undefined) says.textContent = text;
      }
    };
    choose = (value) => {
      if (!asking) return;
      asking = false;
      board.allow(false);
      watch();
      frame.contentWindow!.postMessage(value, "*");
    };
    stop = () => {
      clearTimeout(timer);
      removeEventListener("message", listen);
      frame.remove(); // the worker stops with it, even when it is stuck
      board.allow(false);
      stop = () => {};
    };
    says.textContent = "";
    start.lastChild!.textContent = "Start again";
    addEventListener("message", listen);
    frames.append(frame);
  }

  board.reset();
  says.textContent = "Press Play to run your own program from step 4.";
  return { node, destroy: () => stop() };
}
