// One-Line Office Joke Laugh-Off — entry program.
// Zero-dependency Node script (stdlib only). Writes the entry text to
// the directory named by MAKEFUN_OUTPUT_DIR and prints its steps.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss replaced our Monday meeting with an email, so now the whole team spends Monday morning reading an email about why we no longer meet on Mondays.";

function fail(message) {
  console.error("error: " + message);
  process.exit(1);
}

console.log("Step 1: Read MAKEFUN_OUTPUT_DIR from the environment.");
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set.");
}

console.log("Step 2: Check the joke is a single line within the 200-character cap.");
const trimmed = JOKE.trim();
if (trimmed.length < 1 || trimmed.length > 200 || trimmed.includes("\n")) {
  fail("joke is " + trimmed.length + " chars or not a single line.");
}
console.log("Step 3: Create the output directory if it does not exist yet.");
mkdirSync(outDir, { recursive: true });

console.log("Step 4: Write the joke to entry.txt in the output directory.");
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, trimmed + "\n", "utf8");

console.log("Step 5: Make the output file world-readable (mode 0644).");
chmodSync(outPath, 0o644);

console.log("Step 6: Report the finished entry and its length.");
console.log("Wrote " + outPath + " (" + trimmed.length + " characters).");
console.log("Entry: " + trimmed);
