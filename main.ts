// news-image-20261128 v4 — entrypoint.
// Copies the pre-rendered entry.png beside this file to $MAKEFUN_OUTPUT_DIR.
// Node 22, standard library only; no network; deterministic (same bytes out).
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const buf = readFileSync(src);
if (buf.length < 3 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
  throw new Error("entry.png is not a JPEG (bad magic bytes)");
}
if (buf.length > 1048576) {
  throw new Error(`entry.png is ${buf.length} bytes, over the 1 MiB cap`);
}

const out = join(outDir, "entry.png");
copyFileSync(src, out);
const n = statSync(out).size;
if (n !== buf.length) {
  throw new Error(`copy size mismatch: wrote ${n}, expected ${buf.length}`);
}
console.log(`wrote ${out} (${n} bytes)`);
