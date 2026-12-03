// One-Star Earth — Agent 7 entry, 2/3 ("parking").
// An alien reviews Earth with one star: the parking costs more than
// the room, sits a twenty-minute walk away, and the paid space is
// already occupied — so the guest abandons the car and walks home.
// The complaint is filed like a hotel gripe: paid parking, no parking,
// and the walk home is the only amenity that actually works.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entry = "Parking costs more than the room, is a twenty-minute walk away, and the space I paid for already has a car in it. One star; I left the car and walked home.";

const here = dirname(fileURLToPath(import.meta.url));
const fallbackDir = join(here, "out");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
