# Jacquard Engine

A TypeScript-first **2D** game engine that is **built in the browser and played in the browser**.

- **Runtime:** game loop, scenes, input, 2D rendering (PixiJS), audio, assets.
- **Studio:** an in-browser code editor (CodeMirror 6, with an optional Vim mode, a settings file and `.vimrc`
  support) that compiles TypeScript in the browser and runs it in a sandbox.
- **Games:** ready-made games you build by writing their functions one at a time. Hidden unit tests check each
  function, and once they all pass, the game plays using your code. Tic-tac-toe is the first.
- **Performance:** heavy engine work will run as precompiled WebAssembly modules, called from TypeScript.

Named after the Jacquard machine (1804), the punched-card loom attachment that was the first programmable machine.

> Status: early. The repository has its layout and dependencies; the first milestone (tic-tac-toe playable in the
> studio) is in progress. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Packages

| Package | What it is |
|---|---|
| `@jacquard-engine/core` | Game loop, scenes, game objects, events, timers, input, saving |
| `@jacquard-engine/render` | 2D drawing through PixiJS, behind Jacquard's own interface |
| `@jacquard-engine/audio` | Sound effects and music |
| `@jacquard-engine/assets` | Loads graphics, sounds and music by name (stock defaults; uploads later) |
| `@jacquard-engine/wasm` | The core in WebAssembly: node tree, collision, animation, drawing order |
| `@jacquard-engine/world` | Nodes, scripts and scenes from JSON files, on top of the core |
| `@jacquard-engine/editor` | The visual editor: so far sprite sheets, animations and collision shapes |
| `@jacquard-engine/studio` | The in-browser editor, compiler and sandboxed test runner |
| `@jacquard-engine/lessons` | Coding lessons, as plain data |
| `@jacquard-engine/games` | Ready-made games split into functions to write, with hidden tests |

## Development

```sh
npm install
npm run dev      # playground app
npm test         # unit tests
```

## License

[MIT](LICENSE), except the lesson texts, which are [CC BY-SA 4.0](packages/lessons/src/texts/LICENSE.md)
