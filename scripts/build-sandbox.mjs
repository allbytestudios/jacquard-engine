// Bundles the code that runs inside the studio's sandboxed frames into strings, because those frames cannot load
// files from the site they are on. Also bundles the type checker, which runs in a worker of the page and is only loaded
// by lessons about types. Writes packages/studio/src/generated/.
import { mkdir, readFile, writeFile } from "node:fs/promises";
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

// The files that describe JavaScript's own functions, with everything they refer to.
const libs = {};
async function addLib(name) {
  if (libs[name]) return;
  const text = await readFile(`node_modules/typescript-js/lib/${name}`, "utf8");
  libs[name] = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*\n/g, "\n"); // without the comments
  for (const [, other] of text.matchAll(/<reference lib="(.+?)"/g)) await addLib(`lib.${other}.d.ts`);
}
await addLib("lib.es2023.d.ts");
await writeFile(`${outDir}/type-libs.ts`, `const libs: Record<string, string> = ${JSON.stringify(libs)};\nexport default libs;\n`);

const types = await build({
  entryPoints: ["packages/studio/src/types/worker.ts"],
  bundle: true,
  minify: true,
  legalComments: "none", // the studio's LICENSE-typescript.txt has them
  format: "iife",
  target: "es2022",
  write: false,
  logLevel: "error",
});
await writeFile(`${outDir}/types.ts`, `const code: string = ${JSON.stringify(types.outputFiles[0].text)};\nexport default code;\n`);
