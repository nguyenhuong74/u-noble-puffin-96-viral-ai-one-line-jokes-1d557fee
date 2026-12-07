// Viral AI One-Line Jokes — entry for u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// Node 22, standard library only. Writes one original one-line joke to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told my AI I felt like a fraud, and it said, \"That's imposter syndrome — I have it too, except mine is technically accurate.\"";

// The gate requires one line of 1–280 characters, not only whitespace.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error(`Invalid joke: ${JOKE.length} characters, must be one line of 1-280 characters.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
