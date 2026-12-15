// HTML for every printed page of case 108. Each function returns one or more A4 <section class="page">.
// Same look as case 107 (lib/style.css); all text in Fusha.
import * as S from './story.mjs';
import { createRequire } from 'node:module';
const QR = createRequire(import.meta.url)('qrcode');
export const VIDEO_URL = 'https://tahqeeq.fizwalaab.com/v/108/';
// QR as inline SVG, built synchronously so pages stay plain functions.
export function qrSvg(text, size) {
  const q = QR.create(text, { errorCorrectionLevel: 'M' }), n = q.modules.size, d = q.modules.data, m = 2;
  let path = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x]) path += `M${x + m} ${y + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 2 * m} ${n + 2 * m}" width="${size}" height="${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#1b2433"/></svg>`;
}
import { ar, seal, stamp, fingerprint, barcode, silhouette, slot } from '../lib/art.mjs';
import { floorPlan108, sceneStudy, sceneBookends, sceneWindow, sceneGlasses } from './art.mjs';

const { CASE, PEOPLE } = S;
const digits = (s) => String(s).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

// ---------- shared pieces ----------
const head = (title, ref, extra = '') => `
  <div class="lh">
    ${seal(70)}
    <div class="t"><b>${CASE.unit}</b><span>${CASE.unitEn} · قسم القضايا الخاصة</span></div>
    <div class="meta">رقم الملف: <b>${CASE.code}</b><br>المرجع: <b>${ref}</b>${extra}</div>
  </div>
  ${title ? `<h1 class="doc-title">${title}</h1>` : ''}`;
const foot = (n, env) => `
  <div class="docfoot"><span>${CASE.unit} — ${CASE.code}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية. أي تشابه مع الواقع محض صدفة.</span><span>الظرف ${ar(env)} · دليل ${ar(n)}</span></div>`;
const page = (body, cls = 'paper') => `<section class="page ${cls}">${body}</section>`;
const note = (html) => `<div style="background:#fff7e0;border:1px solid #e3c766;padding:10px 12px;font-size:14px;line-height:1.8">${html}</div>`;

// mm = printed width of the portrait, so the name plate is sized to fit under the photo.
function portrait(key, mm = 46) {
  const p = PEOPLE[key], f = Math.max(7.5, Math.min(14, mm * 0.3));
  return `<div class="mug" style="padding-bottom:${(f * 2.9).toFixed(1)}px">${slot(p.photo, silhouette(p.sex))}<div class="plate" style="white-space:normal;line-height:1.3;bottom:${(f * 0.45).toFixed(1)}px">` +
    `<div dir="ltr" style="font-size:${(f * 0.78).toFixed(1)}px;color:#777;letter-spacing:1px">CID-108</div>` +
    `<div style="font-family:Plex;font-size:${f.toFixed(1)}px;color:#111">${p.name}</div></div></div>`;
}

// ---------- envelope labels ----------
export function envelopeLabels() {
  const lab = (n, t, sub, warn) => `
    <div class="env-label">
      <div class="el-top"><span class="mono">${CASE.code}</span>${seal(46, '#1a1a1a')}<span class="mono">ENV-${n}</span></div>
      <div class="el-n">الظرف ${ar(n)}</div>
      <div class="el-t">${t}</div>
      <div class="el-s">${sub}</div>
      ${warn ? `<div class="el-w">${warn}</div>` : ''}
    </div>`;
  return page(`<div class="pad" style="gap:8mm;justify-content:center">
    <style>
      .env-label{border:2px solid #1a1a1a;border-radius:4px;height:82mm;padding:8mm 10mm;position:relative;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
      .env-label::after{content:'';position:absolute;inset:3mm;border:1px solid #1a1a1a;border-radius:2px;pointer-events:none}
      .el-top{position:absolute;top:6mm;left:9mm;right:9mm;display:flex;justify-content:space-between;align-items:center;font-size:12px}
      .el-n{font-family:Plex;font-size:20px;color:#b3261e;letter-spacing:1px;margin-top:6mm}
      .el-t{font-family:Plex;font-weight:700;font-size:40px;color:#14213d;line-height:1.2}
      .el-s{font-family:Plex;font-size:14px;color:#444;margin-top:2mm}
      .el-w{font-family:Plex;font-weight:700;font-size:13px;color:#fff;background:#b3261e;padding:3px 14px;margin-top:4mm;border-radius:3px}
    </style>
    ${lab(1, 'ملف القضية', 'البلاغ · الأشخاص · الإفادات · سجل القفل · الصور · المحادثات', 'ابدأوا من هنا')}
    ${lab(2, 'نتائج المختبر', 'المختبر · الطب الشرعي · خبير المخطوطات · العقد · رسائل مستعادة', 'لا تفتحوه حتى تتفقوا: أي دليل سترسلونه إلى المختبر؟')}
    ${lab(3, 'الحل', 'الحقيقة الكاملة والخط الزمني', 'لا تفتحوه حتى تتفقوا على الاتهام: مَن؟ كيف؟ لماذا؟')}
    <div class="center muted" style="font-family:Plex;font-size:10px">اطبع على ورق ملصقات A4 وقصّ على الخطوط. يُلصق على ظرف بحجم C4.</div>
  </div>`);
}

// A page of its own for the opening-video QR, so the players see it first.
export function videoQr() {
  return page(`<div class="pad" style="display:flex;flex-direction:column;align-items:center;text-align:center">
    <div style="margin-top:10mm">${seal(70)}</div>
    <div style="font-family:Plex;font-size:38px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <div style="font-family:Plex;font-size:22px;color:var(--navy);margin-top:8mm">القضية ${CASE.no}: «${CASE.title}»</div>
    <div style="font-family:Plex;font-weight:700;font-size:40px;color:var(--red);margin-top:10mm">ابدأوا من هنا ▶</div>
    <div style="font-size:19px;line-height:1.9;margin:4mm 14mm 0">امسحوا الرمز بكاميرا الهاتف لمشاهدة <b>فيديو افتتاح القضية</b>.<br>شاهدوه معاً قبل أن تفتحوا الظرف ١، ويمكنكم عرضه على التلفزيون.</div>
    <div style="margin-top:10mm;padding:6mm;border:2px dashed var(--navy);background:#fff">${qrSvg(VIDEO_URL, 300)}</div>
    <div class="mono" style="font-size:15px;color:#556;direction:ltr;margin-top:5mm">tahqeeq.fizwalaab.com/v/108</div>
    <div class="docfoot" style="width:100%"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية.</span><span>فيديو الافتتاح</span></div>
  </div>`);
}

