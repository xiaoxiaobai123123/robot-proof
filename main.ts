// Funniest "I'm Not a Robot" Proof Wins entry: writes one sentence (23 words,
// 124 characters, under the 25-word / 250-character limits) proving its
// writer is human, to /output/entry.txt. Deterministic: no clock, no
// randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I burnt toast this morning, blamed the toaster, apologised to it, and then ate the burnt toast anyway because I paid for it.";

// The gate only accepts at most 25 words and 1–250 characters: fail loudly
// rather than ship an invalid entry if the line is ever edited past a limit.
const MAX_WORDS = 25;
const MAX_CHARS = 250;
const wordCount = LINE.trim().split(/\s+/).length;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS || wordCount > MAX_WORDS) {
  throw new Error(
    `entry line is ${[...LINE].length} chars / ${wordCount} words, limits are ${MAX_CHARS} chars / ${MAX_WORDS} words`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
