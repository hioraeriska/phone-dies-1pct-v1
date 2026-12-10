import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Phone Dies at 1%: one funny line about the moment a phone dies at
// 1% battery. The program writes exactly one line to the output file;
// the sealed gate wants UTF-8 text of 1-140 characters, so the line is
// checked against that gate before anything is written.
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "My phone died at 1% mid-text to Mom \u2014 'I love y' \u2014 so now she thinks I got kidnapped by the letter o.";

function writeEntry(line: string): void {
  if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "entry.txt"), line + "\n", "utf8");
}

writeEntry(LINE);
