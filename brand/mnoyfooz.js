// Builds the «منو يفوز» logo in the same system as the فز و العب logo (build.js):
// Baloo Bhaijaan 2 ExtraBold, and the letters' dots become the brand shapes:
// ف = yellow circle, ز = coral square, ن = sea triangle (the two dots of ي stay as they are).
// Run: npm install && node mnoyfooz.js   (needs Playwright for the PNGs)
// Output: brand/mnoyfooz/, plus the games site's logo and icons in fazz-kbar/site/img/brand/.
const fs = require('fs');
const path = require('path');
const textPath = require('./text2path');
const BALOO = path.join(__dirname, '../app/assets/fonts/BalooBhaijaan2_800ExtraBold.ttf');
const OUT = path.join(__dirname, 'mnoyfooz');
const SITE = path.join(__dirname, '../fazz-kbar/site/img/brand');
const C = { navy: '#1B2A4A', cream: '#FFFBF2', sun: '#FFC23D', coral: '#F2604F', sea: '#0A7F96', seaLight: '#25A9C2', muted: '#55607A' };

// Single dots above the letters (the ي dots sit below the baseline, y > 0).
const isTopDot = (s) => { const w = s.bbox[2] - s.bbox[0], h = s.bbox[3] - s.bbox[1]; return w > 140 && w < 180 && h > 140 && h < 180 && s.bbox[1] < 0; };
const center = (b) => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
const circle = (x, y, fill) => `<circle cx="${x}" cy="${y}" r="98" fill="${fill}"/>`;
const square = (x, y, fill) => `<rect x="${x - 82}" y="${y - 82}" width="164" height="164" rx="34" fill="${fill}" transform="rotate(12 ${x} ${y})"/>`;
const tri = (x, y, fill) => `<path d="M${x} ${y - 82} L${x + 92} ${y + 74} L${x - 92} ${y + 74} Z" fill="${fill}" stroke="${fill}" stroke-width="36" stroke-linejoin="round"/>`;

async function word(text, ink, triColor) {
  const r = await textPath(BALOO, text);
  const dots = r.subs.filter(isTopDot).map((s) => center(s.bbox)).sort((a, b) => a[0] - b[0]);
  const body = r.subs.filter((s) => !isTopDot(s)).map((s) => s.d).join('');
  // Left to right in «منو يفوز»: ز, ف, ن. A single word gets the shapes of its own letters.
  const shapeFor = { 'منو يفوز': [square, circle, tri], 'يفوز': [square, circle], 'منو': [tri] }[text];
  const colors = new Map([[square, C.coral], [circle, C.sun], [tri, triColor]]);
  const shapes = dots.map(([x, y], i) => {
    const f = shapeFor[i];
    return f(x, y + (f === tri ? -40 : f === square ? -10 : -20), colors.get(f));
  }).join('');
  return { svg: `<path d="${body}" fill="${ink}"/>${shapes}`, width: r.width, top: -900, bottom: 290 };
}

async function latin(text, color, spacing) {
  let x = 0, d = '';
  for (const ch of text) {
    const g = await textPath(BALOO, ch);
    d += `<g transform="translate(${x} 0)"><path d="${g.subs.map((s) => s.d).join('')}" fill="${color}"/></g>`;
    x += g.width + spacing;
  }
  return { svg: d, width: x - spacing };
}

