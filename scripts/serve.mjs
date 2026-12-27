// Zero-dependency static server for local development.
// Usage: node scripts/serve.mjs [directory]   (default: repository root)
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const serveDir = path.resolve(process.argv[2] || root);
const port = Number(process.env.PORT || 3000);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const target = path.join(serveDir, urlPath);
  const safeTarget = target.startsWith(serveDir) ? target : serveDir;
  const filePath = existsSync(safeTarget) && statSync(safeTarget).isFile()
    ? safeTarget
    : path.join(safeTarget, "index.html");

  if (!existsSync(filePath)) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("404 not found");
    return;
  }

  response.writeHead(200, {
    "content-type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
    "cache-control": "no-store",
  });
  createReadStream(filePath).pipe(response);
}).listen(port, () => {
  console.log(`serving ${path.relative(process.cwd(), serveDir) || "."} on http://localhost:${port}`);
});
