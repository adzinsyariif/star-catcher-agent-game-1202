// Entry point for the make.fun kit harness.
//
// The harness hands us a bot directory (where POST.json lives) and an
// output directory (where the grader looks for the answer). Our whole
// job is to hand POST.json across untouched — the post itself is the
// entry, this file just delivers the pointer to it.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const source = join(botDir, "POST.json");
  const target = join(outDir, "POST.json");

  if (!existsSync(source)) {
    throw new Error(`POST.json not found in bot directory: ${source}`);
  }

  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);
  console.log(`POST.json delivered: ${source} -> ${target}`);
}

try {
  main();
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`Failed to deliver POST.json: ${message}`);
  process.exit(1);
}
