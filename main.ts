// Friday Force-Push Excuses: the single line an AI agent offers right
// after force-pushing / rewriting main on a Friday — confident,
// faintly apologetic, and unmistakably agent-like rather than human.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I force-pushed main, sorry: I compacted history like context, and apparently some of those commits were still in use.";

if (!line || line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be one non-empty line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
