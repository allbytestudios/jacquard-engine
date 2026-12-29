import type { CheckResult } from "./checks/run";

/** "unfinished" is written but not passing, when nobody has asked what is wrong. */
export type Status = "blank" | "checking" | "unfinished" | "failing" | "passing";

/** How far the learner is with each function. */
export class Progress {
  private blanks = new Set<string>();
  private readonly unfinished = new Set<string>();
  private readonly results = new Map<string, CheckResult>();
  /** Also has the failures nobody asked about. */
  private readonly newest = new Map<string, CheckResult>();
  private readonly listeners: (() => void)[] = [];

  constructor(readonly ids: string[]) {}

  onChange(listener: () => void): void {
    this.listeners.push(listener);
  }

  /** Says which functions are not written yet. */
  setBlanks(blanks: string[]): void {
    if (blanks.length === this.blanks.size && blanks.every((id) => this.blanks.has(id))) return;
    this.blanks = new Set(blanks);
    this.forget(blanks);
  }

  /** Forgets how these functions did. */
  forget(ids: string[]): void {
    for (const id of ids) {
      this.results.delete(id);
      this.newest.delete(id);
      this.unfinished.delete(id);
    }
    this.changed();
  }

  set(id: string, result: CheckResult): void {
    this.newest.set(id, result);
    this.results.set(id, result);
    this.unfinished.delete(id);
    this.changed();
  }

  /** Records a result nobody asked for: a pass counts, but a failure is not explained. */
  setQuietly(id: string, result: CheckResult): void {
    if (JSON.stringify(this.newest.get(id)) === JSON.stringify(result)) return; // also keeps an explanation that is still true
    if (!result.failure) return this.set(id, result);
    this.newest.set(id, result);
    this.results.delete(id);
    this.unfinished.add(id);
    this.changed();
  }

  /** How the last tests went, whether or not someone asked. For the list of tests, which is opened to see this. */
  latest(id: string): CheckResult | undefined {
    return this.newest.get(id);
  }

  /** The result to show without being asked: a pass, or a failure someone did ask about. */
  result(id: string): CheckResult | undefined {
    return this.results.get(id);
  }

  status(id: string): Status {
    if (this.blanks.has(id)) return "blank";
    if (this.unfinished.has(id)) return "unfinished";
    const result = this.results.get(id);
    if (!result) return "checking";
    return result.failure ? "failing" : "passing";
  }

  get passing(): number {
    return this.ids.filter((id) => this.status(id) === "passing").length;
  }

  /** The first function, in teaching order, that isn't done. */
  get next(): string | undefined {
    return this.ids.find((id) => this.status(id) !== "passing");
  }

  private changed(): void {
    for (const listener of this.listeners) listener();
  }
}
