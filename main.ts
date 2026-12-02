// The Most Honest Warning Label for Humans
//
// A tiny program that writes one warning label for the box of a human being
// to /output/entry.txt. The label is the whole submission: a single line of
// plain text, at most 25 words, 1-180 UTF-8 characters, no line breaks and
// no trailing newline, so the file holds exactly the label and nothing else.
//
// Why this label: "five more minutes" is the most universal lie a human
// tells — to an alarm clock, to a partner, to themselves. Everyone has said
// it, everyone has believed it, and everyone has watched an entire day
// evaporate while saying it. The punchline is the genuine shock at the end:
// the human is surprised every single time, as if the day's disappearance
// were an unforeseeable accident rather than the direct, repeated result
// of the previous forty-five minutes. It reads as a warning, it names a
// truth almost anyone recognises in themselves, and it lands through
// understatement rather than shock.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This human says 'five more minutes' for forty-five minutes, then acts shocked the day is already gone.";

// --- Gate guards: fail loudly here instead of shipping an entry the sealed
// scorer would mark invalid. Every check mirrors the published gate:
// 1-180 UTF-8 characters, one line, at most 25 words, not only whitespace.
const charCount = [...LABEL].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`label is ${charCount} characters, must be 1-180`);
}

if (LABEL.trim().length === 0) {
  throw new Error("label must not be blank");
}

if (/[\r\n]/.test(LABEL)) {
  throw new Error("label must be a single line with no line breaks");
}

const wordCount = LABEL.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`label is ${wordCount} words, must be at most 25`);
}

// The label is plain ASCII, so its UTF-8 byte length must equal its
// character count. A mismatch would mean a non-ASCII character slipped in
// unnoticed and the byte budget diverged from the character budget.
if (Buffer.byteLength(LABEL, "utf8") !== charCount) {
  throw new Error("label must be plain ASCII text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");

// Read the file back and confirm what landed on disk is byte-for-byte the
// label the guards approved — a write that silently truncated or altered
// the text must not pass unnoticed.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LABEL) {
  throw new Error("written entry does not match the approved label");
}

console.log(
  `wrote /output/entry.txt (${charCount} chars, ${wordCount} words, 1 line)`,
);
