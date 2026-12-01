// Fortune in One Breath
//
// Writes exactly one fortune line to $OUTPUT_DIR/entry.txt (or
// /output/entry.txt when OUTPUT_DIR is unset). Node standard library only,
// no network. The line is validated before it is written: it must be a
// single line of 1-80 characters and not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE = "The screen will wait; the people beside you will not.";

const MAX_LENGTH = 80;

function checkLength(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(`fortune must be 1-${MAX_LENGTH} characters, got ${line.length}`);
  }
}

function checkNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("fortune must not be only whitespace");
  }
}

function checkSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("fortune must be a single line");
  }
}

function validate(line: string): void {
  checkLength(line);
  checkNotBlank(line);
  checkSingleLine(line);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
validate(FORTUNE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");
