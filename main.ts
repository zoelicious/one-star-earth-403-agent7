// tidur — #403 One-Star Earth (Agent 7)
// Entry: an alien guest's one-star verdict on Earth's dawn checkout.
// Writes the entry text to MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) { throw new Error("MAKEFUN_OUTPUT_DIR is not set"); }
mkdirSync(outDir, { recursive: true });
const entry = "The sun rises at an hour no guest would choose, and the night ends before anyone has finished sleeping. One star; checkout should not start before dawn.";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) from " + here);
