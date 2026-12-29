// A page for trying a lesson while writing it. See docs/LESSONS.md.
import { Device, LessonProgress, lessons, mountNotebook, type StepName } from "@jacquard-engine/studio";

export async function mountLesson(page: HTMLElement, id: string, step?: string): Promise<{ destroy(): void }> {
  if (!lessons[id]) {
    page.textContent = `There is no lesson called ${id}.`;
    return { destroy: () => page.replaceChildren() };
  }
  const progress = await LessonProgress.open((await Device.open()).progress());
  return mountNotebook(page, id, {
    progress,
    step: step as StepName | undefined,
    home: { label: "Games", onClick: () => (location.hash = "") },
    onShow: (topic) => history.replaceState(null, "", `#lesson/${topic}`),
  });
}
