// Bundles the code that runs inside the studio's sandboxed frames into strings, because those frames cannot load
// files from the site they are on. Writes packages/studio/src/generated/.
import { mkdir, writeFile } from "node:fs/promises";
import { build } from "esbuild";

const outDir = "packages/studio/src/generated";
await mkdir(outDir, { recursive: true });

for (const [name, entry] of [["runner", "sandbox/runner.ts"], ["checker", "checks/worker.ts"], ["program", "lessons/worker.ts"]]) {
  const result = await build({
    entryPoints: [`packages/studio/src/${entry}`],
    bundle: true,
    minify: true,
    format: "iife",
    target: "es2022",
    write: false,
  });
  // These sequences would end or confuse the inline <script> the code is placed in. They only occur in strings.
  const code = result.outputFiles[0].text.replace(/<(?=\/script|script|!--)/gi, "\\x3C");
  await writeFile(`${outDir}/${name}.ts`, `export default ${JSON.stringify(code)};\n`);
}
