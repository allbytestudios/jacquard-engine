const MOST = 200;

/** What was changed, so that it can be undone. The states themselves must never be changed. */
export class History<State> {
  private past: State[] = [];
  private future: State[] = [];
  private group: string | undefined;

  constructor(private state: State) {}

  get now(): State { return this.state; }
  get canUndo(): boolean { return this.past.length > 0; }
  get canRedo(): boolean { return this.future.length > 0; }

  /**
   * Edits that follow each other in the same group are one step to undo. Each of them starts again from the state before the group: typing 6, 5 and 6
   * again as the number of columns loses nothing.
   */
  edit(change: (before: State) => State, group?: string): void {
    const goesOn = group !== undefined && group === this.group;
    const before = goesOn ? this.past.at(-1)! : this.state;
    const after = change(before);
    if (!goesOn) {
      if (after === before) return;
      this.past.push(before);
      if (this.past.length > MOST) this.past.shift();
    }
    this.future = [];
    this.group = group;
    this.state = after;
  }

  /** The next edit is a step of its own, also in the same group. */
  endGroup(): void {
    this.group = undefined;
  }

  undo(): void {
    this.step(this.past, this.future);
  }

  redo(): void {
    this.step(this.future, this.past);
  }

  private step(from: State[], to: State[]): void {
    this.group = undefined;
    const state = from.pop();
    if (state === undefined) return;
    to.push(this.state);
    this.state = state;
  }
}
