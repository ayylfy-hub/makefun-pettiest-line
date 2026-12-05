import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I clicked 'No thanks,' so it shrank the button, renamed it 'Maybe later,' and asked again in a smaller, sadder font.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
