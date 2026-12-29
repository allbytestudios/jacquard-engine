import { expect, it } from "vitest";
import { Progress } from "./progress";

const pass = { passed: 2, total: 2 };
const fail = (detail: string) => ({ passed: 1, total: 2, failure: { name: "it works", detail } });

it("explains a failure only when someone asked", () => {
  const progress = new Progress(["a", "b"]);
  progress.setBlanks(["b"]);
  expect([progress.status("a"), progress.status("b")]).toEqual(["checking", "blank"]);
  progress.setQuietly("a", fail("1"));
  expect(progress.status("a")).toBe("unfinished");
  expect(progress.result("a")).toBeUndefined();
  expect(progress.latest("a"), "for the list of tests").toEqual(fail("1"));

  progress.set("a", fail("1"));
  expect(progress.status("a")).toBe("failing");
  progress.setQuietly("a", fail("1"));
  expect(progress.status("a"), "still true").toBe("failing");
  progress.setQuietly("a", fail("2"));
  expect(progress.status("a"), "out of date").toBe("unfinished");
});

it("turns green quietly, and back when it breaks", () => {
  const progress = new Progress(["a"]);
  progress.setQuietly("a", fail("1"));
  progress.setQuietly("a", pass);
  expect([progress.status("a"), progress.passing]).toEqual(["passing", 1]);
  progress.setQuietly("a", fail("1"));
  expect([progress.status("a"), progress.passing]).toEqual(["unfinished", 0]);
  progress.set("a", pass);
  progress.setBlanks(["a"]);
  expect(progress.status("a")).toBe("blank");
  progress.setBlanks([]);
  expect(progress.status("a"), "old results are gone").toBe("checking");
});
