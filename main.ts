// Indonesia in One Line — make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes one line promoting Indonesia to the world
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: every run writes the same bytes.
// Standard library only, no network, no input.
//
// The line: a sunrise over Mount Bromo's sea of clouds, then rendang
// from a warung where the cook has made it the same way for thirty
// years — one concrete sight, one concrete taste, and a direct
// book-the-flight call. No travel-ad clichés, no adjective pile-up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Watch the sun rise over Mount Bromo's sea of clouds, then eat rendang from a warung where the cook has made it the same way for thirty years — book the flight, Indonesia is waiting.";

// The gate allows 1–280 characters and rejects whitespace-only text.
// Refuse to write anything outside that window, so a future edit to
// LINE can never silently produce an invalid entry. The entry must also
// be exactly one line: any newline or control character would break the
// "one line" brief, and any character that does not survive a UTF-8
// round-trip would break the gate's UTF-8 check.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${chars.length}`);
}
if (/[\r\n]/.test(LINE) || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry must be a single line with no newline or control characters");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry does not survive a UTF-8 round-trip");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Guard first: the output directory must not be empty or whitespace,
// so a mis-set MAKEFUN_OUTPUT_DIR can never write somewhere surprising.
if (outDir.trim().length === 0) {
  throw new Error("output directory must not be empty");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back what was written: the file on disk must be byte-identical
// to the line, or the run fails loudly instead of shipping bad bytes.
// Compare bytes as well as text, and re-check the gate window on the
// file itself — a write that truncated or padded the line must fail here.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt on disk does not match the line (bytes)");
}
const readBack = written.toString("utf8");
if (readBack !== LINE || [...readBack].length !== chars.length) {
  throw new Error("entry.txt on disk does not match the line (text)");
}
