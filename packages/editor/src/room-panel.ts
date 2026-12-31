import { cellSize } from "@jacquard-engine/core";
import { button, element, icon } from "@jacquard-engine/studio/src/ui";
import { Copy, Image as ImageIcon, Play, Plus, Shapes, SquarePen, Video, X } from "lucide";
import type { Panel, Shared } from "./editor";
import { nameField, numberField, selectField, switchField } from "./fields";
import { deleteScene, opened, sceneName } from "./object-panel";
import { addShape, picturesOf, shapesOf } from "./objects";
import { RoomView, isSame, type RoomItem } from "./room-view";
import {
  addPicture, addThing, cameraOf, copyThing, drawingOrder, isRoom, matchingPlace, namesBesideThing, picturesIn, picturesOfThing, removePicture, removeThing, renameThing, SCREEN, setCamera, setFront,
  setPicture, setThing, thingsIn,
} from "./rooms";
import { moveForm, scaleForm, type Form, type Place } from "./shapes";
import { shapeFields, shapeLabel, signs } from "./shape-fields";
import { snapTo } from "./shape-tool";

/** How the editor shows rooms. It isn't part of the project. */
const looks = { shapes: true, snap: 1 };

export function roomPanel(shared: Shared, room: string, actions: { play(): void; open(object: string): void }): Panel {
  let chosen: RoomItem | undefined;
  const things = () => thingsIn(shared.project, room), pictures = () => picturesIn(shared.project, room), shapes = () => shapesOf(shared.project, room);
  const choose = (item: RoomItem | undefined) => {
    shared.endGroup();
    chosen = item;
    refresh();
  };
  const fields = shapeFields(shared, room, {
    chosen: () => (chosen?.kind === "shape" ? chosen.index : undefined),
    choose: (index) => choose(index === undefined ? undefined : { kind: "shape", index }),
  });

  /** Changes where something is, or its size. */
  const put = (item: RoomItem, to: { x?: number; y?: number; scale?: number }, what = "place") => shared.edit((before) =>
    item.kind === "thing" ? setThing(before, room, item.index, to) : item.kind === "picture" ? setPicture(before, room, item.index, to) : setCamera(before, room, to), `${what} of ${room} ${item.kind} ${item.index}`);
  const remove = (item: RoomItem) => {
    if (item.kind === "shape") return fields.remove(item.index);
    if (item.kind === "camera") return shared.say("A room needs its camera.");
    chosen = undefined;
    shared.edit((before) => (item.kind === "thing" ? removeThing : removePicture)(before, room, item.index));
  };
  const copy = (item: RoomItem) => {
    if (item.kind !== "thing") return shared.say("Only objects can be copied.");
    chosen = { kind: "thing", index: item.index + 1 };
    shared.edit((before) => copyThing(before, room, item.index, Math.max(8, looks.snap)));
  };
  const placeThing = (object: string, [x, y]: Place) => {
    const before = things().length;
    shared.edit((old) => addThing(old, room, object, x, y));
    // Usually the last one. A room that someone wrote can have more groups, so it is looked up by what it is and where.
    const now = things(), index = now.length > before ? now.map((one) => one.object === object && one.x === x && one.y === y).lastIndexOf(true) : -1;
    choose(index < 0 ? undefined : { kind: "thing", index });
  };

  const view = new RoomView({
    onChoose: choose, onMove: (item, left, down) => put(item, { x: left, y: down }), onDelete: remove, onCopy: copy, onRemove: fields.remove, onForm: (index, form) => fields.put(index, form), onDone: shared.endGroup,
    snap: (place) => snapTo(looks.snap)(place), onDrop: (object, place) => {
      if (isRoom(shared.project.files.scenes[object]!)) shared.say("A room can't be placed in a room.");
      else placeThing(object, snapTo(looks.snap)(place));
    },
  });

  const sizeOf = (sheet: string) => cellSize(shared.pictures.of(shared.project, sheet).image, shared.project.files.sheets[sheet]!);

  // The room
  const title = sceneName(shared, room);
  const showShapes = switchField("Show the shapes", (on) => {
    looks.shapes = on;
    refresh();
  });
  const snap = numberField({ label: "Snap to pixels", hint: "Things you drag stop at every so many pixels.", least: 1, onInput: (value) => (looks.snap = value!) });
  const objects = Object.keys(shared.project.files.scenes).filter((name) => !isRoom(shared.project.files.scenes[name]!));
  const addObject = selectField("Place an object", [["", objects.length > 0 ? "Choose…" : "Make one from a sheet first"], ...objects.map((name) => [name, name] as const)], (object) => {
    addObject.set("");
    if (object === "") return;
    const [first] = picturesOf(shared.project, object);
    placeThing(object, (first && matchingPlace(shared.project, room, first, sizeOf)) ?? view.middle);
  });
  const addSheet = selectField("Add a picture", [["", "Choose…"], ...Object.keys(shared.project.files.sheets).map((name) => [name, name] as const)], (sheet) => {
    addSheet.set("");
    if (sheet === "") return;
    const place = matchingPlace(shared.project, room, { x: 0, y: 0, scale: 1, sheet }, sizeOf) ?? view.middle;
    shared.edit((before) => addPicture(before, room, sheet, ...place));
    choose({ kind: "picture", index: pictures().map(({ front }) => front).lastIndexOf(false) });
  });
  const add = (purpose: "solid" | "area") => {
    const [x, y] = view.middle, { zoom } = cameraOf(shared.project, room), size = Math.round(SCREEN.height / zoom / 6);
    const form: Form = purpose === "solid"
      ? { kind: "outline", corners: [[x - size, y - size / 2], [x + size, y - size / 2], [x + size, y + size / 2], [x - size, y + size / 2]].map(([cx, cy]) => [Math.round(cx!), Math.round(cy!)] as const) }
      : { kind: "box", x, y, width: size * 2, height: size };
    shared.edit((before) => addShape(before, room, purpose, form));
    choose({ kind: "shape", index: shapes().map((shape) => shape.purpose).lastIndexOf(purpose) });
  };
  const list = element("div", "jq-list");

  // What is chosen
  const heading = element("h2");
  const thingName = nameField("Name", (to) => {
    if (chosen?.kind !== "thing") return;
    const { index } = chosen;
    if (to.includes("/")) shared.say("A name can't have a / in it.");
    else if (namesBesideThing(shared.project, room, index).includes(to)) shared.say(`Something in ${room} is already called ${to}.`);
    else shared.edit((before) => renameThing(before, room, index, to));
  });
  const position = (label: string, key: "x" | "y") => numberField({ label, least: -Infinity, step: 0.5, onInput: (value) => { if (chosen) put(chosen, { [key]: value }, key); } });
  const x = position("Across", "x"), y = position("Down", "y");
  const size = numberField({ label: "Size", least: 0.01, step: 0.5, onInput: (value) => { if (chosen) put(chosen, { scale: value }, "size"); } });
  const zoom = numberField({ label: "Zoom", hint: "How much the camera enlarges the room.", least: 0.05, step: 0.5, onInput: (value) => shared.edit((before) => setCamera(before, room, { zoom: value }), `zoom of ${room}`) });
  const front = switchField("In front of the objects", (on) => {
    if (chosen?.kind !== "picture") return;
    const { index } = chosen, before = pictures()[index]!;
    shared.edit((old) => setFront(old, room, index, on));
    choose({ kind: "picture", index: pictures().map((one) => one.sheet === before.sheet && one.x === before.x && one.y === before.y && one.front === on).lastIndexOf(true) });
  });
  const open = button({ icon: SquarePen, label: "Edit this object", hint: "Its picture and shapes, everywhere it is placed", onClick: () => { if (chosen?.kind === "thing") actions.open(things()[chosen.index]!.object); } });
  const copyButton = button({ icon: Copy, label: "Copy", hint: "Copy (Ctrl+D)", onClick: () => { if (chosen) copy(chosen); } });
  const deleteButton = button({ icon: X, label: "Remove from the room", onClick: () => { if (chosen) remove(chosen); } });
  const itemFields = element("div", "jq-properties jq-shape-fields", heading, thingName.element, element("div", "jq-pair", x.element, y.element), size.element, zoom.element, front.element,
    element("div", "jq-actions", open, copyButton, deleteButton));

  function showChosen(): void {
    fields.refresh();
    itemFields.hidden = !chosen || chosen.kind === "shape";
    if (!chosen || chosen.kind === "shape") return;
    const { kind, index } = chosen;
    const at = kind === "camera" ? { ...cameraOf(shared.project, room), scale: 1 } : kind === "thing" ? things()[index]! : pictures()[index]!;
    heading.textContent = kind === "camera" ? "Camera" : kind === "thing" ? "Object" : "Picture";
    thingName.element.hidden = open.hidden = copyButton.hidden = kind !== "thing";
    if (kind === "thing") thingName.set(things()[index]!.name);
    x.set(at.x);
    y.set(at.y);
    size.element.hidden = deleteButton.hidden = kind === "camera";
    size.set(at.scale);
    zoom.element.hidden = kind !== "camera";
    zoom.set(cameraOf(shared.project, room).zoom);
    front.element.hidden = kind !== "picture";
    if (kind === "picture") front.set(pictures()[index]!.front);
  }

  function refresh(): void {
    const allThings = things(), allPictures = pictures(), allShapes = shapes();
    const count = { thing: allThings.length, picture: allPictures.length, shape: allShapes.length, camera: 1 };
    if (chosen && chosen.index >= count[chosen.kind]) chosen = undefined;
    title.set(room);
    showShapes.set(looks.shapes);
    snap.set(looks.snap);
    const item = (label: string, sign: typeof X, to: RoomItem, className = "") => {
      const link = element("button", `jq-link ${className}`, icon(sign), ` ${label}`);
      link.type = "button";
      if (isSame(to, chosen)) link.setAttribute("aria-current", "true");
      link.addEventListener("click", () => choose(to));
      return link;
    };
    list.replaceChildren(item("Camera", Video, { kind: "camera", index: 0 }),
      ...allPictures.map(({ sheet, front: over }, index) => item(over ? `${sheet} (in front)` : sheet, ImageIcon, { kind: "picture", index })),
      ...allShapes.map((shape, index) => item(shapeLabel(shape, "Wall"), signs[shape.purpose], { kind: "shape", index }, `jq-purpose-${shape.purpose}`)),
      ...allThings.map(({ name }, index) => item(name, Shapes, { kind: "thing", index })));
    showChosen();
    view.show({
      drawn: drawingOrder(shared.project, room).map((one) => {
        if (one.kind === "picture") return { item: one, x: allPictures[one.index]!.x, y: allPictures[one.index]!.y, pictures: opened(shared, [allPictures[one.index]!]) };
        const thing = allThings[one.index]!;
        return { item: one, x: thing.x, y: thing.y, pictures: opened(shared, picturesOfThing(shared.project, thing)) };
      }),
      shapes: allShapes, showShapes: looks.shapes, camera: cameraOf(shared.project, room), chosen,
      thingShapes: allThings.flatMap(({ object, x: left, y: down, scale }) => shapesOf(shared.project, object).map((shape) => ({ ...shape, form: moveForm(scaleForm(shape.form, scale), left, down) }))),
    });
  }

  addObject.set("");
  addSheet.set("");
  return {
    middle: element("div", "jq-center", element("p", "jq-hint", "Drag things to their place. Drag objects in from the list on the left. The dashed frame is what the camera shows."), view.element),
    side: element("div", "", element("div", "jq-properties", element("h2", "", "Room"), title.element, button({ icon: Play, label: "Play", variant: "brand", onClick: actions.play }),
      addObject.element, addSheet.element,
      element("div", "jq-pair", button({ icon: Plus, label: "Wall", onClick: () => add("solid") }), button({ icon: Plus, label: "Area", onClick: () => add("area") })),
      element("h2", "", "In this room"), list), itemFields, fields.element,
    element("div", "jq-properties", element("h2", "", "View"), showShapes.element, snap.element, button({ icon: X, label: "Delete room", onClick: () => deleteScene(shared, room) }))),
    refresh,
    destroy: () => view.destroy(),
  };
}
