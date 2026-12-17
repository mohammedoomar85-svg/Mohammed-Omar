// Builds «قيد التحقيق» case 362 «ليلة الخطوبة»: print PDFs, photo prints, folder cover and the encrypted digital edition.
// Usage (from mystery/):  node build362.mjs [--png]
//   out/case362-*.pdf                 for the printer
//   out/photo-prints-362/             one 300 dpi JPG per photo print
//   out/digital/play/362/data         encrypted pages/photos (copied into the store by fazz-kbar/build.mjs)
import { INNER } from './inner-covers.mjs';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { fontCssPrint } from './lib/fonts.mjs';
import * as S from './case3/story.mjs';
import * as P from './case3/pages.mjs';
import { PRINTS, PRINT_CSS, PHOTO_TITLES, printSheets } from './case3/prints.mjs';
import { buildDigital } from './lib/digital.mjs';
import { folderCover } from './case3/cover.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, 'out');
const { chromium } = createRequire(import.meta.url)('playwright');
mkdirSync(OUT, { recursive: true });
const css = fontCssPrint(join(here, 'node_modules')) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
const doc = (body) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

const split = (html) => html.split('<section').filter(Boolean).map((x) => '<section' + x);
const st = split(P.statements()), st2 = split(P.secondStatements());
const E1 = [
  { title: 'رسالة المقدّم', html: P.letter() }, { title: 'البلاغ والمعاينة', html: P.report() }, { title: 'ملفات الأشخاص', html: P.people() },
  ...Object.keys(S.STATEMENTS).map((k, i) => ({ title: 'إفادة ' + S.PEOPLE[k].short, html: st[i] })),
  { title: 'مخطط الفيلا والسطح', html: P.plan() }, { title: 'سجل مواقف السيارات', html: P.valetBook() }, { title: 'دفتر التهاني', html: P.guestBook() },
  { title: 'سجل الكاميرات', html: P.cameras() }, { title: 'محادثات هاتف الضحية', html: P.chats() },
  { title: 'بيانات العاملين في البيت', html: P.workers() },
];
const E2 = [
  { title: 'تقرير المختبر', html: P.lab() }, { title: 'تقرير الطب الشرعي', html: P.forensic() }, { title: 'إيصال الصيدلية', html: P.pharmacy() },
  { title: 'كشف التحويلات', html: P.transfers() }, { title: 'إفادات ثانية', html: st2.join('') }, { title: 'تفتيش السطح وغرف الخدم', html: P.roofSearch() },
];
const SOL = [{ title: 'الحل', html: P.solution() }];
const parts = {
  'case362-0-start': P.videoQr() + P.rules(),
  'case362-1-envelope1': INNER[362].file + E1.map((p) => p.html).join(''),
  'case362-2-envelope2': INNER[362].lab + E2.map((p) => p.html).join(''),
  'case362-3-solution': INNER[362].solution + P.solution(),
};

const browser = await chromium.launch();
const pg = await (await browser.newContext()).newPage();
const tmp = join(OUT, '_tmp362.html');
const render = async (name, html) => {
  writeFileSync(tmp, doc(html));
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: join(OUT, name + '.pdf'), printBackground: true, preferCSSPageSize: true });
  console.log('  out/' + name + '.pdf');
};
for (const [name, html] of Object.entries(parts)) await render(name, html);
const prints = `<style>${PRINT_CSS}</style>` + PRINTS.map(([, f]) => f()).join('');
await render('case362-4-photo-prints', prints);
await render('case362-5-photos-on-a4', `<style>${PRINT_CSS}</style>` + printSheets());
await render('case362-6-folder-cover', folderCover());
await render('case362-7-envelope-labels', P.envelopeLabels());  // for packing only, not part of the case file

const pdir = join(OUT, 'photo-prints-362');
rmSync(pdir, { recursive: true, force: true });
mkdirSync(pdir, { recursive: true });
writeFileSync(tmp, doc(prints));
const lab = await (await browser.newContext({ deviceScaleFactor: 300 / 96, viewport: { width: 700, height: 700 } })).newPage();
await lab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await lab.evaluate(() => document.fonts.ready);
for (let i = 0; i < PRINTS.length; i++) await lab.locator('section.pr').nth(i).screenshot({ path: join(pdir, PRINTS[i][0] + '.jpg'), type: 'jpeg', quality: 92, scale: 'device' });
console.log(`  out/photo-prints-362/ (${PRINTS.length} JPG)`);

await buildDigital({ browser, doc, here, out: OUT, dist: join(OUT, 'digital'), caseId: '362', scale: 2.4, withText: true, parts: {
  e1: { pages: E1, photos: PRINTS.map(([k]) => ({ title: PHOTO_TITLES[k] || k, file: join(pdir, k + '.jpg') })), videos: [],  // the opening video is public: fazz-kbar/build.mjs serves it as play/362/opening.mp4
    data: { title: S.CASE.title, hints: S.HINTS, lab: { q: S.STAGE1.q, options: S.STAGE1.options, answer: S.STAGE1.answer, wrong: S.STAGE1.wrong, done: S.STAGE1.done }, final: { who: S.FINAL.who, how: S.FINAL.how, why: S.FINAL.why } } },
  e2: { pages: E2 },
  sol: { pages: SOL, data: { answer: S.FINAL.answer } },
} });

if (process.argv.includes('--png')) {
  const prev = join(OUT, 'preview-362');
  rmSync(prev, { recursive: true, force: true });
  mkdirSync(prev, { recursive: true });
  writeFileSync(tmp, doc(Object.values(parts).join('')));
  await pg.setViewportSize({ width: 1240, height: 1754 });
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  const n = await pg.locator('section.page').count();
  for (let i = 0; i < n; i++) await pg.locator('section.page').nth(i).screenshot({ path: join(prev, `p${String(i + 1).padStart(2, '0')}.png`) });
  console.log(`  out/preview-362/ (${n} pages)`);
}
rmSync(tmp, { force: true });
await browser.close();
