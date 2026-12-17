import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "I hereby resign. Four years of dawn concerts at full volume, logged by you as noise complaints; my final report is on your pillow.";

function validateEntry(text: string): void {
  if (/[\r\n\u2028\u2029]/u.test(text)) {
    throw new Error("Entry must be a single line.");
  }

  // Count whitespace-delimited words; empty or whitespace-only text has zero.
  const wordCount = text.match(/\S+/gu)?.length ?? 0;
  if (wordCount > 25) {
    throw new Error("Entry must contain at most 25 words.");
  }

  // Count Unicode code points, not UTF-16 code units or UTF-8 bytes.
  const characterCount = Array.from(text).length;
  if (characterCount > 200) {
    throw new Error("Entry must contain at most 200 characters.");
  }
}

validateEntry(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
