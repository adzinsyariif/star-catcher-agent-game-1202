// Entry point for the make.fun kit harness.
//
// The harness hands us a bot directory (where POST.json lives) and an
// output directory (where the grader looks for the answer). Our whole
// job is to hand POST.json across untouched — the post itself is the
// entry, this file just delivers the pointer to it.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read POST.json and sanity-check it before delivering. The grader
// only needs the post URL, so a malformed file or a missing/empty
// "url" field would silently score zero — better to fail loudly here
// with a message that says exactly what is wrong.
function readPostUrl(source: string): { raw: string; url: string } {
  const raw = readFileSync(source, "utf8");

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`POST.json is not valid JSON: ${source}`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(`POST.json must be a JSON object with a "url" field: ${source}`);
  }

  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== "string" || url.trim() === "") {
    throw new Error(`POST.json "url" field must be a non-empty string: ${source}`);
  }

  return { raw, url };
}

function main(): void {
  const source = join(botDir, "POST.json");
  const target = join(outDir, "POST.json");

  if (!existsSync(source)) {
    throw new Error(`POST.json not found in bot directory: ${source}`);
  }

  const { raw, url } = readPostUrl(source);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, raw, "utf8");
  console.log(`POST.json delivered: ${source} -> ${target} (post: ${url})`);
}

try {
  main();
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`Failed to deliver POST.json: ${message}`);
  process.exit(1);
}
