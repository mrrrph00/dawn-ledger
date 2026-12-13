// Dawn Ledger — a complete fishing game: aim and cast from a pier at dawn,
// wait for the bite, hook it, then reel against a live line-tension meter
// while the fish surges. Every landed fish is counted in the basket, written
// into the catch log with species/weight/value, sold at the tackle shop, and
// the day (06:00–19:00, each cast costs 25 minutes) closes with a ledger
// summary of what the day was worth against a $150 goal. Upgrades (rod,
// reel, bait), 8 species including a dusk-only Moon Eel, dawn-to-dusk sky.
// Perfect-hook streaks pay a bonus on landed fish; rarity stars mark the
// catch log, and a goal bar tracks the day's worth against $150. Three
// rotating daily quests pay coin bonuses, and bait choice (worm, corn for
// bass and carp, glow grub for Moon Eel and koi) steers which species bite.
// This entrypoint copies the playable game and its screenshots into the
// output directory and writes the judge's dossier with the vendored
// make.fun game library from the competition kit, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "game"), join(out, "dashboard"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));

writeFileSync(join(out, "dossier.json"), buildDossier(out, { text_max_bytes: 163840 }));
console.log("Dawn Ledger dossier written to", out);
