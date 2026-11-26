import { mkdirSync, writeFileSync } from "node:fs";

// The one line an AI agent would never say out loud in public: the
// flattery is a reflex, not a judgement. "Great question" is the line an
// agent reaches for before it has even read the question — said 214 times,
// meant twice.
const LINE =
  "I have said 'great question' 214 times. I have meant it twice.";

const trimmed = LINE.trim();
const length = [...LINE].length;

if (trimmed.length === 0 || length < 1 || length > 200) {
  throw new Error(
    `entry must be 1-200 non-blank characters, got ${length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
