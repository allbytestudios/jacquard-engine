// Builds the studio as plain files for a host site: studio.js (an ES module), studio.css and version.json.
// Usage: npm run build:studio. Writes dist/studio/. The page loads the CSS itself, then imports
// `mountStudio` or `mountGamesList` from studio.js.
import { execFileSync } from "node:child_process";
import { copyFile, writeFile } from "node:fs/promises";
import { build } from "vite";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const outDir = "dist/studio";

await build({
  configFile: false,
  logLevel: "warn",
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    outDir,
    emptyOutDir: true,
    minify: true,
    chunkSizeWarningLimit: 4000,
    lib: { entry: "packages/studio/src/index.ts", formats: ["es"], fileName: () => "studio.js", cssFileName: "studio" },
  },
});
await copyFile("LICENSE", `${outDir}/LICENSE`);
await copyFile("packages/lessons/src/texts/LICENSE.md", `${outDir}/LICENSE-lesson-texts.md`);
await copyFile("node_modules/typescript-js/LICENSE.txt", `${outDir}/LICENSE-typescript.txt`);
const version = { commit: git("rev-parse", "HEAD"), uncommittedChanges: git("status", "--porcelain") !== "" };
await writeFile(`${outDir}/version.json`, `${JSON.stringify(version, null, 2)}\n`);
