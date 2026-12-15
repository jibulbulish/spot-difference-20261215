# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jibulbulish/spot-difference-20261215/rank.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jibulbulish/spot-difference-20261215/reward.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)

Two pictures look the same. They are not.

**Twin Lanterns** is an original spot-the-difference game with three
hand-painted procedural scenes — a lantern night market, a harbor at dawn,
and a blossom tea garden. Each scene hides **7 differences**: a vanished
string bulb, a cat that moved its tail, a lighthouse lamp gone dark, a koi
that changed colour, a frog that hopped away…

## How to play

- **Click** a difference in either picture — both twins get a green ring.
- **Arrow keys** move the magnifier, **Tab** switches picture,
  **Enter** marks. **H** = hint (costs 10 seconds), **R** = restart,
  **M** = mute.
- The big red counter always shows how many differences are **LEFT**.
- Combos reward streaks; wrong clicks break them. Beat par time for a bonus.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in desktop Chrome.

`node main.ts` copies `game/` + `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` for make.fun.

## Structure

- `game/src/scenes.js` — the three procedural scene painters (each drawn
  twice: original + altered twin)
- `game/src/levels.js` — level and difference definitions
- `game/src/render.js` — HUD, markers, hint pulse, title/win cards
- `game/src/main.js` — game state and rules
- `game/src/input.js` — mouse + keyboard
- `game/src/audio.js` — synthesized WebAudio sounds (no audio files)
- `game/src/shots.js` — frozen screenshot states (`?shot=play1` …)

MIT licensed. All art and sound are generated in code.
