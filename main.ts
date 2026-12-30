/**
 * House Call Curling — submission entry point.
 *
 * The game itself is a dependency-free static page at `game/index.html`
 * (canvas rendering, physics, AI opponent, sweeping, scoring). It loads
 * nothing from the network and runs offline in desktop Chrome.
 *
 * NOTE (submission gap, recorded honestly): the bounty brief asks for an
 * unmodified `vendor/makefun-game.ts` alongside this file. That template
 * was not available from a confirmed public source during this build, so
 * no vendor file is included here and none is claimed to be unmodified.
 * Before submitting, obtain the official template, drop it in as
 * `vendor/makefun-game.ts`, and wire this entry point to it if it defines
 * a harness interface.
 */

export const game = {
  title: "House Call Curling",
  entry: "game/index.html",
  screenshots: [
    "screenshots/01-aim.png",
    "screenshots/02-house.png",
    "screenshots/03-sweep.png",
    "screenshots/04-score.png",
  ],
  controls: {
    aim: "mouse or ArrowUp/ArrowDown",
    curl: "A / W / D (left / straight / right handle)",
    throw: "hold and release Space",
    sweep: "hold S while the stone slides",
    restart: "R",
  },
  format: { ends: 3, stonesPerTeamPerEnd: 8, modes: ["vs AI", "2 players"] },
} as const;

export default game;
