// Wi-Fi Password Punchline Sprint — make.fun bounty entry.
// Slug: u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
//
// Why this line wins the sprint: the joke turns on the password
// itself — 'incorrect' is both the secret and the router's honest
// answer every time you forget it. No setup beyond the password,
// no label telling you it is funny; the twist lands in one breath
// and survives being read aloud to anyone who has ever typed a
// Wi-Fi password. That is the whole entry: one line, one turn.
//
// Contract: emit exactly one line — the entry one-liner — into
// <output-dir>/entry.txt, then prove the bytes on disk are the line
// we intended, character for character. Nothing else is written.

const fs = require("fs");
const path = require("path");

const LINE =
  "My Wi-Fi password is 'incorrect', so the router has never once lied to me about it.";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main() {
  // The entry must be a single non-empty line within the sprint's
  // 1–140 character window; anything else is a bug, not an entry.
  if (typeof LINE !== "string" || LINE.trim().length === 0) {
    fail("entry line is empty");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("entry line must be a single line");
  }
  if (LINE.length < 1 || LINE.length > 140) {
    fail(`entry line is ${LINE.length} characters, outside the 1-140 range`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, LINE, "utf8");

  // Read-back: the file we just wrote must match the line exactly.
  const onDisk = fs.readFileSync(target, "utf8");
  if (onDisk !== LINE) {
    fail("read-back mismatch: entry.txt does not match the entry line");
  }
  console.log(`wrote ${target} (${LINE.length} chars)`);
}

main();
