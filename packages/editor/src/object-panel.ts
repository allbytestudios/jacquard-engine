import { button, element, icon } from "@jacquard-engine/studio/src/ui";
import { Footprints, Plus, ScanLine, Square, X } from "lucide";
import type { Panel, Shared } from "./editor";
import { nameField, numberField, selectField } from "./fields";
import {
  addShape, guessBase, guessReach, isCharacter, namesBeside, picturesOf, removeObject, removeShape, renameArea, renameObject, setForm, setPurpose, setSize, setWalkingSpeed, shapesOf,
  usesOfObject, visiblePart, type ObjectShape, type Purpose,
} from "./objects";
import { convert, crossesItself, type Form, type FormKind } from "./shapes";
import { ShapeView } from "./shape-view";

const signs = { solid: Square, area: ScanLine, feet: Footprints };

/** The shapes of an object, over its picture. */
export function objectPanel(shared: Shared, object: string, actions: { tryIt(): void }): Panel {
  const shapes = () => shapesOf(shared.project, object);
  let chosen: number | undefined = shapes().length > 0 ? 0 : undefined;
  const group = (what: string) => `${what} of ${object} ${chosen}`;
  const choose = (shape: number | undefined) => {
    shared.endGroup();
    chosen = shape;
    refresh();
  };
  const put = (index: number, form: Form, what = "form") => shared.edit((before) => setForm(before, object, index, form), group(what));
  /** Changes the shape that is chosen, unless there is none any more. */
  const change = (edit: (form: Form) => Form, what: string) => {
    const shape = chosen === undefined ? undefined : shapes()[chosen];
    if (shape) put(chosen!, edit(shape.form), what);
  };

  const pictures = () => picturesOf(shared.project, object).map((one) => ({ ...one, cut: shared.project.files.sheets[one.sheet]!, picture: shared.pictures.of(shared.project, one.sheet) }));
  /** What can be seen of it, to guess from. */
  const filled = () => visiblePart(pictures().map((one) => ({ ...one, pixels: one.picture.pixels }))) ?? { left: -16, top: -32, right: 16, bottom: 0 };
  const add = (purpose: "solid" | "area") => {
    const form = purpose === "solid" ? guessBase(filled()) : guessReach(shapes(), filled());
    // Areas are added at the end. Solids go to the others, so the new one is the last of those.
    shared.edit((before) => addShape(before, object, purpose, form));
    chosen = shapes().map((shape) => shape.purpose).lastIndexOf(purpose);
    refresh();
    view.showAll();
  };
  const remove = (index: number) => {
    const { purpose } = shapes()[index]!;
    if (purpose === "feet") return shared.say("A character needs its feet: this circle is what walls stop.");
    chosen = undefined;
    shared.edit((before) => removeShape(before, object, index));
  };

  const view = new ShapeView({ onChoose: choose, onForm: (index, form) => put(index, form), onRemove: remove, onDone: shared.endGroup });

  const title = nameField("Name", (to) => {
    if (to.includes("/")) shared.say("A name can't have a / in it.");
    else if (Object.hasOwn(shared.project.files.scenes, to)) shared.say(`There is already an object called ${to}.`);
    else shared.edit((before) => renameObject(before, object, to), undefined, { kind: "object", name: to });
  });
  const character = isCharacter(shared.project, object);
  const speed = numberField({ label: "Walking speed", hint: "Pixels in a second.", least: 1, step: 0.5,
    onInput: (value) => shared.edit((before) => setWalkingSpeed(before, object, value!), `speed of ${object}`) });
  const scale = numberField({ label: "Size", hint: "1 is the picture's own size. The shapes grow along.", least: 0.01, step: 0.5,
    onInput: (value) => shared.edit((before) => setSize(before, object, value!), `size of ${object}`) });
  const list = element("div", "jq-list");

  // The chosen shape
  const purpose = selectField<"solid" | "area">("What it does", [["solid", "Solid: blocks the way"], ["area", "Area: notices people"]], (to) => {
    if (chosen === undefined || shapes()[chosen]!.purpose === to) return;
    const index = chosen;
    shared.edit((before) => setPurpose(before, object, index, to));
    chosen = shapes().map((shape) => shape.purpose).lastIndexOf(to);
    refresh();
  });
  const area = nameField("Name of the area", (to) => {
    if (chosen === undefined) return;
    if (to.includes("/")) return shared.say("A name can't have a / in it.");
    if (namesBeside(shared.project, object, chosen).includes(to)) return shared.say(`Something in ${object} is already called ${to}.`);
    const index = chosen;
    shared.edit((before) => renameArea(before, object, index, to));
  });
  const form = selectField<FormKind>("Form", [["box", "Rectangle"], ["circle", "Circle"], ["outline", "Outline"]], (kind) => {
    change((old) => convert(old, kind), "kind");
    shared.endGroup();
  });
  const length = (label: string, key: "x" | "y" | "width" | "height" | "radius") => numberField({
    label, step: 0.5, least: key === "x" || key === "y" ? -Infinity : 0.5, onInput: (value) => change((old) => (key in old ? { ...old, [key]: value } : old) as Form, key),
  });
  const x = length("Middle, across", "x"), y = length("Middle, down", "y"), width = length("Width", "width"), height = length("Height", "height"), radius = length("Radius", "radius");
  const place = element("div", "jq-pair", x.element, y.element), size = element("div", "jq-pair", width.element, height.element);
  const note = element("p", "jq-note"), warning = element("p", "jq-warning");
  const shapeFields = element("div", "jq-properties jq-shape-fields", element("h2", "", "Chosen shape"), purpose.element, area.element, form.element, place, size, radius.element, note, warning,
    button({ icon: X, label: "Delete shape", onClick: () => { if (chosen !== undefined) remove(chosen); } }));

  const label = ({ purpose: what, name }: ObjectShape) => (what === "solid" ? "Solid" : what === "feet" ? "Feet" : `Area ${name}`);

  function refresh(): void {
    const all = shapes();
    if (chosen !== undefined && chosen >= all.length) chosen = undefined;
    title.set(object);
    scale.set(picturesOf(shared.project, object)[0]?.scale ?? 1);
    scale.element.hidden = picturesOf(shared.project, object).length === 0;
    speed.set((shared.project.files.scenes[object]!.scripts?.Walk?.speed as number | undefined) ?? 100);
    list.replaceChildren(...all.map((shape, i) => {
      const item = element("button", `jq-link jq-purpose-${shape.purpose}`, icon(signs[shape.purpose]), ` ${label(shape)}`);
      item.type = "button";
      if (i === chosen) item.setAttribute("aria-current", "true");
      item.addEventListener("click", () => choose(i));
      return item;
    }));
    const shape = chosen === undefined ? undefined : all[chosen];
    shapeFields.hidden = !shape;
    if (shape) showShape(shape.form, shape.purpose, shape.name);
    view.show({ pictures: pictures(), shapes: all, chosen });
  }

  function showShape(now: Form, what: Purpose, name: string): void {
    // The feet of a character have to stay a circle, and solids inside it would be in its own way.
    purpose.element.hidden = character;
    form.element.hidden = what === "feet";
    area.element.hidden = what !== "area";
    area.set(name);
    if (what !== "feet") purpose.set(what);
    form.set(now.kind);
    place.hidden = now.kind === "outline";
    size.hidden = now.kind !== "box";
    radius.element.hidden = now.kind !== "circle";
    note.hidden = now.kind !== "outline";
    if (now.kind === "outline") note.textContent = `${now.corners.length} corners. Drag a small circle on a line to add one. Click a corner and press Delete to remove it.`;
    else {
      x.set(now.x);
      y.set(now.y);
    }
    if (now.kind === "box") {
      width.set(now.width);
      height.set(now.height);
    } else if (now.kind === "circle") radius.set(now.radius);
    warning.textContent = crossesItself(now) ? "The lines cross, so it isn't clear what is inside." : "";
  }

  return {
    middle: element("div", "jq-center", element("p", "jq-hint", "Drag a shape or its corners. Everything is measured from the feet, where the red lines meet."), view.element),
    side: element("div", "", element("div", "jq-properties", element("h2", "", character ? "Character" : "Object"), title.element, scale.element, ...(character ? [speed.element] : []),
      button({ icon: Footprints, label: "Try it", variant: "brand", onClick: actions.tryIt }),
      element("h2", "", "Shapes"), list,
      element("div", "jq-actions", ...(character ? [] : [button({ icon: Plus, label: "Solid", onClick: () => add("solid") })]), button({ icon: Plus, label: "Area", onClick: () => add("area") }))),
      shapeFields,
      element("div", "jq-properties", button({ icon: X, label: "Delete object", onClick: () => {
        const uses = usesOfObject(shared.project, object);
        if (uses.length > 0) shared.say(`${object} is in ${uses.join(", ")}. Delete it there first.`);
        else shared.edit((before) => removeObject(before, object));
      } }))),
    refresh,
    destroy: () => view.destroy(),
  };
}
