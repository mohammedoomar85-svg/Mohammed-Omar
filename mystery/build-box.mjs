// Box packaging for each case (see lib/box.mjs): lid wrap, base wrap, folder front, and the A5 envelopes.
// Usage (from mystery/):  node build-box.mjs
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { fontCssPrint } from './lib/fonts.mjs';
import { lidWrap, baseWrap, folderFront, c5, c5Mono } from './lib/box.mjs';
import { INNER, INNER_CFG } from './inner-covers.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)('playwright');
const css = fontCssPrint(join(here, 'node_modules')) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
const doc = (b) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${b}</body></html>`;

const CASES = { 107: './case1/cover.mjs', 108: './case2/cover.mjs', 362: './case3/cover.mjs', 519: './case4/cover.mjs', 903: './case6/cover.mjs' };
const browser = await chromium.launch();
const pg = await browser.newPage();
const tmp = join(here, 'out', '_box.html');
const render = async (path, html, png) => {
  writeFileSync(tmp, doc(html));
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path, printBackground: true, preferCSSPageSize: true });
  if (png) { const el = pg.locator('section, body > div').first(); await el.screenshot({ path: png, type: 'jpeg', quality: 85 }); }
  console.log('  ' + path.replace(here + '/', ''));
};
for (const [id, mod] of Object.entries(CASES)) {
  const cfg = (await import(mod)).coverCfg();
  cfg.CASE = { ...cfg.CASE, id };
  cfg.boxItems = [cfg.items[1].replace(/^(\S+ \S+)/, 'ملف القضية: $1'), cfg.items[2] + ' مع مشابك', 'ظرف مختوم فيه الحل', 'فيديو افتتاح القضية: امسحوا الرمز'];
  const dir = join(here, 'out', 'box', id);
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  await render(join(dir, `${id}-1-غطاء-البوكس.pdf`), lidWrap(cfg));
  await render(join(dir, `${id}-2-قاعدة-البوكس.pdf`), baseWrap(cfg));
  await render(join(dir, `${id}-3-الملف-حبر-أحمر.pdf`), folderFront(cfg));
  // One-ink envelopes for print (red on kraft); the full-colour ones are kept as -ملون.
  await render(join(dir, `${id}-3-ظرف-ملف-القضية-A5.pdf`), c5Mono(cfg, 'file', INNER_CFG[id].contents.file));
  await render(join(dir, `${id}-4-ظرف-الحل-A5.pdf`), c5Mono(cfg, 'solution'));
  await render(join(dir, `${id}-5-ظرف-المختبر-A5.pdf`), c5Mono(cfg, 'lab', INNER_CFG[id].contents.lab));
  await render(join(dir, `${id}-4-ظرف-الحل-A5-ملون.pdf`), c5(INNER[id].solution));
  await render(join(dir, `${id}-5-ظرف-المختبر-A5-ملون.pdf`), c5(INNER[id].lab));
  await render(join(dir, '_folder-preview.pdf'), folderFront(cfg, { preview: true }));
}
rmSync(tmp, { force: true });
await browser.close();
