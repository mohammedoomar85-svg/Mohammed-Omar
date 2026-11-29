// Brand guide sheet + business card sample for Fizz & Play.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '../out'), F = path.join(__dirname, '../../app/assets/fonts');
const svg = (n, w) => fs.readFileSync(path.join(out, n), 'utf8').replace('<svg ', `<svg style="width:${w}px;height:auto;display:block" `);
const colors = [
  ['كحلي', 'Navy', '#1B2A4A', '27 · 42 · 74', '63 · 43 · 0 · 71', 'النصوص والخلفيات الغامقة'],
  ['أصفر', 'Sun', '#FFC23D', '255 · 194 · 61', '0 · 24 · 76 · 0', 'الأزرار ونقطة الفاء'],
  ['مرجاني', 'Coral', '#F2604F', '242 · 96 · 79', '0 · 60 · 67 · 5', 'نقطة الزاي واللمسات'],
  ['أزرق بحري', 'Sea', '#0A7F96', '10 · 127 · 150', '93 · 15 · 0 · 41', 'نقطة الباء والروابط'],
  ['أخضر', 'Leaf', '#2E9E62', '46 · 158 · 98', '71 · 0 · 38 · 38', 'لمسات ثانوية'],
  ['كريمي', 'Cream', '#FFFBF2', '255 · 251 · 242', '0 · 2 · 5 · 0', 'الخلفية الأساسية'],
];
const sw = colors.map(([ar, en, hex, rgb, cmyk, use]) => `
  <div class="sw"><div class="chip" style="background:${hex}${hex === '#FFFBF2' ? ';border:2px solid #E9DFC9' : ''}"></div>
  <div class="nm">${ar} <span>${en}</span></div><div class="code">${hex}</div>
  <div class="small">RGB ${rgb}</div><div class="small">CMYK ${cmyk}</div><div class="use">${use}</div></div>`).join('');

