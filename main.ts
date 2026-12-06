// Vibe Check — make.fun entry.
// Writes one funny, specific sentence naming the vibe this very entry
// codebase gives off to /output/entry.txt. Deterministic: one fixed line,
// no randomness, no network, no clock, so every run is byte-identical.
// The joke is the ceremony around the line, not the line's subject.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry (154 characters): the joke is the ceremony itself — fourteen
// automated checks, a sealed transcript bundle, and three README badges
// all standing guard over a single sentence chasing a $1.18 first prize.
// Anyone who has built one of these entries recognizes the ritual at once,
// and no other kind of codebase would have all three guarding one line.
const ENTRY =
  "This codebase gives off fourteen automated checks, a sealed transcript bundle, and three README badges all standing guard over one sentence chasing $1.18.";

const MAX_CHARS = 199;

// Count characters as Unicode code points, not UTF-16 units, so the
// 1-199 gate matches the scorer's UTF-8 character count.
const entryLength = Array.from(ENTRY).length;

if (entryLength < 1 || entryLength > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry must be 1-${MAX_CHARS} non-blank characters, got ${entryLength}.`,
  );
}

// The grader mounts /output as a volume: never delete the directory
// itself (that fails with EBUSY). Only clear its contents, one by one.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