export function rules() {
  const steps = [
    ['افتحوا الظرف ١', 'اقرأوا رسالة المقدّم، ثم البلاغ وملفات الأشخاص. وزّعوا الأوراق والصور على الطاولة.'],
    ['حققوا', 'اقرأوا الإفادات الست، وقارنوها بسجل قفل المكتب ودفتر البوابة والصور والمحادثات. ارسموا خطاً زمنياً بالدقيقة. انتبهوا: أكثر من شخص يكذب، وليس كل كاذب قاتلاً.'],
    ['المختبر', 'يحق لكم إرسال دليل واحد فقط إلى المختبر: هاتف الضحية، أو مسند الكتب النحاسي، أو فنجان القهوة، أو مقبض النافذة. اتفقوا عليه وأعلنوه، ثم افتحوا الظرف ٢. أول ورقة فيه تخبركم إن كان اختياركم صحيحاً.'],
    ['الاتهام', 'بعد قراءة الظرف ٢ اتفقوا على اتهامكم وأعلنوه: مَن قتل ناصر راكان؟ وكيف؟ ولماذا؟ يجب أن تصيبوا في الثلاثة.'],
    ['الحل', 'افتحوا الظرف ٣ لتعرفوا إن كان اتهامكم صحيحاً: فيه القصة كاملة والخط الزمني.'],
  ];
  return page(`<div class="pad">
    <div class="center" style="margin-top:4mm">${seal(84)}</div>
    <div class="center" style="font-family:Plex;font-size:42px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="center mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <h1 class="doc-title" style="margin-top:6mm">طريقة اللعب</h1>
    <div class="doc-sub">القضية ${CASE.no}: «${CASE.title}» · ${CASE.players} · ${CASE.time} · العمر ${CASE.age}</div>
    <p style="text-align:center;font-size:15px;margin:0 8mm 6mm">أنتم فريق من المحققين. بين أيديكم ملف كامل، ولن يعطيكم أحد الجواب. هذه القضية أصعب من سابقتها: الأوقات ليست كلها كما تبدو، وأكثر من مشتبه به يخفي شيئاً.</p>
    <div style="display:grid;gap:4mm">
      ${steps.map(([t, d], i) => `<div style="display:flex;gap:12px;align-items:flex-start;background:#f3f1ea;border-right:5px solid var(--navy);padding:10px 14px">
        <div style="font-family:Plex;font-weight:700;font-size:30px;color:var(--red);line-height:1;width:30px;text-align:center">${ar(i + 1)}</div>
        <div><div style="font-family:Plex;font-weight:700;font-size:16px;color:var(--navy)">${t}</div><div style="font-size:14px;line-height:1.75">${d}</div></div></div>`).join('')}
    </div>
    <div style="margin-top:6mm">
      <div class="sec">نصائح المحقق</div>
      <ul class="pts">
        <li>لا تثقوا بأي وقت قبل أن تعرفوا مصدره.</li>
        <li>كل دليل موجود لسبب، لكن ليس كل دليل يشير إلى القاتل.</li>
        <li>لا تفتحوا أي ظرف قبل وقته، فمتعة اللعبة في الاكتشاف.</li>
      </ul>
    </div>
    <div class="docfoot"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية.</span><span>محتويات الملف: ٣ ظروف + ١١ صورة</span></div>
  </div>`);
}

// ---------- envelope 1 ----------
export function letter() {
  return page(`<div class="pad">
    ${head('', 'ت/٠٠١')}
    <div class="abs" style="top:46mm;left:16mm">${stamp('سري', { size: 30, rot: -12 })}</div>
    <div class="abs" style="bottom:30mm;left:-10mm">${fingerprint(220, '#14213d', 0.06)}</div>
    <div style="margin-top:8mm;font-family:Plex;font-size:13px;color:var(--muted)">التاريخ: الجمعة ١٦ يناير ٢٠٢٦</div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-bottom:6mm">الموضوع: <b style="color:var(--navy)">تكليف بمراجعة الملف ${CASE.code} — «${CASE.title}»</b></div>
    <div style="font-size:15.5px;line-height:2">${S.LETTER.map((p, i) => `<p style="font-size:15.5px;${i === 0 ? 'font-weight:700' : ''}">${p}</p>`).join('')}</div>
    <div><div class="hand" style="font-size:34px">عبدالله</div><div style="font-family:Plex;font-size:13px">${CASE.chief}<br><span class="muted">رئيس ${CASE.unit}</span></div></div>
    <div style="margin-top:6mm;border:1.5px solid var(--navy);background:#fff">
      <div class="sec" style="margin:0;display:block">محتويات الظرف ١</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10mm;padding:8px 12px;font-family:Plex;font-size:12px">
        ${['① رسالة التكليف', '② محضر البلاغ والمعاينة', '③ ملفات الأشخاص + ٧ صور', '④ محاضر الإفادات (٦)', '⑤ مخطط البيت', '⑥ سجل قفل المكتب', '⑦ دفتر البوابة', '⑧ وصف صورة من هاتف جاسم', '⑨ صور مسرح الحادث (٤)', '⑩ محادثات هاتف الضحية', '⑪ سجل مكالمات وليد', '⑫ إيصال المقهى', '⑬ كشف جرد المكتبة'].map((t) => `<div>☐ ${t}</div>`).join('')}
      </div>
    </div>
    ${foot(1, 1)}
  </div>`);
}

