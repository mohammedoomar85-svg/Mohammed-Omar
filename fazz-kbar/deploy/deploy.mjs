// Deploy the «قيد التحقيق» site to Cloudflare without wrangler's asset upload:
//   1. the files of fazz-kbar/dist go into a KV namespace (only changed files are sent)
//   2. deploy/worker.js is uploaded as the worker «tahqeeq» with that namespace bound as SITE
//   3. the custom domains below point to it
// Needs CLOUDFLARE_API_TOKEN (Workers Scripts, Workers KV, Workers Routes: edit) unless a proxy adds it.
// Usage: node fazz-kbar/build.mjs && node fazz-kbar/deploy/deploy.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const here = dirname(fileURLToPath(import.meta.url));
const DIST = join(here, '..', 'dist');
const NAME = 'tahqeeq', NS_TITLE = 'tahqeeq-site', ZONE = 'fizwalaab.com';
const DOMAINS = ['tahqeeq.fizwalaab.com', 'mnoyfooz.fizwalaab.com'];
const API = 'https://api.cloudflare.com/client/v4';
const auth = process.env.CLOUDFLARE_API_TOKEN ? { Authorization: 'Bearer ' + process.env.CLOUDFLARE_API_TOKEN } : {};

async function cf(path, opt = {}) {
  const r = await fetch(API + path, { ...opt, headers: { ...auth, ...(opt.headers || {}) } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.success === false) throw new Error(`${opt.method || 'GET'} ${path} → ${r.status} ${JSON.stringify(j.errors || j).slice(0, 400)}`);
  return j;
}
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : [p]; });

const acct = (await cf('/accounts')).result[0].id;
// 1) KV namespace
let ns = (await cf(`/accounts/${acct}/storage/kv/namespaces?per_page=100`)).result.find((n) => n.title === NS_TITLE);
if (!ns) ns = (await cf(`/accounts/${acct}/storage/kv/namespaces`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: NS_TITLE }) })).result;
const KV = `/accounts/${acct}/storage/kv/namespaces/${ns.id}`;
// what is there now (etag in metadata)
const have = {};
let cursor = '';
do {
  // A namespace made a moment ago can answer «not found» for a while: then everything is sent.
  const j = await cf(`${KV}/keys?limit=1000${cursor ? '&cursor=' + cursor : ''}`).catch(() => ({ result: [] }));
  for (const k of j.result) have[k.name] = k.metadata && k.metadata.etag;
  cursor = j.result_info && j.result_info.cursor;
} while (cursor);
const want = {};
let sent = 0;
for (const f of files(DIST)) {
  const key = relative(DIST, f).split('\\').join('/');
  const buf = readFileSync(f), etag = createHash('sha256').update(buf).digest('hex').slice(0, 32);
  want[key] = 1;
  if (have[key] === etag) continue;
  const fd = new FormData();
  fd.append('value', new Blob([buf]));
  fd.append('metadata', JSON.stringify({ etag }));
  await cf(`${KV}/values/${encodeURIComponent(key)}`, { method: 'PUT', body: fd });
  sent++;
}
const gone = Object.keys(have).filter((k) => !want[k]);
if (gone.length) await cf(`${KV}/bulk/delete`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(gone) });
console.log(`KV ${NS_TITLE}: ${sent} files sent, ${Object.keys(want).length - sent} unchanged, ${gone.length} removed`);

// 2) worker
const fd = new FormData();
fd.append('metadata', JSON.stringify({ main_module: 'worker.js', compatibility_date: '2025-06-01', bindings: [{ type: 'kv_namespace', name: 'SITE', namespace_id: ns.id }] }));
fd.append('worker.js', new Blob([readFileSync(join(here, 'worker.js'))], { type: 'application/javascript+module' }), 'worker.js');
await cf(`/accounts/${acct}/workers/scripts/${NAME}`, { method: 'PUT', body: fd });
await cf(`/accounts/${acct}/workers/scripts/${NAME}/subdomain`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ enabled: true }) }).catch(() => {});
console.log(`worker ${NAME} uploaded`);

// 3) domains
const zone = (await cf(`/zones?name=${ZONE}`)).result[0].id;
for (const hostname of DOMAINS) {
  await cf(`/accounts/${acct}/workers/domains`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ hostname, service: NAME, zone_id: zone, environment: 'production', override_existing_origin: true }) });
  console.log(`https://${hostname} → ${NAME}`);
}
