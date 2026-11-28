// The Moon Finally Answers Back — make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1
//
// The program writes exactly one line of text to /output/entry.txt:
// the Moon's comeback to everyone who has ever stared up at it,
// wished on it, howled at it, or made it a late-night promise.
//
// The line is a single string constant below. It is written verbatim,
// with no randomness, no clock, no network and no input, so the two
// graded runs produce byte-for-byte identical output.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The Moon's answer. Wry, old, a little tired of being wished upon:
// four billion years of listening, and the turn lands in the second
// half — nobody ever wished the Moon a good night back.
const LINE =
  "Four billion years of wishes, howls, and 3 a.m. promises \u2014 and not one of you has ever wished me a good night back.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240
// characters, not only white space. Fail loudly instead of writing
// an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 240) {
  throw new Error(`line is ${chars.length} characters, must be 1-240`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file holds exactly the line, so its
// character count is the line's count and nothing else.
writeFileSync(outPath, LINE, "utf8");
// The grader collects outputs as another user, so the file must be
// readable by everyone, not just its owner.
chmodSync(outPath, 0o644);

// Round-trip guard: what was written is exactly the line, so the
// two graded runs cannot drift apart.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}
