import type { TypeReport, TypeRequest } from "./check";

/** Far longer than any lesson needs. Types can be written that take forever to work out. */
const LIMIT_MS = 20_000;

interface Waiting {
  resolve(report: TypeReport): void;
  reject(error: Error): void;
  timer: ReturnType<typeof setTimeout>;
}

const waiting = new Map<number, Waiting>();
let started: Promise<Worker> | undefined;
let count = 0;

/**
 * Finds the type errors in a program. The first call downloads the type checker, about 1 MB, and later ones take a moment.
 * It rejects when that download fails, and the next call then tries again.
 */
export async function findTypeErrors(request: TypeRequest): Promise<TypeReport> {
  const worker = await (started ??= start().catch((error: unknown) => {
    started = undefined;
    throw error;
  }));
  const id = ++count;
  return new Promise((resolve, reject) => {
    // One request at a time is worked on, so a slow one keeps the others waiting too: all of them stop.
    const timer = setTimeout(() => stop(worker, "The type checker took too long."), LIMIT_MS);
    waiting.set(id, { resolve, reject, timer });
    worker.postMessage({ id, request });
  });
}

async function start(): Promise<Worker> {
  const { default: code } = await import("../generated/types");
  const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
  const worker = new Worker(url);
  worker.addEventListener("message", ({ data }: MessageEvent<{ id: number; report?: TypeReport; error?: string }>) => {
    URL.revokeObjectURL(url);
    const item = waiting.get(data.id);
    if (!item) return;
    waiting.delete(data.id);
    clearTimeout(item.timer);
    if (data.report) item.resolve(data.report);
    else item.reject(new Error(data.error));
  });
  worker.addEventListener("error", ({ message }) => stop(worker, message));
  return worker;
}

/** Gives up on this worker. The next request starts a new one. */
function stop(worker: Worker, reason: string): void {
  worker.terminate();
  started = undefined;
  for (const { reject, timer } of waiting.values()) {
    clearTimeout(timer);
    reject(new Error(reason));
  }
  waiting.clear();
}
