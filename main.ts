/**
 * Wi-Fi Password Punchline Sprint — make.fun bounty entry
 * Slug: u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
 *
 * CANDIDATE POOL (18 candidates, all one-line Wi-Fi password jokes;
 * char/word/byte counts measured by script, see TOURNAMENT.md):
 *  1. (16w/84c) I changed the Wi-Fi password to lock out the neighbors. They still have it. I don't.
 *  2. (16w/83c) My Wi-Fi password is 'incorrect', so the router has never once lied to me about it.
 *  3. (24w/129c) Our Wi-Fi password is on a sticky note under the router, which is the first place burglars look and the second place guests look.
 *  4. (17w/104c) The guest network password is 'guest123', because nothing says welcome like a lock a toddler could pick.
 *  5. (21w/113c) I finally reset the router, and now the only device in the house that remembers the password is the smart fridge.
 *  6. (20w/100c) My Wi-Fi password is my ex's birthday: the one date I can never forget and never want to type again.
 *  7. (24w/126c) The password is taped to the router, the router is behind the TV, and the remote is missing — our security model is furniture.
 *  8. (18w/112c) Our Wi-Fi password is 'password123': hackers need half a second, guests need forty minutes and a family meeting.
 *  9. (23w/129c) I changed the Wi-Fi password to something unguessable, then wrote it on the fridge in letters big enough to read from the street.
 * 10. (19w/116c) The café's Wi-Fi password is 'buyacoffee': the cheapest paywall in town, and the only one that smells like espresso.
 * 11. (22w/109c) My router's password is still 'admin', and so is my plan for fixing it: never touch it and hope for the best.
 * 12. (21w/121c) Every guest photographs the Wi-Fi password off the router, and somehow the photo is always blurrier than my memory of it.
 * 13. (22w/127c) Our Wi-Fi password is the dog's name, spelled wrong on purpose, so only family can log in and autocorrect can't help strangers.
 * 14. (21w/107c) I asked IT for the Wi-Fi password and got forty characters, a lecture, and a new respect for my phone data.
 * 15. (17w/94c) The Wi-Fi password is 'letmein123': the bouncer is a router from 2014 and the door is digital.
 * 16. (20w/121c) My neighbor's network is called 'FBI Surveillance Van' and the password is 'password' — I sleep better knowing he's lazy.
 * 17. (22w/121c) I reset the router to fix the Wi-Fi, and now the password is the factory default, which the whole internet already knows.
 * 18. (23w/124c) Our Wi-Fi password changes every month, and the only one who knows it is the sticky note, which just fell behind the fridge.
 *
 * Main-session verification (2026-12-09): two independent runs from a
 * clean clone both produce entry.txt sha256 192dd6af…5fe0, matching the
 * R3 record; the entry below is the tournament champion (#2), 83 chars.
 *
 * ELIMINATION TOURNAMENT (judged in the judge brief's own order 1->5:
 * 1 on-topic, punchline turns on the password/router/login, 2 unexpected
 * turn, 3 economical, 4 repeatable, 5 precise wording, no funny/lol label).
 * Full per-round reasons: TOURNAMENT.md.
 * Round 1 (criterion 2): #6, #11, #12, #13, #15, #16 out — flat or
 *   self-explaining endings.
 * Round 2: #1 beats #8, #2 beats #9, #3 beats #18, #4 beats #14,
 *   #5 beats #10, #7 beats #17 — the ending must snap the setup.
 * Round 3: #1 beats #4, #2 beats #7, #3 beats #5.
 * Final: #1 beats #3 (total reversal beats a ranking joke), then #2
 *   beats #1: criterion 1 decides — #2's punchline turns on the password's
 *   literal text ('incorrect' — the error message is true), while #1's
 *   turn works with any password at all.
 *
 * CHAMPION (entry): #2
 * RUNNER-UP:        #1 — "I changed the Wi-Fi password to lock out the
 *                   neighbors. They still have it. I don't."
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "My Wi-Fi password is 'incorrect', so the router has never once lied to me about it.";

// Regression guards for the current champion entry: the entry must stay
// anchored in the Wi-Fi password itself, the router, and the landing line
// that re-reads the error message as the truth, so a future edit cannot
// drift into a generic password joke. All sets use words the champion
// line actually contains.
const PASSWORD_ANCHORS: readonly string[] = ["incorrect", "password"];
const SUBJECT_ANCHORS: readonly string[] = ["Wi-Fi", "router"];
// The punchline is the whole win (judge criterion 1): the password's
// literal text is what the turn hangs on — the router's "incorrect"
// is true. Guard it explicitly so no future edit can keep the setup
// and drop the landing.
const LANDING_ANCHORS: readonly string[] = ["never once lied"];
// Judge criterion 5: timing sits in the phrasing, never in a label such
// as funny or lol. Forbid such labels outright so no future edit can
// sneak one in and hand the judge a reason to dock the line.
const FORBIDDEN_LABELS: readonly string[] = ["funny", "lol", "haha"];

function gate(entry: string): void {
  const chars: number = entry.length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  const lower: string = entry.toLowerCase();
  if (!PASSWORD_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no password anchor (incorrect/password)",
    );
  }
  if (!SUBJECT_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no Wi-Fi/router subject anchor",
    );
  }
  if (!LANDING_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry lost its landing line (never once lied)",
    );
  }
  if (
    FORBIDDEN_LABELS.some((label) => lower.includes(label))
  ) {
    throw new Error(
      "gate fail: entry uses a forbidden joke label (funny/lol/haha)",
    );
  }
}

gate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
