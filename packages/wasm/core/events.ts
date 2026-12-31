import { Event } from "./layout";
import { longer } from "./nodes";

/** What happened in the last update, one row each. */
export let events = new StaticArray<i32>(16 * Event.size);
export let eventCount = 0;

export function report(what: i32, node: i32, other: i32): void {
  if ((eventCount + 1) * Event.size > events.length) events = longer(events, events.length * 2);
  const at = eventCount++ * Event.size;
  events[at + Event.what] = what;
  events[at + Event.node] = node;
  events[at + Event.other] = other;
}

export function clearEvents(): void { eventCount = 0; }
