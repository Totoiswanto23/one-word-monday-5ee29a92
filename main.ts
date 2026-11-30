// One Word Monday — make.fun bounty u-aldy998-one-word-monday-5ee29a92
// Writes exactly one word to /output/entry.txt: the single word that
// sums up my Monday. Two clean days of weekend, then Monday hits and
// I am straight back on the grind — a relapse into alarms, traffic,
// and meetings. One word, no explanation needed: everybody who has
// ever had a weekend knows exactly what it means.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Relapse";

// The gate only accepts 1-16 characters of non-blank text, and the
// bounty wants exactly one word, so refuse to write anything else.
// Control characters would break the gate's UTF-8 text check, so
// reject them too — a single word has no business carrying any.
if (!/^[^\s]{1,16}$/.test(WORD) || /[\u0000-\u001F\u007F]/.test(WORD)) {
  throw new Error(`WORD must be a single word of 1-16 characters, got: ${JSON.stringify(WORD)}`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
// Round-trip check: read the file back and confirm it holds exactly
// the one word, nothing more — the gate reads this file, not WORD.
const { readFileSync } = await import("node:fs");
if (readFileSync(outPath, "utf8") !== WORD) {
  throw new Error(`Round-trip mismatch: ${outPath} does not contain exactly ${JSON.stringify(WORD)}`);
}
console.log(`Wrote "${WORD}" (${WORD.length} characters) to ${outPath}`);
