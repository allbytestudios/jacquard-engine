import { expect, it } from "vitest";
import { Emitter } from "./events";

it("tells a listener that listens once only the first time, also when that causes the next one", () => {
  const emitter = new Emitter<{ rung: number }>();
  const heard: number[] = [];
  emitter.once("rung", (count) => {
    heard.push(count);
    emitter.emit("rung", count + 1);
  });
  emitter.emit("rung", 1);
  emitter.emit("rung", 5);
  expect(heard).toEqual([1]);
});

it("can stop listening before the first time", () => {
  const emitter = new Emitter<{ rung: number }>();
  const heard: number[] = [];
  const stop = emitter.once("rung", (count) => heard.push(count));
  stop();
  emitter.emit("rung", 1);
  expect(heard).toEqual([]);
});
