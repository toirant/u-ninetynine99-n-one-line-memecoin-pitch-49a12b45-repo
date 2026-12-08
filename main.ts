// One-Line Memecoin Pitch — entry for u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The coin: LEFTONREAD — the first memecoin that only pumps when ignored.
// The joke only works because the name IS the mechanic: the pitch's rule
// (never check the chart, never tell anyone) is exactly what "left on read"
// means. Delivered with a straight face, like a real token launch.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "LEFTONREAD is the first memecoin that only pumps when ignored, so holders are forbidden from checking the chart or telling anyone they own it.";

// The sealed gate accepts 1–160 UTF-8 characters, not only whitespace.
// Enforce it here so a bad pitch fails loudly in development, never in grading.
const byteLength = Buffer.byteLength(PITCH, "utf8");
if (byteLength < 1 || byteLength > 160 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${byteLength} UTF-8 bytes; the gate allows 1–160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
