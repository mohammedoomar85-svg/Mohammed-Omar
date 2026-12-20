// Double-sided (وجه وظهر) print files for every case: each part starts on a new sheet, so a part with an
// odd page count gets a back page that says the envelope ends here. Run after the case builds.
// Output: out/printNNN/NNN-ملف-القضية-وجه-وظهر.pdf
// Usage (from mystery/):  node build-duplex.mjs
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fontCssPrint } from './lib/fonts.mjs';
import { seal, ar } from './lib/art.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, 'out');
const { chromium } = createRequire(import.meta.url)('playwright');
const css = fontCssPrint(join(here, 'node_modules')) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');

const END = ['البداية', 'الظرف ١', 'الظرف ٢', 'الظرف ٣'];
const endPage = (i) => `<section class="page paper"><div class="pad" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:.75">
  ${seal(80)}
  <div style="font-family:Plex;font-weight:700;font-size:26px;color:var(--navy);margin-top:6mm">نهاية ${END[i]}</div>
  <div style="font-family:Plex;font-size:14px;color:var(--muted);margin-top:2mm">${i === 3 ? 'انتهت القضية.' : 'هذه الصفحة فارغة عمداً.'}</div>
</div></section>`;

const browser = await chromium.launch();
const pg = await browser.newPage();
const tmp = join(OUT, '_tmp-duplex.html');
for (let i = 0; i < 4; i++) {
  writeFileSync(tmp, `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${endPage(i)}</body></html>`);
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: join(OUT, `_end-${i}.pdf`), printBackground: true, preferCSSPageSize: true });
}
rmSync(tmp, { force: true });
await browser.close();

execFileSync('python3', ['-c', `
import glob, os
from pypdf import PdfReader, PdfWriter
out = ${JSON.stringify(OUT)}
for c in ['107', '108', '362', '519', '903']:
    parts = sorted(glob.glob(f'{out}/case{c}-[0-3]-*.pdf'))
    if len(parts) != 4: continue
    w, single = PdfWriter(), 0
    for i, f in enumerate(parts):
        pages = list(PdfReader(f).pages)
        if i == 0 and c in ('107', '108'): pages = pages[:-1]   # envelope-label sheet: for packing only
        single += len(pages)
        for p in pages: w.add_page(p)
        if len(pages) % 2: w.add_page(PdfReader(f'{out}/_end-{i}.pdf').pages[0])
    w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
    os.makedirs(f'{out}/print{c}', exist_ok=True)
    dst = f'{out}/print{c}/{c}-ملف-القضية-وجه-وظهر.pdf'
    w.write(dst)
    print(f'  {c}: {single} صفحة = {single} ورقة وجه واحد  ←  {len(w.pages)} صفحة = {len(w.pages)//2} ورقة وجه وظهر')
for i in range(4): os.remove(f'{out}/_end-{i}.pdf')
`], { stdio: 'inherit' });
