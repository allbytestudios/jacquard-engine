// Runs in a Web Worker of the page itself. That is safe: it reads a learner's code but never runs it.
import libs from "../generated/type-libs";
import { createTypeChecker, type TypeRequest } from "./check";

const check = createTypeChecker(libs);

addEventListener("message", ({ data }: MessageEvent<{ id: number; request: TypeRequest }>) => {
  try {
    postMessage({ id: data.id, report: check(data.request) });
  } catch (error) {
    postMessage({ id: data.id, error: String(error) });
  }
});
