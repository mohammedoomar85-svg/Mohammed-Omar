// Builds «قيد التحقيق» case 108 «المخطوطة الأخيرة»: print PDFs, photo prints, and the encrypted digital edition.
// Usage (from mystery/):  node build108.mjs [--png]
//   out/case108-*.pdf                 for the printer
//   out/photo-prints-108/             one 300 dpi JPG per photo print
//   out/digital/play/108/data         encrypted pages/photos (copied into the store by fazz-kbar/build.mjs)
import { INNER } from './inner-covers.mjs';
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { fontCssPrint } from './lib/fonts.mjs';
import * as S from './case2/story.mjs';
import * as P from './case2/pages.mjs';
import { PRINTS, PRINT_CSS, PHOTO_TITLES, printSheets } from './case2/prints.mjs';
import { buildDigital } from './lib/digital.mjs';
import { folderCover } from './case2/cover.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const NM = join(here, 'node_modules');
const OUT = join(here, 'out');
const args = process.argv.slice(2);
const { chromium } = createRequire(import.meta.url)('playwright');

mkdirSync(OUT, { recursive: true });
const css = fontCssPrint(NM) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
const doc = (body) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

const st = P.statements().split('<section').filter(Boolean).map((x) => '<section' + x);
const stPages = Object.keys(S.STATEMENTS).map((k, i) => ({ title: 'إفادة ' + S.PEOPLE[k].short, html: st[i] }));
const E1 = [
  { title: 'رسالة المقدّم', html: P.letter() }, { title: 'البلاغ والمعاينة', html: P.report() }, { title: 'ملفات الأشخاص', html: P.people() }, ...stPages,
  { title: 'مخطط البيت', html: P.plan() }, { title: 'سجل قفل المكتب', html: P.lockLog() }, { title: 'دفتر البوابة', html: P.gateBook() },
  { title: 'وصف صورة من هاتف جاسم', html: P.hallPhoto() }, { title: 'محادثات هاتف الضحية', html: P.chats() },
  { title: 'سجل مكالمات وليد', html: P.callLog() }, { title: 'إيصال المقهى', html: P.receipt() }, { title: 'كشف الجرد', html: P.inventory() },
];
const E2 = [
  { title: 'تقرير المختبر', html: P.lab() }, { title: 'تقرير الطب الشرعي', html: P.forensic() }, { title: 'تقرير خبير المخطوطات', html: P.expert() },
  { title: 'العقد والتأمين', html: P.contract() }, { title: 'رسائل سامي ووليد', html: P.samiChat() }, { title: 'كاميرا الحديقة', html: P.garden() },
];
const SOL = [{ title: 'الحل', html: P.solution() }];
const parts = {
  'case108-0-rules-and-labels': P.videoQr() + P.rules() + P.hints() + P.envelopeLabels(),
  'case108-1-envelope1': INNER[108].file + E1.map((p) => p.html).join(''),
  'case108-2-envelope2': INNER[108].lab + E2.map((p) => p.html).join(''),
  'case108-3-solution': INNER[108].solution + P.solution(),
};

const browser = await chromium.launch();
const pg = await (await browser.newContext()).newPage();
const tmp = join(OUT, '_tmp108.html');
const render = async (name, html) => {
  writeFileSync(tmp, doc(html));
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: join(OUT, name + '.pdf'), printBackground: true, preferCSSPageSize: true });
  console.log('  out/' + name + '.pdf');
};
for (const [name, html] of Object.entries(parts)) await render(name, html);
const prints = `<style>${PRINT_CSS}</style>` + PRINTS.map(([, f]) => f()).join('');
await render('case108-4-photo-prints', prints);
await render('case108-5-photos-on-a4', `<style>${PRINT_CSS}</style>` + printSheets());
await render('case108-6-folder-cover', folderCover());

const pdir = join(OUT, 'photo-prints-108');
rmSync(pdir, { recursive: true, force: true });
mkdirSync(pdir, { recursive: true });
writeFileSync(tmp, doc(prints));
const lab = await (await browser.newContext({ deviceScaleFactor: 300 / 96, viewport: { width: 700, height: 700 } })).newPage();
await lab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await lab.evaluate(() => document.fonts.ready);
for (let i = 0; i < PRINTS.length; i++) await lab.locator('section.pr').nth(i).screenshot({ path: join(pdir, PRINTS[i][0] + '.jpg'), type: 'jpeg', quality: 92, scale: 'device' });
console.log(`  out/photo-prints-108/ (${PRINTS.length} JPG)`);

await buildDigital({ browser, doc, here, out: OUT, dist: join(OUT, 'digital'), caseId: '108', scale: 2.4, withText: true, parts: {
  e1: { pages: E1, photos: PRINTS.map(([k]) => ({ title: PHOTO_TITLES[k] || k, file: join(pdir, k + '.jpg') })), videos: [],  // the opening video is public (no spoilers): fazz-kbar/build.mjs serves it as play/108/opening.mp4
    data: { title: S.CASE.title, hints: S.HINTS, lab: { q: S.STAGE1.q, options: S.STAGE1.options, answer: S.STAGE1.answer, wrong: S.STAGE1.wrong, done: S.STAGE1.done }, final: { who: S.FINAL.who, how: S.FINAL.how, why: S.FINAL.why } } },
  e2: { pages: E2 },
  sol: { pages: SOL, data: { answer: S.FINAL.answer } },
} });

if (args.includes('--png')) {
  const prev = join(OUT, 'preview-108');
  rmSync(prev, { recursive: true, force: true });
  mkdirSync(prev, { recursive: true });
  writeFileSync(tmp, doc(Object.values(parts).join('')));
  await pg.setViewportSize({ width: 1240, height: 1754 });
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  const n = await pg.locator('section.page').count();
  for (let i = 0; i < n; i++) await pg.locator('section.page').nth(i).screenshot({ path: join(prev, `p${String(i + 1).padStart(2, '0')}.png`) });
  console.log(`  out/preview-108/ (${n} pages)`);
}
rmSync(tmp, { force: true });
await browser.close();
