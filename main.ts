import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// news-image-20261128 v3 entrypoint: copy the pre-rendered entry image
// (a JPEG named entry.png) into the grader's output directory.
// Node 22, standard library only. No network, no randomness: the output
// is byte-identical on every run.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`entry image missing: ${source}`);
}
const head = readFileSync(source).subarray(0, 3);
if (head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) {
  throw new Error("entry image is not a JPEG (bad magic bytes)");
}
const size = statSync(source).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry image size out of bounds: ${size} bytes`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${size} bytes)`);
