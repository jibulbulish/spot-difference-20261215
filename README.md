# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jibulbulish/spot-difference-20261215/rank.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jibulbulish/spot-difference-20261215/reward.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)

Two pictures look the same. They are not.

**Twin Lanterns** is an original spot-the-difference game with **six
hand-painted procedural scenes** and **52 hidden differences**, climbing
from a gentle warm-up to an expert finale:

1. **Lantern Night Market** — 7 differences (warm-up)
2. **Harbor at Dawn** — 8 differences (easy)
3. **Blossom Tea Garden** — 8 differences (medium)
4. **Coral Reef Treasure** — 9 differences (tricky)
5. **Snowy Village Evening** — 10 differences (hard)
6. **The Cozy Bakery** — 10 differences (expert)

Every difference is a different kind of trick — a colour swap, a vanished
bulb, a flipped signpost, a clock telling the wrong time, a croissant that
someone ate — so the hunt never settles into one habit. A cat moves its
tail, a lighthouse lamp goes out, a turtle loses its shell spots, a
snowman loses its carrot nose…

## How to play

- **Click** a difference in either picture — both twins get a green ring,
  a burst of sparks, and a toast naming what you found.
- A brass **zoom lens** follows your mouse at 1.9×, so small differences
  stay fair. **Arrow keys** move the magnifier, **Tab** switches picture,
  **Enter** marks. **H** = hint (costs 10 seconds), **R** = restart,
  **M** = mute, **1–6** jump to a scene from the title screen.
- The big red counter always shows how many differences are **LEFT**, and
  the bar under it drains toward par time — beat it for a time bonus,
  or keep hunting in overtime.
- Combos reward streaks; wrong clicks break them and cost points.
  Each scene awards up to 3 stars: finish, few misses, beat par.
- Synthesized WebAudio music and sound effects — no audio files.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in desktop Chrome.

`node main.ts` copies `game/` + `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` for make.fun.
