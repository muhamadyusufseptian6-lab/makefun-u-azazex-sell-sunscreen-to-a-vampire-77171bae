// Sell Sunscreen to a Vampire — entry program.
// Writes one line (151 characters) to /output/entry.txt.
// Node 22, standard library only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "As a vampire, I spent 600 years avoiding the sun, but SPF 50 finally lets me walk my daughter down the aisle at noon, as her father, not a pile of ash.";

// The gate allows 1–199 characters; fail loudly instead of writing an
// entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1–199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
