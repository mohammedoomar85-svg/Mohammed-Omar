// Packaging for sale: box lid wrap with dieline, tier stickers, seals, gift and thank-you cards,
// the Diwaniya host kit and the «محقق معتمد» badge. Prices and tiers come from packages.mjs.
import { PACKAGES, CASES, WHATSAPP_SHOWN } from '../packages.mjs';
import { seal, fingerprint, scenePool, slot } from './art.mjs';
import { CASE } from '../case1/story.mjs';

const GOLD = '#f2c200', INK = '#07090d';

// ---------------- lid wrap: 320×230 top, 45 mm sides, 18 mm turn-in, 3 mm bleed ----------------
const T = { w: 320, h: 230, side: 45, turn: 18, bleed: 3 };
export const WRAP_SIZE = { width: `${T.w + 2 * (T.side + T.turn + T.bleed)}mm`, height: `${T.h + 2 * (T.side + T.turn + T.bleed)}mm` };

function wrapArt(guides) {
  const W = T.w + 2 * (T.side + T.turn + T.bleed), H = T.h + 2 * (T.side + T.turn + T.bleed);
  const x0 = T.bleed + T.turn + T.side, y0 = x0; // top panel origin
  const sideText = (t, x, y, w, h, rot) => `<div style="position:absolute;left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm;display:flex;align-items:center;justify-content:center;gap:10mm;color:#fff;font-family:Plex;transform:rotate(${rot}deg)">
      ${seal(28, GOLD)}<b style="font-size:26px;letter-spacing:1px">قيد التحقيق</b><span style="color:${GOLD};font-size:16px">القضية ${CASE.no} · «${CASE.title}»</span><span class="mono" style="color:${GOLD};font-size:11px;letter-spacing:4px">UNDER INVESTIGATION</span></div>`;
  const tape = `<div style="position:absolute;left:-40mm;right:-40mm;top:${y0 + 170}mm;transform:rotate(-4deg);background:${GOLD};color:#111;font-family:Plex;font-weight:700;font-size:19px;letter-spacing:1px;white-space:nowrap;overflow:hidden;padding:5px 0;border-top:3px solid #111;border-bottom:3px solid #111;box-shadow:0 4px 14px rgba(0,0,0,.5)">${'مسرح جريمة — ممنوع الاقتراب ◆ '.repeat(20)}</div>`;
  // Dieline: red = cut, cyan dashed = fold. Shown only on the guide page.
  const dl = guides ? `<svg style="position:absolute;inset:0" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">
      <g fill="none" stroke-width=".5">
        <rect x="${T.bleed}" y="${T.bleed}" width="${W - 2 * T.bleed}" height="${H - 2 * T.bleed}" stroke="#ff2a6d" stroke-dasharray="3 2"/>
        <rect x="${x0}" y="${y0}" width="${T.w}" height="${T.h}" stroke="#00e5ff" stroke-dasharray="4 2"/>
        <rect x="${x0 - T.side}" y="${y0 - T.side}" width="${T.w + 2 * T.side}" height="${T.h + 2 * T.side}" stroke="#00e5ff" stroke-dasharray="4 2"/>
        ${[[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => { const cx = i ? x0 + T.w : x0 - T.side - T.turn - T.bleed, cy = j ? y0 + T.h : y0 - T.side - T.turn - T.bleed; return `<rect x="${cx + (i ? 0 : 0)}" y="${cy}" width="${T.side + T.turn + T.bleed}" height="${T.side + T.turn + T.bleed}" fill="rgba(255,42,109,.25)" stroke="#ff2a6d"/>`; }).join('')}
      </g>
      <g font-family="Courier Prime" font-size="4" fill="#00e5ff">
        <text x="${x0 + 4}" y="${y0 + 8}">TOP 320×230</text><text x="${x0 + 4}" y="${y0 - T.side + 6}">SIDE 45</text><text x="${x0 + 4}" y="${y0 - T.side - T.turn + 5}">TURN-IN 18</text>
      </g>
      <g font-family="Plex" font-size="5" fill="#ff2a6d"><text x="${W / 2}" y="${H - 6}" text-anchor="middle">أحمر = خط القص · أزرق متقطع = خط الطي · الزوايا الحمراء تنقص</text></g>
    </svg>` : '';
  return `<section class="page" style="width:${W}mm;height:${H}mm;background:${INK};direction:rtl">
    <div style="position:absolute;left:${x0}mm;top:${y0}mm;width:${T.w}mm;height:${T.h}mm;overflow:hidden">
      <div style="position:absolute;inset:0;opacity:.85">${slot('box-hero', scenePool())}</div>
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,9,13,.96) 0%,rgba(7,9,13,.82) 42%,rgba(7,9,13,.15) 75%,rgba(7,9,13,.5) 100%)"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(7,9,13,.9),transparent 40%)"></div>
      <div style="position:absolute;top:20mm;right:20mm;color:#fff">
        <div style="display:flex;align-items:center;gap:10px">${seal(54, GOLD)}<div class="mono" style="letter-spacing:6px;color:${GOLD};font-size:13px">UNDER INVESTIGATION</div></div>
        <div style="font-family:Plex;font-weight:700;font-size:84px;line-height:1.1;margin-top:5mm">قيد التحقيق</div>
        <div style="display:flex;align-items:center;gap:12px;margin-top:3mm"><span style="background:#b3261e;color:#fff;font-weight:700;padding:5px 12px;font-size:16px;font-family:Plex">القضية ${CASE.no}</span><span style="font-family:Plex;font-size:36px;font-weight:600">«${CASE.title}»</span></div>
        <div style="font-family:Plex;font-size:18px;opacity:.85;margin-top:4mm">${CASE.tagline}</div>
      </div>
      <div style="position:absolute;bottom:12mm;right:20mm;display:flex;gap:5mm;font-family:Plex;color:#fff;font-size:14px">
        ${[CASE.players, CASE.time, 'العمر ' + CASE.age].map((t) => `<div style="border:1.5px solid rgba(255,255,255,.5);padding:5px 14px;border-radius:30px;background:rgba(0,0,0,.35)">${t}</div>`).join('')}
      </div>
    </div>
    ${tape}
    ${sideText('', x0, y0 - T.side, T.w, T.side, 180)}
    ${sideText('', x0, y0 + T.h, T.w, T.side, 0)}
    ${sideText('', x0 + T.w + T.side / 2 - T.h / 2, y0 + T.h / 2 - T.side / 2, T.h, T.side, -90).replace(/<span class="mono"[^]*?<\/span>/, '')}
    ${sideText('', x0 - T.side / 2 - T.h / 2, y0 + T.h / 2 - T.side / 2, T.h, T.side, 90).replace(/<span class="mono"[^]*?<\/span>/, '')}
    ${dl}
  </section>`;
}
export const lidWrap = () => wrapArt(false) + wrapArt(true);

