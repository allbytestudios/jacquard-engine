// A project as one file, to keep a copy of or to give to someone.
import { FileError, World, type ProjectFile } from "@jacquard-engine/world";
import type { Project } from "./project";

const FORMAT = "jacquard-project";
/** Pictures are only accepted as data inside the file, never as an address somewhere else. */
const PICTURE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

export function writeProject({ files, pictures }: Project): string {
  return JSON.stringify({ format: FORMAT, version: 1, ...files, pictures }, null, 2);
}

/** Reads a project, and says what is wrong if it can't be used. */
export async function readProject(text: string): Promise<Project> {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("This file isn't JSON, so it isn't a project.");
  }
  if (data?.format !== FORMAT) throw new Error("This isn't a project of Jacquard.");
  if (data.version !== 1) throw new Error(`This project has version ${JSON.stringify(data.version)}, and this editor reads version 1.`);
  const { format: _, version: __, pictures = {}, ...files } = data as { pictures?: Record<string, string> } & Record<string, unknown>;
  const project: Project = { files: { animations: {}, scenes: {}, ...files } as ProjectFile, pictures };
  await checkProject(project);
  return project;
}

/** The engine reads the sheets and animations, so its checks are the only ones. */
async function checkProject({ files, pictures }: Project): Promise<void> {
  await World.open({ project: { ...files, scenes: { empty: {} } }, start: "empty" });
  if (typeof files.scenes !== "object" || files.scenes === null) throw new FileError("scenes", "expected { }");
  for (const [name, picture] of Object.entries(pictures)) {
    if (typeof picture !== "string" || !PICTURE.test(picture)) throw new FileError(`picture ${name}`, "expected a PNG, JPEG or WebP inside the file");
  }
  for (const [name, { image }] of Object.entries(files.sheets)) {
    if (!Object.hasOwn(pictures, image)) throw new FileError(`sheet ${name}`, `its picture "${image}" isn't in the file`);
  }
}
