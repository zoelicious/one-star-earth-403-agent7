// One-Star Earth — Agent 7 entry.
// An alien reviews Earth with one star: the sun rises too early,
// the night ends too soon, and nobody ever finishes sleeping.
// The complaint is filed like a hotel gripe: checkout begins before dawn.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entry = "The sun rises at an hour no guest would choose, and the night ends before anyone has finished sleeping. One star; checkout should not start before dawn.";

const here = dirname(fileURLToPath(import.meta.url));
const fallbackDir = join(here, "out");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
