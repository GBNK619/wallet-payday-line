// Your Wallet the Day After Payday: One Honest Line
//
// The entry is one line in the wallet's own voice, spoken the day after
// payday: the money is gone, and what is left in the wallet is the evidence.
// This program writes that line, exactly as authored, to entry.txt in the
// output directory, then reads it back and checks it against the gate
// (UTF-8 text, 1 to 200 characters, one line, not only white space) so a
// drifted copy fails loudly instead of shipping.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "Yesterday I was a savings plan. Today I am three receipts, a loyalty card, and exact change for the bus.";

const GATE_MIN = 1;
const GATE_MAX = 200;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") {
    return resolve(fromEnv);
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "out");
}

function checkLine(text: string): void {
  // Count per code point so the gate measures characters, not UTF-16 units.
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `entry line is ${length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry line must be exactly one line");
  }
  if (text.trim() === "") {
    throw new Error("entry line must not be only white space");
  }
}

function writeEntry(): string {
  checkLine(ENTRY_LINE);
  // The line as authored is 104 characters; pin it so any edit to the copy
  // is a deliberate one, never a silent drift.
  if ([...ENTRY_LINE].length !== 104) {
    throw new Error("entry line drifted from its authored 104 characters");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_LINE, "utf8");

  // Read back what actually landed on disk and hold it to the same gate.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("entry.txt on disk does not match the authored line");
  }
  checkLine(written);
  return target;
}

const target = writeEntry();
console.log(
  `wrote ${target} (${[...ENTRY_LINE].length} characters, one line)`,
);
