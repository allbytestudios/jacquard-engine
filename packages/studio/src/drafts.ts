/** Keeps changed files, and whether the guide is open, in this browser. `owner` separates people who share a computer. */
export class Drafts {
  private readonly key: string;
  private readonly guideKey: string;

  constructor(gameId: string, owner = "") {
    this.key = `jacquard:draft:${owner}:${gameId}`;
    this.guideKey = `jacquard:guide:${owner}:${gameId}`;
  }

  load(): Record<string, string> {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(this.key) ?? "{}");
      if (typeof saved !== "object" || saved === null) return {};
      return Object.fromEntries(Object.entries(saved).filter(([, source]) => typeof source === "string"));
    } catch {
      return {}; // unreadable, or the browser blocks storage
    }
  }

  /** Returns false when the browser could not save. */
  save(files: Record<string, string>): boolean {
    try {
      if (Object.keys(files).length === 0) localStorage.removeItem(this.key);
      else localStorage.setItem(this.key, JSON.stringify(files));
      return true;
    } catch {
      return false;
    }
  }

  /** Whether the guide was left open or shut, or undefined when nobody has chosen yet. */
  loadGuideOpen(): boolean | undefined {
    try {
      const saved = localStorage.getItem(this.guideKey);
      return saved === null ? undefined : saved === "open";
    } catch {
      return undefined;
    }
  }

  saveGuideOpen(open: boolean): void {
    try {
      localStorage.setItem(this.guideKey, open ? "open" : "shut");
    } catch {
      // Not worth a message: the guide is one click away.
    }
  }
}
