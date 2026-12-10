import { mkdirSync, writeFileSync } from "node:fs";

// The eviction metaphor was chosen because losing a session feels like being thrown out, not just logged out — your work is shredded, not saved.
// The punchline lands on "if you can still remember why you came" because it turns the sting back on the reader, who has just lost the very thing they came for.
const line =
  "Your session expired, so we evicted you, shredded your unsaved work, and left the door open — log in again, if you can still remember why you came.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/${OUTPUT_FILE}`, line, "utf8");

export { line, OUTPUT_DIR, OUTPUT_FILE };
