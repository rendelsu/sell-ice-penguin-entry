import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch = "Skip the pebble—propose with this ice diamond: she gets the sparkle, you get upgraded from 'nice waddle' to husband material.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (pitch.length < 1 || pitch.length > 199 || /[\r\n]/.test(pitch)) {
  throw new Error("pitch must be one line of 1 to 199 characters");
}

mkdirSync(outputDir, { recursive: true, mode: 0o755 });
chmodSync(outputDir, 0o755);
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");