// ---------------- sticker sheet (A4 sticker paper) ----------------
function tierSticker(p, d = 78) {
  const s = p.sticker;
  return `<div style="width:${d}mm;height:${d}mm;border-radius:50%;background:${INK};display:grid;place-items:center;position:relative;box-shadow:inset 0 0 0 2.5mm ${p.color},inset 0 0 0 3.3mm ${INK},inset 0 0 0 3.8mm ${p.color}">
    <div style="text-align:center;color:#fff;font-family:Plex;line-height:1.1">
      <div style="font-size:15px;color:${p.color};font-weight:600">${s.top}</div>
      <div style="font-size:${(s.big.length > 3 ? 40 : 58) * d / 78}px;font-weight:700">${s.big}</div>
      <div style="font-size:15px;font-weight:600">${s.bottom}</div>
      <div class="mono" style="font-size:8px;letter-spacing:3px;color:${p.color};margin-top:4px">UNDER INVESTIGATION</div>
    </div></div>`;
}
const secretSeal = (d = 40) => `<div style="width:${d}mm;height:${d}mm;border-radius:50%;background:#8e1b14;display:grid;place-items:center;box-shadow:inset 0 0 0 1.5mm #b3261e,inset 0 0 0 2.2mm #8e1b14,inset 0 0 0 2.6mm #d9493d">
  <div style="text-align:center;color:#ffe9e6;font-family:Plex;line-height:1.1"><div style="font-size:21px;font-weight:700">سري</div><div style="font-size:8.5px">لا يُفتح إلا بواسطة<br>المحقق</div><div class="mono" style="font-size:7px;letter-spacing:2px;margin-top:2px">SCU · ${CASE.no.replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))}</div></div></div>`;
const evidenceLabel = () => `<div style="width:84mm;height:42mm;background:#fff;border:2px solid #111;font-family:Plex;display:flex;flex-direction:column">
  <div style="background:#b3261e;color:#fff;font-weight:700;font-size:17px;padding:2px 8px;display:flex;justify-content:space-between"><span>دليل جنائي</span><span class="mono" style="font-size:12px">EVIDENCE</span></div>
  <div style="padding:4px 8px;font-size:11.5px;line-height:1.7;flex:1">
    <div>رقم الدليل: <b class="mono">F-03</b> &nbsp; الملف: <b>${CASE.code}</b></div>
    <div>الوصف: ترترة ذهبية — من تحت أظافر الضحية</div>
    <div style="color:#b3261e;font-weight:700">لا تفتحوا الكيس إلا بعد قراءة تقرير الطب الشرعي</div>
  </div></div>`;
