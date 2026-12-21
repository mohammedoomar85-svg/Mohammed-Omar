// Box dielines for the printer: cut, fold and bleed lines for the lid wrap and the base wrap, 1:1 in mm.
// Two pages per part: the plain technical drawing, and the same lines over the case artwork.
//   node build-dieline.mjs [caseId ...]   (default: 903 362 519)
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fontCssPrint } from './lib/fonts.mjs';
import { BOX, lidWrap, baseWrap } from './lib/box.mjs';
import { tuckArt, tuckDieline, tuckArtWithLines } from './lib/tuckbox.mjs';
import { mailerArt, mailerDieline, mailerArtWithLines } from './lib/mailer.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)('playwright');
const css = fontCssPrint(join(here, 'node_modules')) + readFileSync(join(here, 'lib', 'style.css'), 'utf8');
const doc = (b) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${b}</body></html>`;
const CASES = { 362: './case3/cover.mjs', 519: './case4/cover.mjs', 903: './case6/cover.mjs' };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['903', '362', '519'];

const CUT = '#e6007e', FOLD = '#009fe3', BLEED = '#2fa84f', DIM = '#222';
const FLAP = 12, TAPER = 3; // corner glue flaps on the long sides

// The wrap's geometry, matching lib/box.mjs: panel W x L, walls D, turn-in T, bleed B.
function geo(W, L, D) {
  const { T, B } = BOX, o = B + T + D;
  return { W, L, D, T, B, o, cw: W + 2 * o, ch: L + 2 * o };
}

function lines(g, { labels, title }) {
  const { W, L, D, T, B, o, cw, ch } = g, r = o + W, b = o + L;
  // Cut outline, clockwise from the top-left of the top turn-in; corner squares removed, glue flaps on the long walls.
  const cut = [
    [o, B], [r, B], [r, o],
    [r + TAPER, o - FLAP], [r + D - TAPER, o - FLAP], [r + D, o],
    [cw - B, o], [cw - B, b], [r + D, b],
    [r + D - TAPER, b + FLAP], [r + TAPER, b + FLAP], [r, b],
    [r, ch - B], [o, ch - B], [o, b],
    [o - TAPER, b + FLAP], [o - D + TAPER, b + FLAP], [o - D, b],
    [B, b], [B, o], [o - D, o],
    [o - D + TAPER, o - FLAP], [o - TAPER, o - FLAP], [o, o],
  ].map((p) => p.join(',')).join(' ');
  const folds = [
    [o, o, r, o], [o, b, r, b], [o, o, o, b], [r, o, r, b],          // panel edges
    [o, o - D, r, o - D], [o, b + D, r, b + D],                       // wall / turn-in, short sides
    [o - D, o, o - D, b], [r + D, o, r + D, b],                       // wall / turn-in, long sides
    [o - D, o, o, o], [r, o, r + D, o], [o - D, b, o, b], [r, b, r + D, b], // flap folds
  ];
  const sw = 0.35;
  const dimH = (x1, x2, y, txt, up = true) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${DIM}" stroke-width="0.25" marker-start="url(#a)" marker-end="url(#a)"/>
    <text x="${(x1 + x2) / 2}" y="${y + (up ? -1.6 : 4.2)}" font-size="4" text-anchor="middle" fill="${DIM}">${txt}</text>`;
  const dimV = (y1, y2, x, txt, left = true) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${DIM}" stroke-width="0.25" marker-start="url(#a)" marker-end="url(#a)"/>
    <text x="${x + (left ? -1.6 : 4.8)}" y="${(y1 + y2) / 2}" font-size="4" text-anchor="middle" fill="${DIM}" transform="rotate(-90 ${x + (left ? -1.6 : 4.8)} ${(y1 + y2) / 2})">${txt}</text>`;
  const lab = labels ? `
    ${dimH(o, r, o + 40, `PANEL ${W} mm`, true)}
    ${dimV(o, b, o + 40, `PANEL ${L} mm`, false)}
    <text x="${o - D / 2}" y="${o + L / 2}" font-size="4.2" text-anchor="middle" fill="${DIM}" transform="rotate(-90 ${o - D / 2} ${o + L / 2})">SIDE WALL ${L} x ${D} mm</text>
    <text x="${o + W / 2}" y="${b + D / 2 + 1.5}" font-size="4.2" text-anchor="middle" fill="${DIM}">END WALL ${W} x ${D} mm</text>
    <text x="${o + W / 2}" y="${b + D + T / 2 + 1.5}" font-size="3.6" text-anchor="middle" fill="${DIM}">TURN-IN ${T} mm (folds inside the box)</text>
    <text x="${o + W / 2}" y="${o - D / 2 + 1.5}" font-size="4.2" text-anchor="middle" fill="${DIM}">END WALL ${W} x ${D} mm</text>
    <text x="${o + W / 2}" y="${B + T / 2 + 1.3}" font-size="3.6" text-anchor="middle" fill="${DIM}">TURN-IN ${T} mm (folds inside the box)</text>
    <text x="${r + D / 2}" y="${o + L / 2}" font-size="4.2" text-anchor="middle" fill="${DIM}" transform="rotate(90 ${r + D / 2} ${o + L / 2})">SIDE WALL ${L} x ${D} mm</text>
    <text x="${o - D - T / 2 + 1.3}" y="${o + L / 2}" font-size="3.6" text-anchor="middle" fill="${DIM}" transform="rotate(-90 ${o - D - T / 2 + 1.3} ${o + L / 2})">TURN-IN ${T} mm</text>
    <text x="${r + D + T / 2 - 1.3}" y="${o + L / 2}" font-size="3.6" text-anchor="middle" fill="${DIM}" transform="rotate(90 ${r + D + T / 2 - 1.3} ${o + L / 2})">TURN-IN ${T} mm</text>
    <text x="${r + D / 2}" y="${o - FLAP / 2 + 1.2}" font-size="3" text-anchor="middle" fill="${DIM}">GLUE ${FLAP}</text>
    <text x="${o - D / 2}" y="${b + FLAP / 2 + 1.2}" font-size="3" text-anchor="middle" fill="${DIM}">GLUE ${FLAP}</text>
    <text x="${r + D / 2}" y="${b + FLAP / 2 + 1.2}" font-size="3" text-anchor="middle" fill="${DIM}">GLUE ${FLAP}</text>
    <text x="${o - D / 2}" y="${o - FLAP / 2 + 1.2}" font-size="3" text-anchor="middle" fill="${DIM}">GLUE ${FLAP}</text>
    <g font-size="5" fill="${DIM}">
      <text x="${o + W / 2}" y="${o + L / 2 - 52}" text-anchor="middle" font-size="8" font-weight="700">${title}</text>
      <text x="${o + W / 2}" y="${o + L / 2 - 40}" text-anchor="middle">Sheet with bleed: ${cw} x ${ch} mm &#183; Trim: ${cw - 2 * B} x ${ch - 2 * B} mm</text>
      <text x="${o + W / 2}" y="${o + L / 2 - 32}" text-anchor="middle">Finished box: ${W} x ${L} x ${D} mm (outside)</text>
      <g transform="translate(${o + W / 2 - 60} ${o + L / 2 - 18})">
        <line x1="0" y1="0" x2="16" y2="0" stroke="${CUT}" stroke-width="0.6"/><text x="20" y="1.7">CUT (solid)</text>
        <line x1="0" y1="9" x2="16" y2="9" stroke="${FOLD}" stroke-width="0.6" stroke-dasharray="3 1.6"/><text x="20" y="10.7">FOLD (dashed)</text>
        <line x1="0" y1="18" x2="16" y2="18" stroke="${BLEED}" stroke-width="0.6" stroke-dasharray="0.8 1.2"/><text x="20" y="19.7">BLEED 3 mm (dotted)</text>
      </g>
      <text x="${o + W / 2}" y="${o + L / 2 + 22}" text-anchor="middle" font-size="4">Scale 1:1 &#183; all sizes in mm &#183; print at 100%</text>
      <text x="${o + W / 2}" y="${o + L / 2 + 30}" text-anchor="middle" font-size="4">Wrap for a rigid chipboard box. Please confirm against your factory template.</text>
    </g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}mm" height="${ch}mm" viewBox="0 0 ${cw} ${ch}" style="position:absolute;inset:0;direction:ltr;font-family:Arial,Helvetica,sans-serif">
    <defs><marker id="a" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L6 3L0 6z" fill="${DIM}"/></marker></defs>
    <rect x="0.2" y="0.2" width="${cw - 0.4}" height="${ch - 0.4}" fill="none" stroke="${BLEED}" stroke-width="${sw}" stroke-dasharray="0.8 1.2"/>
    ${folds.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${FOLD}" stroke-width="${sw}" stroke-dasharray="3 1.6"/>`).join('')}
    <polygon points="${cut}" fill="none" stroke="${CUT}" stroke-width="${sw + 0.15}" stroke-linejoin="miter"/>
    ${lab}
  </svg>`;
}

const page = (g, inner) => `<style>@page d${g.cw} { size: ${g.cw}mm ${g.ch}mm; margin: 0; }</style>
  <section style="page:d${g.cw};width:${g.cw}mm;height:${g.ch}mm;position:relative;overflow:hidden;background:#fff;page-break-after:always">${inner}</section>`;
// Artwork with the dieline drawn over it (no labels, so the art stays readable).
const overlay = (wrapHtml, g) => wrapHtml.replace(/<\/section>\s*$/, `${lines(g, { labels: false })}</section>`);

const browser = await chromium.launch();
const pg = await browser.newPage();
const tmp = join(here, 'out', '_dieline.html');
const render = async (path, html) => {
  writeFileSync(tmp, doc(html));
  await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path, printBackground: true, preferCSSPageSize: true });
  console.log('  ' + path.replace(here + '/', ''));
};
const lid = geo(BOX.W, BOX.L, BOX.D), base = geo(BOX.W - BOX.gap, BOX.L - BOX.gap, BOX.baseD);
const dir = join(here, 'out', 'box', 'dieline');
mkdirSync(dir, { recursive: true });
await render(join(dir, 'dieline-box-lid.pdf'), page(lid, lines(lid, { labels: true, title: 'BOX LID — WRAP DIELINE' })));
await render(join(dir, 'dieline-box-base.pdf'), page(base, lines(base, { labels: true, title: 'BOX BASE — WRAP DIELINE' })));
await render(join(dir, 'dieline-mailer-box.pdf'), mailerDieline());
await render(join(dir, 'dieline-tuck-box.pdf'), tuckDieline());
for (const id of ids) {
  const cfg = (await import(CASES[id])).coverCfg();
  cfg.CASE = { ...cfg.CASE, id };
  cfg.boxItems = [cfg.items[1].replace(/^(\S+ \S+)/, 'ملف القضية: $1'), cfg.items[2] + ' مع مشابك', 'ظرف مختوم فيه الحل', 'فيديو افتتاح القضية: امسحوا الرمز'];
  await render(join(dir, `${id}-tuck-box-art.pdf`), tuckArt(cfg));
  await render(join(dir, `${id}-tuck-box-art-with-dieline.pdf`), tuckArtWithLines(cfg));
  await render(join(dir, `${id}-mailer-box-art.pdf`), mailerArt(cfg));
  await render(join(dir, `${id}-mailer-box-art-with-dieline.pdf`), mailerArtWithLines(cfg));
  await render(join(dir, `${id}-box-lid-art-with-dieline.pdf`), overlay(lidWrap(cfg), lid));
  await render(join(dir, `${id}-box-base-art-with-dieline.pdf`), overlay(baseWrap(cfg), base));
}
rmSync(tmp, { force: true });
await browser.close();
