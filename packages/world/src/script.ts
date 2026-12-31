import { Emitter } from "@jacquard-engine/core";
import type { AnyNode, Node } from "./nodes";
import type { World } from "./world";

/**
 * What a node does. Extend it, and attach it to a node in the scene file. Its fields are settings: the file can give them another value.
 * Several small scripts on one node work better than one long one.
 */
export abstract class Script<On extends AnyNode = Node, Signals extends object = object> extends Emitter<Signals> {
  /** What it is attached to, and the world that is in. The engine sets them before `ready`. */
  readonly node!: On;
  readonly world!: World;

  /** Once, when the whole scene is there. */
  ready(): void {}
  /** In every update. `dt` is how many seconds have passed. */
  update(_dt: number): void {}
  /** When its node is removed. */
  removed(): void {}
}

/** A script of any kind, whatever it is attached to and can tell its listeners. */
export type AnyScript = Script<any, any>;
export type ScriptClass<Made extends AnyScript = AnyScript> = new () => Made;
/** The scripts a project has, by the name its scene files use. */
export type Scripts = Readonly<Record<string, ScriptClass>>;
