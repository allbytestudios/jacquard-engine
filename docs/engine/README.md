# Jacquard Engine: start here

For whoever works on the engine and its editor. The Academy (lessons, studio, website) has its own documents: `../CURRICULUM.md` and `../LESSONS.md`.

## What it is

A 2D engine for games that are **made and played in the browser**. The core is WASM (AssemblyScript), games are written in TypeScript, and there is a visual editor for what has to be judged by eye.

**Priorities, decided by the owner:**
1. Performance and efficiency, with the work done in WASM.
2. Quick and convenient to build with, for people and for AI. AI writes most of a game's code.
3. Not a copy of another engine. Godot and Estella are references.

**Fixed:** 2D only. Browser only. Users write TypeScript, never HTML. The engine has no doors, chests or other ready-made game parts; those are starter scripts. Its core stays small enough to read.

## Documents

| Read | For |
|---|---|
| `DESIGN.md` | How the engine and the editor work, what was measured, and what is built |
| `CHOICES.md` | How to decide between ways to do something, game UI, and where to start for each topic |
| `AI.md` | What AI needs: commands, a game that can be read and played, handing over by scene |
| `TRIGGERS.md` | Areas and events: the rules, all types of triggers, and what is missing |
| `specs/` | What Godot and Estella do: 3,702 specs with sources. Look things up by number; don't read it from start to end |

Code: `packages/wasm` (core), `packages/world` (nodes, scripts, scenes, rooms), `packages/render` (PixiJS), `packages/core` (keys, events, loop), `packages/audio`, `packages/assets`, `packages/editor`,
and the example at `#room` and `#editor` in `apps/playground`.

## State on 2026-12-30

| Part | State |
|---|---|
| Nodes, scenes from files, collision, areas, animation, drawing order | Built |
| Editor: sheets, animations, objects with shapes, rooms | Built |
| Large rooms, camera that follows, changing rooms, doors as a starter script | Built |
| Areas that notice other areas, capsules, `Walk.locked`, `Emitter.once`, leaves before enters | **Started.** The code is there and older tests pass, but the new behaviour has no tests yet. See `TRIGGERS.md` |
| Everything else | Not built. The owner asked for the catalogue first, and **decides when building goes on** |

## Proposed order of work

The owner hasn't approved this order yet.

1. **Finish the triggers** (`TRIGGERS.md`): tests for what was started, then what is missing.
2. **Fix the known problems** below.
3. **Commands and one file for each scene** (`AI.md`, sections 2 and 7). The editor, AI and tests then use the same ones.
4. **A game that can be read and played by a program**, with chance from a seed and without pictures.
5. **The connection over MCP.**
6. **Own scripts in the editor,** then backdrops, pictures loaded for each room, sound and rotation as nodes.
7. **Measure game UI drawn both ways** (`CHOICES.md`) before building it.
8. **Drawing from the core in batches, in a worker,** in place of PixiJS on the page. It was much faster in a test (`DESIGN.md`, section 1).

## Known problems

- **A list as a script's setting is shared** by all copies of a scene: `attach` in `packages/world/src/build.ts` hands over the same array (SCENE-014).
- **Keys are heard on the whole window,** so W, A, S and D can't be typed in a field next to a running game (INPUT-066).
- **An error in one script or listener stops the rest of the update** (SIG-030).
- `stopMusic` without a fade may click, and music is decoded as a whole (about 69 MB for 3 minutes). Read in the code, not measured.
- Pictures of all rooms are loaded at the start.
- Fast movers can pass through a thin area without being noticed. Godot has the same limit.
- Two tabs with the same project: the last one to change something wins.

## Working next to the Academy

The Academy has the focus. Both live in this repo, and lessons, studio and engine are separate packages.

| Belongs to the engine | Belongs to the Academy | Shared: tell each other first |
|---|---|---|
| `wasm`, `world`, `editor`, `docs/engine/`, the playground's `room` and `editor` pages | `lessons`, `studio`, `games`, `docs/CURRICULUM.md`, `docs/LESSONS.md` | `core`, `render`, `audio`, `assets`, `scripts/`, `CLAUDE.md`, `package.json` |

- Tic-tac-toe and the studio use `core`, `render`, `audio` and `assets`. A change there must keep their tests and browser checks passing.
- The website pins one commit of this repo, so nothing goes live by itself.
- A site needs `'wasm-unsafe-eval'` (scripts) and `data:` (pictures) in its security policy before it can show a core game or the editor.
- Work in your own worktree, so that half-finished work of one side never ends up in a commit of the other.

## Rules

- Commit, push and publish only after a clear yes from the owner.
- This repo is public. No personal names, and nothing about private games or sites. A pre-push hook checks for some of it.
- Ideas from other engines, never their code or text.
- Measure before saying that something is faster, and compare the results too, so that a fast but wrong version fails.
- Keep commands under a minute or two: split tests and run the parts side by side. The browser checks use port 4173, so run only one `scripts/e2e.mjs` at a time, with the parts you need as arguments.
- `npm run build:core` after a change in `packages/wasm/core/`, and `npm run build` before browser checks. They test what was built last.
