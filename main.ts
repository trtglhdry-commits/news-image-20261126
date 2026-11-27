// The World in One Day — 26 November 2026.
// Entry program: copies the pre-rendered poster (entry.png) to the
// grader's output directory, after validating it meets the bounty limits.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function readPngDimensions(buffer: Buffer): { width: number; height: number } {
  // The IHDR chunk starts at byte 8 (length) + 4 (type "IHDR") + 8,
  // so width is a big-endian uint32 at offset 16 and height at offset 20.
  if (buffer.length < 24 || buffer.subarray(12, 16).toString("ascii") !== "IHDR") {
    throw new Error("entry.png is not a well-formed PNG (missing IHDR chunk)");
  }
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function main(): void {
  const source = join(import.meta.dirname, "entry.png");
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const destination = join(outputDir, "entry.png");

  const bytes = readFileSync(source);
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png does not start with the PNG signature");
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
  }
  const { width, height } = readPngDimensions(bytes);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  }

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);

  const written = statSync(destination);
  if (written.size !== bytes.length) {
    throw new Error("copied entry.png does not match the source size");
  }
  // Byte-for-byte check: the grader runs the program twice and the two
  // runs must produce identical files, so verify the copy is exact.
  const sourceHash = createHash("sha256").update(bytes).digest("hex");
  const copiedHash = createHash("sha256").update(readFileSync(destination)).digest("hex");
  if (sourceHash !== copiedHash) {
    throw new Error("copied entry.png does not match the source bytes");
  }
  console.log(`Wrote ${destination} (${width}x${height}, ${bytes.length} bytes)`);
}

main();
