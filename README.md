# Chrono-Rig Faultline

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/robiyal/chrono-rig-faultline-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/robiyal/chrono-rig-faultline-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game about mending a cracked timeline. Four
locations — Dawn Workshop, Clock Tower Noon, Portal Station Dusk,
Observatory Mended — each a busy hand-drawn canvas scene with an
operator, a tiny crew, and a time portal that cracks one stage further
every level until the final shift seals it.

Differences are events, not icon swaps: the portal fractures, the
operator's expression changes, the pendulum swings over, the timetable
row is cancelled, the moon fills in. Every conspicuous change is a
counted target, and numbered badges 1..FOUND make the found count
provable at a glance.

- Three hearts forgive misses; the hint pulses the next target.
- The zoom loupe is a real 1.5x magnification of the right scene.
- NEXT forecasts the points the next find pays; RISK is visible on the
  panel frame — warm vignette and corner cracks when high, clean glow
  when healed.
- Status (ON TIME / LATE! / HEALED!) lives in the HUD, never inside
  the artwork, so UI state and click targets never blur.

Play: serve `game/` with any static server and open `index.html`.
Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
(Node 22, standard library only; writes `dossier.json`).

All artwork is drawn by the game's own canvas code — no images, no
external assets, no network calls.
