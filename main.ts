import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your session expired, so we evicted you, shredded your unsaved work, and left the door open — log in again, if you can still remember why you came.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
