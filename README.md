# Dawn Ledger — a fisher's day

A complete fishing game in one static HTML file. No network, no build.

You fish from a pier from dawn (06:00) to dusk (19:00). Every cast costs
25 minutes, so the day is a budget: can the ledger beat **$150**?

- **Cast** — mouse aims, hold to charge the power bar, release to cast
  (arrow keys + Space work too)
- **Bite** — fish shadows gather under the bobber; when it plunges and
  "!" appears, click / Space fast to hook. Strike instantly for a
  ⭐ PERFECT HOOK: perfect hooks build a 🔥 streak that pays a bonus on
  every landed fish, and a snapped line or late strike breaks it
- **Reel** — hold to haul the fish in, release to ease the line-tension
  meter; fish surge, red tension snaps the line, slack lets them run
- **Counted catch** — landed fish land in the basket (🧺 × N on the pier),
  increment the catch counter, and are written into the catch log with
  species, weight and value
- **Log & shop** — the ledger panel is always on screen: coins, unsold
  basket, the day's worth so far, itemised catch log, sell button, and a
  tackle shop (rod = calmer line, reel = faster haul, bait = rarer fish)
- **Daily quests** — three rotating quests per day (count fish, perfect
  streak, starred fish, a 2 kg+ catch, day worth) pay coin bonuses and
  tick off live in the ledger panel
- **Bait choice** — worm (balanced), corn (bass & carp ×2.4) or glow grub
  (Moon Eel & koi ×3) on keys 1/2/3; pick the bait for the fish you want
- **8 species** — Bluegill to Golden Carp, plus the Moon Eel that only
  rises at dusk; the sky arcs dawn → noon → sunset as the day runs
- **Day end** — the ledger closes with fish counted, casts, best catch and
  what the day was worth; upgrades and coins carry into the next day

Play: open `game/index.html` in a desktop browser.
Entry: `node main.ts` copies game + screenshots to `out/` and writes the dossier.

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/mrrrph00/dawn-ledger/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/mrrrph00/dawn-ledger/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
