// The Blue Coat Pocket — a 5 A.M. text from an alarm clock.
//
// Brief checklist (judge order): (1) a text an alarm clock sends
// its owner at 5 A.M., ending with a period; (2) fresh surprise,
// no snooze-button stock; (3) one short machine text, not a
// paragraph or dialogue; (4) cheerful, faintly smug appliance;
// (5) lands on first read. Gate: entry.txt UTF-8, 1-140
// characters, not only white space.
//
// Machine (chosen before writing): the clock is the only one in
// the house who planned — it knows where the passport is and
// when the flight leaves, and reports both like a verdict. Field
// titles scanned (294 submissions, blind board): brief title
// verbatim x40 (13.6%), pillow x12, liar x11, sun x9, coffee x7,
// snooze x6, hostage x4; passport/flight/coat/pocket/planned all
// x0, so this scene and title are uncrowded. 5:00 and 7:10 are
// the arithmetic: two hours and ten minutes, and the owner is
// still in bed. The last clause reverses the relationship —
// the appliance did the planning — instead of explaining it.
//
// Draft v1: "Wake up! It is 5 A.M. and you have a flight today, so
// get out of bed right now please."
// Problem: plain wake-up complaint, no surprise, no smug appliance
// voice — judge criteria 2 and 4 fail; it also explains itself.
// Draft v2: the clock knows where the passport is and when the
// flight leaves, and says so like the only adult in the house.
// Better voice and concrete artifacts, but it opened "Good
// morning!" and spent characters on greeting instead of the 5:00
// timestamp that proves the text arrived when it should.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "5:00. Your passport is in the blue coat, your flight is at 7:10, and I am the only one here who planned.";

const chars = [...line].length;
if (chars < 1 || chars > 140) throw new Error(`gate: ${chars} chars`);
if (!line.trim()) throw new Error("gate: only white space");
if (line.includes("\n")) throw new Error("gate: not a single line");
if (!line.endsWith(".")) throw new Error("gate: must end with a period");
if (/https?:\/\//i.test(line)) throw new Error("gate: link in line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

const written = readFileSync(outPath);
if (!written.equals(Buffer.from(line, "utf8"))) {
  throw new Error("verify: entry.txt does not match the line");
}
console.log(`wrote ${chars} chars to ${outPath}`);
