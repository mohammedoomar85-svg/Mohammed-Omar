// Builds the public site for hosting (Cloudflare Pages).
// The home page and every store page are built from landing/shop/index.html.
// Usage: node landing/build.mjs   → landing/dist/
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(join(here, 'dist'), { recursive: true });
// The home page is the store itself (written below from the shop template).
// The admin dashboard is already a full page.
copyFileSync(join(here, 'admin.html'), join(here, 'dist', 'admin.html'));
copyFileSync(join(here, 'privacy.html'), join(here, 'dist', 'privacy.html'));
copyFileSync(join(here, 'notify.html'), join(here, 'dist', 'notify.html')); // send notifications (admin login)
copyFileSync(join(here, 'orders.html'), join(here, 'dist', 'orders.html')); // orders + invoices (staff password)
for (const f of ['favicon.svg', 'favicon.png', 'logo.png', 'logo-dark.png', 'qrcode.js', 'orders.webmanifest', 'apple-touch-icon.png', 'manifest.webmanifest', 'sw.js', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) copyFileSync(join(here, f), join(here, 'dist', f));
cpSync(join(here, 'shop'), join(here, 'dist', 'shop'), { recursive: true });

// Store catalog: public fields only (our cost and the supplier source stay in catalog/products.json).
const products = JSON.parse(readFileSync(join(here, '..', 'catalog', 'products.json'), 'utf8')).map((p) => {
  const o = { id: p.id, ar: p.ar, en: p.en, price: p.price, g: p.g || 'bg' };
  if (p.t) o.t = p.t;
  if (p.was) o.was = p.was;
  if (p.b) o.b = p.b;
  if (p.o) o.o = 1;
  if (p.k) o.k = p.k;
  if (p.n > 1) o.n = p.n; // extra photos: p/<id>-2.jpg, p/<id>-3.jpg …
  if (p.age) o.age = p.age;
  if (p.s && p.s.length) o.s = p.s; // toy sections (building, remote control …) for the filter chips
  return o;
});
// Order info for invoices (read only by the orders function): id → [price, Arabic name, type, size].
// Size is the box size for the driver; set "size" in products.json to override the estimate.
const KIND = { bike: 'دراجة', ride: 'سيارة ركوب', garden: 'ألعاب حديقة', scooter: 'سكوتر' };
const SEC = { charge: 'لعبة شحن', rc: 'ريموت كنترول', pretend: 'لعب أدوار', group: 'لعبة جماعية', edu: 'لعبة تعليمية', build: 'ألعاب تركيب' };
const GENDER = ['ألعاب-البنات', 'ألعاب-الأولاد', 'ألعاب-للجنسين'];
const BIG = ['المركبات-الكهربائية-والبنزين', 'درجات-هوائية-وسكوترات', 'ألعاب-الحدائق'];
const orderInfo = {};
for (const p of JSON.parse(readFileSync(join(here, '..', 'catalog', 'products.json'), 'utf8'))) {
  const cats = p.cats || [];
  const cat = cats.find((c) => !GENDER.includes(c));
  const type = p.type || KIND[p.k] || (p.s && SEC[p.s[0]]) || (cat ? cat.replace(/-/g, ' ') : p.g === 'g' ? 'لعبة بنات' : p.g === 'b' ? 'لعبة أولاد' : 'لعبة للجنسين');
  const size = p.size || ((['bike', 'ride', 'garden'].includes(p.k) || cats.some((c) => BIG.includes(c))) ? 'كبير'
    : p.k === 'scooter' || p.price > 15 ? 'كبير' : p.price > 6 ? 'وسط' : 'صغير');
  orderInfo[p.id] = [p.price, p.ar, type, size];
}
writeFileSync(join(here, 'dist', 'shop', 'order-info.json'), JSON.stringify(orderInfo));
writeFileSync(join(here, 'dist', 'shop', 'catalog.js'), 'window.FP_CATALOG = ' + JSON.stringify({ products }) + ';\n');

// One template, many store pages: each gets its own view and title.
const shopTpl = readFileSync(join(here, 'shop', 'index.html'), 'utf8');
const page = (dir, view, title) => {
  mkdirSync(join(here, 'dist', dir), { recursive: true });
  const html = shopTpl.replace('data-view="all"', `data-view="${view}"`).replace(/<title>[^<]*<\/title>/, `<title>${title} · فز ولعب</title>`);
  writeFileSync(join(here, 'dist', dir, 'index.html'), html);
};
{ const html = shopTpl.replace('data-view="all"', 'data-view="home"').replace(/<title>[^<]*<\/title>/, '<title>فز ولعب · أرخص ألعاب الأطفال في الكويت</title>'); writeFileSync(join(here, 'dist', 'index.html'), html); }
page('birthday', 'birthday', 'عيد ميلاد طفلك');
page('boys', 'boys', 'ألعاب الأولاد');
page('girls', 'girls', 'ألعاب البنات');
page('outdoor', 'outdoor', 'الألعاب الخارجية');
page('learning', 'learning', 'الألعاب التعليمية');
// Digital business card opened by the NFC card: /card/
cpSync(join(here, 'card'), join(here, 'dist', 'card'), { recursive: true });
// The Diwaniya party game is a standalone page served at /diwaniya/.
mkdirSync(join(here, 'dist', 'diwaniya'), { recursive: true });
copyFileSync(join(here, '..', 'diwaniya', 'index.html'), join(here, 'dist', 'diwaniya', 'index.html'));
// supabase-js browser build (MIT), served next to the game so the referee link doesn't depend on a CDN.
copyFileSync(join(here, '..', 'diwaniya', 'supabase.js'), join(here, 'dist', 'diwaniya', 'supabase.js'));
// «منو يفوز؟» games site (fazz-kbar/), served on mnoyfooz.fizwalaab.com by landing/worker.js.
execFileSync(process.execPath, [join(here, '..', 'fazz-kbar', 'build.mjs')], { stdio: 'inherit' });
cpSync(join(here, '..', 'fazz-kbar', 'dist'), join(here, 'dist', 'mnoyfooz'), { recursive: true });
console.log('Built landing/dist: index.html, admin.html, privacy.html, shop/ (shop page and photos), diwaniya/ (party game)');
