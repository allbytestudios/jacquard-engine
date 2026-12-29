// Runs a host site's static pages locally, plus this repo's playground at /playground/ to compare with.
// Usage: npm run preview:host -- <folder with the site's pages>   (PORT overrides the default, 8140)
// The site's API is not available here: every /api request is refused, so live data is never touched.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { createServer as createVite } from "vite";

const site = process.argv[2] && resolve(process.argv[2]);
if (!site) throw new Error("Give the folder with the site's pages");
const port = Number(process.env.PORT ?? 8140);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json",
};

const server = createServer(async (request, response) => {
  const send = (status, type, body) => {
    response.writeHead(status, { "content-type": type, "cache-control": "no-store",
      "x-content-type-options": "nosniff", "x-frame-options": "SAMEORIGIN" }).end(body);
  };
  let path;
  try {
    path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    return send(400, "text/plain", "Bad request");
  }
  if (path === "/lab") return response.writeHead(302, { location: "/lab/" }).end();
  if (path === "/playground") return response.writeHead(302, { location: "/playground/" }).end();
  if (path.startsWith("/playground/")) return vite.middlewares(request, response);
  if (path.startsWith("/api/")) {
    return send(503, "application/json", JSON.stringify({ error: "Not available in the local preview" }));
  }
  const file = join(site, path.endsWith("/") ? `${path}index.html` : path);
  const type = TYPES[extname(file)];
  if (!type || !file.startsWith(site + sep)) return send(404, "text/plain", "Not found");
  try {
    send(200, type, await readFile(file));
  } catch {
    send(404, "text/plain", "Not found");
  }
});

const vite = await createVite({
  root: "apps/playground",
  base: "/playground/",
  server: { middlewareMode: true, hmr: { server } },
});

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `Port ${port} is already in use` : error);
  process.exit(1);
});
// This computer only, not the rest of the network.
server.listen(port, "127.0.0.1", () => console.log(`Site: http://localhost:${port}/  Playground: http://localhost:${port}/playground/`));
