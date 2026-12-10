// One Line: The Moon's Review of Earth
// Writes a single 140-character line in the voice of the Moon reviewing Earth
// after four billion years of pulling its tides — and getting blamed for bad
// sleep in return. Node 22+, standard library only. Deterministic: every run
// writes the exact same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. 138 characters, one line, no leading/trailing space.
// Concrete Moon job (pulling tides) + concrete human ingratitude (telescopes
// staring back, blaming the Moon for bad sleep) in a single breath — the
// crowded "great view, shame about the tenants" cluster is deliberately avoided.
const ENTRY =
  "Four billion years I've pulled your tides, and all I get is a species that stares back through telescopes and blames me for its bad sleep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

selfCheck(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Verify the written file matches the entry byte for byte.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt does not match the entry text");
}
console.log(`Wrote ${outFile} (${[...ENTRY].length} characters, one line).`);
