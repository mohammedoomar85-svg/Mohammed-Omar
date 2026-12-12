// Builds the public site for hosting (Cloudflare Pages).
// The home page and every store page are built from landing/shop/index.html.
// Usage: node landing/build.mjs   → landing/dist/
import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(join(here, 'dist'), { recursive: true });
// The home page is the store itself (written below from the shop template).
// The admin dashboard is already a full page.
copyFileSync(join(here, 'admin.html'), join(here, 'dist', 'admin.html'));
copyFileSync(join(here, 'privacy.html'), join(here, 'dist', 'privacy.html'));
for (const f of ['favicon.svg', 'favicon.png', 'logo.png', 'apple-touch-icon.png']) copyFileSync(join(here, f), join(here, 'dist', f));
cpSync(join(here, 'shop'), join(here, 'dist', 'shop'), { recursive: true });

// Store catalog: public fields only (our cost and the supplier source stay in catalog/products.json).
const BRANDS = [
  { slug: 'batman', bg: '#111111', fg: '#FFD200', logo: 'batman.png', ar: 'باتمان وأبطال DC', en: 'Batman & DC heroes' },
  { slug: 'barbie', bg: '#E0218A', fg: '#FFFFFF', logo: 'barbie.png', ar: 'باربي', en: 'Barbie' },
  { slug: 'gabby', bg: '#7B3FA0', fg: '#FFD1EC', logo: 'gabby.png', ar: 'بيت غابي', en: "Gabby's Dollhouse" },
  { slug: 'pawpatrol', bg: '#1C4FA1', fg: '#FFFFFF', logo: 'pawpatrol.png', ar: 'باو باترول', en: 'Paw Patrol' },
  { slug: 'stitch', bg: '#2F7FD0', fg: '#FFFFFF', logo: 'stitch.png', ar: 'ستيتش', en: 'Stitch' },
  { slug: 'mario', bg: '#E52521', fg: '#FFFFFF', logo: 'mario.png', ar: 'سوبر ماريو', en: 'Super Mario' },
  { slug: 'sonic', bg: '#1B4DB1', fg: '#FFD200', logo: 'sonic.png', ar: 'سونيك', en: 'Sonic' },
  { slug: 'hellokitty', bg: '#FFFFFF', fg: '#E60033', logo: 'hellokitty.png', ar: 'هيلو كيتي وأصدقاؤها', en: 'Hello Kitty & friends' },
  { slug: 'miraculous', bg: '#D7262E', fg: '#FFFFFF', logo: 'miraculous.png', ar: 'ميراكولس', en: 'Miraculous' },
  { slug: 'godzilla', bg: '#16302A', fg: '#9BE15D', logo: 'godzilla.png', ar: 'غودزيلا وكونغ', en: 'Godzilla x Kong' },
  { slug: 'monsterjam', bg: '#111111', fg: '#FF8A00', logo: 'monsterjam.png', ar: 'مونستر جام', en: 'Monster Jam' },
];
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
writeFileSync(join(here, 'dist', 'shop', 'catalog.js'), 'window.FP_CATALOG = ' + JSON.stringify({ brands: BRANDS, products }) + ';\n');

// One template, many store pages: each gets its own view and title.
const shopTpl = readFileSync(join(here, 'shop', 'index.html'), 'utf8');
const page = (dir, view, title) => {
  mkdirSync(join(here, 'dist', dir), { recursive: true });
  const html = shopTpl.replace('data-view="all"', `data-view="${view}"`).replace(/<title>[^<]*<\/title>/, `<title>${title} · فز ولعب</title>`);
  writeFileSync(join(here, 'dist', dir, 'index.html'), html);
};
{ const html = shopTpl.replace('data-view="all"', 'data-view="home"').replace(/<title>[^<]*<\/title>/, '<title>فز ولعب · أرخص ألعاب الأطفال في الكويت</title>'); writeFileSync(join(here, 'dist', 'index.html'), html); }
page('birthday', 'birthday', 'عيد ميلاد طفلك');
page('offers', 'offers', 'العروض');
page('boys', 'boys', 'ألعاب الأولاد');
page('girls', 'girls', 'ألعاب البنات');
page('outdoor', 'outdoor', 'الألعاب الخارجية');
page('brands', 'brands', 'البراندات');
for (const b of BRANDS) page(join('brands', b.slug), 'brand:' + b.slug, b.ar);
for (const t of [2, 3, 5, 10]) page(join('offers', String(t)), 'offer:' + t, t === 2 ? 'عروض الدينارين' : `عروض ${t} دنانير`);
// Digital business card opened by the NFC card: /card/
cpSync(join(here, 'card'), join(here, 'dist', 'card'), { recursive: true });
// The Diwaniya party game is a standalone page served at /diwaniya/.
mkdirSync(join(here, 'dist', 'diwaniya'), { recursive: true });
copyFileSync(join(here, '..', 'diwaniya', 'index.html'), join(here, 'dist', 'diwaniya', 'index.html'));
// supabase-js browser build (MIT), served next to the game so the referee link doesn't depend on a CDN.
copyFileSync(join(here, '..', 'diwaniya', 'supabase.js'), join(here, 'dist', 'diwaniya', 'supabase.js'));
console.log('Built landing/dist: index.html, admin.html, privacy.html, shop/ (shop page and photos), diwaniya/ (party game)');
