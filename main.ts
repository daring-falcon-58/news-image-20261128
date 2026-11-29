// news-image-20261128 v3 — entrypoint.
// Copies the entry image (entry.png, a JPEG despite the name) sitting
// beside this file to $MAKEFUN_OUTPUT_DIR/entry.png (default /output).
// Node 22, standard library only. No network, no randomness, no clock:
// the same bytes go out on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);

// JPEG sanity check: SOI marker FF D8 at the start, EOI FF D9 at the end.
// A truncated or non-JPEG file fails loudly instead of reaching the gate.
if (
  bytes.length < 4 ||
  bytes[0] !== 0xff ||
  bytes[1] !== 0xd8 ||
  bytes[bytes.length - 2] !== 0xff ||
  bytes[bytes.length - 1] !== 0xd9
) {
  throw new Error("entry.png is not a whole JPEG (bad magic bytes)");
}

// Size sanity check: the gate allows at most 1 MiB.
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, bytes);

// Confirm the write landed whole: the output must equal the input byte
// for byte, not just in size — the gate compares bytes, so a corrupt
// write of the right length must still fail here, not at grading time.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error(
    `output mismatch: ${target} differs from entry.png (${written.length} vs ${bytes.length} bytes)`,
  );
}

console.log(`wrote ${target} (${written.length} bytes)`);