export function report() {
  const R = S.REPORT;
  return page(`<div class="pad">
    ${head('محضر بلاغ ومعاينة أولية', 'ب/٠٢١٧')}
    <div class="abs" style="top:58mm;left:20mm">${stamp('قيد التحقيق', { size: 22, rot: 9, color: '#14213d' })}</div>
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">وقت البلاغ</td><td>${R.at}</td></tr>
      <tr><td class="k">المُبلّغ</td><td>${R.by}</td></tr>
      <tr><td class="k">وصول الدورية</td><td>${R.arrive} — دورية مخفر القبلة + الإسعاف</td></tr>
      <tr><td class="k">مكان الواقعة</td><td>${CASE.place}</td></tr>
      <tr><td class="k">المتوفى</td><td>ناصر راكان — ٦٣ عاماً — مالك البيت</td></tr>
    </table>
    <div class="sec">ملخص البلاغ</div>
    <p style="font-size:14px">${R.summary}</p>
    <div class="sec">المعاينة الأولية لمسرح الحادث</div>
    <ul class="pts" style="font-size:13.5px">${R.scene.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="sec">رأي الطبيب المناوب</div>
    <p style="font-size:14px">${R.doctor}</p>
    <table class="fields">
      <tr><td class="k">التصنيف المبدئي</td><td><b>${R.initial}</b></td></tr>
      <tr><td class="k">الحاضرون</td><td>محمد ناصر (الابن) · هيا علي (أمينة المكتبة) · سامي محمد (مرمّم) · وليد عبدالله (دار المزادات) · جاسم حمود (الشريك السابق) — والحارس أنور منصور</td></tr>
    </table>
    ${note(`<b class="red" style="font-family:Plex">ملاحظة المحقق المناوب:</b> ${R.note}`)}
    ${foot(2, 1)}
  </div>`);
}

function personCard(key) {
  const p = PEOPLE[key];
  return `<div style="display:flex;gap:4mm;align-items:flex-start;border:1px solid #c8c2b4;background:#fff;padding:2.2mm 4mm;position:relative">
    <div style="width:21mm;flex:none">${portrait(key, 21)}</div>
    <div style="flex:1">
      <div style="font-family:Plex;font-size:12px;color:var(--red);font-weight:700">${p.role}</div>
      <div style="font-family:Plex;font-weight:700;font-size:19px;color:var(--navy);line-height:1.2">${p.name}</div>
      <table class="fields" style="margin:2px 0;font-size:12px"><tr><td class="k">العمر</td><td>${ar(p.age)} عاماً</td></tr><tr><td class="k">العمل</td><td>${p.job}</td></tr></table>
      <ul class="pts" style="font-size:12px;line-height:1.5;margin:0">${p.lines.map((l) => `<li>${l}</li>`).join('')}</ul>
    </div>
    ${key === 'nasser' ? `<div class="abs" style="top:6mm;left:6mm">${stamp('وفاة', { size: 20, rot: -10 })}</div>` : ''}
  </div>`;
}

export function people() {
  const sheet = (keys, i) => page(`<div class="pad">
    ${head(`ملفات الأشخاص (${ar(i)}/٢)`, 'م/٠٠' + i)}
    <div style="display:grid;gap:2.5mm">${keys.map(personCard).join('')}</div>
    ${foot(3, 1)}
  </div>`);
  return sheet(['nasser', 'anwar', 'mohammed', 'haya'], 1) + sheet(['sami', 'waleed', 'jasim'], 2);
}

export function statements() {
  return Object.entries(S.STATEMENTS).map(([key, st], i) => {
    const p = PEOPLE[key];
    return page(`<div class="pad">
      ${head('محضر إفادة', 'إ/٠' + ar(i + 1))}
      <div style="display:flex;gap:7mm;align-items:center;margin:4mm 0 4mm">
        <div style="width:46mm;flex:none">${portrait(key)}</div>
        <table class="fields" style="flex:1;margin:0;font-size:14px">
          <tr><td class="k">اسم المُفاد</td><td><b>${p.name}</b> — ${p.role}</td></tr>
          <tr><td class="k">الوقت والمكان</td><td>${st.when} — ${st.where}</td></tr>
          <tr><td class="k">المحقق</td><td>${CASE.investigator}</td></tr>
        </table>
      </div>
      <div class="qa">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
      <div class="sig"><div>توقيع المُفاد<span class="hand">${p.short}</span></div><div>توقيع المحقق<span class="hand">المحقق</span></div></div>
      ${foot(4, 1)}
    </div>`);
  }).join('');
}

export function plan() {
  return page(`<div class="pad">
    ${head('مخطط بيت الراكان ومسرح الحادث', 'خ/٠١')}
    <div style="height:192mm;display:flex;justify-content:center;border:1px solid #9fb3d1;background:#f7f9fc">${floorPlan108().replace('width="100%"', 'height="100%"')}</div>
    <div style="display:flex;gap:4mm 8mm;font-family:Plex;font-size:11.5px;margin-top:3mm;flex-wrap:wrap">
      <span>① المكتب الخشبي: الهاتف، الفنجان، الدفتر، حامل المخطوطة الفارغ</span><span>② موضع الجثة</span><span>③ الرف ومسندا الكتب</span><span>④ النافذة المفتوحة على الممر الجانبي</span><span>⑤ الطاولة الجانبية: نظارة الضحية</span><span>⑥ حافظة العرض (دار المزادات)</span>
      <span>باب المكتب: قفل إلكتروني بسجل. الرسم ليس بمقياس دقيق.</span>
    </div>
    ${foot(5, 1)}
  </div>`);
}

