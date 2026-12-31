import { describe, expect, it } from "vitest";
import { followsName, keys } from "./keys";

describe("shortcuts on this computer", () => {
  it("are as written, except on a Mac", () => {
    const text = "Press **Ctrl+/**, hold Ctrl, or use Ctrl+Shift+Enter, Shift+Enter, Ctrl+Space, F1 or Shift+F1.";
    expect(keys(text, false)).toBe(text);
    expect(keys(text, true)).toBe("Press **Cmd+/**, hold Cmd, or use Cmd+Shift+Enter, Shift+Enter, Ctrl+Space, Fn+F1 or Fn+Shift+F1.");
  });

  it("don't take a right-click on a Mac for following a name", () => {
    const click = { ctrlKey: true, metaKey: false } as MouseEvent;
    expect([followsName(click, false), followsName(click, true)]).toEqual([true, false]);
    expect(followsName({ ctrlKey: false, metaKey: true } as MouseEvent, true)).toBe(true);
  });
});
