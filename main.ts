// Your Session Has Expired: The One-Line Version That Hurts
// u-azazex-your-session-has-expired-the-one-line-6bbcc24e
//
// Writes a single line to <output dir>/entry.txt — the
// "your session has expired, please log in again" notice, rewritten
// to be as funny and as painful as possible — then verifies it
// against the competition gate before exiting:
//   - UTF-8 text, 1 to 199 characters
//   - not only whitespace
//   - exactly one line
// Any gate failure exits non-zero so the entry is never shipped invalid.
//
// Output directory: MAKEFUN_OUTPUT_DIR, defaulting to "output"
// (the grading sandbox mounts it as /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired, please log in again — your password still works, but the form you spent an hour filling in has decided it never met you.";

const MAX_CHARS = 199;

function fail(message) {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// --- Verification stage (original, not from any starter) ---
// The gate grades what the program wrote, so re-read entry.txt and run
// every check against those bytes; LINE is only what we intended to write.
const text = readFileSync(outPath, "utf8");
if (text !== LINE) {
  fail("file on disk differs from the intended line");
}

// 1. Length: 1..199 characters.
if (text.length < 1 || text.length > MAX_CHARS) {
  fail(`length ${text.length} chars is outside 1..${MAX_CHARS}`);
}

// 2. Non-empty after trimming whitespace.
if (text.trim().length === 0) {
  fail("entry is only whitespace");
}

// 3. Exactly one line: no newline characters anywhere.
if (/[\r\n]/.test(text)) {
  fail("entry contains a line break; it must be a single line");
}

// 4. Valid UTF-8 round-trip.
const roundTrip = Buffer.from(text, "utf8").toString("utf8");
if (roundTrip !== text) {
  fail("entry is not valid UTF-8");
}

// 5. No doubled spaces (a sign of a broken edit).
if (/ {2,}/.test(text)) {
  fail("entry contains doubled spaces");
}

// 6. No leading or trailing whitespace.
if (text !== text.trim()) {
  fail("entry has leading or trailing whitespace");
}

// 7. It must actually rewrite the expired-session notice: the line
// has to mention the expired session and logging in again.
if (!/session has expired/i.test(text) || !/log in again/i.test(text)) {
  fail("entry does not rewrite the expired-session login notice");
}

// 8. (Parent revision, run 23:51 WIB) The bytes on disk must be exactly
// the entry's UTF-8 bytes: no BOM, no trailing newline smuggled in, and
// the byte length must match the intended line's byte length.
if (text.charCodeAt(0) === 0xfeff) {
  fail("entry.txt starts with a BOM");
}
const bytesOnDisk = Buffer.byteLength(text, "utf8");
const bytesExpected = Buffer.byteLength(LINE, "utf8");
if (bytesOnDisk !== bytesExpected) {
  fail(`entry.txt is ${bytesOnDisk} bytes, expected ${bytesExpected}`);
}
if (text.endsWith("\n")) {
  fail("entry.txt ends with a newline; the judged text must be one bare line");
}

console.log(`wrote ${outPath} (${text.length} chars, 1 line)`);
console.log(text);
