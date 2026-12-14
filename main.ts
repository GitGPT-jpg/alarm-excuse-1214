import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER = "I screamed at 7:00, 7:09, and 7:18 while you lay there negotiating with a pillow;";
const PUNCH = "you call that snoozing; I call it being ghosted three times by a man hugging a pillow.";
const MAX_CHARS = 200;

function validate(line: string): string {
  const text = line.trim();
  if (!text) throw new Error("entry is empty");
  if ([...text].length > MAX_CHARS) throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  return text;
}

const line = validate(`${OPENER} ${PUNCH}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
