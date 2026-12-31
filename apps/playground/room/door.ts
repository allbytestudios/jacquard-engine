import { Area, Script, type Node } from "@jacquard-engine/world";

/** Opens while someone is near, and says where they go when they walk in. */
export class Door extends Script<Node, { through: string }> {
  to = "";
  #awake = false;

  override ready(): void {
    const near = this.node.find("near", Area);
    const picture = this.node.find("picture");
    near.on("enter", () => (picture.visible = true));
    near.on("leave", () => (picture.visible = near.visitors.size > 0));
    // Someone who arrives through this door stands in it at first. They leave again only after stepping out of it.
    this.node.find("entry", Area).on("enter", () => this.#awake && this.emit("through", this.to));
  }

  override update(): void {
    this.#awake = true;
  }
}