const cardFront = `<div class="card front">${svg('logo.svg', 250)}</div>`;
const cardBack = `<div class="card back">
  <div class="info">
    <div class="name">الاسم الكامل</div><div class="title">المؤسس</div>
    <div class="line"><b>واتساب</b><span dir="ltr">+965 5580 3175</span></div>
    <div class="line"><b>الإيميل</b><span dir="ltr">Fizwalaab@gmail.com</span></div>
    <div class="line"><b>الموقع</b><span dir="ltr">mohammed-omar.mohammedoomar85.workers.dev</span></div>
  </div>
  <div class="mark">${svg('icon.svg', 92)}</div>
  <div class="dots"><i style="background:#FFC23D;border-radius:50%"></i><i style="background:#F2604F;transform:rotate(12deg)"></i><i class="tri"></i></div>
</div>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Baloo;src:url(${F}/BalooBhaijaan2_800ExtraBold.ttf)}@font-face{font-family:BalooB;src:url(${F}/BalooBhaijaan2_700Bold.ttf)}
@font-face{font-family:Taj;src:url(${F}/Tajawal_500Medium.ttf)}@font-face{font-family:TajB;src:url(${F}/Tajawal_700Bold.ttf)}
*{box-sizing:border-box}body{margin:0;width:1600px;background:#EFE8D8;font-family:Taj;color:#1B2A4A;direction:rtl}
.page{margin:30px;background:#FFFBF2;border-radius:36px;padding:48px 56px}
h1{font:800 58px/1.1 Baloo;margin:0}h2{font:800 30px Baloo;margin:44px 0 18px;display:flex;align-items:center;gap:12px}
h2:before{content:'';width:14px;height:14px;background:#FFC23D;border-radius:50%}
.sub{font:500 22px Taj;color:#55607A;margin-top:6px}
.row{display:flex;gap:24px;align-items:stretch}
.logo-box{flex:1;border-radius:24px;padding:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:220px}
.logo-box .cap{font:700 17px TajB;color:#55607A}
.sw{flex:1;background:#fff;border-radius:20px;padding:14px;border:2px solid #F0E8D6}
.chip{height:88px;border-radius:14px;margin-bottom:12px}
.nm{font:800 22px Baloo}.nm span{font:700 16px TajB;color:#55607A}
.code{font:700 22px TajB;direction:ltr;text-align:right;margin:4px 0}.small{font:500 14px Taj;color:#55607A;direction:ltr;text-align:right}
.use{font:700 14px TajB;margin-top:8px;color:#1B2A4A}
.font{flex:1;background:#fff;border-radius:20px;padding:22px 26px;border:2px solid #F0E8D6}
.font .big{font-size:52px;line-height:1.2}.font .meta{font:700 16px TajB;color:#55607A;margin-top:8px}
.cards{display:flex;gap:40px;align-items:center}
.card{width:540px;height:330px;border-radius:18px;box-shadow:0 12px 30px rgba(27,42,74,.18);position:relative;overflow:hidden}
.front{background:#FFFBF2;display:flex;align-items:center;justify-content:center}
.back{background:#1B2A4A;color:#FFFBF2;padding:34px 38px}
.back .name{font:800 34px Baloo}.back .title{font:700 18px TajB;color:#FFC23D;margin-bottom:22px}
.back .line{font:500 16px Taj;margin:7px 0;display:flex;gap:10px}.back .line b{font-family:TajB;color:#FFC23D;min-width:62px}
.back .mark{position:absolute;left:30px;top:30px;border-radius:20px;overflow:hidden}
.dots{position:absolute;left:34px;bottom:30px;display:flex;gap:12px;align-items:center}.dots i{width:20px;height:20px;display:block;border-radius:5px}
.dots .tri{width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:20px solid #25A9C2;border-radius:0}
.rules{display:grid;grid-template-columns:1fr 1fr;gap:10px 40px;font:500 19px/1.6 Taj}.rules b{font-family:TajB}
.spec{font:500 18px/1.7 Taj;background:#fff;border-radius:20px;padding:18px 24px;border:2px solid #F0E8D6;flex:1}
.spec b{font-family:TajB}
</style></head><body><div class="page">
<h1>هوية فز و العب</h1><div class="sub">الألوان والخطوط والشعار، ومثال للكرت التعريفي</div>

<h2>الشعار</h2>
<div class="row">
 <div class="logo-box" style="background:#fff;border:2px solid #F0E8D6">${svg('logo.svg', 300)}<div class="cap">الأساسي · على خلفية فاتحة</div></div>
 <div class="logo-box" style="background:#1B2A4A">${svg('logo-dark.svg', 300)}<div class="cap" style="color:#FFC23D">على خلفية غامقة</div></div>
 <div class="logo-box" style="background:#fff;border:2px solid #F0E8D6;flex:.6"><div style="border-radius:28px;overflow:hidden">${svg('icon.svg', 130)}</div><div class="cap">الأيقونة · للتطبيق والبروفايل</div></div>
</div>

<h2>الألوان</h2><div class="row">${sw}</div>

<h2>الخطوط (مجانية من Google Fonts)</h2>
<div class="row">
 <div class="font"><div class="big" style="font-family:Baloo">فز و العب · Fizz &amp; Play</div><div class="meta">Baloo Bhaijaan 2 · للعناوين والأسماء · سماكة ExtraBold أو Bold</div></div>
 <div class="font"><div class="big" style="font-family:Taj;font-size:40px;line-height:1.5">ألعاب يحبها طفلك، وتطمّن لها أنت</div><div class="meta">Tajawal · للنصوص والمعلومات · Medium و Bold</div></div>
</div>

<h2>مثال للكرت التعريفي</h2>
<div class="cards">${cardFront}${cardBack}
 <div class="spec"><b>المقاس:</b> ٩ × ٥٫٥ سم<br><b>هامش القص:</b> ٣ ملم من كل جهة<br><b>منطقة الأمان:</b> ٤ ملم من الحافة<br><b>الورق:</b> ٣٥٠ جرام مطفي (Matte)<br><b>الطباعة:</b> CMYK، وملف الشعار SVG أو PDF<br><b>لمسة فخمة:</b> الأصفر ممكن طباعة ذهبي (Foil)</div>
</div>

<h2>قواعد بسيطة</h2>
<div class="rules">
 <div>• <b>الخلفية:</b> كريمي أو كحلي. لا تحط الشعار على صورة مزحومة.</div>
 <div>• <b>المساحة:</b> خل حول الشعار فراغ بقد نقطة الفاء على الأقل.</div>
 <div>• <b>الألوان:</b> لون واحد قوي في كل تصميم (أصفر أو مرجاني)، والباقي هادي.</div>
 <div>• <b>ممنوع:</b> تمط الشعار، أو تغيّر ألوان النقاط، أو تضيف له ظل.</div>
</div>
</div></body></html>`;
fs.writeFileSync(path.join(__dirname, 'guide.html'), html);
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + path.join(__dirname, 'guide.html')); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(__dirname, 'brand-guide.png'), fullPage: true });
  await b.close();
})();
