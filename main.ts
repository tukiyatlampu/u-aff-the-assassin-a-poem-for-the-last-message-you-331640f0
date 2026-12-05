// The Number Dad Had — make.fun poem entry.
// The program writes ONE poem about the last message never sent to
// /output/entry.txt — the whole entry. The poem IS the unsent message:
// a daughter/son still writing to Dad's old number, pressing send by
// mistake, and finding the message finally heard — by a stranger.
// No input, no randomness, no network, no clock, so the output is
// identical on every run. Drafted by hand in this session after SolAPI
// (gpt-6.1-sol) returned empty/stalled responses twice; see
// TEST_RESULTS.md for the honest judge status and structured
// self-critique.
// Entry (about 130 words, well under the 2000-character cap).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The poem, verbatim. Five stanzas, blank-line breaks, first person
// speaking AS the sender to Dad; one concrete anchor per stanza
// (gate code, tomatoes, last Tuesday, Ohio); the second beat is the
// stranger's reply; the last line recontextualizes the whole setup.
const POEM =
  "I still write to the number you had\n" +
  "before the hospital — the one I know\n" +
  "by heart, the way I still know our old gate code,\n" +
  "years after we moved house.\n" +
  "\n" +
  "I type: Dad, the tomatoes came up this year.\n" +
  "I type: the roof held through the storm.\n" +
  "I delete them both. The dead don't need reports.\n" +
  "\n" +
  "Last Tuesday I pressed send by mistake.\n" +
  "A stranger wrote back in under a minute:\n" +
  "wrong number — but the tomatoes sound lovely.\n" +
  "Tell him I said well done.\n" +
  "\n" +
  "So now I send them all, one by one,\n" +
  "the small unremarkable news of my life,\n" +
  "to a woman in Ohio who keeps them\n" +
  "like they were hers. She answers every time.\n" +
  "\n" +
  "You never got a single word. And yet —\n" +
  "someone, somewhere, is listening.";

// The brief caps the poem at 2000 characters, plain text, in English,
// original work, no hateful, harassing or explicit content.
const MAX_CHARS = 2000;

if (POEM.length < 1 || POEM.length > MAX_CHARS) {
  throw new Error("Poem is " + POEM.length + " characters, must be 1 to " + MAX_CHARS + ".");
}
if (POEM.trim() !== POEM) {
  throw new Error("Poem must not have surrounding whitespace.");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(POEM)) {
  throw new Error("Poem must not contain control characters.");
}
if (!/^[\x20-\x7E\n\u2014\u2019]*$/.test(POEM)) {
  throw new Error("Poem must be plain printable text.");
}
const lines = POEM.split("\n").filter((l) => l.length > 0);
if (lines.length < 5) {
  throw new Error("Poem must be verse of at least 5 non-empty lines, found " + lines.length + ".");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, POEM, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== POEM) {
  throw new Error("Read-back mismatch: output is not byte-identical to the poem.");
}
console.log(POEM);
console.log("---");
console.log("chars=" + POEM.length + " lines=" + lines.length);
