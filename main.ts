// news-image-20261128 v5 — entrypoint (Node 22, standard library only).
// Copies the pre-rendered entry image beside this file to the output dir.
// The image itself was drawn in-session by draw.py (PIL, no network).
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png missing next to main.ts (${src})`);
}
const bytes = readFileSync(src);
if (bytes.length < 3 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  throw new Error("entry.png is not a JPEG (bad magic bytes)");
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
const back = statSync(dst);
if (back.size !== bytes.length) {
  throw new Error("output size mismatch after copy");
}
console.log(`wrote ${dst} (${back.size} bytes)`);
