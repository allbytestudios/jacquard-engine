import { before, course, lessons, type PredictTask, type ProgramCheck, type Task, type WriteTask } from "@jacquard-engine/lessons";
import { describe, expect, it } from "vitest";
import { Device, NOBODY } from "./device";
import { explainAll, explainAt } from "./explain";
import { judgeChange, judgePrediction, judgeProgram, writePrediction } from "./judge";
import { parseProgramResult, prepare, type ProgramResult } from "./program";
import { explainIds, LessonProgress, type TopicRecord } from "./progress";
import { memoryRecords } from "./records";
import { lockedBy } from "./unlock";
import { vary } from "./vary";

/** Runs a program as the sandbox does, but right here. */
function run(source: string, given?: ProgramCheck["given"]): ProgramResult {
  const prepared = prepare(source, given);
  if ("error" in prepared) return { output: [], values: {}, error: prepared.error };
  let sent: unknown;
  new Function("self", "postMessage", "console", `const __jqProgram = (...args) => self.__jqProgram(...args);${prepared.script}`)(
    {}, (data: unknown) => (sent = structuredClone(data)), {},
  );
  return parseProgramResult(sent);
}
const changed = (task: PredictTask, source: string) => judgeChange(task.change!, run(source), new Map(task.change!.uses.map((use) => {
  const other = vary(source, use);
  return [use, other === undefined ? undefined : run(other)];
})));
const check = (task: WriteTask, source: string) => task.checks.map((item) => judgeProgram(item, run(source, item.given)));
const passes = (task: WriteTask, source: string) => check(task, source).every(({ passed }) => passed);
/** Runs every program in the explanation. */
const runExplained = (progress: LessonProgress) => explainIds(lessons.D2!).forEach((id) => progress.record(lessons.D2!, { id }, true));
const task = (id: string) => [...lessons.D2!.use, ...lessons.D2!.test.flat()].find((item) => item.id === id) as WriteTask;

