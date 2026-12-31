import { afterEach, expect, it, vi } from "vitest";
import { GameLoop, type LoopOptions } from "./loop";

function make(more: Partial<LoopOptions> = {}) {
  const calls = { updates: 0, renders: 0, lost: [] as number[] };
  const loop = new GameLoop({ update: () => void calls.updates++, render: () => void calls.renders++, onLost: (seconds) => calls.lost.push(seconds), ...more });
  return { loop, calls };
}
function count(rate: number, frames: number[]) {
  const { loop, calls: { lost: _, ...calls } } = make({ rate });
  const counted = { ...calls };
  Object.assign(loop["options"], { update: () => void counted.updates++, render: () => void counted.renders++ });
  for (const seconds of frames) loop.advance(seconds);
  return counted;
}
afterEach(() => vi.unstubAllGlobals());

it("updates at a fixed rate whatever the frame rate", () => {
  expect(count(60, Array(144).fill(1 / 144))).toEqual({ updates: 60, renders: 144 });
  expect(count(60, Array(30).fill(1 / 30))).toEqual({ updates: 60, renders: 30 });
});

it("skips long gaps instead of replaying them, and says how much was lost", () => {
  const { loop, calls } = make();
  loop.advance(60);
  expect([calls.updates, loop.steps, loop.lost, calls.lost]).toEqual([15, 15, 59.75, [59.75]]);
});

it("stands still while paused, and goes on without a jump", () => {
  const { loop, calls } = make();
  loop.advance(0.1);
  loop.pause();
  loop.advance(5);
  expect([calls.updates, calls.renders, loop.lost, loop.paused]).toEqual([6, 2, 0, true]);
  loop.resume();
  loop.advance(0.1);
  expect(loop.steps).toBe(12);
});

it("does exactly the steps it is asked for", () => {
  const { loop, calls } = make();
  loop.stepOnce();
  loop.stepOnce(10);
  expect([loop.steps, calls.renders, loop.paused]).toEqual([11, 2, true]);
});

it("stops in the middle of a frame when a step pauses it", () => {
  const { loop } = make({ update: () => { if (loop.steps === 3) loop.pause(); } });
  loop.advance(0.2);
  expect(loop.steps).toBe(3);
});

it("runs slower and faster with steps of the same length", () => {
  const lengths = new Set<number>();
  const { loop } = make({ update: (dt) => void lengths.add(dt) });
  loop.speed = 0.5;
  for (let i = 0; i < 60; i++) loop.advance(1 / 60);
  expect(loop.steps).toBe(30);
  loop.speed = 4;
  for (let i = 0; i < 60; i++) loop.advance(1 / 60);
  expect([loop.steps, [...lengths]]).toEqual([270, [1 / 60]]);
  for (const wrong of [0, -1, 11, NaN]) expect(() => (loop.speed = wrong)).toThrow("speed");
});

it("goes on out of sight only when it should, and never draws there", () => {
  let now = 0, tick = () => {}, frame = (_: number) => {};
  vi.stubGlobal("performance", { now: () => now });
  vi.stubGlobal("requestAnimationFrame", (call: typeof frame) => ((frame = call), 1));
  vi.stubGlobal("cancelAnimationFrame", () => {});
  vi.stubGlobal("setInterval", (call: typeof tick) => ((tick = call), 1));
  vi.stubGlobal("clearInterval", () => {});
  const { loop, calls } = make();
  loop.start();
  frame(0);
  now = 1000;
  tick();
  expect([loop.steps, calls.renders]).toEqual([0, 1]);
  loop.background = true;
  tick(); // a browser may only wake it once a second
  expect([loop.steps, calls.renders, loop.lost]).toEqual([60, 1, 0]);
  now = 1050;
  tick(); // a frame may still come
  frame(1060);
  expect([loop.steps, calls.renders]).toEqual([63, 2]);
  loop.stop();
});
