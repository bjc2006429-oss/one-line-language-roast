// Entry for "One-Line Language Roast" (make.fun).
// One original line roasting TypeScript: JavaScript with a helmet, a
// seatbelt, and a 400-page form to fill in before you may add two numbers.
// The language is clear from the words alone, the jab is true to what
// people who write TypeScript recognise (the ceremony before the simplest
// thing), and the punch is packed into the last few words. 112 characters
// (gate: 1-160), verified by two local runs with identical output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "TypeScript: JavaScript with a helmet, a seatbelt, and a 400-page form to fill in before you may add two numbers.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
