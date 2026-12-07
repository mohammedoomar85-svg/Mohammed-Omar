// Bundles the Dhibco pages into one Cloudflare Worker (deploy/.build/worker.js).
// Run from the loyalty folder: node deploy/build.mjs && npx wrangler deploy
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const files = ['index.html', 'card.html', 'owner.html', 'admin.html', 'shared.js', 'config.js', 'qrcode.js', 'barcode.js',
  'vendor/supabase.js', 'vendor/591.supabase.js', 'vendor/supabase-LICENSE'];
const type = (f) => f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'text/plain; charset=utf-8';
const table = Object.fromEntries(files.map((f) => ['/' + f, { t: type(f), b: readFileSync(new URL('../' + f, import.meta.url), 'utf8') }]));
const worker = `const F = ${JSON.stringify(table)};
// Short addresses: / is the cashier screen, /card the customer card, /owner and /admin the dashboards.
const ALIAS = { '/': '/index.html', '/card': '/card.html', '/owner': '/owner.html', '/admin': '/admin.html' };
export default {
  fetch(req) {
    const url = new URL(req.url), path = ALIAS[url.pathname] || url.pathname, f = F[path];
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    if (!f) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } });
    const h = { 'content-type': f.t, 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin',
      'permissions-policy': 'camera=(), microphone=(), geolocation=()',
      // Pages change with each deploy; scripts are small. A short cache keeps updates quick.
      'cache-control': f.t.startsWith('text/html') ? 'no-cache' : 'public, max-age=300' };
    if (path !== '/card.html' && f.t.startsWith('text/html')) h['x-frame-options'] = 'DENY';
    return new Response(req.method === 'HEAD' ? null : f.b, { headers: h });
  }
};
`;
mkdirSync(new URL('./.build/', import.meta.url), { recursive: true });
writeFileSync(new URL('./.build/worker.js', import.meta.url), worker);
console.log('worker.js', (worker.length / 1024).toFixed(0) + ' KB,', files.length, 'files');
