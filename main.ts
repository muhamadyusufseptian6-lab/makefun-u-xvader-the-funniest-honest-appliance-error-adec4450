// The Funniest Honest Appliance Error
// Writes one line — the funniest honest error message an appliance could
// show — to $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only,
// deterministic: the same input always produces the same line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));

// The entry: 108 characters, inside the gate's 1–200 character limit.
const entry =
  "E07: Sock count at start: 2. Sock count at end: 1. I checked the drum twice. It is not in here. Ask the dog.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;
void repoDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
