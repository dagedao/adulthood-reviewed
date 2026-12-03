// Adulthood, Reviewed in One Sentence — make.fun entry
// Writes the one-sentence review to entry.txt and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: the free trial ended at eighteen, the subscription renews in back pain and paperwork, and customer service is me, googling, at 2 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The gate requires 1 to 160 UTF-8 characters; fail loudly if the line ever drifts.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
