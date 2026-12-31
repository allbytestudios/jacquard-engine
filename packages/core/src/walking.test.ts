import { describe, expect, it } from "vitest";
import { directionOf, isFacing } from "./direction";
import { heldDirection, KeyInput, walkingKeys } from "./keys";

it("knows what is in front of someone", () => {
  const at = { x: 0, y: 0 };
  expect(isFacing(at, "up", { x: 0, y: -10 })).toBe(true);
  expect(isFacing(at, "up", { x: 10, y: -10 })).toBe(true);
  expect(isFacing(at, "up", { x: 10, y: 0 })).toBe(false);
  expect(isFacing(at, "downLeft", { x: -10, y: 10 })).toBe(true);
  expect(isFacing(at, "down", { x: 0, y: -10 })).toBe(false);
});

it("finds the nearest of eight directions", () => {
  expect(directionOf({ x: 0, y: -1 })).toBe("up");
  expect(directionOf({ x: -1, y: 1 })).toBe("downLeft");
  expect(directionOf({ x: 10, y: 1 })).toBe("right");
  expect(directionOf({ x: -10, y: -1 })).toBe("left");
  expect(directionOf({ x: 0, y: 0 })).toBeUndefined();
});

describe("KeyInput", () => {
  const setup = () => {
    const target = new EventTarget();
    const keys = new KeyInput(target, walkingKeys);
    const send = (type: string, code = "", more = {}) => {
      const event = Object.assign(new Event(type, { cancelable: true }), { code, ...more });
      target.dispatchEvent(event);
      return event;
    };
    return { keys, send };
  };

  it("points where the held keys point, and opposite keys cancel out", () => {
    const { keys, send } = setup();
    send("keydown", "KeyD");
    send("keydown", "ArrowUp");
    expect(heldDirection(keys)).toEqual({ x: 1, y: -1 });
    send("keydown", "KeyA");
    expect(heldDirection(keys)).toEqual({ x: 0, y: -1 });
  });

  it("stays held while one of two keys for the same thing is down", () => {
    const { keys, send } = setup();
    send("keydown", "KeyW");
    send("keydown", "ArrowUp");
    send("keyup", "KeyW");
    expect(keys.isDown("up")).toBe(true);
    send("keyup", "ArrowUp");
    expect(keys.isDown("up")).toBe(false);
  });

  it("reports a press once, and leaves shortcuts and other keys to the browser", () => {
    const { keys, send } = setup();
    const pressed: string[] = [];
    keys.on("press", (action) => pressed.push(action));
    expect(send("keydown", "KeyS").defaultPrevented).toBe(true);
    send("keydown", "KeyS", { repeat: true });
    expect(send("keydown", "KeyA", { ctrlKey: true }).defaultPrevented).toBe(false);
    expect(send("keydown", "F5").defaultPrevented).toBe(false);
    expect(pressed).toEqual(["down"]);
  });

  it("lets go of everything when the window loses focus", () => {
    const { keys, send } = setup();
    send("keydown", "KeyS");
    send("blur");
    expect(keys.isDown("down")).toBe(false);
  });
});
