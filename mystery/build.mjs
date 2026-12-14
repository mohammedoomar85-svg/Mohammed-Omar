// Builds «قيد التحقيق» case 107: print-ready PDFs and the companion website.
// Usage (from mystery/):  npm install && node build.mjs [--no-pdf] [--png]
//   out/                 PDFs for the printer (see README.md)
//   dist/                website (served at SITE_URL by landing/worker.js)
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { webcrypto } from 'node:crypto';
import QRCode from 'qrcode';
import { fontCssPrint, fontCss, copyFonts } from './lib/fonts.mjs';
import * as S from './case1/story.mjs';
import * as P from './case1/pages.mjs';
import { envelopeCover } from './case1/cover.mjs';
import { PRINTS, PRINT_CSS, printSheets } from './case1/prints.mjs';
import { PACKAGES, CASES, WHATSAPP_SHOWN, waLink } from './packages.mjs';
import { stickerSheet, cards, diwaniyaKit, badges } from './lib/packaging.mjs';
import { scenePool, photoFile } from './lib/art.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const NM = join(here, 'node_modules');
const OUT = join(here, 'out');
const DIST = join(here, 'dist');
export const SITE_HOST = 'tahqeeq.fizwalaab.com';
const SITE_URL = `https://${SITE_HOST}/107`;
const args = process.argv.slice(2);

// ---------------- website ----------------
async function seal(answer, text) {
  const s = webcrypto.subtle;
  const key = await s.importKey('raw', await s.digest('SHA-256', new TextEncoder().encode('qt107|' + answer)), 'AES-GCM', false, ['encrypt']);
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await s.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text)));
  return { iv: Buffer.from(iv).toString('base64'), ct: Buffer.from(ct).toString('base64') };
}

function solutionHtml() {
  const X = S.SOLUTION;
  return `<div class="verdict"><div class="stars">__STARS__</div><div class="muted" style="color:#98a0ae;font-size:13px">__SCORE__</div>
      <div class="big">${X.verdict}</div></div>
    <div class="sol">
      <h2 style="font-family:Plex;margin:18px 0 6px">ماذا حدث</h2><ol>${X.story.map((s) => `<li>${s}</li>`).join('')}</ol>
      <h2 style="font-family:Plex;margin:18px 0 6px">لماذا ليس الآخرون</h2><table>${X.cleared.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>
      <h2 style="font-family:Plex;margin:18px 0 10px">الخط الزمني</h2><div class="tl">${X.timeline.map(([t, e]) => `<div class="${/ريم/.test(e) ? 'r' : ''}"><b>${t.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))}</b> ${e}</div>`).join('')}</div>
      <p style="text-align:center;font-family:Plex;font-size:20px;color:#f2c200;margin-top:24px">شكراً أيها المحققون. القضية القادمة بانتظاركم…</p>
    </div>`;
}

async function buildSite() {
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(join(DIST, '107'), { recursive: true });
  copyFonts(NM, join(DIST, 'fonts'), ['Plex', 'Courier Prime']);
  const radios = (name, opts) => opts.map(([v, t]) => `<label class="opt"><input type="radio" name="${name}" value="${v}"><span>${t}</span></label>`).join('');
  const F = S.FINAL;
  const finalHtml = ['who', 'how', 'why'].map((k) => `<div class="q">${F[k].q}</div><div class="opts">${radios(k, F[k].options)}</div>`).join('');
  const data = {
    hints: S.HINTS,
    s1wrong: S.STAGE1.wrong,
    s1: await seal(S.STAGE1.answer, S.STAGE1.right),
    fin: await seal([F.answer.who, F.answer.how, F.answer.why].join('|'), solutionHtml()),
  };
  const html = readFileSync(join(here, 'site', 'template.html'), 'utf8')
    .replace('/*FONTS*/', fontCss('/fonts', ['Plex', 'Courier Prime']))
    .replace('__S1Q__', S.STAGE1.q)
    .replace('__S1OPTS__', radios('s1', S.STAGE1.options))
    .replace('__FINAL__', finalHtml)
    .replace('__DATA__', JSON.stringify(data));
  writeFileSync(join(DIST, '107', 'index.html'), html);
  // Root: the sales page with the packages.
  const hero = photoFile('box-hero') || photoFile('scene-pool');
  if (hero) writeFileSync(join(DIST, 'hero.jpg'), Buffer.from(hero.split(',')[1], 'base64'));
  else writeFileSync(join(DIST, 'hero.svg'), '<?xml version="1.0" encoding="UTF-8"?>' + scenePool().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  const pk = PACKAGES.map((p) => `<div class="p ${p.badge ? 'hot' : ''}" style="--c:${p.color}">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <h3>${p.name}</h3><div class="for">${p.for}</div>
      <div class="price">${p.price} <small>د.ك</small></div><div class="was">${p.was ? p.was + ' د.ك' : ''}</div>
      <ul>${p.items.map((i) => `<li>${i}</li>`).join('')}</ul><div class="del">🚚 ${p.delivery}</div>
      <a class="order" href="${waLink(`السلام عليكم، أبي أطلب «${p.name}» من قيد التحقيق (${p.price} د.ك).\nالاسم:\nالمنطقة:`)}" target="_blank" rel="noopener">اطلب «${p.name}»</a></div>`).join('');
  const cs = CASES.map((c) => `<div class="cs ${c.ready ? 'ready' : ''}"><b>القضية ${c.no}</b><h3>${c.ready ? '«' + c.title + '»' : c.title}</h3><p>${c.line}</p></div>`).join('');
  const sales = readFileSync(join(here, 'site', 'sales.html'), 'utf8')
    .replace('/*FONTS*/', fontCss('/fonts', ['Plex', 'Courier Prime']))
    .replace('__HERO__', hero ? 'hero.jpg' : 'hero.svg')
    .replace('__META__', `${S.CASE.players} · ${S.CASE.time} · العمر ${S.CASE.age}`)
    .replace('__PACKAGES__', pk).replace('__CASES__', cs)
    .replace('__WA_GENERAL__', waLink('السلام عليكم، عندي سؤال عن لعبة «قيد التحقيق»'))
    .replace('__WA_SHOWN__', WHATSAPP_SHOWN);
  writeFileSync(join(DIST, 'index.html'), sales);
  console.log('Built dist/ (website)');
}

// ---------------- PDFs ----------------
async function buildPdfs() {
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright');
  mkdirSync(OUT, { recursive: true });
  const qr = await QRCode.toString(SITE_URL, { type: 'svg', margin: 0, width: 96, color: { dark: '#14213d', light: '#ffffff' } });
  const site = SITE_URL.replace('https://', '');
  const css = fontCssPrint(NM) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
  const doc = (body) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

  const parts = {
    'case107-0-rules-and-worksheet': P.rules(qr, site) + P.worksheet() + P.envelopeLabels(qr),
    'case107-1-envelope1': P.letter(qr, site) + P.report() + P.people() + P.statements() + P.plan() + P.gateBook() + P.chats() + P.receipts(),
    'case107-2-envelope2': P.forensic() + P.lab() + P.email() + P.bank() + P.registry(),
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
  await render('case107-5-photos-on-a4', `<style>${PRINT_CSS}</style>` + printSheets());
  await render('test-host-sheet', P.hostSheet());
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
