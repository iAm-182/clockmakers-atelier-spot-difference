# The Clockmaker's Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/iAm-182/clockmakers-atelier-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/iAm-182/clockmakers-atelier-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entered in the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

A complete, original spot-the-difference game for desktop browsers. Two
near-identical pictures sit side by side; find every planted difference
before the clock runs out.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static file server). No network requests, no build step.

- Click either panel where the pictures differ. Found differences are
  ringed and numbered on both panels.
- The counter shows how many differences remain; pips track progress.
- Four rooms of rising difficulty: The Atelier (8), Night Market (10),
  The Glasshouse (12), Lighthouse Keeper's Room (14).
- A miss costs 10 seconds. Three hints per room ring an unfound
  difference. Combos reward fast consecutive finds; leftover time
  converts to score.
- Hover for a magnifier lens. Keyboard: arrows move the reticle, Tab
  switches panel, Enter marks, H hint, P pause, R restart.
- All scenes are drawn procedurally on canvas; sound effects are
  synthesised with WebAudio. No external assets.

## Layout

- `game/` — the static game (`index.html`, `style.css`, `src/` modules:
  scene data, scene painter, game state, HUD, input, sound, screenshot
  staging, boot).
- `screenshots/` — mid-play screenshots of the game.
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the kit's `buildDossier`.
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged.

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Built for the make.fun spot-the-difference bounty.
