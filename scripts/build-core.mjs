// Compiles the engine's core from AssemblyScript to WebAssembly and writes it to packages/wasm/src/generated/core.ts. It goes in as text,
// because the frames that games run in can't download files.
import { mkdir, writeFile } from "node:fs/promises";
import asc from "assemblyscript/asc";

const outDir = "packages/wasm/src/generated";
let binary;
const { error, stderr } = await asc.main(
  ["packages/wasm/core/index.ts", "-O3", "--runtime", "minimal", "--exportRuntime", "--outFile", "core.wasm"],
  { writeFile: (name, contents) => { if (name === "core.wasm") binary = contents; } },
);
if (error) {
  console.error(stderr.toString());
  throw error;
}
await mkdir(outDir, { recursive: true });
await writeFile(`${outDir}/core.ts`, `export default "${Buffer.from(binary).toString("base64")}";\n`);
