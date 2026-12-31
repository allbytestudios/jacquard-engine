import { describe, expect, it } from "vitest";
import { Random } from "./random";
import { Timers } from "./timers";

describe("timers", () => {
  const run = (timers: Timers, steps: number, dt = 1 / 60) => { for (let i = 0; i < steps; i++) timers.advance(dt); };

  it("call on time, once or again and again, however long the steps are", () => {
    const timers = new Timers(), calls: string[] = [];
    timers.after(1, () => calls.push("once"));
    timers.every(0.25, () => calls.push("again"));
    run(timers, 59);
    expect(calls).toEqual(["again", "again", "again"]);
    run(timers, 1);
    expect(calls.slice(3)).toEqual(["once", "again"]); // both are due now, and this one was made first
    timers.advance(1);
    expect(calls.length).toBe(9);
  });

  it("count from when they were due, so nothing drifts", () => {
    const timers = new Timers(), times: number[] = [];
    const again = () => { times.push(timers.time); if (times.length < 5) timers.after(0.1, again); };
    timers.after(0.1, again);
    run(timers, 1, 0.45);
    run(timers, 1, 0.45);
    expect(times).toEqual([0.1, 0.2, 0.3, 0.4, 0.5].map((time) => expect.closeTo(time, 9)));
  });

  it("wait for the next step with 0 seconds, so they can't hang the game", () => {
    const timers = new Timers();
    let calls = 0;
    const again = () => { calls++; timers.after(0, again); };
    timers.after(0, again);
    run(timers, 3);
    expect(calls).toBe(3);
  });

  it("can be cancelled, one by one, by owner, and by themselves", () => {
    const timers = new Timers(), calls: string[] = [], me = {};
    timers.after(1, () => calls.push("cancelled"))();
    timers.every(1, () => calls.push("mine"), me);
    const stop = timers.every(1, () => { calls.push("stops"); stop(); });
    timers.advance(1);
    timers.cancel(me);
    timers.advance(5);
    expect(calls).toEqual(["mine", "stops"]);
    for (const wrong of [-1, NaN, Infinity]) expect(() => timers.after(wrong, () => {})).toThrow("can't wait");
    expect(() => timers.every(0, () => {})).toThrow("repeat");
  });
});

describe("chance", () => {
  const some = (random: Random, count = 5) => Array.from({ length: count }, () => random.next());

  it("repeats with the same seed, and only then", () => {
    expect(some(new Random("a"))).toEqual(some(new Random("a")));
    const firsts = [0, 1, 2, "", "a", "b", "aa"].map((seed) => new Random(seed).next());
    expect(new Set(firsts).size).toBe(firsts.length);
    // Written down, so that a change to it, which would break saved recordings, is noticed.
    expect(some(new Random("fixed"), 3).map((number) => number.toFixed(6))).toMatchInlineSnapshot(`
      [
        "0.305030",
        "0.369031",
        "0.324014",
      ]
    `);
  });

  it("is spread evenly", () => {
    const random = new Random(7), counts = Array(6).fill(0);
    for (let i = 0; i < 60_000; i++) counts[random.whole(1, 6) - 1]++;
    for (const count of counts) expect(Math.abs(count - 10_000)).toBeLessThan(400);
    expect(Array.from({ length: 10_000 }, () => random.chance(0.25)).filter(Boolean).length / 10_000).toBeCloseTo(0.25, 1);
  });

  it("goes on from a saved state, and has branches that use nothing up", () => {
    const random = new Random("a");
    some(random);
    const { state } = random, next = some(random);
    random.state = state;
    random.branch("loot").next();
    expect(some(random)).toEqual(next);
    expect(random.branch("loot").next()).toBe(new Random("a").branch("loot").next());
    expect(() => (random.state = [1])).toThrow("state");
  });

  it("picks and shuffles without changing the list", () => {
    const list = [1, 2, 3, 4, 5], random = new Random(1);
    expect(random.shuffled(list).sort()).toEqual(list);
    expect(list).toContain(random.pick(list));
    expect(() => random.pick([])).toThrow("empty");
    expect(() => random.whole(6, 1)).toThrow("smaller one first");
  });
});
