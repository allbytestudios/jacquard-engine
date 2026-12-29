import { expect, it } from "vitest";
import { synthesize } from "./synth";

const RATE = 8000;
const energy = (samples: Float32Array) => samples.reduce((sum, s) => sum + Math.abs(s), 0);

it("makes samples of the right length, within range", () => {
  const notes = [0, 0, 0, 0].map(() => ({ pitch: 69, start: 0, length: 0.5, volume: 1 }));
  const samples = synthesize(notes, 0.5, RATE);
  expect(samples).toHaveLength(4000);
  expect(samples.every((s) => s >= -1 && s <= 1)).toBe(true);
  expect(energy(samples)).toBeGreaterThan(0);
});

it("carries a ringing note over to the start only when looping", () => {
  const notes = [{ pitch: 69, start: 0.4, length: 0.3 }];
  expect(energy(synthesize(notes, 0.5, RATE).slice(0, 800))).toBe(0);
  expect(energy(synthesize(notes, 0.5, RATE, true).slice(0, 800))).toBeGreaterThan(0);
});
