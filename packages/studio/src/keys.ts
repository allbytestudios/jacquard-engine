// Keyboard shortcuts are written the way they are on Windows and Linux, and shown the way they are on this computer.

/** The same test as the editor's own, which decides whether its shortcuts use Cmd or Ctrl. */
export const isMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

/** A text with its shortcuts as they are on this computer. Ctrl+Space is the same everywhere, and most Macs need Fn for F1. */
export const keys = (text: string, mac = isMac()): string =>
  mac ? text.replace(/\bCtrl\b(?!\+Space)/g, "Cmd").replace(/(?<![\w+])((?:Shift\+)?F\d{1,2})\b/g, "Fn+$1") : text;

/** Whether a click is meant to follow a name. On a Mac, Ctrl+click is a right-click, so only Cmd counts there. */
export const followsName = (event: MouseEvent | KeyboardEvent, mac = isMac()): boolean => event.metaKey || (!mac && event.ctrlKey);