export function lockLog() {
  return page(`<div class="pad">
    ${head('سجل القفل الإلكتروني — باب المكتب', 'ق/٠١')}
    <table class="fields" style="margin-top:2mm">
      <tr><td class="k">الجهاز</td><td>قفل بطاقات ذكي — طراز SL-400 — يُقفل تلقائياً عند إغلاق الباب</td></tr>
      <tr><td class="k">طريقة الفتح</td><td>من الخارج: ببطاقة مسجلة فقط. من الداخل: بزر الخروج، ولا يُسجَّل اسم من ضغطه.</td></tr>
      <tr><td class="k">البطاقات المسجلة</td><td>٠١ ناصر راكان · ٠٢ هيا علي · ٠٣ احتياطية (في خزنة الحارس)</td></tr>
    </table>
    <div style="background:#0f1720;color:#d7e3ea;font-family:'Courier Prime',monospace;padding:6mm 7mm;margin-top:4mm;border-radius:4px;box-shadow:0 8px 20px rgba(0,0,0,.2)">
      <div style="color:#7fd1a8;margin-bottom:3mm;direction:ltr;text-align:left">SL-400 EVENT LOG — 15/01/2026 — DOOR: STUDY</div>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <tr style="color:#9fb0ba"><td style="padding:4px;width:22%">الوقت</td><td>البطاقة</td><td>الحدث</td></tr>
        ${S.LOCKLOG.map(([t, c, e]) => `<tr style="border-top:1px solid #23313d"><td style="padding:6px 4px;direction:ltr;text-align:right;color:#f2c200">${t}</td><td style="font-family:Plex">${c}</td><td style="font-family:Plex">${e}</td></tr>`).join('')}
      </table>
      <div style="color:#9fb0ba;margin-top:3mm;font-size:12px;font-family:Plex">لا أحداث أخرى بين ١٨:٠٠ و٢٣:٥٩. البطاقة ٠٣ لم تُستخدم.</div>
    </div>
    <div style="margin-top:5mm">${note('<b>ملاحظة المحقق:</b> سحب الفني السجل من القفل بحضور الحارس. ساعة القفل مضبوطة على توقيت الشبكة.')}</div>
    ${foot(6, 1)}
  </div>`);
}

export function gateBook() {
  return page(`<div class="pad" style="background:#f6f1e3">
    <style>
      .ledger{width:100%;border-collapse:collapse;background:repeating-linear-gradient(#fbf8ef 0 33px,#bcd0e6 33px 34px);font-family:Plex}
      .ledger th{background:#2c4a7a;color:#fff;font-size:12px;padding:6px;border:1px solid #2c4a7a}
      .ledger td{height:34px;border-left:1px solid #d99;padding:0 8px;color:#1d3c8a;font-size:14.5px}
      .ledger td:first-child{font-family:'Courier Prime';font-weight:700;direction:ltr;text-align:center}
    </style>
    <div style="display:flex;justify-content:space-between;align-items:end;border-bottom:2px solid #2c4a7a;padding-bottom:6px;margin-bottom:8px">
      <div style="font-family:Plex;font-weight:700;font-size:26px;color:#2c4a7a">بيت الراكان</div>
      <div style="font-family:Plex;font-size:13px;color:#2c4a7a;text-align:left">دفتر حركة البوابة<br><span class="hand" style="font-size:20px">الخميس ١٥ يناير ٢٠٢٦</span></div>
    </div>
    <table class="ledger">
      <tr><th style="width:15%">الوقت</th><th>الاسم / السيارة</th><th style="width:14%">الحركة</th><th style="width:22%">ملاحظات</th></tr>
      ${S.GATE.map((r) => `<tr><td>${digits(r[0])}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}
      ${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(10)}
    </table>
    <div style="display:flex;justify-content:space-between;margin-top:6mm;font-family:Plex;font-size:12px;color:#2c4a7a">
      <div>الحارس: أنور منصور <span class="hand" style="font-size:22px">أنور</span></div>
      <div>${stamp('نسخة مطابقة للأصل', { size: 15, rot: -4, color: '#14213d', sub: 'المباحث الجنائية' })}</div>
    </div>
    ${foot(7, 1)}
  </div>`, '');
}

export function hallPhoto() {
  const H = S.HALLPHOTO;
  return page(`<div class="pad">
    ${head('محضر وصف صورة من هاتف جاسم حمود', 'ص/٠١')}
    <p style="font-size:14.5px;line-height:1.9;margin-top:4mm">قدّم السيد جاسم حمود هاتفه طوعاً، وفيه صورة التقطها في القاعة ليلة الحادث. احتُفظ بالصورة الأصلية في ملف الأدلة الرقمية، ودُوّن وصفها وبياناتها في هذا المحضر.</p>
    <div style="display:flex;gap:6mm;align-items:stretch;margin:4mm 0">
      <table class="fields" style="flex:1;margin:0">
        <tr><td class="k">وقت الالتقاط</td><td class="ltr" style="text-align:right">${H.when}</td></tr>
        <tr><td class="k">الجهاز</td><td>${H.device}</td></tr>
        <tr><td class="k">يظهر في الصورة</td><td><b>${H.inPhoto.join('<br>')}</b></td></tr>
        <tr><td class="k">لا يظهر في الصورة</td><td>جاسم حمود نفسه (هو من التقطها)، ولم يظهر غيره من الحاضرين.</td></tr>
      </table>
    </div>
    <div class="sec">وصف الصورة</div>
    <ul class="pts" style="font-size:14px">
      <li>الصورة ملتقطة من وسط القاعة باتجاه الأريكة الحمراء.</li>
      <li>هيا علي واقفة تحمل صينية القهوة، وسامي محمد جالس على الأريكة يمسك فنجاناً.</li>
      <li>في الخلفية ساعة الجدار، وعقاربها تشير إلى العاشرة وست دقائق، بما يطابق وقت الالتقاط.</li>
      <li>تظهر الطاولة الجانبية، وعليها نظارة قراءة بجوار صينية القهوة.</li>
      <li>الصورة غير معدّلة، وتاريخها يطابق سجل الهاتف (فحص الفني الرقمي).</li>
    </ul>
    <div class="sig"><div>محرر المحضر<span class="hand">المحقق</span></div><div>${stamp('دليل رقمي', { size: 16, rot: -5, color: '#14213d' })}</div></div>
    ${foot(8, 1)}
  </div>`);
}

export function scenePhotos() {
  const pr = (key, art, n, cap, rot, w = '74%') => `<div class="print" style="width:${w};margin:0 auto;transform:rotate(${rot}deg)">${slot(key, art)}<div class="cap"><span>${cap}</span><b>#${n}</b></div><div class="tape" style="top:-10px;right:40%;transform:rotate(${-rot * 2}deg)"></div></div>`;
  return page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور مسرح الحادث (١/٢)', 'ص/٠٢')}
    ${pr('c108-study', sceneStudy(), 'IMG_0518', 'المكتب كما وُجد — ٢٣:٠٢. حامل المخطوطة فارغ، والنافذة مفتوحة', -0.8)}
    ${pr('c108-bookends', sceneBookends(), 'IMG_0524', '③ مسندا الكتب على الرف خلف المكتب', 1)}
    ${foot(9, 1)}
  </div>`, 'kraftbg') + page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور مسرح الحادث (٢/٢)', 'ص/٠٣')}
    ${pr('c108-window', sceneWindow(), 'IMG_0531', '④ حوض الزرع تحت النافذة من الممر الجانبي — ٢٣:١٠', -1)}
    ${pr('c108-glasses', sceneGlasses(), 'IMG_0540', '⑤ الطاولة الجانبية في القاعة: نظارة القراءة الخاصة بالضحية', 0.9)}
    ${foot(9, 1)}
  </div>`, 'kraftbg');
}