const svgDoc = (vb, inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${bg ? `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${bg}"/>` : ''}${inner}</svg>\n`;

async function stacked(dark) {
  const w = await word('منو يفوز', dark ? C.cream : C.navy, dark ? C.seaLight : C.sea);
  const en = await latin('MNOYFOOZ', dark ? C.sun : C.muted, 70);
  const scale = (w.width * 0.55) / en.width;
  const enX = (w.width - en.width * scale) / 2, enY = w.bottom + 120 + 700 * scale;
  const pad = 140;
  const vb = [-pad, w.top - pad, w.width + pad * 2, enY + pad + 40 - (w.top - pad)];
  return { vb, inner: w.svg + `<g transform="translate(${enX} ${enY}) scale(${scale})">${en.svg}</g>` };
}

// App icon: «منو» over «يفوز», centred on a square.
async function iconSvg(bg, ink, triColor, frac) {
  const a = await word('منو', ink, triColor), b = await word('يفوز', ink, triColor);
  const lh = 1250, gw = Math.max(a.width, b.width), gh = lh + 1190;
  const inner = `<g transform="translate(${(gw - a.width) / 2} 0)">${a.svg}</g><g transform="translate(${(gw - b.width) / 2} ${lh})">${b.svg}</g>`;
  const S = 1024, s = (S * frac) / Math.max(gw, gh), y0 = -900;
  const tx = (S - gw * s) / 2, ty = (S - gh * s) / 2 - y0 * s;
  return svgDoc([0, 0, S, S], `<g transform="translate(${tx} ${ty}) scale(${s})">${inner}</g>`, bg);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const files = {};
  for (const dark of [false, true]) {
    const s = await stacked(dark);
    files[`logo${dark ? '-dark' : ''}.svg`] = svgDoc(s.vb, s.inner);
    const w = await word('منو يفوز', dark ? C.cream : C.navy, dark ? C.seaLight : C.sea);
    files[`wordmark${dark ? '-dark' : ''}.svg`] = svgDoc([-60, w.top - 40, w.width + 120, w.bottom - w.top + 80], w.svg);
  }
  files['icon.svg'] = await iconSvg(C.navy, C.cream, C.seaLight, 0.66);
  files['icon-light.svg'] = await iconSvg(C.cream, C.navy, C.sea, 0.66);
  for (const [n, c] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), c);

  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage();
  async function png(svgName, outFile, W, H, bg) {
    await p.setViewportSize({ width: W, height: H });
    await p.setContent(`<html><body style="margin:0;background:${bg || 'transparent'};width:${W}px;height:${H}px">${files[svgName].replace('<svg ', `<svg style="width:${W}px;height:${H}px;display:block" `)}</body></html>`);
    await p.screenshot({ path: outFile, omitBackground: !bg });
  }
  const ratio = (n) => { const vb = files[n].match(/viewBox="([^"]+)"/)[1].split(' ').map(Number); return vb[3] / vb[2]; };
  const lw = 2400;
  await png('logo.svg', path.join(OUT, 'logo.png'), lw, Math.round(lw * ratio('logo.svg')));
  await png('logo-dark.svg', path.join(OUT, 'logo-dark.png'), lw, Math.round(lw * ratio('logo-dark.svg')));
  await png('logo.svg', path.join(OUT, 'logo-on-cream.png'), lw, Math.round(lw * ratio('logo.svg')), C.cream);
  await png('logo-dark.svg', path.join(OUT, 'logo-on-navy.png'), lw, Math.round(lw * ratio('logo-dark.svg')), C.navy);
  await png('wordmark.svg', path.join(OUT, 'wordmark.png'), lw, Math.round(lw * ratio('wordmark.svg')));
  await png('wordmark-dark.svg', path.join(OUT, 'wordmark-dark.png'), lw, Math.round(lw * ratio('wordmark-dark.svg')));
  await png('icon.svg', path.join(OUT, 'icon-1024.png'), 1024, 1024);
  await png('icon.svg', path.join(OUT, 'profile-1080.png'), 1080, 1080);
  // Games site
  if (fs.existsSync(SITE)) {
    await png('wordmark.svg', path.join(SITE, 'mnoyfooz-logo.png'), 600, Math.round(600 * ratio('wordmark.svg')));
    for (const n of [512, 192, 32]) await png('icon.svg', path.join(SITE, `icon-${n}.png`), n, n);
    await png('icon.svg', path.join(SITE, 'apple-touch-icon.png'), 180, 180);
  }
  await b.close();
  console.log('done:', fs.readdirSync(OUT).join(', '));
})();
