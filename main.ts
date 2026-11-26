import * as fs from "node:fs";
import * as path from "node:path";

// One Line, No Deadline Met: one single-line joke giving an excuse for
// missing a deadline, capped at 200 characters.
const excuse =
  "I sent it on time to the wrong inbox, and the stranger who received it replied 'great work' before my boss even knew it existed.";

// Self-check against the competition gate before writing: the entry must
// be one non-empty line of 1-200 code points. Fail loudly instead of
// writing an invalid entry.
const MAX_CODE_POINTS = 200;

function validateExcuse(text: string): number {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("excuse must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `excuse must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  return codePoints;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateExcuse(excuse);
  writeEntry(excuse);
}

main();
