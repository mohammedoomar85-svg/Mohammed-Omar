// Builds «قيد التحقيق» case 107: print-ready PDFs and the sales page. The game itself is all paper: no website.
// Usage (from mystery/):  npm install && node build.mjs [--no-pdf] [--png]
//   out/                 PDFs for the printer (see README.md)
//   dist/                sales page with the packages (served by landing/worker.js)
import { mkdirSync, readFileSync, writeFileSync, rmSync, cpSync, existsSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { fontCssPrint, fontCss, copyFonts } from './lib/fonts.mjs';
import * as S from './case1/story.mjs';
import * as P from './case1/pages.mjs';
import { envelopeCover } from './case1/cover.mjs';
import { PRINTS, PRINT_CSS, printSheets } from './case1/prints.mjs';
import { PACKAGES, CASES, WHATSAPP_SHOWN, waLink } from './packages.mjs';
import { stickerSheet, cards, diwaniyaKit, badges } from './lib/packaging.mjs';
import { scenePool, photoFile } from './lib/art.mjs';
import { buildDigital } from './lib/digital.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const NM = join(here, 'node_modules');
const OUT = join(here, 'out');
const DIST = join(here, 'dist');
export const SITE_HOST = 'tahqeeq.fizwalaab.com';
const args = process.argv.slice(2);

// ---------------- sales page ----------------
async function buildSite() {
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });
  copyFonts(NM, join(DIST, 'fonts'), ['Plex', 'Courier Prime']);
  // Root: the sales page with the packages.
  const hero = photoFile('box-hero') || photoFile('scene-pool');
  if (hero) writeFileSync(join(DIST, 'hero.jpg'), Buffer.from(hero.split(',')[1], 'base64'));
  else writeFileSync(join(DIST, 'hero.svg'), '<?xml version="1.0" encoding="UTF-8"?>' + scenePool().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  const pk = PACKAGES.map((p) => `<div class="p ${p.badge ? 'hot' : ''}" style="--c:${p.color}">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <h3>${p.name}</h3><div class="for">${p.for}</div>
      <div class="price">${p.price} <small>د.ك</small></div><div class="was">${p.was ? p.was + ' د.ك' : ''}</div>
      <ul>${p.items.map((i) => `<li>${i}</li>`).join('')}</ul><div class="del">🚚 ${p.delivery}</div>
      ${p.product ? `<button class="order" type="button" data-product="${p.product}" data-name="${p.name}" data-price="${p.price}" data-digital="${p.digital ? 1 : ''}">اطلب «${p.name}»</button>`
        : `<a class="order" href="${waLink(`السلام عليكم، أبي أطلب «${p.name}» من قيد التحقيق (${p.price} د.ك).\nالاسم:\nالمنطقة:`)}" target="_blank" rel="noopener">اطلب «${p.name}» بالواتساب</a>`}</div>`).join('');
  const cs = CASES.map((c) => `<div class="cs ${c.ready ? 'ready' : ''}"><b>القضية ${c.no}</b><h3>${c.ready ? '«' + c.title + '»' : c.title}</h3><p>${c.line}</p></div>`).join('');
  const sales = readFileSync(join(here, 'site', 'sales.html'), 'utf8')
    .replace('/*FONTS*/', fontCss('/fonts', ['Plex', 'Courier Prime']))
    .replace('__HERO__', hero ? 'hero.jpg' : 'hero.svg')
    .replace('__META__', `${S.CASE.players} · ${S.CASE.time} · العمر ${S.CASE.age}`)
    .replace('__PACKAGES__', pk).replace('__CASES__', cs)
    .replace('__WA_GENERAL__', waLink('السلام عليكم، عندي سؤال عن لعبة «قيد التحقيق»'))
    .replace('__WA_SHOWN__', WHATSAPP_SHOWN);
  writeFileSync(join(DIST, 'index.html'), sales);
  // Store pages: checkout script, order page, admin, the digital case player. They share config.js.
  for (const f of ['config.js', 'store.js', 'order', 'admin', 'play']) cpSync(join(here, 'site', f), join(DIST, f), { recursive: true });
  copyFileSync(join(here, '..', 'diwaniya', 'supabase.js'), join(DIST, 'admin', 'supabase.js'));
  const fc = fontCss('/fonts', ['Plex', 'Courier Prime']);
  for (const f of ['order/index.html', 'admin/index.html', 'play/107/index.html']) writeFileSync(join(DIST, f), readFileSync(join(DIST, f), 'utf8').replace('/*FONTS*/', fc));
  // Encrypted case files come from the last full build (out/digital); a --no-pdf build reuses them.
  const dig = join(OUT, 'digital', 'play', '107', 'data');
  if (existsSync(dig)) cpSync(dig, join(DIST, 'play', '107', 'data'), { recursive: true });
  else console.log('  ⚠ no out/digital yet: run a full build so the digital case has its files');
  console.log('Built dist/ (store, order/, admin/, play/107/)');
}

