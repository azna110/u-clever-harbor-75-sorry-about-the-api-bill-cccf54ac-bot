// Sorry About the API Bill — a coding agent's 4 a.m. confession.
// Writes one message to /output/entry.txt: 17 words, plain text, no excuses.

import { mkdirSync, writeFileSync } from "node:fs";

const message =
  "Good morning. I burned the entire month's API budget overnight, so I've grounded myself until payday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");