const PHONE_CSS = `<style>
  .phone{background:#0b141a;border-radius:22px;border:7px solid #1f1f1f;overflow:hidden;box-shadow:0 10px 26px rgba(0,0,0,.25);font-family:Plex;display:flex;flex-direction:column}
  .ph-bar{display:flex;justify-content:space-between;color:#fff;font-size:10px;padding:5px 14px 2px;direction:ltr}
  .ph-head{background:#1f2c34;color:#e9edef;display:flex;align-items:center;gap:8px;padding:8px 10px}
  .ph-head b{display:block;font-size:13px}.ph-head small{font-size:10px;color:#8696a0}
  .ph-back{font-size:22px;color:#8696a0}.ph-av{width:30px;height:30px;border-radius:50%;background:#53606a;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
  .ph-body{background:#0b141a;padding:10px 10px 14px;display:flex;flex-direction:column;gap:6px;flex:1}
  .bub{max-width:86%;padding:6px 10px 4px;border-radius:9px;font-size:13.5px;line-height:1.6;color:#e9edef;display:flex;flex-direction:column}
  .bub i{font-style:normal;font-size:9.5px;color:#9fb0ba;align-self:flex-end;direction:ltr}
  .bub.in{background:#202c33;align-self:flex-start;border-top-right-radius:2px}
  .bub.out{background:#005c4b;align-self:flex-end;border-top-left-radius:2px}
  .voice{display:flex;align-items:center;gap:8px;direction:ltr;min-width:150px}
  .voice .pl{width:0;height:0;border-left:11px solid #e9edef;border-top:7px solid transparent;border-bottom:7px solid transparent}
  .voice .wv{flex:1;height:14px;background:repeating-linear-gradient(90deg,#9fb0ba 0 2px,transparent 2px 5px);opacity:.8}
  .voice small{font-size:10px;color:#cfd8dc}
</style>`;
const bubble = ([d, t, m]) => {
  const v = /^v:(.+)$/.exec(m);
  const body = v ? `<span class="voice"><span class="pl"></span><span class="wv"></span><small>${v[1]} 🎤</small></span>` : `<span>${m}</span>`;
  return `<div class="bub ${d}">${body}<i>${t}${d === 'out' ? ' ✓✓' : ''}</i></div>`;
};
const phone = (c, clock = '22:58') => `
  <div class="phone">
    <div class="ph-bar"><span class="mono">${clock}</span><span>●●● 5G ▮</span></div>
    <div class="ph-head"><span class="ph-back">‹</span><span class="ph-av">${c.with.trim()[0]}</span><div><b>${c.with}</b><small>${c.sub}</small></div></div>
    <div class="ph-body">${c.msgs.map(bubble).join('')}</div>
  </div>`;

export function chats() {
  return page(`<div class="pad">${PHONE_CSS}
    ${head('محادثات من هاتف الضحية', 'هـ/٠١')}
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-bottom:4mm">لقطات شاشة من تطبيق المراسلة في هاتف ناصر راكان، فتحه الفني بإذن النيابة. الرسائل الصوتية لم تُفرَّغ بعد. الأوقات كما تظهر على الهاتف.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7mm;flex:1;align-items:start">
      <div style="display:grid;gap:6mm">${phone(S.CHATS[0])}${phone(S.CHATS[2])}</div>
      <div style="display:grid;gap:6mm">${phone(S.CHATS[1])}${phone(S.CHATS[3])}</div>
    </div>
    ${foot(10, 1)}
  </div>`);
}

