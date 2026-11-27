// One-Liner Laughs (coral-404) — gate 1-200 chars, top 2 split $2.
// Rule applied (round 3): two beats + countable absurdity. Beat 1: the app
// rewards $0 spending (trophy + badge). Beat 2: the reward flips into a
// fraud investigation. No trailing newline: entry.txt must be exactly `line`.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I told my budgeting app I spent $0 this week. It gave me a trophy, a badge, and a fraud investigation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
