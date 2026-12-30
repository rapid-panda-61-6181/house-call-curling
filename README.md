# House Call Curling

A complete, playable curling game in one static page. No build step, no
network, no external assets — open `game/index.html` in desktop Chrome and play.

## How to play

- **Aim** with the mouse (or ↑ / ↓). The dotted line previews a draw-weight
  shot, including how the handle curls the stone as it slows.
- **Curl**: pick Left / Straight / Right handle (or `A` / `W` / `D`).
  A turning stone drifts sideways, more as it loses speed — use it to bend
  around a guard.
- **Throw**: hold `Space` (or the Throw button) to charge power, release to
  deliver. Soft weight leaves a guard in front of the house, draw weight
  reaches the button, firm weight is take-out weight.
- **Sweep**: hold `S` (or the Sweep button) while your stone slides.
  Sweeping polishes the ice: the stone runs farther and holds a straighter
  line. Sweep a draw that is dying short; leave a curling stone alone.
- **Take-outs** work: stones collide with near-elastic physics, so a firm
  hit removes a counting stone — and your shooter may roll out too.
- Stones that stop short of the far hog line (without touching another
  stone) are removed, as in real curling.

## Match format

3 ends, 8 stones per team per end, alternating throws. Play Red against
the Blue AI (it draws to the button, and takes out your counting stone when
you are shot rock), or switch to 2-player local. After all 16 stones only
the team closest to the button scores, one point per stone nearer than the
opponent's best. Counting stones are ringed in amber.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, canvas rendering,
  generated click sounds, no files loaded from the network)
- `screenshots/` — real renders of the game (aiming, a crowded house,
  sweeping, end-of-end scoring)
- `main.ts` — entry-point notes for the submission bundle
- `LICENSE` — MIT

Screenshot states can be reproduced with `game/index.html?demo=aim`,
`?demo=house`, `?demo=sweep` and `?demo=score`.