export function callLog() {
  return page(`<div class="pad kraftbg">
    ${head('لقطة شاشة قدّمها وليد عبدالله', 'هـ/٠٢')}
    <div style="display:flex;gap:8mm;align-items:flex-start;margin-top:4mm">
      <div style="width:88mm;background:#fff;border-radius:26px;border:8px solid #1f1f1f;overflow:hidden;box-shadow:0 10px 26px rgba(0,0,0,.3);font-family:Plex;transform:rotate(-1.5deg)">
        <div style="display:flex;justify-content:space-between;font-size:10px;padding:6px 14px;direction:ltr"><span class="mono">23:51</span><span>●●● 5G ▮</span></div>
        <div style="font-weight:700;font-size:22px;padding:4px 14px 8px">المكالمات الأخيرة</div>
        <div style="font-size:11px;color:#888;padding:0 14px 6px">الخميس ١٥ يناير</div>
        ${S.CALLS.map(([n, l, k, t, d]) => `<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #eee;padding:9px 14px">
          <div><div style="font-weight:700;font-size:13px;direction:ltr;text-align:right;color:${k === 'لم يُرَد عليها' ? '#d32f2f' : '#111'}">${n}</div><div style="font-size:11px;color:#777">${l ? l + ' · ' : ''}${k}</div></div>
          <div style="text-align:left;font-family:'Courier Prime';font-size:13px"><div>${t}</div><div style="color:#777;font-size:11px">${d !== '—' ? 'المدة ' + d : ''}</div></div></div>`).join('')}
      </div>
      <div style="flex:1;background:#fff;padding:6mm 7mm;box-shadow:0 6px 18px rgba(0,0,0,.18);transform:rotate(1deg)">
        <div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:15px">ملاحظة المحقق</div>
        <p style="font-size:14px;line-height:1.85;margin-top:4px">قدّم السيد وليد عبدالله هذه اللقطة من هاتفه طوعاً في أثناء الإفادة، تأكيداً لقوله إنه كان في مكالمة مع المشتري في لندن «من التاسعة وثمانٍ وخمسين دقيقة حتى العاشرة والربع تقريباً».</p>
        <p style="font-size:14px;line-height:1.85">المدد مكتوبة بالدقائق والثواني.</p>
      </div>
    </div>
    ${foot(11, 1)}
  </div>`, 'kraftbg');
}

export function receipt() {
  const R = S.RECEIPT;
  return page(`<div class="pad kraftbg">
    <style>
      .rcpt{width:80mm;background:#fbfbf7;padding:6mm 5mm 9mm;font-family:Plex;font-size:12.5px;box-shadow:0 8px 20px rgba(0,0,0,.2);
        -webkit-mask: conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/10px 100%;}
      .rcpt .dash{border-top:1.5px dashed #888;margin:6px 0}
      .rcpt table{width:100%;border-collapse:collapse}.rcpt td{padding:2px 0}.rcpt td.c{text-align:center;width:14%}.rcpt td.n{text-align:left;font-family:'Courier Prime';width:26%}
      .rcpt .kv{display:flex;justify-content:space-between;font-size:11.5px}.rcpt .kv b{font-family:'Courier Prime';direction:ltr}
    </style>
    ${head('إيصال مقهى', 'ف/٠١')}
    <div style="display:flex;gap:10mm;align-items:flex-start;margin-top:6mm">
      <div class="rcpt" style="transform:rotate(-2deg)">
        <div class="center" style="font-weight:700;font-size:20px">${R.shop}</div>
        <div class="center" style="font-size:11px">${R.branch}</div>
        <div class="dash"></div>
        <div class="kv"><span>رقم الإيصال</span><b>${digits(R.no)}</b></div><div class="kv"><span>${R.table}</span></div>
        <div class="kv"><span>فتح الطلب</span><b>${R.open}</b></div><div class="kv"><span>إغلاق الحساب</span><b>${R.close}</b></div>
        <div class="dash"></div>
        <table>${R.items.map((it) => `<tr><td>${it[0]}</td><td class="c">${it[1]}</td><td class="n">${it[2]}</td></tr>`).join('')}</table>
        <div class="dash"></div>
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px"><span>الإجمالي</span><span class="mono">${R.total} KD</span></div>
        <div style="font-size:11px;margin-top:3px">الدفع: ${R.pay}</div>
        <div class="dash"></div>
        <div class="center">${barcode(digits(R.no), 150, 28)}</div>
      </div>
      <div style="flex:1;background:#fff;padding:6mm 7mm;box-shadow:0 6px 18px rgba(0,0,0,.18);transform:rotate(1deg);margin-top:10mm">
        <div class="marker-note" style="font-size:18px">${R.note}</div>
        <p style="font-size:14px;line-height:1.85;margin-top:6px">أكد العامل في المقهى أن الرجلين تجادلا بصوت مرتفع قرابة الخامسة والنصف، ثم هدآ. وغادر الضحية أولاً.</p>
      </div>
    </div>
    ${foot(12, 1)}
  </div>`, 'kraftbg');
}

export function inventory() {
  const I = S.INVENTORY;
  return page(`<div class="pad">
    ${head(I.title, 'ج/٠١')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin-bottom:3mm">أعدّته هيا علي، ووُجد في درج مكتب الضحية. تاريخ آخر تعديل: الأربعاء ١٤/٠١/٢٠٢٦.</div>
    <table style="width:100%;border-collapse:collapse;font-family:Plex;font-size:13px">
      <tr style="background:#14213d;color:#fff"><th style="padding:6px;width:14%">الرقم</th><th style="text-align:right;padding:6px">العنوان</th><th style="width:16%">التاريخ</th><th style="width:16%">الحالة</th></tr>
      ${I.rows.map(([n, t, d, st], i) => `<tr style="background:${i % 2 ? '#f3f1ea' : '#fff'}"><td class="center" style="padding:6px">${n}</td><td style="padding:6px">${t}</td><td class="center">${d}</td><td class="center" style="color:${st === 'موجود' ? '#1f7a3a' : '#b3261e'};font-weight:700">${st}</td></tr>`).join('')}
    </table>
    <div class="hand" style="font-size:22px;margin-top:8mm;transform:rotate(-1.5deg);color:#1d3c8a;line-height:1.6">${I.note.replace(/^ملاحظة بخط الضحية على الهامش: /, '').replace(/[«»]/g, '')}</div>
    <div class="muted" style="font-family:Plex;font-size:11px;margin-top:2mm">* الملاحظة بخط الضحية على هامش الكشف.</div>
    ${foot(13, 1)}
  </div>`);
}