export function stickerSheet() {
  return `<section class="page" style="background:#fff"><div class="pad" style="padding:10mm;gap:6mm">
    <div style="font-family:Plex;font-size:11px;color:#777">ورقة ستيكرات A4 — قص على الحواف. الدوائر الكبيرة: ستيكر الباقة يلصق على زاوية غطاء الصندوق.</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;justify-items:center">${PACKAGES.map((p) => tierSticker(p, 58)).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;justify-items:center">${secretSeal().repeat(4)}</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4mm;justify-items:center">${evidenceLabel().repeat(2)}</div>
  </div></section>`;
}

// ---------------- A6 cards, 4 per A4 with cut marks ----------------
const a6grid = (cards) => `<section class="page" style="background:#fff"><div style="display:grid;grid-template-columns:105mm 105mm;grid-template-rows:148.5mm 148.5mm">
  ${cards.map((c) => `<div style="position:relative;outline:.2mm dashed #bbb;overflow:hidden">${c}</div>`).join('')}</div></section>`;

const giftFront = () => `<div style="position:absolute;inset:0;background:${INK};color:#fff;font-family:Plex;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10mm">
  <div style="position:absolute;left:-14mm;bottom:-10mm">${fingerprint(150, GOLD, 0.1)}</div>
  ${seal(64, GOLD)}
  <div style="font-size:13px;color:${GOLD};margin-top:5mm;letter-spacing:1px">ملف سري موجّه إلى</div>
  <div style="width:78mm;border-bottom:1.5px solid ${GOLD};height:13mm;margin-top:2mm"></div>
  <div style="font-size:13px;color:${GOLD};margin-top:7mm">من</div>
  <div style="width:60mm;border-bottom:1.5px solid ${GOLD};height:11mm"></div>
  <div style="font-size:15px;line-height:1.9;margin-top:8mm;opacity:.9">تم اختيارك للتحقيق في قضية غامضة.<br>الملف بين يديك… والحقيقة عليك.</div>
  <div style="font-weight:700;font-size:22px;margin-top:6mm">قيد التحقيق</div>
</div>`;
const thankCard = () => `<div style="position:absolute;inset:0;background:#fdfcf8;font-family:Plex;padding:11mm 10mm;display:flex;flex-direction:column;text-align:center;align-items:center">
  ${seal(46)}
  <div style="font-weight:700;font-size:22px;color:#14213d;margin-top:4mm">شكراً أيها المحقق</div>
  <p style="font-size:13.5px;line-height:1.9;margin:3mm 0 0">هذي اللعبة مصنوعة بالكويت، ورقة ورقة. إذا حلّيتوا القضية، صوّروا لوحة تحقيقكم أو نجومكم على الموقع، وشاركونا.</p>
  <div style="background:#14213d;color:#fff;border-radius:6px;padding:7px 12px;margin-top:5mm;font-size:13px;line-height:1.7">⭐ تقييمكم يفرق معنا وايد<br>قولوا لنا كم نجمة طلعت لكم!</div>
  <div style="margin-top:auto;font-size:12.5px;color:#14213d">للطلبات والاستفسار — واتساب<br><b class="mono ltr" style="font-size:15px">${WHATSAPP_SHOWN}</b></div>
  <div class="mono" style="font-size:10px;color:#b3261e;margin-top:2mm">tahqeeq.fizwalaab.com</div>
</div>`;
export const cards = () => a6grid([giftFront(), giftFront(), thankCard(), thankCard()]);

