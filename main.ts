import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "I left on time, then my neighbour's toddler escaped in a superhero cape and I became the unwilling sidekick in a chase that ended at my own front door.";
const cap = 200;

if ([...entry].length > cap) {
  throw new Error(`Entry is ${[...entry].length} characters, over the ${cap}-character cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
