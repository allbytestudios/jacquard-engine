import { isFacing } from "@jacquard-engine/core";
import { Area, Script, Sprite, Walk, type Character, type Node } from "@jacquard-engine/world";

/** Opens once, for someone who stands in front of it and faces it. */
export class Chest extends Script<Node, { opened: Character }> {
  /** Set this for a chest that was opened before. */
  open = false;
  private stopListening = () => {};

  override ready(): void {
    if (this.open) this.showOpen();
    this.stopListening = this.world.keys.on("press", (key) => key === "use" && this.use());
  }

  override removed(): void {
    this.stopListening();
  }

  private use(): void {
    if (this.open) return;
    for (const visitor of this.node.find("reach", Area).visitors) {
      if (!isFacing(visitor.worldPosition, visitor.script(Walk).facing, this.node.worldPosition)) continue;
      this.open = true;
      this.showOpen();
      this.emit("opened", visitor);
      return;
    }
  }

  private showOpen(): void {
    this.node.find("picture", Sprite).show("chest-open");
  }
}
