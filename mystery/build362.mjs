// Builds «قيد التحقيق» case 362 «ليلة الخطوبة»: print PDFs (photos, digital edition and cover come once the photos exist).
// Usage (from mystery/):  node build362.mjs [--png]
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { fontCssPrint } from './lib/fonts.mjs';
import * as P from './case3/pages.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, 'out');
const { chromium } = createRequire(import.meta.url)('playwright');
mkdirSync(OUT, { recursive: true });
const css = fontCssPrint(join(here, 'node_modules')) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
const doc = (body) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

export const E1 = [P.letter, P.report, P.people, P.statements, P.plan, P.valetBook, P.guestBook, P.cameras, P.scenePhotos, P.chats, P.workers];
export const E2 = [P.lab, P.forensic, P.pharmacy, P.transfers, P.secondStatements, P.roofSearch];
const parts = {
  'case362-0-start': P.videoQr() + P.rules() + P.envelopeLabels(),
  'case362-1-envelope1': E1.map((f) => f()).join(''),
  'case362-2-envelope2': E2.map((f) => f()).join(''),
  'case362-3-solution': P.solution(),
};

const browser = await chromium.launch();
const pg = await (await browser.newContext()).newPage();
const tmp = join(OUT, '_tmp362.html');
for (const [name, html] of Object.entries(parts)) {
  writeFileSync(tmp, doc(html));
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: join(OUT, name + '.pdf'), printBackground: true, preferCSSPageSize: true });
  console.log('  out/' + name + '.pdf');
}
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
