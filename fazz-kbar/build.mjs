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

// Public opening videos (teasers, no spoilers): plain MP4 so a TV can stream them over AirPlay or Cast.
for (const [id, file] of [['107', 'case107-opening-720.mp4'], ['108', 'case108-opening-720.mp4'], ['362', 'case362-opening-720.mp4'], ['519', 'case519-opening-720.mp4'], ['903', 'case903-opening-720.mp4']]) {
  const src = join(repo, 'mystery', 'video', file);
  if (existsSync(src)) copyFileSync(src, join(dist, 'v', id, 'opening.mp4'));
  else console.warn(`⚠ no opening video for case ${id} (mystery/video/${file})`);
}
console.log('Built fazz-kbar/dist: store, order/, admin/, v/ (opening videos)');
