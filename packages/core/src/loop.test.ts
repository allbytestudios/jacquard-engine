import { expect, it } from "vitest";
import { GameLoop } from "./loop";

function count(rate: number, frames: number[]) {
  const calls = { updates: 0, renders: 0 };
  const loop = new GameLoop({ rate, update: () => void calls.updates++, render: () => void calls.renders++ });
  for (const seconds of frames) loop.advance(seconds);
  return calls;
}

it("updates at a fixed rate whatever the frame rate", () => {
  expect(count(60, Array(144).fill(1 / 144))).toEqual({ updates: 60, renders: 144 });
  expect(count(60, Array(30).fill(1 / 30))).toEqual({ updates: 60, renders: 30 });
});

it("skips long gaps instead of replaying them", () => {
  expect(count(60, [60]).updates).toBe(15);
});