// ---------------- Diwaniya kit: host card + scoreboard ----------------
export function diwaniyaKit() {
  const host = `<section class="page paper"><div class="pad">
    <div style="display:flex;align-items:center;gap:12px;border-bottom:3px double #14213d;padding-bottom:6px">${seal(62)}<div style="font-family:Plex"><b style="font-size:26px;color:#14213d">ليلة الديوانية</b><div style="color:#b3261e;font-size:13px;font-weight:600">دليل المضيف — لا يقرأه غيرك</div></div></div>
    <p style="margin-top:6mm">إنت المضيف. ما تلعب، إنت تدير الليلة. عندك ٤ صناديق من نفس القضية، صندوق لكل فريق (من ٢ إلى ٦ أشخاص).</p>
    ${[['قبل الليلة', 'وزّع الصناديق مقفلة على ٤ طاولات. علّق الشريط الأصفر. جهّز مؤقت على الشاشة (١٢٠ دقيقة).'],
       ['البداية (٥ دقايق)', 'اقرأ بصوت عالي أول فقرة من رسالة المقدّم. كل فريق يختار اسم لفريقه ويكتبه بلوحة النتائج.'],
       ['الجولة ١ — الظرف ١', 'الفرق تحقق. أول فريق يختار «كوب الكرك» على الموقع ياخذ ٣ نقاط، الثاني ٢، والثالث ١.'],
       ['الجولة ٢ — الظرف ٢', 'الفرق تكمل. كل تلميح يفتحه الفريق ينقص نقطة. كل اتهام غلط ينقص نقطتين.'],
       ['الاتهام النهائي', 'أول فريق يحل صح ياخذ ١٠ نقاط، الثاني ٧، الثالث ٥، الرابع ٣. الموقع يعطي النجوم، وكل نجمة بنقطة.'],
       ['الختام', 'اقرأ بصوت عالي «ماذا حدث» من الظرف ٣، وأعلن الفائز. صوّر الفريق الفائز مع الشريط!']]
      .map(([t, d], i) => `<div style="display:flex;gap:10px;margin-top:4mm;background:#f3f1ea;border-right:5px solid #14213d;padding:8px 12px"><b style="font-family:Plex;color:#b3261e;font-size:24px;width:24px">${'١٢٣٤٥٦'[i]}</b><div><b style="font-family:Plex;color:#14213d">${t}</b><div style="font-size:14px;line-height:1.7">${d}</div></div></div>`).join('')}
    <div class="docfoot"><span>قيد التحقيق — ليلة الديوانية</span><span>${CASE.code}</span></div>
  </div></section>`;
  const board = `<section class="page land paper"><div class="pad">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px double #14213d;padding-bottom:6px"><b style="font-family:Plex;font-size:30px;color:#14213d">لوحة النتائج</b><span style="font-family:Plex;color:#b3261e;font-weight:700">ليلة الديوانية · القضية ${CASE.no}</span></div>
    <table class="fields board" style="margin-top:6mm;font-family:Plex;table-layout:fixed"><style>.board td.k{width:auto;text-align:center}</style>
      <tr><td class="k">الفريق</td><td class="k">الجولة ١ (المختبر)</td><td class="k">التلميحات (−١)</td><td class="k">اتهام غلط (−٢)</td><td class="k">الاتهام النهائي</td><td class="k">النجوم</td><td class="k" style="background:#14213d;color:#fff">المجموع</td></tr>
      ${'<tr style="height:26mm"><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(4)}
    </table>
    <div style="display:flex;gap:10mm;align-items:center;margin-top:auto;font-family:Plex;color:#14213d"><b style="font-size:20px">🏆 الفريق الفائز:</b><div style="flex:1;border-bottom:2px solid #14213d;height:12mm"></div></div>
  </div></section>`;
  return host + board;
}

// ---------------- «محقق معتمد» badge: credit-card size, 8 per A4 ----------------
export function badges() {
  const b = `<div style="width:85.6mm;height:54mm;border-radius:3.5mm;background:${INK};color:#fff;position:relative;overflow:hidden;font-family:Plex;outline:.2mm dashed #bbb">
    <div style="position:absolute;left:-8mm;top:-6mm">${fingerprint(90, GOLD, 0.12)}</div>
    <div style="position:absolute;top:5mm;right:5mm;display:flex;align-items:center;gap:6px">${seal(34, GOLD)}<div><b style="font-size:14px">${CASE.unit}</b><div class="mono" style="font-size:6.5px;letter-spacing:2px;color:${GOLD}">${CASE.unitEn}</div></div></div>
    <div style="position:absolute;top:21mm;right:5mm;left:5mm"><div style="font-size:9px;color:${GOLD}">بطاقة</div><div style="font-size:21px;font-weight:700;line-height:1.1">محقق معتمد</div>
      <div style="display:flex;gap:4mm;margin-top:2mm;font-size:8.5px;opacity:.85"><span>الاسم: ____________________</span></div>
      <div style="display:flex;gap:2mm;margin-top:2mm">${CASES.map((c) => `<span style="border:1px solid ${GOLD};border-radius:3px;padding:1px 5px;font-size:8px">${c.no} ✓</span>`).join('')}</div></div>
    <div style="position:absolute;bottom:0;left:0;right:0;height:3mm;background:${GOLD}"></div>
  </div>`;
  return `<section class="page" style="background:#fff"><div style="padding:12mm 15mm;display:grid;grid-template-columns:1fr 1fr;gap:6mm;justify-items:center">${b.repeat(8)}</div></section>`;
}