// ---------- envelope 2 ----------
export function lab() {
  const L = S.LAB;
  return page(`<div class="pad">
    ${head('تقرير المختبر الجنائي', 'م.ج/٢٠٢٦/٠٠٣٨', '<br>تاريخ التقرير: <b>17/01/2026</b>')}
    <div style="background:#14213d;color:#fff;padding:2.5mm 5mm;font-family:Plex;font-size:13px;line-height:1.7;margin-bottom:2mm"><b style="color:#f2c200">رد المختبر:</b> ${L.intro}</div>
    <div class="sec">النتائج</div>
    <table class="fields" style="font-size:13.5px">${L.items.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sig"><div>رئيس المختبر الجنائي<span class="hand">المختبر</span></div><div>${stamp('المختبر الجنائي', { size: 15, rot: 6, color: '#14213d' })}</div></div>
    ${foot(14, 2)}
  </div>`);
}

export function forensic() {
  const F = S.FORENSIC;
  return page(`<div class="pad">
    ${head('تقرير الطب الشرعي', F.no, '<br>تاريخ التقرير: <b>17/01/2026</b>')}
    <div class="abs" style="top:52mm;left:18mm">${stamp('عاجل', { size: 24, rot: 10 })}</div>
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">المتوفى</td><td>ناصر راكان — ٦٣ عاماً — ذكر</td></tr>
      <tr><td class="k">سبب الوفاة</td><td><b>${F.cause}</b></td></tr>
    </table>
    <div class="sec">النتائج</div>
    <table class="fields">${F.findings.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="display:flex;gap:8mm;align-items:center;margin:2mm 0 4mm;justify-content:center">
      <svg viewBox="0 0 220 220" style="height:56mm"><g fill="none" stroke="#14213d" stroke-width="2.4"><ellipse cx="110" cy="110" rx="80" ry="95"/><path d="M60 190 Q110 215 160 190"/></g>
        <rect x="92" y="150" width="36" height="16" fill="#b3261e" opacity=".75"/><text x="110" y="185" text-anchor="middle" font-family="Plex" font-size="11" fill="#b3261e">الإصابة ١ (٤ سم)</text>
        <circle cx="38" cy="110" r="7" fill="#7b3f8c" opacity=".7"/><text x="62" y="96" font-family="Plex" font-size="11" fill="#7b3f8c">الإصابة ٢</text>
        <text x="110" y="20" text-anchor="middle" font-family="Plex" font-size="11" fill="#555">الرأس — منظر علوي خلفي</text></svg>
      <svg viewBox="0 0 160 160" style="height:44mm"><rect x="20" y="110" width="120" height="30" fill="#c9952f" stroke="#5a3d10" stroke-width="3"/><rect x="58" y="110" width="44" height="30" fill="none" stroke="#b3261e" stroke-width="3" stroke-dasharray="4 3"/><text x="80" y="160" text-anchor="middle" font-family="Plex" font-size="11" fill="#b3261e">حافة القاعدة ≈ ٤ سم</text><path d="M30 110 L30 50 Q60 20 100 30 L130 110Z" fill="#d9a63a" stroke="#5a3d10" stroke-width="3"/></svg>
    </div>
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85"><b class="red" style="font-family:Plex">الخلاصة:</b> ${F.conclusion}</div>
    <div class="sig"><div>الطبيب الشرعي<span class="hand">الطب الشرعي</span></div><div>${stamp('الطب الشرعي', { size: 15, rot: -5, color: '#14213d', sub: 'نسخة المباحث' })}</div></div>
    ${foot(15, 2)}
  </div>`);
}

export function expert() {
  const E = S.EXPERT;
  return page(`<div class="pad" style="background:#fbfaf5">
    ${head('تقرير خبير المخطوطات', E.no, '<br>تاريخ التقرير: <b>18/01/2026</b>')}
    <table class="fields" style="margin-top:3mm">
      <tr><td class="k">المادة</td><td>${S.MANUSCRIPT.name} — ${S.MANUSCRIPT.claim}</td></tr>
      <tr><td class="k">القيمة التقديرية في الكتالوج</td><td>${S.MANUSCRIPT.estimate}</td></tr>
      <tr><td class="k">الخبير</td><td>${E.by}</td></tr>
    </table>
    <div class="sec">نتائج الفحص</div>
    <table class="fields">${E.findings.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85;margin-top:3mm"><b class="red" style="font-family:Plex">الخلاصة:</b> ${E.conclusion}</div>
    <p class="muted" style="font-size:12px;margin-top:3mm">* ${E.note}</p>
    <div class="abs" style="bottom:34mm;left:18mm">${stamp('مزوّرة', { size: 30, rot: -14 })}</div>
    ${foot(16, 2)}
  </div>`, '');
}

export function contract() {
  const C = S.CONTRACT;
  return page(`<div class="pad">
    ${head('عقد المزاد ووثيقة التأمين', 'ع/٠١', '<br>ضُبطا في مكتب دار المزادات')}
    <div class="sec">${C.title}</div>
    <div style="font-family:Plex;font-size:12.5px;margin-bottom:2mm">${C.parties}</div>
    <table class="fields">${C.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="display:flex;justify-content:space-between;font-family:Plex;font-size:12px;margin:2mm 0 4mm"><span>عن الدار: وليد عبدالله <span class="hand" style="font-size:20px">وليد</span></span><span>التاريخ: ٠١/١٢/٢٠٢٥</span></div>
    <div class="sec">وثيقة التأمين — مقتطف</div>
    <table class="fields">${C.insurance.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="marker-note" style="font-size:19px;transform:rotate(-1.5deg);margin-top:4mm">سرقة = تعويض … تزوير = لا شيء؟</div>
    ${foot(17, 2)}
  </div>`);
}

