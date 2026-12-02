// The Most Honest Warning Label for Humans
// Entry program: writes one warning label to /output/entry.txt.
//
// The label is a single line of plain text: 19 words, 114 characters
// (115 bytes with the trailing newline), inside the gate (1-180
// characters) and the 25-word limit. Verified locally: exit 0, and the
// sha256 of /output/entry.txt matches the MAKEFUN_OUTPUT_DIR run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Opens the fridge for reassurance, not hunger, and will stare at condiments as if they owe an explanation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // The output directory is mounted by the sandbox; if it already
  // exists (or cannot be created), writing below will surface the error.
}

try {
  writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
} catch (err) {
  console.error("Failed to write entry.txt:", err);
  process.exit(1);
}
