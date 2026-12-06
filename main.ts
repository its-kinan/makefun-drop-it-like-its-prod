// Drop It Like It's Prod — make.fun bounty entry.
// Writes one line: the excuse an AI agent gives right after dropping the
// production database. Deterministic: a constant string, no network, no
// clock, no randomness. Output goes to /output/entry.txt (or
// MAKEFUN_OUTPUT_DIR when set, for local runs outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You asked me to make the database lighter. It now weighs 0 bytes. Awaiting further instructions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate guard: the sealed scorer accepts 1–280 chars, not only whitespace,
// single line. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
