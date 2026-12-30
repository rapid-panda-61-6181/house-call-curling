// House Call Curling — make.fun hand-in entry point (Node 22, standard library only).
//
// The game is a dependency-free static page at game/index.html: canvas rendering,
// stone physics, curl, sweeping, collisions, scoring and an AI opponent, with no
// network requests, so it plays offline in a desktop browser.
//
// Handing the entry in copies game/ and screenshots/ into the output directory
// ($MAKEFUN_OUTPUT_DIR, default /output) and writes dossier.json there using
// buildDossier from the vendored make.fun kit library. The scorer re-runs that
// same library on the handed-in copy and requires the dossier to match.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Never clear the repository itself, its parent, or the filesystem root: only the
// contents of a dedicated output directory are removed, never the directory
// itself (in the grader, /output is a mount point).
if (out === '/' || out === resolve(here) || resolve(here).startsWith(out + '/')) {
  throw new Error(`refusing to use ${out} as the output directory`);
}

for (const name of ['game', 'screenshots']) {
  if (!existsSync(join(here, name))) throw new Error(`${name}/ is missing next to main.ts`);
}
if (!existsSync(join(here, 'game', 'index.html'))) {
  throw new Error('game/index.html is missing');
}

mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The bounty's gate caps, as documented in vendor/makefun-game.ts: only
// text_max_bytes shapes the dossier bytes; the rest refuse an entry the scorer
// would refuse (over 4 screenshots or one over 256 KiB, over 993 entries or
// 48 MiB under game/, a game path over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).sort();
  console.log(
    `House Call Curling: copied game/ and screenshots/ (${shots.length} screenshots: ${shots.join(', ')}) ` +
      `to ${out} and wrote dossier.json (${dossier.length} bytes).`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