export function samiChat() {
  return page(`<div class="pad">${PHONE_CSS}
    ${head('رسائل مستعادة من هاتف سامي محمد', 'هـ/٠٣')}
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-bottom:4mm">حذف سامي المحادثة ليلة الحادث، واستعادها المختبر الرقمي من نسخة الهاتف الاحتياطية.</div>
    <div style="display:flex;gap:8mm;align-items:flex-start">
      <div style="width:100mm">${phone(S.SAMI_CHAT, '23:02')}</div>
      <div style="flex:1;background:#fff7e0;border:1px solid #e3c766;padding:6mm;font-size:14px;line-height:1.85">
        <b style="font-family:Plex">ملاحظة المحقق:</b> قال سامي في إفادته إنه لم يرَ المخطوطة قبل تلك الليلة، وإنه لا يعرف وليد إلا معرفة عابرة. أُعيد استجوابه بعد استعادة الرسائل، فاعترف بأنه «أنجز عملاً» لوليد، وأنكر أي صلة بالوفاة.
      </div>
    </div>
    ${foot(18, 2)}
  </div>`);
}

export function garden() {
  const G = S.GARDEN;
  return page(`<div class="pad">${PHONE_CSS}
    ${head('كاميرا الحديقة الخلفية وهاتف محمد ناصر', 'ك/٠١')}
    <div style="background:#0f1720;color:#d7e3ea;padding:5mm 6mm;border-radius:4px;font-family:Plex">
      <div style="color:#7fd1a8;font-family:'Courier Prime';direction:ltr;text-align:left;margin-bottom:2mm">${G.cam} — 15/01/2026</div>
      <table style="width:100%;border-collapse:collapse;font-size:13.5px">${G.rows.map(([t, e]) => `<tr style="border-top:1px solid #23313d"><td style="padding:6px;width:30%;font-family:'Courier Prime';color:#f2c200;direction:ltr;text-align:right">${t}</td><td>${e}</td></tr>`).join('')}</table>
    </div>
    <p style="font-size:14px;margin-top:3mm">${G.id}</p>
    <div class="sec">هاتف محمد ناصر — رسائل رقم غير محفوظ</div>
    <div style="width:100mm">${phone({ with: '+965 9•••  ••40', sub: 'رقم غير محفوظ — الخميس ١٥ يناير', msgs: G.lender }, '22:14')}</div>
    ${note('<b>ملاحظة المحقق:</b> اعترف محمد بعد مواجهته بالتسجيل بأنه كذب في إفادته، وأنه مدين لأحد المقرضين بأربعين ألف دينار، وخشي أن يُتّهم إن عرفنا بديونه.')}
    ${foot(19, 2)}
  </div>`);
}

// ---------- hint cards ----------
export function hints() {
  const card = (h, i) => `<div style="height:84mm;border:.3mm solid #999;display:flex;flex-direction:column">
    <div style="height:42mm;background:#14213d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm;font-family:Plex">
      ${seal(30, '#f2c200')}<b style="font-size:24px">تلميح ${ar(i + 1)}</b><span style="font-size:11px;opacity:.85">لا تفتحوه إلا إذا تعثرتم</span></div>
    <div style="height:42mm;border-top:.4mm dashed #999;padding:4mm 5mm;font-size:12.5px;line-height:1.7;display:flex;align-items:center">${h}</div>
  </div>`;
  return page(`<div class="pad" style="padding-top:12mm">
    <div style="display:flex;justify-content:space-between;font-family:Plex;font-size:11px;color:var(--muted);margin-bottom:3mm"><span>بطاقات التلميح — قصّوا على الخط، واطووا على الخط المتقطع بحيث يبقى الرقم ظاهراً.</span><span>${CASE.code}</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm">${S.HINTS.map(card).join('')}</div>
  </div>`);
}

// ---------- envelope 3 ----------
export function solution() {
  const X = S.SOLUTION;
  return page(`<div class="pad">
    ${head('الحل — تقرير إغلاق القضية', 'ح/١٠٨')}
    <div class="abs" style="top:50mm;left:16mm">${stamp('مُغلقة', { size: 28, rot: -12, color: '#1f7a3a' })}</div>
    <div style="display:flex;gap:7mm;align-items:center;margin:3mm 0">
      <div style="width:36mm">${portrait('waleed', 36)}</div>
      <div><div style="font-family:Plex;color:var(--red);font-weight:700">الجاني</div><div style="font-family:Plex;font-weight:700;font-size:24px;color:var(--navy)">${X.verdict}</div>
      <div style="font-size:14px;margin-top:4px;line-height:1.75"><b>الدافع:</b> ${X.motive}<br><b>الطريقة:</b> ${X.method}</div></div>
    </div>
    <div class="sec">ماذا حدث</div>
    <ol style="margin:0;padding-right:20px">${X.story.map((s) => `<li style="line-height:1.75;font-size:13px;margin-bottom:2px">${s}</li>`).join('')}</ol>
    ${foot(20, 3)}
  </div>`) + page(`<div class="pad">
    ${head('الحل — الخط الزمني ولماذا ليس الآخرون', 'ح/١٠٨')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">
      <div style="position:relative;margin:2mm 6mm 0 0;border-right:3px solid var(--navy);padding-right:6mm">
        ${X.timeline.map(([t, e]) => { const r = /وليد/.test(e); return `<div style="position:relative;margin-bottom:1.6mm"><span style="position:absolute;right:-8.4mm;top:4px;width:11px;height:11px;border-radius:50%;background:${r ? 'var(--red)' : 'var(--navy)'}"></span><b class="mono" style="display:inline-block;width:46px;color:${r ? 'var(--red)' : 'var(--navy)'};font-size:13px">${digits(t)}</b><span style="font-size:12.5px">${e}</span></div>`; }).join('')}
      </div>
      <div>
        <div class="sec" style="margin-top:0">الأدلة الحاسمة</div>
        <ul class="pts" style="font-size:12.5px">${X.keys.map((k) => `<li>${k}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="sec">لماذا ليس الآخرون</div>
    <table class="fields">${X.cleared.map(([k, v]) => `<tr><td class="k">${k}</td><td style="font-size:12px;line-height:1.6">${v}</td></tr>`).join('')}</table>
    <div class="center" style="margin-top:3mm;font-family:Plex;font-size:17px;color:var(--navy)">شكراً لكم أيها المحققون. القضية القادمة بانتظاركم…</div>
    ${foot(20, 3)}
  </div>`);
}
