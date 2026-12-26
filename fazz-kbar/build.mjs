// Builds the adults store into fazz-kbar/dist for Cloudflare. It sells «قيد التحقيق» only; the old games are in archive/.
// Usage (from the repo root or fazz-kbar/): node fazz-kbar/build.mjs
//   /           store            /order/   the customer's order page and codes
//   /admin/     dashboard        /v/<case>/      opening video (the QR in the printed case)
import { copyFileSync, cpSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, 'dist');
const repo = join(here, '..');
rmSync(dist, { recursive: true, force: true });
cpSync(join(here, 'site'), dist, { recursive: true });

// supabase-js browser build (MIT), served locally for the admin page.
const sbjs = join(repo, 'diwaniya', 'supabase.js');
copyFileSync(sbjs, join(dist, 'admin', 'supabase.js'));

// Digital cases (played on the site with a code): encrypted pages, photos and the answers come from the case build
// (node mystery/build903.mjs). The keys are in Supabase (fzk_case_keys), handed out only to a valid code.
for (const id of ['903']) {
  const data = join(repo, 'mystery', 'out', 'digital', 'play', id, 'data');
  if (existsSync(data)) cpSync(data, join(dist, 'play', id, 'data'), { recursive: true });
  else console.warn(`⚠ no encrypted files for case ${id}: run «node mystery/build${id}.mjs» first`);
}
// Public opening videos (teasers, no spoilers): plain MP4 so a TV can stream them over AirPlay or Cast.
for (const [id, file] of [['107', 'case107-opening-720.mp4'], ['108', 'case108-opening-720.mp4'], ['362', 'case362-opening-720.mp4'], ['519', 'case519-opening-720.mp4'], ['903', 'case903-opening-720.mp4']]) {
  const src = join(repo, 'mystery', 'video', file);
  if (existsSync(src)) copyFileSync(src, join(dist, 'v', id, 'opening.mp4'));
  else console.warn(`⚠ no opening video for case ${id} (mystery/video/${file})`);
}
console.log('Built fazz-kbar/dist: store, order/, admin/, v/ (opening videos), play/903/ (digital case)');
