import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The claim: a calendar is an unedited record of what you actually did.
const CLAIM = "Your calendar is the only honest autobiography you will ever write";
// The sting: that record shows talking about the work won over doing it.
const VERDICT =
  "most of its chapters say you chose the meeting over the work it was about.";

const ENTRY: string = `${CLAIM}, and ${VERDICT}`;

// Bounty rules: one sentence, single line, at most 200 characters.
const MAX_CHARS = 200;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (/[\r\n]/.test(text)) throw new Error("entry contains a line break");
  // Exactly one sentence: a single terminal mark, and it must end the text.
  const terminals = text.match(/[.!?]/g) ?? [];
  if (terminals.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  // Count code points, not UTF-16 units, so non-ASCII text is measured fairly.
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} > ${MAX_CHARS}`);
}

validate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
