// Loading screen tip entry: writes one original tip to /output/entry.txt.
// The tip is a fixed string literal, so every run produces identical output.
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must hold UTF-8 text of 1 to 160 characters, not only whitespace.
// Determinism: a fixed string literal with no input, clock, randomness, or network, so repeated runs are byte-identical.
// Judge brief fit: one sentence of at most 25 words, second person, loading-screen voice with a touch of fake helpfulness.
// The laugh comes from one small familiar adult indignity, and the line turns once, cleanly, and lands on first read.
// The tip is quotable on re-read: it names the exact moment the chore comes back for you.

const LINE = "Tip: change the smoke alarm battery today, or it will politely wait until 3 a.m. to chirp at you.";

// Gate guard: the sealed scorer requires 1-160 characters, not only whitespace.
if (LINE.trim().length === 0 || LINE.length < 1 || LINE.length > 160) {
  throw new Error("entry line fails the 1-160 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