describe.each(Object.values(lessons))("lesson $id", (lesson) => {
  const all: Task[] = [...lesson.examples, ...lesson.use, ...lesson.test.flat(), ...lesson.more.examples, ...lesson.more.practice];
  const written = all.filter((item): item is WriteTask => item.kind === "write");
  const predicted = all.filter((item): item is PredictTask => item.kind === "predict");

  it("is an approved topic, and every task has its own id", () => {
    expect(course.flatMap(({ topics }) => topics)).toContainEqual({ id: lesson.id, title: lesson.title });
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it.each(written)("$id: the solution passes, the start and fixed answers do not", (item) => {
    expect(check(item, item.solution).filter(({ passed }) => !passed)).toEqual([]);
    expect(passes(item, item.code)).toBe(false);
    // The right answer to the first check, written down without working it out.
    const fixed = Object.entries(item.checks[0]!.holds!).map(([name, value]) => `var ${name} = ${JSON.stringify(value)};`).join("\n");
    const start = item.code.split("\n").filter((line) => /^const \w+ = .*;$/.test(line) && !Object.keys(item.checks[0]!.holds!).some((name) => line.startsWith(`const ${name} `)));
    expect(check(item, `${start.join("\n")}\n${fixed}`)[0]!.passed).toBe(true);
    expect(passes(item, `${start.join("\n")}\n${fixed}`)).toBe(false);
  });

  it.each(predicted)("$id: prints what the lesson says", ({ code, output }) => {
    expect(run(code)).toMatchObject({ output });
  });

  it.each(predicted.filter(({ change }) => change))("$id: the change can be made, and isn't there yet", (item) => {
    expect(changed(item, item.change!.solution).filter(({ passed }) => !passed)).toEqual([]);
    expect(changed(item, item.code)[0]!.passed).toBe(false);
    expect(changed(item, item.change!.output.map((line) => `console.log(${JSON.stringify(line)});`).join("\n"))[1]!.passed).toBe(false);
  });

  it("explains with programs that run", () => {
    expect(explainIds(lesson).length).toBeGreaterThan(0); // running them is what counts as read
    for (const block of lesson.explain) if (block.kind === "code") expect(run(block.code).error, block.code).toBeUndefined();
  });

  it("says what to make, of which type, and when a loop is needed", () => {
    const writing = [...lesson.use, ...lesson.test.flat(), ...lesson.more.practice].filter((task) => task.kind === "write");
    for (const { id, text, checks, solution } of writing) {
      for (const name of checks.flatMap(({ holds = {} }) => Object.keys(holds))) expect(text, id).toContain(`\`${name}\``);
      expect(text, id).toMatch(/\*\*(number|string|boolean)s?\*\*/);
      if (/\b(for|while) \(/.test(solution)) expect(text, id).toMatch(/\bloop\b/);
    }
  });

  it("gives no result away in a comment before a program has run", () => {
    const shown = [...lesson.explain.flatMap((block) => (block.kind === "code" ? [block.code] : [])), ...predicted.map(({ code }) => code)];
    for (const code of shown) expect(code).not.toContain("//");
  });

  it("tests this topic and earlier ones, in several versions, without hinting at which", () => {
    const order = [...before, ...course.flatMap(({ topics }) => topics)].map(({ id }) => id);
    for (const versions of lesson.test) {
      expect(versions.length).toBeGreaterThan(1);
      expect(new Set(versions.map(({ kind }) => kind)).size).toBe(1);
      for (const { needs = [], title } of versions) {
        expect(needs.length, title).toBeGreaterThan(0);
        for (const id of needs) expect(order.indexOf(id), id).toBeLessThanOrEqual(order.indexOf(lesson.id));
        for (const id of needs) expect(order).toContain(id);
      }
    }
    expect(lesson.test.some(([first]) => !first!.needs!.includes(lesson.id)), "one that needs only earlier topics").toBe(true);
    for (const item of all) if (item.kind === "choice") expect(item.options.filter(({ best }) => best)).toHaveLength(1);
  });
});

describe("running a program", () => {
  it("starts it with other values, and keeps line numbers", () => {
    const source = "const list: number[] = [\n  1,\n  2,\n];\nconst size = list.length;\nlist[9].x;\n";
    expect(prepare(source, { list: [5] })).toMatchObject({ script: expect.stringContaining("const list = [5]\n\n\n;") });
    expect(run("const a = [1, 2];\nconst b = a.length;", { a: [7] }).values).toEqual({ a: { text: "[7]", value: [7] }, b: { text: "1", value: 1 } });
  });

  it("says what keeps a program from starting", () => {
    expect(prepare("const a = 1;\nconst b = ;")).toMatchObject({ error: { line: 2 } });
    expect(prepare("const b = 1;", { a: 2 })).toMatchObject({ error: { message: expect.stringContaining("Keep the line that gives `a`") } });
    expect(prepare("export const a = 1;")).toMatchObject({ error: { message: expect.stringContaining("import or export") } });
  });

  it("keeps what was printed before it stopped", () => {
    expect(run("console.log(1);\nnope;")).toMatchObject({ output: ["1"], values: {}, error: { message: "nope is not defined" } });
  });

  it("does not trust what comes back", () => {
    for (const data of [undefined, null, 3, {}, { output: [1] }, { output: [], values: 3 }]) {
      expect(parseProgramResult(data).error).toEqual({ message: "The program could not run." });
    }
    expect(parseProgramResult("timeout").error!.message).toContain("endless loop");
    expect(parseProgramResult({ output: [], values: [["a", null], 4, ["b", { text: "1", value: 1 }]] }).values).toEqual({ b: { text: "1", value: 1 } });
  });
});

describe("saying what went wrong", () => {
  it("names the variable", () => {
    const total = task("total");
    expect(check(total, "const prices = [4, 10, 6];")[0]!.detail).toBe("There is no variable called `total` outside the loops and blocks.");
    expect(check(total, "const prices = [4, 10, 6];\nlet total = 14;")[0]).toEqual({
      name: "4, 10 and 6 make 20", passed: false, given: [], expected: ["total = 20"], actual: ["total = 14"], detail: "`total` is 14, but it should be 20.",
    });
  });

  it("notices when a list that had to stay the same was changed", () => {
    const source = "const scores = [45, 80, 50, 92];\nconst passed = [];\nwhile (scores.length > 0) { const s = scores.shift(); if (s >= 50) passed.push(s); }";
    expect(check(task("passed"), source).map(({ passed }) => passed)).toEqual([true, true, true, true, false]);
  });

  it.each(["red\nblue\n3", "red, blue, 3", "red blue 3", "red,blue,3", ' "red"  \'blue\'\n\n3 '])("accepts the prediction %j", (answer) => {
    expect(judgePrediction(lessons.D2!.examples[0]!, answer)).toBe(true);
  });

  it.each(["", "red blue", "blue red 3", "red green 3", "redblue3", "red blue 3 3"])("does not accept the prediction %j", (answer) => {
    expect(judgePrediction(lessons.D2!.examples[0]!, answer)).toBe(false);
  });

  it("minds capitals only when the question is about them", () => {
    const item = lessons.D2!.examples[1]!;
    expect([judgePrediction(item, "dev ben cleo"), judgePrediction({ ...item, capitals: true }, "dev ben cleo")]).toEqual([true, false]);
  });

  it("writes an answer as JavaScript would, without correcting the values", () => {
    const [lines, list] = lessons.D2!.examples;
    expect(writePrediction(list!, "dev, Ben, Cleo")).toBe('["Dev", "Ben", "Cleo"]');
    expect(writePrediction(list!, "Ana Ben 3")).toBe('["Ana", "Ben", 3]');
    expect(writePrediction(lines!, "blue, red, 3")).toBe("blue\nred\n3");
    expect(writePrediction(list!, "")).toBe("");
    expect(writePrediction({ ...lines!, output: ["Hello Ana"] }, "Hi Ana")).toBe("Hi Ana");
  });

  it("accepts a list with or without its signs, but an empty one needs them", () => {
    const list = lessons.D2!.examples[1]!;
    for (const answer of ['["Dev", "Ben", "Cleo"]', "[Dev, Ben, Cleo]", "Dev Ben Cleo"]) expect(judgePrediction(list, answer)).toBe(true);
    expect([judgePrediction({ ...list, output: ["[]"] }, "[ ]"), judgePrediction({ ...list, output: ["[]"] }, "")]).toEqual([true, false]);
  });
});

describe("changing the temperatures program to print 8", () => {
  const item = lessons.D2!.examples.find(({ id }) => id === "counting")!;
  const loop = "for (const temperature of temperatures) {\n  if (temperature > 17) {\n    warm = warm + 1;\n  }\n}";
  const verdict = (source: string) => changed(item, source).map(({ passed, detail }) => detail ?? passed);
  const must = "The program must include and use an array (a list) and a loop.";

  it.each([
    ["more values", `const temperatures = [18, 21, 16, 20, 25, 19, 22, 30, 18];\nlet warm = 0;\n${loop}\nconsole.log(warm);`],
    ["another start", `const temperatures = [18, 21, 16];\nlet warm = 6;\n${loop}\nconsole.log(warm);`],
    ["another condition", `const temperatures = [1, 2, 3, 4, 5, 6, 7, 8];\nlet warm = 0;\n${loop.replace("17", "0")}\nconsole.log(warm);`],
    ["other steps", `const temperatures = [18, 21, 16];\nlet warm = 0;\n${loop.replace("+ 1", "+ 4")}\nconsole.log(warm);`],
    ["counting positions", "const t = [1, 2, 3, 4, 5, 6, 7, 8];\nlet n = 0;\nfor (let i = 0; i < t.length; i++) n++;\nconsole.log(n);"],
    ["forEach", "const t = [1, 2, 3, 4, 5, 6, 7, 8];\nlet n = 0;\nt.forEach(() => { n++; });\nconsole.log(n);"],
    ["push", "const t = [];\nt.push(3);\nt.push(5);\nlet n = 0;\nfor (const x of t) n += x;\nconsole.log(n);"],
  ])("accepts %s", (_, source) => expect(verdict(source)).toEqual([true, true]));

  it.each([
    ["nothing but the answer", "console.log(8);", "There is no array in it."],
    ["no loop", "const temperatures = [1, 2, 3, 4, 5, 6, 7, 8];\nconsole.log(temperatures.length);", "There is no loop in it."],
    ["no array", "let warm = 0;\nfor (let i = 0; i < 8; i++) warm++;\nconsole.log(warm);", "There is no array in it."],
    ["a loop that ignores the array", "const t = [1];\nlet warm = 0;\nfor (let i = 0; i < 8; i++) warm++;\nconsole.log(warm);", "It prints the same when the array is empty."],
    ["a loop that changes something else", `const temperatures = [18];\nlet warm = 0;\n${loop}\nconsole.log(8);`, "It prints the same when the array is empty."],
    ["a start of 8 and a loop that does nothing", `const temperatures = [1];\nlet warm = 8;\n${loop}\nconsole.log(warm);`, "It prints the same when the array is empty."],
    ["the array's length beside a loop", "const t = [1, 2, 3, 4, 5, 6, 7, 8];\nfor (const x of t) {}\nconsole.log(t.length);", "It prints the same without the loop."],
    ["the answer inside the loop", "const t = [1, 2];\nlet warm = 0;\nfor (const x of t) warm = 8;\nconsole.log(warm);", "The loop doesn't work out the result from the values in the array."],
  ])("rejects %s", (_, source, reason) => expect(verdict(source)).toEqual([true, `${must} ${reason}`]));

  it("says what it printed instead", () => {
    expect(verdict(item.code)).toEqual(["It prints 2, but it should print 8.", true]);
  });
});

describe("progress", () => {
  const lesson = lessons.D2!;
  const memory = (topics: Record<string, TopicRecord> = {}) => ({ topics, load: () => topics, save: (id: string, topic: TopicRecord) => void (topics[id] = topic) });

  it("completes a topic when every test problem was solved, in any version", async () => {
    const store = memory();
    const progress = await LessonProgress.open(store);
    expect([progress.status("D2"), progress.suggested()?.id]).toEqual(["not started", "D2"]);
    runExplained(progress);
    expect([progress.status("D2"), progress.isDone(lesson, "explain"), progress.isDone(lesson, "use")]).toEqual(["in progress", true, false]);
    lesson.test.forEach((versions, i) => progress.record(lesson, versions[i % 2]!, true));
    expect([progress.status("D2"), progress.isDone(lesson, "use"), progress.suggested()]).toEqual(["completed", false, undefined]);
    expect((await LessonProgress.open(memory(store.topics))).status("D2")).toBe("completed");
  });

  it("gives another version after a mistake, and keeps what was right", async () => {
    const progress = await LessonProgress.open(memory());
    const [first] = progress.test(lesson);
    progress.record(lesson, first!, false);
    progress.nextVersion(lesson, 0);
    const [second] = progress.test(lesson);
    expect(second).not.toBe(first);
    progress.record(lesson, second!, true);
    progress.record(lesson, second!, false);
    progress.nextVersion(lesson, 0);
    expect(progress.test(lesson)[0]).toBe(second);
  });

  it("counts how much is covered", async () => {
    const progress = await LessonProgress.open(memory());
    const parts = explainIds(lesson).length + lesson.examples.length + lesson.use.length + lesson.test.length;
    expect([progress.percent("D2"), progress.percent("D1"), progress.groupPercent("1.1")]).toEqual([0, 0, 0]);
    runExplained(progress);
    progress.record(lesson, lesson.use[0]!, true);
    progress.record(lesson, lesson.use[1]!, false);
    expect(progress.percent("D2")).toBe(Math.floor((100 * (explainIds(lesson).length + 1)) / parts));
    for (const task of [...lesson.use, ...lesson.test.map(([first]) => first!)]) progress.record(lesson, task, true);
    for (const { id } of lesson.examples) progress.record(lesson, { id: `${id}-change` }, true);
    expect([progress.percent("D2"), progress.groupPercent("1.1")]).toEqual([100, 20]);
  });

  it("knows the next step, in the course, a group and a lesson", async () => {
    const progress = await LessonProgress.open(memory());
    expect([progress.suggested("1.1")?.id, progress.suggested("1.2"), progress.nextStep(lesson)]).toEqual(["D2", undefined, "explain"]);
    runExplained(progress);
    for (const item of lesson.examples) progress.record(lesson, item, true);
    expect([progress.nextStep(lesson), progress.isCleared(lesson, lesson.examples[0]!)]).toEqual(["examples", false]);
    for (const { id } of lesson.examples) progress.record(lesson, { id: `${id}-change` }, true);
    expect([progress.nextStep(lesson), progress.isCleared(lesson, lesson.examples[0]!)]).toEqual(["use", true]);
    for (const [first] of lesson.test) progress.record(lesson, first!, true);
    expect([progress.suggested("1.1"), progress.nextStep(lesson)]).toEqual([undefined, undefined]);
  });

  it("keeps the learner's own programs, which don't count as progress", async () => {
    const store = memory();
    const progress = await LessonProgress.open(store);
    progress.saveCode(lesson, "total", "let total = 1;");
    expect([progress.status("D2"), (await LessonProgress.open(store)).code(lesson, "total")]).toEqual(["not started", "let total = 1;"]);
    progress.saveCode(lesson, "total", undefined);
    expect(progress.code(lesson, "total")).toBeUndefined();
  });

});

describe("opening the next group", () => {
  const groups = [
    { id: "a", title: "A", topics: [], milestones: [{ id: "game", title: "Game", ready: true as const }] },
    { id: "b", title: "B", topics: [], milestones: [{ id: "later", title: "Later" }] },
    { id: "c", title: "C", topics: [] },
  ];
  const locks = (...done: string[]) => groups.map(({ id }) => lockedBy(groups, id, (item) => done.includes(item))?.id);

  it("needs the milestones before it, but not one that can't be played yet", () => {
    expect(locks()).toEqual([undefined, "game", "game"]);
    expect(locks("game")).toEqual([undefined, undefined, undefined]);
  });

  it("locks nothing in the course that nobody could open", async () => {
    const progress = await LessonProgress.open({ load: () => ({}), save() {} });
    for (const { id, milestones = [] } of course) {
      if (milestones.every(({ ready }) => !ready)) expect(progress.isUnlocked(id) || progress.lockedBy(id)!.ready, id).toBe(true);
    }
    progress.completeMilestone("guess-the-number");
    expect(progress.isMilestoneDone("guess-the-number")).toBe(true);
  });
});

describe("people on one device", () => {
  const lesson = lessons.D2!;
  const status = async (device: Device) => (await LessonProgress.open(device.progress())).status("D2");

  it("works without a name, and hands that progress to the first person if they want it", async () => {
    const records = memoryRecords();
    const device = await Device.open(records);
    expect([device.person, device.people]).toEqual([undefined, []]);
    runExplained(await LessonProgress.open(device.progress()));
    const ana = await device.add("  Ana ", { keep: true });
    expect([device.person, await status(device)]).toEqual([{ id: ana.id, name: "Ana" }, "in progress"]);
    device.choose(NOBODY);
    expect(await status(device)).toBe("not started");
    expect((await Device.open(records)).people).toEqual([ana]);
  });

  it("keeps people apart, also with the same name, and deletes only the one asked for", async () => {
    const device = await Device.open(memoryRecords());
    const first = await device.add("Sam");
    const progress = await LessonProgress.open(device.progress());
    for (const [problem] of lesson.test) progress.record(lesson, problem!, true);
    const second = await device.add("Sam");
    expect(await status(device)).toBe("not started");
    runExplained(await LessonProgress.open(device.progress()));
    await device.rename(second.id, "Sam B");
    await device.remove(second.id);
    expect([device.person, device.people]).toEqual([undefined, [first]]);
    device.choose(first.id);
    expect(await status(device)).toBe("completed");
    await expect(device.add("  ")).rejects.toThrow("needs a name");
  });
});

describe("explaining a program", () => {
  const code = lessons.D2!.examples.find(({ id }) => id === "counting")!.code;
  const about = (part: string, offset = 0) => explainAt(code, code.indexOf(part) + offset);

  it("knows the language, and what a sign means where it stands", () => {
    expect(about("for (")!.title).toBe("for...of");
    expect(about("> 17")!.title).toBe(">");
    expect(about(".log", 1)!.title).toBe("console.log");
    expect(about("[18")!.title).toBe("[ ] makes a list");
    expect(explainAt("a[0];", 1)!.title).toBe("[ ] reaches into a list");
    expect(explainAt("for (let i = 0; i < 3; i++) {}", 14)!.topic).toBe("Q4");
    expect(about("\n\nfor")).toBeUndefined();
  });

  it("says where the program's own names come from, without giving away the result", () => {
    expect(about("warm")!.what).toBe("`warm` is a name this program made up, for a variable. It is made on line 2 and starts as `0`. It changes on line 6.");
    expect(about("temperature >")!.what).toContain("it holds the next value of `temperatures`");
    expect(explainAt("const q = [1];\nq.push(2);\nq[0] = 3;", 6)!.what).toContain("It changes on line 2 and 3.");
  });

  it("has an explanation for everything in the lessons", () => {
    const all = Object.values(lessons).flatMap((lesson) => [
      ...lesson.explain.flatMap((block) => (block.kind === "code" ? [block.code] : [])),
      ...[...lesson.examples, ...lesson.use, ...lesson.test.flat(), ...lesson.more.examples, ...lesson.more.practice]
        .flatMap((item) => (item.kind === "choice" ? [] : item.kind === "write" ? [item.code, item.solution] : [item.code])),
    ]);
    for (const source of all) {
      for (const { 0: token, index } of source.matchAll(/\w+|[^\s\w]/g)) expect(explainAt(source, index), `${token} in ${source}`).toBeDefined();
    }
    expect(explainAll(code).map(({ title }) => title)).toEqual(expect.arrayContaining(["const", "temperatures", "for...of", "if", "warm"]));
  });

  it("still works while the code has mistakes", () => {
    expect(explainAt("const a = [1, 2;\nfor (", 0)!.title).toBe("const");
    expect(explainAll("")).toEqual([]);
  });
});
