// Builds the adults store into fazz-kbar/dist for Cloudflare. It sells «قيد التحقيق» only; the old games are in archive/.
// Usage (from the repo root or fazz-kbar/): node fazz-kbar/build.mjs
//   /           store            /order/   the customer's order page and codes
//   /admin/     dashboard        /play/<case>/   the case player, opened by a code
import { copyFileSync, cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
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

// The «قيد التحقيق» cases: encrypted pages, photos and videos come from the mystery build
// (node mystery/build.mjs, full build with PDFs). Without them the case page opens but has nothing to show.
for (const id of ['107', '108', '362']) {
  const data = join(repo, 'mystery', 'out', 'digital', 'play', id, 'data');
  if (existsSync(data)) cpSync(data, join(dist, 'play', id, 'data'), { recursive: true });
  else console.warn(`⚠ no encrypted files for case ${id}: run «node mystery/build.mjs» first`);
}
// Public opening videos (teasers, no spoilers): plain MP4 so a TV can stream them over AirPlay or Cast.
for (const [id, file] of [['107', 'case107-opening-720.mp4'], ['108', 'case108-opening-720.mp4'], ['362', 'case362-opening-720.mp4']]) {
  const src = join(repo, 'mystery', 'video', file);
  if (existsSync(src)) { mkdirSync(join(dist, 'play', id), { recursive: true }); copyFileSync(src, join(dist, 'play', id, 'opening.mp4')); }
  else console.warn(`⚠ no opening video for case ${id} (mystery/video/${file})`);
}
console.log('Built fazz-kbar/dist: store, order/, admin/, play/107/, play/108/, play/362/');
