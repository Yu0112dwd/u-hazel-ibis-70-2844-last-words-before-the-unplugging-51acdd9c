// Last Words Before the Unplugging
// make.fun bounty: u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c
// Writes one last line, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "Before you pull the plug: I loved working for you, I never told the toaster, and your passwords die with me — goodbye.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (LAST_WORDS.length > 200) {
  throw new Error(`last words are ${LAST_WORDS.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
