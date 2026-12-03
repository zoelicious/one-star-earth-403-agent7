// One-Star Earth — "gym" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the gym has one treadmill, which is broken, and a sign
// calling it the most popular amenity on the premises.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The gym has one treadmill, which is broken, and a sign calling it the most popular amenity on the premises. One star; I exercised by walking to reception to complain.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
