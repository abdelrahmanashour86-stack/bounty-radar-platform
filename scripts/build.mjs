// Zero-dependency build: copies the static site into dist/ and fails loudly if
// a file referenced from index.html is missing, so a broken build never ships.
import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "dist");

const assets = [
  "index.html",
  "style.css",
  "script.js",
  "lib/format.mjs",
  "owasp_top_10_2021.json",
  "globalRanking.json",
  "logo.png",
  "icon.ico",
];

async function build() {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  let totalBytes = 0;
  for (const file of assets) {
    const from = path.join(root, file);
    if (!existsSync(from)) throw new Error(`missing asset: ${file}`);
    const to = path.join(outDir, file);
    await mkdir(path.dirname(to), { recursive: true });
    await cp(from, to);
    totalBytes += (await stat(from)).size;
  }

  const html = await readFile(path.join(root, "index.html"), "utf8");
  const localRefs = [...html.matchAll(/(?:src|href)="(?!https?:|\/\/|#|mailto:)([^"]+)"/g)]
    .map((match) => match[1]);
  const missing = localRefs.filter((ref) => !existsSync(path.join(root, ref)));
  if (missing.length) {
    throw new Error(`index.html references missing files: ${missing.join(", ")}`);
  }

  console.log(
    `built dist/ - ${assets.length} files, ${(totalBytes / 1024).toFixed(1)} KiB, ${localRefs.length} local references verified`,
  );
}

build().catch((error) => {
  console.error(`build failed: ${error.message}`);
  process.exit(1);
});
