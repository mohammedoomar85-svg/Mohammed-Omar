// Builds «قيد التحقيق» case 903 «رحلة الصديقات»: print PDFs, photo prints and folder cover.
// Photos come from photos/c903-*.jpg; until they exist the slots show silhouettes.
// Usage (from mystery/):  node build903.mjs [--png]
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { fontCssPrint } from './lib/fonts.mjs';
import * as P from './case6/pages.mjs';
import { PRINTS, PRINT_CSS, printSheets } from './case6/prints.mjs';
import { folderCover } from './case6/cover.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, 'out');
const { chromium } = createRequire(import.meta.url)('playwright');
mkdirSync(OUT, { recursive: true });
const css = fontCssPrint(join(here, 'node_modules')) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
const doc = (body) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

// Scene photos are not in the file: the same 4 pictures come as 10×15 prints (P.scenePhotos kept for reference).
export const E1 = [P.letter, P.report, P.people, P.statements, P.plan, P.group, P.chats, P.search, P.receipt];
export const E2 = [P.lab, P.forensic, P.records, P.secondStatements];
const parts = {
  'case903-0-start': P.videoQr() + P.rules(),
  'case903-1-envelope1': E1.map((f) => f()).join(''),
  'case903-2-envelope2': E2.map((f) => f()).join(''),
  'case903-3-solution': P.solution(),
};

const browser = await chromium.launch();
const pg = await (await browser.newContext()).newPage();
const tmp = join(OUT, '_tmp903.html');
const render = async (name, html) => {
  writeFileSync(tmp, doc(html));
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: join(OUT, name + '.pdf'), printBackground: true, preferCSSPageSize: true });
  console.log('  out/' + name + '.pdf');
};
for (const [name, html] of Object.entries(parts)) await render(name, html);
const prints = `<style>${PRINT_CSS}</style>` + PRINTS.map(([, f]) => f()).join('');
await render('case903-4-photo-prints', prints);
await render('case903-5-photos-on-a4', `<style>${PRINT_CSS}</style>` + printSheets());
await render('case903-6-folder-cover', folderCover());
await render('case903-7-envelope-labels', P.envelopeLabels());  // for packing only, not part of the case file

const pdir = join(OUT, 'photo-prints-903');
rmSync(pdir, { recursive: true, force: true });
mkdirSync(pdir, { recursive: true });
writeFileSync(tmp, doc(prints));
const lab = await (await browser.newContext({ deviceScaleFactor: 300 / 96, viewport: { width: 700, height: 700 } })).newPage();
await lab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await lab.evaluate(() => document.fonts.ready);
for (let i = 0; i < PRINTS.length; i++) await lab.locator('section.pr').nth(i).screenshot({ path: join(pdir, PRINTS[i][0] + '.jpg'), type: 'jpeg', quality: 92, scale: 'device' });
console.log(`  out/photo-prints-903/ (${PRINTS.length} JPG)`);

if (process.argv.includes('--png')) {
  const prev = join(OUT, 'preview-903');
  rmSync(prev, { recursive: true, force: true });
  mkdirSync(prev, { recursive: true });
  writeFileSync(tmp, doc(Object.values(parts).join('')));
  await pg.setViewportSize({ width: 1240, height: 1754 });
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  const n = await pg.locator('section.page').count();
  for (let i = 0; i < n; i++) await pg.locator('section.page').nth(i).screenshot({ path: join(prev, `p${String(i + 1).padStart(2, '0')}.png`) });
  console.log(`  out/preview-903/ (${n} pages)`);
}
rmSync(tmp, { force: true });
await browser.close();
