// Indonesia in One Line — make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// One program, one job: write the entry line to entry.txt.
// Run with Node 22+. Standard library only. No network, no input,
// no randomness — the same bytes come out every single run.
//
// The entry line itself is a fixed string. Everything around it is
// plumbing: prove the line fits the bounty gate, write it to disk,
// then read the file back and prove the disk copy is identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- the entry ---------------------------------------------------------

const ENTRY_LINE =
  "Watch the sun rise over Mount Bromo's sea of clouds, then eat rendang from a warung where the cook has made it the same way for thirty years — book the flight, Indonesia is waiting.";

// --- the bounty gate ---------------------------------------------------

// The brief allows one line of 1–280 characters. Length is counted in
// code points (so an em dash counts as one character, not two bytes),
// and a line of only spaces is not a line at all.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Control characters other than tab are banned: they would either
// break the "one line" rule or fail a UTF-8 sanity check downstream.
// Newlines are the obvious case, but the rest of the C0 range and
// DEL are rejected for the same reason.
const FORBIDDEN = /[\r\n\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function checkLineFitsGate(line: string): number {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    fail(`length ${length} is outside the ${MIN_CHARS}–${MAX_CHARS} character window`);
  }
  if (line.trim().length === 0) {
    fail("line is blank or whitespace-only");
  }
  if (FORBIDDEN.test(line)) {
    fail("line contains a newline or control character");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    fail("line does not survive a UTF-8 round-trip");
  }
  return length;
}

// --- where the file goes -----------------------------------------------

const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
  if (dir.trim().length === 0) {
    fail("MAKEFUN_OUTPUT_DIR is set but empty");
  }
  return join(dir, OUTPUT_FILE);
}

// --- write, then prove it ----------------------------------------------

// A silent truncation or padding would still be a valid-looking file,
// so the write is not trusted until the bytes on disk are compared
// against the bytes that were meant to be written, and the text is
// re-checked against the same gate as the in-memory line.
function writeAndVerify(line: string, path: string, expectedLength: number): void {
  const targetDir = path.slice(0, path.length - OUTPUT_FILE.length);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(path, line, "utf8");

  const onDisk = readFileSync(path);
  const expected = Buffer.from(line, "utf8");
  if (!onDisk.equals(expected)) {
    fail("bytes on disk differ from the entry line");
  }
  const text = onDisk.toString("utf8");
  if (text !== line || [...text].length !== expectedLength) {
    fail("text on disk differs from the entry line");
  }
}

const charCount = checkLineFitsGate(ENTRY_LINE);
writeAndVerify(ENTRY_LINE, outputPath(), charCount);
