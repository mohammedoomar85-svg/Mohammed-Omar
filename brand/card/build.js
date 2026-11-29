// NFC business card for Mohammed Omar (CR80 card, 85.6 x 54 mm) + 3 mm bleed = 91.6 x 60 mm pages.
// The chip opens /card/ (the digital card); the QR on the back opens the same page for phones without NFC.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '../out'), F = path.join(__dirname, '../../app/assets/fonts');
const svg = (n, style) => fs.readFileSync(path.join(out, n), 'utf8').replace('<svg ', `<svg style="${style}" `);
const qr = fs.readFileSync(path.join(__dirname, 'qr-site.svg'), 'utf8').replace('<svg ', '<svg style="width:15mm;height:15mm;display:block" ');
const html = (guides) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Baloo;src:url(${F}/BalooBhaijaan2_800ExtraBold.ttf)}@font-face{font-family:Taj;src:url(${F}/Tajawal_500Medium.ttf)}@font-face{font-family:TajB;src:url(${F}/Tajawal_700Bold.ttf)}
@page{size:91.6mm 60mm;margin:0}*{box-sizing:border-box;margin:0}
body{direction:rtl;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.p{width:91.6mm;height:60mm;position:relative;overflow:hidden;page-break-after:always}
.front{background:#FFFBF2;display:flex;align-items:center;justify-content:center}
.back{background:#1B2A4A;color:#FFFBF2}
/* safe area: 6.5 mm from page edge = 3.5 mm inside the trim */
.safe{position:absolute;inset:6.5mm}
.name{font:800 15.5pt/1.1 Baloo}
.title{font:700 7.6pt/1.4 TajB;color:#FFC23D;margin-top:1mm}
.rows{position:absolute;bottom:0;right:0;font:500 7pt/1.75 Taj}
.rows b{font-family:TajB;color:#FFC23D;display:inline-block;width:12mm}
.rows span{direction:ltr;unicode-bidi:isolate}
.qr{position:absolute;left:0;bottom:0;background:#FFFBF2;padding:1.3mm;border-radius:1.6mm}
.qrcap{position:absolute;left:0;bottom:-4.2mm;width:17.6mm;text-align:center;font:700 5.6pt TajB;color:#FFC23D}
.tap{position:absolute;left:0;top:0;display:flex;align-items:center;gap:1.4mm;font:700 6.2pt TajB;color:#FFC23D}
.tap svg{width:5.5mm;height:5.5mm}
.dots{position:absolute;left:21mm;bottom:1mm;display:flex;gap:1.6mm;align-items:center}
.dots i{width:2.6mm;height:2.6mm;display:block}
.guide{position:absolute;inset:3mm;border:0.2mm dashed #F2604F;border-radius:3.2mm;pointer-events:none}
.guide2{position:absolute;inset:6.5mm;border:0.2mm dotted #0A7F96;pointer-events:none}
</style></head><body>
<div class="p front">${svg('logo.svg', 'width:52mm;height:auto;display:block')}${guides ? '<div class="guide"></div><div class="guide2"></div>' : ''}</div>
<div class="p back"><div class="safe">
  <div class="name">محمد عمر</div>
  <div class="title">المؤسس ومدير العمليات · فز و العب</div>
  <div class="rows">
    <div><b>واتساب</b><span>+965 5580 3175</span></div>
    <div><b>الإيميل</b><span>Fizwalaab@gmail.com</span></div>
  </div>
  <div class="tap"><svg viewBox="0 0 24 24" fill="none" stroke="#FFC23D" stroke-width="2" stroke-linecap="round"><path d="M6 8.3a6 6 0 0 1 0 7.4M9.5 6a10 10 0 0 1 0 12M13 3.8a14 14 0 0 1 0 16.4"/></svg>المس بالجوال</div>
  <div class="dots"><i style="background:#FFC23D;border-radius:50%"></i><i style="background:#F2604F;border-radius:0.5mm;transform:rotate(12deg)"></i><i style="width:0;height:0;border-left:1.5mm solid transparent;border-right:1.5mm solid transparent;border-bottom:2.6mm solid #25A9C2"></i></div>
  <div class="qr">${qr}</div>
</div>${guides ? '<div class="guide"></div><div class="guide2"></div>' : ''}</div>
</body></html>`;
(async () => {
  fs.writeFileSync(path.join(__dirname, 'card.html'), html(false));
  fs.writeFileSync(path.join(__dirname, 'card-guides.html'), html(true)); // preview only
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'card.html')); await p.waitForTimeout(500);
  await p.pdf({ path: path.join(__dirname, 'mohammed-omar-card.pdf'), width: '91.6mm', height: '60mm', printBackground: true, pageRanges: '1-2' });
  // preview PNG with trim (red dashed) and safe (blue dotted) guides
  const v = await b.newPage({ viewport: { width: 400, height: 520 }, deviceScaleFactor: 3 });
  await v.goto('file://' + path.join(__dirname, 'card-guides.html')); await v.waitForTimeout(500);
  await v.addStyleTag({ content: 'body{background:#ccc;padding:10px}.p{margin-bottom:10px}' });
  await v.screenshot({ path: path.join(__dirname, 'card-preview.png'), fullPage: true });
  await b.close();
})();
