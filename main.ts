import { mkdirSync, writeFileSync } from "node:fs";

// One sentence of advice for someone starting over: courage is something
// you carry with you like your keys, not a feeling you wait for — so pack
// it with the things you never leave home without.
function buildEntry(): string {
  const parts = [
    "Put your keys, your wallet, and your courage",
    "in the same bowl by the door —",
    "you'll need all three tomorrow.",
  ];
  return parts.join(" ");
}

const ENTRY = buildEntry();

// Gate (competition.yaml): /output/entry.txt must be 1-120 UTF-8 chars,
// not only whitespace. Fail loudly here instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-120 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
