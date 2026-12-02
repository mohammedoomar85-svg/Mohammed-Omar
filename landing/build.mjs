// Builds the public site for hosting (Cloudflare Pages).
// landing/index.html is written as a page fragment; this wraps it in a full HTML document.
// Usage: node landing/build.mjs   → landing/dist/index.html
import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, 'index.html'), 'utf8');
const split = src.indexOf('<div class="page"');
if (split < 0) throw new Error('Could not find the page wrapper in landing/index.html');
const head = src.slice(0, split).trim();
const body = src.slice(split).trim();

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta property="og:title" content="فز و العب · Fizz & Play">
<meta property="og:description" content="صندوق ألعاب تعليمية شهري وتطبيق ألعاب بالعربي والإنجليزي للأطفال من ٣ إلى ٨ سنوات.">
<meta name="theme-color" content="#FFC23D">
${head}
</head>
<body>
${body}
</body>
</html>
`;
mkdirSync(join(here, 'dist'), { recursive: true });
writeFileSync(join(here, 'dist', 'index.html'), html);
// The admin dashboard is already a full page.
copyFileSync(join(here, 'admin.html'), join(here, 'dist', 'admin.html'));
copyFileSync(join(here, 'privacy.html'), join(here, 'dist', 'privacy.html'));
for (const f of ['favicon.svg', 'apple-touch-icon.png']) copyFileSync(join(here, f), join(here, 'dist', f));
cpSync(join(here, 'shop'), join(here, 'dist', 'shop'), { recursive: true });

// Store catalog: public fields only (our cost and the supplier source stay in catalog/products.json).
const BRANDS = [
  { slug: 'batman', ar: 'باتمان وأبطال DC', en: 'Batman & DC heroes' },
  { slug: 'barbie', ar: 'باربي', en: 'Barbie' },
  { slug: 'gabby', ar: 'بيت غابي', en: "Gabby's Dollhouse" },
  { slug: 'pawpatrol', ar: 'باو باترول', en: 'Paw Patrol' },
  { slug: 'stitch', ar: 'ستيتش', en: 'Stitch' },
  { slug: 'mario', ar: 'سوبر ماريو', en: 'Super Mario' },
  { slug: 'sonic', ar: 'سونيك', en: 'Sonic' },
  { slug: 'hellokitty', ar: 'هيلو كيتي وأصدقاؤها', en: 'Hello Kitty & friends' },
  { slug: 'miraculous', ar: 'ميراكولس', en: 'Miraculous' },
  { slug: 'godzilla', ar: 'غودزيلا وكونغ', en: 'Godzilla x Kong' },
  { slug: 'monsterjam', ar: 'مونستر جام', en: 'Monster Jam' },
];
const products = JSON.parse(readFileSync(join(here, '..', 'catalog', 'products.json'), 'utf8')).map((p) => {
  const o = { id: p.id, ar: p.ar, en: p.en, price: p.price, g: p.g || 'bg' };
  if (p.t) o.t = p.t;
  if (p.was) o.was = p.was;
  if (p.b) o.b = p.b;
  if (p.o) o.o = 1;
  if (p.k) o.k = p.k;
  return o;
});
writeFileSync(join(here, 'dist', 'shop', 'catalog.js'), 'window.FP_CATALOG = ' + JSON.stringify({ brands: BRANDS, products }) + ';\n');

// One template, many store pages: each gets its own view and title.
const shopTpl = readFileSync(join(here, 'shop', 'index.html'), 'utf8');
const page = (dir, view, title) => {
  mkdirSync(join(here, 'dist', dir), { recursive: true });
  const html = shopTpl.replace('data-view="all"', `data-view="${view}"`).replace(/<title>[^<]*<\/title>/, `<title>${title} · فز و العب</title>`);
  writeFileSync(join(here, 'dist', dir, 'index.html'), html);
};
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
