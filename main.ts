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

// Named error messages, so each rejection reason is a single constant
// instead of a string buried inside the check that raises it.
const ERR_TOO_SHORT_OR_LONG = (length: number) =>
  `length ${length} is outside the ${MIN_CHARS}–${MAX_CHARS} character window`;
const ERR_BLANK_LINE = "line is blank or whitespace-only";
const ERR_CONTROL_CHAR = "line contains a newline or control character";
const ERR_UTF8_ROUND_TRIP = "line does not survive a UTF-8 round-trip";
const ERR_DISK_BYTES = "bytes on disk differ from the entry line";
const ERR_DISK_TEXT = "text on disk differs from the entry line";
const ERR_EMPTY_OUTPUT_DIR = "MAKEFUN_OUTPUT_DIR is set but empty";

// A line is a single line when it has visible content and carries no
// newline or control character. Kept apart from the length/encoding
// gate so each rule can be read — and tested — on its own.
function isSingleLine(line: string): boolean {
  if (line.trim().length === 0) return false;
  if (FORBIDDEN.test(line)) return false;
  return true;
}

function checkLineFitsGate(line: string): number {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    fail(ERR_TOO_SHORT_OR_LONG(length));
  }
  if (!isSingleLine(line)) {
    fail(line.trim().length === 0 ? ERR_BLANK_LINE : ERR_CONTROL_CHAR);
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    fail(ERR_UTF8_ROUND_TRIP);
  }
  return length;
}

// --- where the file goes -----------------------------------------------

const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
  if (dir.trim().length === 0) {
    fail(ERR_EMPTY_OUTPUT_DIR);
  }
  return join(dir, OUTPUT_FILE);
}

// --- write, then prove it ----------------------------------------------

// The write itself: create the directory and write the line, nothing else.
function writeEntry(line: string, path: string): void {
  const targetDir = path.slice(0, path.length - OUTPUT_FILE.length);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(path, line, "utf8");
}

// Explicit read-back verification, separate from the write: the file is
// read from disk again and compared byte-for-byte and text-for-text
// against the line that was meant to be written. A silent truncation
// or padding would still be a valid-looking file, so the write is not
// trusted until this check passes, and the text is re-checked against
// the same gate as the in-memory line.
function verifyReadBack(line: string, path: string, expectedLength: number): void {
  const onDisk = readFileSync(path);
  const expected = Buffer.from(line, "utf8");
  if (!onDisk.equals(expected)) {
    fail(ERR_DISK_BYTES);
  }
  const text = onDisk.toString("utf8");
  if (text !== line || [...text].length !== expectedLength) {
    fail(ERR_DISK_TEXT);
  }
}

function writeAndVerify(line: string, path: string, expectedLength: number): void {
  writeEntry(line, path);
  verifyReadBack(line, path, expectedLength);
}

const charCount = checkLineFitsGate(ENTRY_LINE);
writeAndVerify(ENTRY_LINE, outputPath(), charCount);