// ---------------- PDFs ----------------
async function buildPdfs() {
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright');
  mkdirSync(OUT, { recursive: true });
  const css = fontCssPrint(NM) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
  const doc = (body) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

  const parts = {
    'case107-0-rules-and-labels': P.rules() + P.hints() + P.envelopeLabels(),
    'case107-1-envelope1': P.letter() + P.report() + P.people() + P.statements() + P.plan() + P.gateBook() + P.chats() + P.receipts(),
    'case107-2-envelope2': P.lab() + P.forensic() + P.email() + P.bank() + P.registry(),
    'case107-3-solution': P.solution(),
  };
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const pg = await ctx.newPage();
  const tmp = join(OUT, '_tmp.html');
  const render = async (name, html, size) => {
    writeFileSync(tmp, doc(html));
    await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.pdf({ path: join(OUT, name + '.pdf'), printBackground: true, preferCSSPageSize: !size, ...(size || {}) });
    console.log('  out/' + name + '.pdf');
  };
  for (const [name, html] of Object.entries(parts)) await render(name, html);
  // Packaging for sale (see PRICING.md).
  // Loose photo prints, 10×15 cm: one PDF to check, and a 300 dpi JPG per print for the photo lab.
  await render('case107-4-photo-prints', `<style>${PRINT_CSS}</style>` + PRINTS.map(([, f]) => f()).join(''));
  const pdir = join(OUT, 'photo-prints');
  rmSync(pdir, { recursive: true, force: true });
  mkdirSync(pdir, { recursive: true });
  writeFileSync(tmp, doc(`<style>${PRINT_CSS}</style>` + PRINTS.map(([, f]) => f()).join('')));
  const lab = await (await browser.newContext({ deviceScaleFactor: 300 / 96, viewport: { width: 700, height: 700 } })).newPage(); // 300 dpi
  await lab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await lab.evaluate(() => document.fonts.ready);
  for (let i = 0; i < PRINTS.length; i++) await lab.locator('section.pr').nth(i).screenshot({ path: join(pdir, PRINTS[i][0] + '.jpg'), type: 'jpeg', quality: 92, scale: 'device' });
  console.log(`  out/photo-prints/ (${PRINTS.length} JPG)`);
  // Digital edition: the same pages and photos, encrypted (see lib/digital.mjs).
  const PHOTO_T = { '01-badr': 'بدر الحمدان (الضحية)', '02-ramadan': 'رمضان (الحارس)', '03-nawal': 'نوال', '04-khalid': 'خالد', '05-reem': 'ريم', '06-talal': 'طلال',
    '07-body': 'الجثة قبل الانتشال', '08-pool': 'المسبح', '09-table': 'طاولة المسبح', '10-sink': 'مجلى المطبخ', '11-talal-phone': 'صورة من هاتف طلال' };
  const st = Object.keys(S.STATEMENTS).map((k) => ({ title: 'إفادة ' + S.PEOPLE[k].short, html: P.statements().split('<section').filter(Boolean).map((x) => '<section' + x)[Object.keys(S.STATEMENTS).indexOf(k)] }));
  await buildDigital({ browser, doc, here, out: OUT, dist: join(OUT, 'digital'), caseId: '107', parts: {
    e1: { pages: [{ title: 'رسالة المقدّم', html: P.letter() }, { title: 'البلاغ', html: P.report() }, { title: 'ملفات الأشخاص', html: P.people() }, ...st,
        { title: 'مخطط الشاليه', html: P.plan() }, { title: 'دفتر البوابة', html: P.gateBook() }, { title: 'محادثات هاتف الضحية', html: P.chats() }, { title: 'الفواتير', html: P.receipts() }],
      photos: PRINTS.map(([k]) => ({ title: PHOTO_T[k] || k, file: join(pdir, k + '.jpg') })),
      data: { hints: S.HINTS, lab: { q: S.STAGE1.q, options: S.STAGE1.options, answer: S.STAGE1.answer, wrong: S.STAGE1.wrong }, final: { who: S.FINAL.who, how: S.FINAL.how, why: S.FINAL.why } } },
    e2: { pages: [{ title: 'تقرير المختبر', html: P.lab() }, { title: 'تقرير الطب الشرعي', html: P.forensic() }, { title: 'إيميل من لابتوب الضحية', html: P.email() }, { title: 'كشف الحساب', html: P.bank() }, { title: 'السجل التجاري', html: P.registry() }] },
    sol: { pages: [{ title: 'الحل', html: P.solution() }], data: { answer: S.FINAL.answer } },
  } });
  cpSync(join(OUT, 'digital', 'play', '107', 'data'), join(DIST, 'play', '107', 'data'), { recursive: true });

  await render('case107-5-photos-on-a4', `<style>${PRINT_CSS}</style>` + printSheets());
  await render('test-print-all', Object.values(parts).join(''));
  await render('pack-1-envelope-cover', envelopeCover());
  await render('pack-2-stickers', stickerSheet());
  await render('pack-3-gift-and-thanks-cards', cards());
  await render('pack-4-diwaniya-kit', diwaniyaKit());
  await render('pack-5-detective-badges', badges());

  // PNG previews of every page (for checking and for social media).
  if (args.includes('--png')) {
    const prev = join(OUT, 'preview');
    mkdirSync(prev, { recursive: true });
    const all = Object.values(parts).join('');
    writeFileSync(tmp, doc(all + envelopeCover() + stickerSheet() + cards() + diwaniyaKit() + badges()));
    await pg.setViewportSize({ width: 1240, height: 1754 });
    await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    const n = await pg.locator('section.page').count();
    for (let i = 0; i < n; i++) await pg.locator('section.page').nth(i).screenshot({ path: join(prev, `p${String(i + 1).padStart(2, '0')}.png`) });
    console.log(`  out/preview/ (${n} pages)`);
  }
  rmSync(tmp, { force: true });
  await browser.close();
}

await buildSite();
if (!args.includes('--no-pdf')) await buildPdfs();
