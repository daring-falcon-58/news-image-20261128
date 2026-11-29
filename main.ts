// news-image-20261128 — make.fun program/v1 entry.
// Copies the pre-built image (entry.png, beside this file) to the
// harness output directory. No network, no randomness, no dependencies
// beyond the Node 22 standard library. The output is byte-identical
// to entry.png on every run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

// Sanity check: entry.png must be a JPEG (magic bytes FF D8 FF).
const head = readFileSync(source, { flag: "r" }).subarray(0, 3);
if (head.length < 3 || head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) {
  throw new Error("entry.png is not a JPEG (bad magic bytes)");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
