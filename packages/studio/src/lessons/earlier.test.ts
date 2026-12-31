import { expect, it } from "vitest";
import { memoryRecords } from "../records";
import { Device } from "./device";
import { withEarlier } from "./earlier";

const memory = () => {
  const kept = new Map<string, { programs: Record<string, string>; passed: string[] }>();
  return { kept, load: async (id: string) => structuredClone(kept.get(id)), save: (id: string, saved: { programs: Record<string, string>; passed: string[] }) => void kept.set(id, saved) };
};
const old = { load: () => ({ Q1: { tasks: { "new-value": true, "new-value-change": true, sum: true, wrong: false, "b-2": true }, versions: [1], code: { "new-value-change": "let a = 2;", wrong: "half" } } }) };

it("goes on from an old lesson, also when another version of a test problem was passed", async () => {
  const store = withEarlier(memory(), old, { Q1: [["b-1", "b-2"], ["c-1", "c-2"]] });
  const { programs, passed } = (await store.load("Q1"))!;
  expect(passed.sort()).toEqual(["b-1", "b-2", "new-value", "sum"]);
  expect(programs).toEqual({ "new-value": "let a = 2;", wrong: "half" });
  expect(await store.load("Q2")).toBeUndefined();
});

it("keeps the notebook's own programs, and adds what was passed before", async () => {
  const inner = memory(), store = withEarlier(inner, old);
  await store.save("Q1", { programs: { sum: "mine" }, passed: ["later"] });
  expect(await store.load("Q1")).toEqual({ programs: { sum: "mine" }, passed: ["later", "new-value", "sum", "b-2"] });
  expect(inner.kept.get("Q1")!.passed).toEqual(["later"]);
});

it("survives damaged progress", async () => {
  const bad = { load: () => ({ A: null, B: { tasks: { a: "yes" }, code: { b: 1 } } }) as never };
  const store = withEarlier(memory(), bad);
  expect(await store.load("A")).toBeUndefined();
  expect(await store.load("B")).toEqual({ programs: {}, passed: [] });
});

it("gives a new person the notebooks made without a name, and deletes them with that person", async () => {
  const records = memoryRecords();
  await records.put("notebook//Q1", { programs: {}, passed: ["sum"] });
  await records.put("notebook/other/Q1", { programs: {}, passed: [] });
  const device = await Device.open(records);
  const { id } = await device.add("A", { keep: true });
  expect(Object.keys(await records.all("notebook/")).sort()).toEqual([`${id}/Q1`, "other/Q1"].sort());
  await device.remove(id);
  expect(Object.keys(await records.all("notebook/"))).toEqual(["other/Q1"]);
});
