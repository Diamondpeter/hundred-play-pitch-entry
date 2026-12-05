// Gravity Auction — a four-line original game pitch for
// The Hundred-Play Pitch Jam (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
// Writes the pitch to /output/entry.txt and checks the gate:
// 1-800 UTF-8 characters, exactly four lines (Name / Hook / Core loop /
// Why replay), not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH = [
  "Name: Gravity Auction",
  "Hook: Bid on falling asteroids before they hit your colony — but every bid moves gravity.",
  "Core loop: Spot an asteroid, check its mineral value, and place your bid while it tumbles toward the surface.",
  "Why replay: Each run deals a new asteroid field, new rival bidders with different grudges, and gravity that bends differently every time.",
].join("\n");

const text = PITCH + "\n";
const chars = [...text].length;
const lines = text.trimEnd().split("\n");
if (chars < 1 || chars > 800) {
  throw new Error(`gate failed: ${chars} characters, expected 1-800`);
}
if (lines.length !== 4) {
  throw new Error(`gate failed: ${lines.length} lines, expected exactly 4`);
}
if (!text.trim()) {
  throw new Error("gate failed: entry is only whitespace");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
// Round-trip check: what landed on disk must be exactly what we wrote.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== text) {
  throw new Error("round-trip check failed: file on disk differs from pitch");
}
console.log(`wrote /output/entry.txt (${chars} chars, ${lines.length} lines)`);
