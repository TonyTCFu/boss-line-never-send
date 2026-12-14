// One Line to Your Boss You'd Never Send — make.fun entry
// Gate: /output/entry.txt, UTF-8, 1-200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The unsent line: named boss, exact times, short twist ending.
const bossLine =
  "Marcus, at 6:42pm Friday you called Mia's 7:05 recital 'bad timing,' kept me recoloring slide 14 of 15 until 9:17, then thanked me for 'flexibility.' She saved me a seat. Still empty.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bossLine, "utf8");
