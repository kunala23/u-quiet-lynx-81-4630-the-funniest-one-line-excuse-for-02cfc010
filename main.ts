// The Funniest One-Line Excuse for Being Late
// make.fun bounty: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
//
// Writes exactly one line of text (max 120 characters) to entry.txt
// inside the output directory, for the house judge to compare.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR when it is set,
// otherwise /output. Only the file itself is chmodded (0644);
// the directory is never chmodded and never removed.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;
const OUTPUT_FILE = "entry.txt";

// One line, dry and specific: a traffic jam made of three processions
// that could only ever happen in that order.
const EXCUSE =
  "Sorry, I got stuck behind a hearse, a wedding, and a man walking a tortoise, in that order.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function validateExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Excuse must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse must be exactly one line.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${text.length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
}

function verifyWrittenFile(outPath: string, expected: string): void {
  const written = readFileSync(outPath, "utf8");
  const body = written.replace(/\n$/, "");
  if (body !== expected) {
    throw new Error("Written entry does not match the excuse.");
  }
  if (body.split("\n").length !== 1 || body.length > MAX_CHARS) {
    throw new Error("Written entry fails the one-line, 120-character gate.");
  }
}

function main(): void {
  validateExcuse(EXCUSE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, EXCUSE + "\n", "utf8");
  chmodSync(outPath, 0o644);
  verifyWrittenFile(outPath, EXCUSE);
  console.log(`Wrote ${EXCUSE.length} characters to ${outPath}`);
}

main();
