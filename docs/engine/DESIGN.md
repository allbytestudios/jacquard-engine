# Design: nodes, scenes and the visual editor

Status: 2026-12-30. Steps A to D and doors are built (section 5). The rest is a design. What to do next is in `README.md`.

**The owner's direction:** everything happens in the browser: writing code, making the game and running it. Import a sprite sheet and say how many frames it
has. See the animation and control its timing. Draw collision shapes at the size of the sprite, and over a background. Place backgrounds and assets, each
with their own collision. Borrow from Godot: a tree of nodes, parents and children, everything is an object. WASM first, and efficient for the web.

## 1. What "WASM first" means here

A browser gives WebAssembly no direct access to the screen, keys or sound: JavaScript has to pass those on. So the engine has three parts:

| Part | Written in | Does |
|---|---|---|
| **Core** | WASM | The node tree, positions, animation, movement, collision, areas, drawing order. The only version: no copy of it in TypeScript |
| **Bridge** | A thin layer of TypeScript | Keys in, the list of pictures out to WebGL, sound, files |
| **Game code** | TypeScript, by the person making the game | The rules: what happens when a chest is opened |

**Measured 2026-12-30** with our own collision code (one room, 16 lines of wall, in Node on the owner's computer; milliseconds for one update):

| Characters | TypeScript | WASM, one call for all | WASM, three calls for each |
|---|---|---|---|
| 100 | 0.076 | 0.014 | 0.046 |
| 1,000 | 0.86 | 0.15 | 0.44 |
| 10,000 | 8.5 | 1.3 | 1.8 |

- About six times faster, with the same positions (they differ by less than 0.0000000000001). The file is 4 KB. Part of the gain is that WASM keeps its numbers
  packed together; the TypeScript version makes new objects.
- **The rule that follows: one call per update.** The core moves everything, then the bridge reads all results from shared memory at once.
- A small room doesn't need this: even 100 characters in TypeScript use half a percent of the 16.7 milliseconds an update may take. The gain is for large scenes and
  slow devices.

**The language of the core: AssemblyScript.** It looks like TypeScript, so people who learn here can read the engine. Its compiler is JavaScript and
WASM itself, about 2.8 MB to download, so it should run in a browser; we still have to try that. Rust and C++ have better tools, but no practical way to compile them in a browser tab.

**Game code (the owner, 2026-12-30): performance first. Ideally TypeScript on a WASM core, unless something faster is worth it.** Measured with one script (chase the player
when near, otherwise wander) on every node, in milliseconds for one update, the core's movement included:

| Scripts | All in WASM | TypeScript on the core's memory | TypeScript, a call for each value |
|---|---|---|---|
| 100 | 0.0005 | 0.0006 | 0.0025 |
| 1,000 | 0.005 | 0.02 | 0.026 |
| 10,000 | 0.046 | 0.74 | 1.26 |

All three ended in the same places, once they used the same sine and cosine. WASM's own differ in the last digit now and then, so replays need one version for both.

**Decided by the owner, 2026-12-30:** the engine is written in WASM, and users write TypeScript only, to start with. Fast scripts (2) come later, if a game needs them.

1. **TypeScript, working directly on the core's memory.** `node.x` reads the shared numbers without a call.
2. **Later, fast scripts as an option:** a script for thousands of nodes can be written in AssemblyScript and compiled in the browser, next to the TypeScript ones. AssemblyScript has no
   union types and no closures, so it isn't the default.
3. **The game runs in a worker** and draws from there, so that the editor and the page can't make it stutter.
4. **Drawing in batches:** the core writes one list of what to draw, and the graphics card draws it in one go. Small pictures are packed into shared sheets.

**Tested 2026-12-30** in Edge on the owner's computer: a WASM core of 4 KB, TypeScript-style scripts on its memory, and our own drawing from a worker inside a sandboxed frame.
Next to it, plain sprites with PixiJS on the page. Milliseconds of processor work for each picture (middle value); the graphics card's own time isn't in it.

| Moving, animated sprites | WASM core and worker | PixiJS on the page |
|---|---|---|
| 1,000 | under 0.1 | 0.3 |
| 10,000 | 0.1 | 1.9 |
| 50,000 | 0.4 | 8.4 |

- Both kept up with the screen. With the page kept 80% busy on purpose, the worker's pictures still came on time.
- The gain comes from three things together: WASM, packed data, and one draw call. The test doesn't say how much each gives. It used one sheet, no text and no sorting by depth.
- **Websites must allow it.** A site that forbids building code from text, as ours do, also blocks WASM. Its policy needs `'wasm-unsafe-eval'` added. That allows WASM only, not `eval`.
- Not tested: phones, Safari and Firefox, and the memory that pictures take.

## 2. Nodes

A game is a tree of nodes. A child moves, scales, hides and is removed together with its parent.

| Node | Is | Like Godot's |
|---|---|---|
| Node | A place, a scale, visible or not, children | Node2D |
| Sprite | A picture, or one frame of a sheet | Sprite2D |
| AnimatedSprite | A sheet with named animations | AnimatedSprite2D |
| Shape | A rectangle, circle, capsule or outline | CollisionShape2D, CollisionPolygon2D |
| Solid | Something you can't walk through; its shapes are its children | StaticBody2D |
| Character | Something that moves and slides along solids | CharacterBody2D |
| Area | Notices who comes in and goes out | Area2D |
| Camera | What the screen shows, and where it stops | Camera2D |
| Backdrop | A layer that moves slower or faster than the camera | ParallaxLayer |
| Sound | An effect or music | AudioStreamPlayer |

**Borrowed from Godot**
- **Scenes inside scenes.** One chest, placed ten times. Each place can have its own name, position and settings.
- **Signals.** "The area was entered" is sent to whoever listens. Scripts can have their own, with types.
- **Settings from code.** The fields of a script are its settings, and a scene file (later the editor) can change them.
- **A few clear moments:** `ready`, `update` and `removed`.
- **Layers with names,** such as walls, people and water. They say what blocks and notices what.
- **Drawing by how far down things stand,** as a switch on the parent (`sorted`).
- **Seeing the running game,** with its live tree and its shapes. That comes with the editor.

**Done differently**
- **Scenes are JSON files** that people can read, compare and review. A mistake in one says where it is and what was expected.
- **Several small scripts on a node,** instead of one long script or deep inheritance.
- **Finding a node checks its kind:** `find("door", Area)`. A wrong name says which names there are. The editor should update names when a node is renamed.
- **Connections are in code,** where they are easy to find.
- **Few kinds of nodes.**
- **A shape can't be stretched unevenly,** because a stretched circle isn't a circle any more.

"Everything is an object" is true for the person who makes the game: `chest.position`, `chest.children`. Inside the core, nodes are rows of numbers, which is what makes it fast.

A small room as a tree:

```text
Room
├─ Backdrop: floor
├─ Solid: walls
│  └─ Shape (outline)
└─ Things (sorted by depth)
   ├─ Player (Character)
   │  ├─ AnimatedSprite
   │  └─ Shape (circle, at the feet)
   ├─ Table (Solid)
   │  ├─ Sprite
   │  └─ Shape (rectangle)
   └─ Chest (a scene of its own)
      ├─ Sprite
      ├─ Solid → Shape
      └─ Area → Shape (where you can open it)
```

## 3. The editor

Five views in the studio. Everything they save is a file in the project, so the code and the pictures always agree.

### 3.1 Import a sprite sheet
- Drop a PNG on the page. Say how many **columns and rows**, or the **size of one frame**. The other is worked out. Margin and gap for sheets that have them.
- It makes a first guess from the size: 264 by 44 is probably 6 frames of 44 by 44. A grid with numbers shows the guess, and it warns when frames don't come out even.
- Mark the **feet**: the point that stands on the floor. It decides the node's position, the drawing order and where shapes belong.
- Sharp or smooth pixels, per sheet.

### 3.2 Animation
- Named animations: which frames, in which order, mirrored or not.
- **Timing:** frames per second for all, or a time for one frame. Loop, once, or back and forth.
- Play, pause, one frame forward or back, slow motion, and the previous frame shown faintly behind it.
- **Eight directions as one set:** fill five, and let the editor mirror the other three.
- **Walk preview:** the floor moves at the character's real speed, so sliding feet are easy to see. It can suggest a timing that fits the length of a step.

### 3.3 Shapes on a sprite
- Draw a rectangle, circle, capsule or outline over the picture, enlarged. Drag corners, add a point on a line, nudge with the arrow keys, snap to pixels.
- Shapes are saved in the sprite's own pixels, measured from the feet. When the sprite is moved or scaled, its shapes go along.
- Several per sprite, each with a purpose: **solid** (blocks) or **area** (notices). For example small feet for walls and a larger area for talking.
- Later: "outline from the picture", from its see-through edge, and different shapes per frame, for an attack.

### 3.4 Scene
- Place a background, then draw walls over it as outlines. Drop in assets from the list; each brings its own shapes.
- The **tree** on the left: drag a node onto another to make it a child. **Properties** on the right.
- Switches to show shapes, areas, the feet and the line that decides who is in front.
- Move, scale, copy, undo and redo, snap to a grid.

### 3.5 Play
- Starts the scene in the same tab, in the sandbox that games already use. With "show shapes" on, you see why someone gets stuck.

## 4. Files

A project has layers, sheets, sets of animations and scenes. `packages/world/src/files.ts` has their exact form, and `apps/playground/room/` is an example.

```json
{
  "layers": ["walls", "people"],
  "sheets": { "hero": { "image": "hero-walk.png", "columns": 6, "rows": 1, "feet": [22, 39] } },
  "animations": { "hero": { "walk-down": { "sheet": "hero", "frames": [0, 1, 2, 3, 4, 5], "framesPerSecond": 6, "repeat": "loop" } } }
}
```

A set of animations can use several sheets. A scene is a tree: `kind`, `name`, properties, `scripts` with their settings, `children`, and `scene` for one that is in another file.

The browser changes some things:
- **It can delete stored projects,** so export and import as one file come first, with a reminder to make a copy. Uploaded pictures never leave the computer.
- **Folders on the computer** only work fully in Chrome and Edge. Other browsers get export and import.
- **It keeps some shortcuts for itself,** such as Ctrl+W.
- **Memory is small, above all on tablets,** so pictures are loaded per scene.
- **A shared game is someone else's code.** It stays in the sandbox, and the page around it keeps its saved games.

## 5. Order of work

| Step | Result | Proof |
|---|---|---|
| **A. Core and files** | The node tree, movement, collision and animation in WASM; scenes and sheets as JSON | The demo room runs from files. The tests of today's TypeScript version pass on the core, and that version is removed |
| **B. Sheets and animation** | 3.1 and 3.2 | Import a new sheet and see it walk, without writing code |
| **C. Shapes** | 3.3 | Give a table its shape, and walk around it |
| **D. Scenes** | 3.4 and 3.5, with the tree | Rebuild the demo room by hand, from pictures only |
| **E. A large scene** | Camera, backdrops, a second room | A real town square, made in the editor |

**Step A was built on 2026-12-30.** `packages/wasm/core/` is the core in AssemblyScript (13 KB), `packages/wasm` shares its memory, and `packages/world` has the nodes, scripts and files. The core
matched the earlier TypeScript version in 300,000 random moves, and that version is gone. Backdrop, Sound, rotation and see-through nodes are not in it yet. PixiJS still draws, on the page and not in a worker.

**Step B was built on 2026-12-30:** `packages/editor`, at `#editor` in the playground. Import pictures, cut them, mark the feet, make animations or all eight directions at once, time them, and walk around.
- The preview is played by the engine's core, so it looks the same in a game. "Walk around" is the engine itself.
- The first guess looks at the see-through parts of a picture. Sheets with frames of the same size that are imported together get the same feet.
- When a sheet is cut into other columns, animations keep the same places of the picture.
- A project is kept in the browser (IndexedDB) and saved as one JSON file with its pictures inside. Pictures from an address are refused, so a project can't call other sites.
- Not yet: names on frames that a script can react to, colors to make see-through, two tabs at the same time (the last one to change something wins).
- A site that shows the editor needs `'wasm-unsafe-eval'` in its policy, and `data:` for pictures.

**Step C was built on 2026-12-30,** in the same editor. An **object** is a small scene of its own: a picture or animation with its shapes, or a character with its feet. Rooms can hold it as they hold any scene.
- Rectangle, circle and outline; solid or area. Drag shapes, corners and lines, nudge with the arrow keys (10 pixels with Shift), or type numbers. Dragging keeps to whole pixels.
- The first guess: the lowest third of the picture is solid, and a character's feet are a circle about half as wide as the body.
- An object has a size, because pictures from different places are often drawn at different sizes. Its shapes grow along.
- "Try it" puts the object in a room with someone to walk with: the project's own character, or a drawn figure. It draws the shapes over the game and says which area he is in.
- Scripts don't run there, because the editor has no code yet. They stay in the file.
- Not yet: capsules, "outline from the picture", other shapes for single frames, and choosing layers.

**Step D was built on 2026-12-30:** rooms. A room is a scene with a camera, and rooms and objects are kept apart in the list by that.
- "Room with this floor" makes one as large as a picture, with walls around it and a camera that shows it. Objects are placed from a list or dragged in. Pictures can be behind the objects or in front of them.
- Drag, nudge, copy (Ctrl+D), remove, size, snap, undo. Walls and areas are the same shapes as in objects. The editor draws in the engine's own order, and a test compares the two.
- A picture as large as one that is already in the room lands exactly on it, because artists draw the layers of a room that way.
- "Play" runs the room in the engine, with the shapes over it if you like. It is on the page itself, not in the sandbox: only scripts that come with the editor run, never code from a project.
- Not yet: other scripts, a tree where one thing can be put in another, and the running game's live tree.

**The first part of step E was built on 2026-12-30:** doors and large rooms. Backdrops are still to do.
- **The engine knows no doors** (the owner's decision). A door is a custom trigger: an area that notices someone, and a script that decides what happens. The engine only has the parts for it: `Area`, `world.go`, `arrive` and `world.memory`.
- `packages/editor/src/starter/door.ts` is a **script to start from**. The editor runs it until a project can hold its own scripts, and then it becomes a file in the project that people can change. It is, as in Godot, on a scene with a setting for the scene behind it. `to` is the room, and `at` is the door there where someone comes out. In front of it they stand
  `distance` away and look the way it `facing` says. So there are no positions to keep for each pair of rooms, and two doors can lead to the same room.
- **Nobody bounces back.** Someone who starts in a door has to step out first, and someone who arrives has to let go of the keys once before that door works again.
- `world.go(room, { at, who })` changes the room. The screen goes dark in a quarter of a second, and meanwhile the game stands still, keys too. The new room is made completely before the old one goes, so with a mistake in it the player stays where
  they were. The player character of the new room arrives, or else the same character is made there.
- The nodes of a room are gone when the player leaves. What has to last goes into `world.memory`, and `this.key` gives a script a name of its own for that. Saved games can be made from it later.
- The **camera** can follow the player (`follow`, `smooth`) and stop at the edges (`limits`). After a door it is there at once.
- In the editor: "New door" on a sheet, "Exit" in a room for a way out without a picture, and "Leads to" for a door that stands in a room. The door on the other side leads back by itself. New names keep doors working.
- Pictures of all rooms are still loaded at the start.

Measured in Node on the owner's computer, in milliseconds for one update of characters that each have a shape and an animation:

| Characters | Moved one by one from TypeScript | Places, areas, animation and drawing order |
|---|---|---|
| 100 | 0.05 | 0.01 |
| 1,000 | 0.5 | 0.2 |
| 10,000 | 5.2 | 3.5 |

## 6. What it gives the Academy

| Part | Teaches |
|---|---|
| Cutting a sheet into frames | Division and remainder; rows and columns |
| Animation timing | Time as an input: `frameAt(seconds)` |
| Shapes | Coordinates; is this point inside? |
| Parents and children | Trees, and functions that call themselves (recursion) |
| Nodes and signals | Objects made of parts, and listening for events |
| Scene files | JSON, and describing data with interfaces |

Learners need the editor for their own room (book 201), not before. Programming 101 doesn't wait for it.

## 7. Compared with Estella (read 2026-12-30, not run)

The first look, on how it is built. What it does is in `specs/`, and what we take from it in `CHOICES.md`.

[Estella](https://github.com/esengine/estella) is a 2D and 3D engine with the same split as ours: a WASM core (C++) and games in TypeScript. We read its code and guides at commit `e5462061`
(26 December 2026). Its engine is Apache 2.0. Its editor is a Windows and Mac download, and has been closed since v0.55.0, the last open version.

Its own figures, not checked by us: the engine file is 2.1 MB (0.67 MB compressed); an ordinary TypeScript script costs 160 to 250 ns for each object in each update on a computer
(1.7 ms for 5,000 objects on a fast phone), and 2 to 10 ns once compiled to WASM.

**To take over as ideas**
- Frames as cells of a grid: cell width and height, margin, spacing; click or drag over cells to add frames. Cutting the sheet again keeps the frames.
- A time for the whole animation and, where needed, for one frame. Names on frames that a script can react to (a footstep).
- Outlines with any number of points, edited by dragging points. An outline that crosses itself is shown as a mistake.
- Movement settings we lack: a small gap to walls, a limit on slides, what a character touched, and which things block which.
- One table describes the memory, and both sides are generated from it, with a check that they match. Views of the memory must be renewed when it grows.
- Play runs a copy of the scene. Afterwards you can keep values you changed while playing. Every edit is one step to undo.
- Speed tests that compare the final positions, so that a fast but wrong version fails.

**Later: compile ordinary TypeScript to WASM.** Estella translates a strict part of TypeScript to WASM, and refuses the rest with a line and a reason. Users keep one language.
It goes through C and a large toolchain, so not in a browser. For us this would be a better "fast script" than AssemblyScript, if we can do it in the browser. Not before a game needs it.

**Different on purpose**
- Estella keeps separate lists of data (entities, components, systems). We keep a tree of nodes, which is easier to learn. Our core can still store the data in packed lists.
- Its core is about 125,000 lines, a good part of it generated, plus 295,000 of TypeScript. Ours must stay small enough to read.
- 2D only, everything in the browser, and an open editor.

Take ideas, not code: Apache 2.0 code would need its licence and notices kept next to our MIT code.
