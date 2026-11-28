// Hand-in program for the national statistics site: the site lives in app/ next to this
// file as plain static files, and this program copies app/ and screenshots/ into the
// output directory, then asks the vendored make.fun library to write dossier.json there.
// vendor/makefun-frontend.ts stays untouched: the scorer rebuilds the dossier from its
// own copy and the two must match byte for byte.
//
// To try it locally: `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The caps below come from the scorer's gate: only text_max_bytes changes the bytes
// written; the rest refuse an entry the scorer would refuse (over 4 screenshots, one
// over 256 KiB, over 993 app files/directories, or over 16 MiB of app files).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Check the hand-in before calling it done: read the dossier back, measure it, and
// count the screenshots it carries. A dossier over the platform's 1.5 MiB cap, or one
// with fewer than the 3 screenshots the brief asks for, stops the run here instead
// of being handed in broken.
const dossierPath = join(out, 'dossier.json');
const dossierSize = statSync(dossierPath).size;
const dossier = JSON.parse(readFileSync(dossierPath, 'utf8'));
const shotCount = Array.isArray(dossier.images) ? dossier.images.length : 0;
if (dossierSize > 1572864) {
  throw new Error(`dossier.json is ${dossierSize} bytes, over the 1.5 MiB limit`);
}
if (shotCount < 3) {
  throw new Error(`dossier.json holds ${shotCount} screenshots, fewer than the 3 required`);
}
console.log(`dossier.json: ${dossierSize} bytes, ${shotCount} screenshots`);
