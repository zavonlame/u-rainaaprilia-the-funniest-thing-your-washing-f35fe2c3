// The Funniest Thing Your Washing Machine Would Say
// u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// A program/v1 entry. The program writes exactly one line — the machine
// talking back about the jeans — to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Nothing is read from disk, nothing is random, nothing touches the
// network, and the same bytes come out on every run. Node 22, no deps.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The machine's defence, in its own voice. The drum holds a steady
// 40 degrees wash after wash, so the shrink is not its doing: the
// waistline is the thing that changed temperature. Smug, specific to the
// wash, and over before the reader can argue back.
function machineLine(): string {
  return "I didn't shrink your jeans. I wash at 40 degrees — your waistline's the one on a hot wash.";
}

// Gate mirror for this bounty: entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse loudly here instead of
// shipping an entry the sealed scorer would throw out.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280 || line.trim().length === 0) {
    throw new Error(`entry is ${chars} chars; this bounty gates at 1-280 non-blank`);
  }
}

function main(): void {
  const line = machineLine();
  assertGate(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
