import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "I hereby resign. Four years of dawn concerts at full volume, logged by you as noise complaints; my final report is on your pillow.";

if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (entry.trim().split(/\s+/u).length > 25) {
  throw new Error("Entry must contain at most 25 words.");
}
if (Array.from(entry).length > 200) {
  throw new Error("Entry must contain at most 200 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
