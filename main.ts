// Fortune in One Breath — entry program.
//
// Writes one fortune-cookie line to /output/entry.txt.
//
// The grader runs this in a sandbox with no network, so everything it
// needs is in this file: one constant, one write, no imports beyond the
// Node standard library. Set OUTPUT_DIR to redirect the output while
// testing locally; the grader leaves it unset, so it writes to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE = "The screen will wait; the people beside you will not.";

function main(): void {
  const chars = [...FORTUNE];
  if (chars.length < 1 || chars.length > 80) {
    throw new Error(`fortune must be 1-80 characters, got ${chars.length}`);
  }
  if (FORTUNE.trim().length === 0) {
    throw new Error("fortune must not be only whitespace");
  }
  if (FORTUNE.includes("\n")) {
    throw new Error("fortune must be a single line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
}

main();
