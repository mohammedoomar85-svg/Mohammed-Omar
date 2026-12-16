// HTML for every printed page of case 519. Each function returns one or more A4 <section class="page">.
// Same look as cases 107/108 (lib/style.css); all text in Fusha.
import * as S from './story.mjs';
import { qrSvg } from '../case2/pages.mjs';
import { ar, seal, stamp, fingerprint, barcode, silhouette, slot } from '../lib/art.mjs';
import { woodsMap, sceneStub } from './art.mjs';
export { qrSvg };
export const VIDEO_URL = 'https://tahqeeq.fizwalaab.com/v/519/';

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

function portrait(key, mm = 46) {
  const p = PEOPLE[key], f = Math.max(7.5, Math.min(14, mm * 0.3));
  return `<div class="mug" style="padding-bottom:${(f * 2.9).toFixed(1)}px">${slot(p.photo, silhouette(p.sex))}<div class="plate" style="white-space:normal;line-height:1.3;bottom:${(f * 0.45).toFixed(1)}px">` +
    `<div dir="ltr" style="font-size:${(f * 0.78).toFixed(1)}px;color:#777;letter-spacing:1px">CID-${CASE.id}</div>` +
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
    ${lab(1, 'ملف القضية', 'البلاغ · الأشخاص · الإفادات · رسالة الفدية · الخريطة · التفتيش · الصور', 'ابدأوا من هنا')}
    ${lab(2, 'نتائج المختبر', 'المختبر · الطب الشرعي · آثار الأقدام · سجلات · إفادات ثانية', 'لا تفتحوه حتى تتفقوا: أي دليل سترسلونه إلى المختبر؟')}
    ${lab(3, 'الحل', 'الحقيقة الكاملة والخط الزمني', 'لا تفتحوه حتى تتفقوا على الاتهام: مَن؟ كيف؟ لماذا؟')}
    <div class="center muted" style="font-family:Plex;font-size:10px">اطبع على ورق ملصقات A4 وقصّ على الخطوط. يُلصق على ظرف بحجم C4.</div>
  </div>`);
}

export function videoQr() {
  return page(`<div class="pad" style="display:flex;flex-direction:column;align-items:center;text-align:center">
    <div style="margin-top:10mm">${seal(70)}</div>
    <div style="font-family:Plex;font-size:38px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <div style="font-family:Plex;font-size:22px;color:var(--navy);margin-top:8mm">القضية ${CASE.no}: «${CASE.title}»</div>
    <div style="font-family:Plex;font-weight:700;font-size:40px;color:var(--red);margin-top:10mm">ابدأوا من هنا ▶</div>
    <div style="font-size:19px;line-height:1.9;margin:4mm 14mm 0">امسحوا الرمز بكاميرا الهاتف لمشاهدة <b>فيديو افتتاح القضية</b>.<br>شاهدوه معاً قبل أن تفتحوا الظرف ١، ويمكنكم عرضه على التلفزيون.</div>
    <div style="margin-top:10mm;padding:6mm;border:2px dashed var(--navy);background:#fff">${qrSvg(VIDEO_URL, 300)}</div>
    <div class="mono" style="font-size:15px;color:#556;direction:ltr;margin-top:5mm">tahqeeq.fizwalaab.com/v/${CASE.id}</div>
    <div class="docfoot" style="width:100%"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية.</span><span>فيديو الافتتاح</span></div>
  </div>`);
}

export function rules() {
  const steps = [
    ['افتحوا الظرف ١', 'اقرأوا رسالة المقدّم، ثم البلاغ وملفات الأشخاص. وزّعوا الأوراق والصور على الطاولة.'],
    ['حققوا', 'اقرأوا الإفادات الخمس، وقارنوها برسالة الفدية والخريطة ومحاضر التفتيش والإيصالات. ارسموا خطاً زمنياً. انتبهوا: من يكذب ليس بالضرورة الفاعل، وليس كل شاهد بريئاً.'],
    ['المختبر', 'يحق لكم إرسال دليل واحد فقط إلى المختبر: رسالة الفدية، أو تربة إطارات شاحنة دانيال، أو هاتف دانيال، أو الحبل في الكوخ. اتفقوا عليه وأعلنوه، ثم افتحوا الظرف ٢. أول ورقة فيه تخبركم إن كان اختياركم صحيحاً.'],
    ['الاتهام', 'بعد قراءة الظرف ٢ اتفقوا على اتهامكم وأعلنوه: مَن المسؤول عن موت إيثان ميلر؟ وكيف؟ ولماذا؟ يجب أن تصيبوا في الثلاثة.'],
    ['الحل', 'افتحوا الظرف ٣ لتعرفوا إن كان اتهامكم صحيحاً: فيه القصة كاملة والخط الزمني.'],
  ];
  return page(`<div class="pad">
    <div class="center" style="margin-top:4mm">${seal(84)}</div>
    <div class="center" style="font-family:Plex;font-size:42px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="center mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <h1 class="doc-title" style="margin-top:6mm">طريقة اللعب</h1>
    <div class="doc-sub">القضية ${CASE.no}: «${CASE.title}» · ${CASE.players} · ${CASE.time} · العمر ${CASE.age}</div>
    <p style="text-align:center;font-size:15px;margin:0 8mm 6mm">أنتم فريق من المحققين. بين أيديكم ملف كامل، ولن يعطيكم أحد الجواب. في هذه القضية تختبئ الحقيقة في التفاصيل الصغيرة: مكان، أو مقاس، أو اسم مستعار.</p>
    <div style="display:grid;gap:4mm">
      ${steps.map(([t, d], i) => `<div style="display:flex;gap:12px;align-items:flex-start;background:#f3f1ea;border-right:5px solid var(--navy);padding:10px 14px">
        <div style="font-family:Plex;font-weight:700;font-size:30px;color:var(--red);line-height:1;width:30px;text-align:center">${ar(i + 1)}</div>
        <div><div style="font-family:Plex;font-weight:700;font-size:16px;color:var(--navy)">${t}</div><div style="font-size:14px;line-height:1.75">${d}</div></div></div>`).join('')}
    </div>
    <div style="margin-top:6mm">
      <div class="sec">نصائح المحقق</div>
      <ul class="pts">
        <li>اقرأوا كل سطر، حتى البيانات الرسمية الجافة.</li>
        <li>كل دليل موجود لسبب، لكن ليس كل دليل يشير إلى القاتل.</li>
        <li>لا تفتحوا أي ظرف قبل وقته، فمتعة اللعبة في الاكتشاف.</li>
      </ul>
    </div>
    <div class="docfoot"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية.</span><span>محتويات الملف: ٣ ظروف + ١٠ صور</span></div>
  </div>`);
}

function personCard(key, small = false) {
  const p = PEOPLE[key], z = small ? 0.88 : 1;
  return `<div style="display:flex;gap:${small ? 2.5 : 4}mm;align-items:flex-start;border:1px solid #c8c2b4;background:#fff;padding:2mm ${small ? 2.5 : 4}mm;position:relative;zoom:${z}">
    <div style="width:${small ? 19 : 21}mm;flex:none">${portrait(key, small ? 19 : 21)}</div>
    <div style="flex:1">
      <div style="font-family:Plex;font-size:12px;color:var(--red);font-weight:700">${p.role}</div>
      <div style="font-family:Plex;font-weight:700;font-size:19px;color:var(--navy);line-height:1.2">${p.name}</div>
      ${small ? `<div style="font-size:11.5px;color:#444;margin:1px 0 2px">${ar(p.age)} عاماً — ${p.job}</div>` : `<table class="fields" style="margin:2px 0;font-size:12px"><tr><td class="k">العمر</td><td>${ar(p.age)} عاماً</td></tr><tr><td class="k">العمل</td><td>${p.job}</td></tr></table>`}
      <ul class="pts" style="font-size:12px;line-height:${small ? 1.4 : 1.5};margin:0">${p.lines.map((l) => `<li>${l}</li>`).join('')}</ul>
    </div>
    ${key === 'ethan' ? `<div class="abs" style="top:6mm;left:6mm">${stamp('وفاة', { size: 20, rot: -10 })}</div>` : ''}
  </div>`;
}

const stPage = (key, st, ref, n, env, title = 'محضر إفادة') => {
  const p = PEOPLE[key];
  return page(`<div class="pad">
    ${head(title, ref)}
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
    ${foot(n, env)}
  </div>`);
};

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
  const body = v ? `<span class="voice"><span class="pl"></span><span class="wv"></span><small>${v[1]} 🎤</small></span>` : `<span${/[ء-ي]/.test(m) ? '' : ' dir="ltr" style="text-align:left"'}>${m}</span>`;
  return `<div class="bub ${d}">${body}<i>${digits(t)}${d === 'out' ? ' ✓✓' : ''}</i></div>`;
};
const phone = (c, clock = '22:58') => `
  <div class="phone">
    <div class="ph-bar"><span class="mono">${clock}</span><span>●●● 5G ▮</span></div>
    <div class="ph-head"><span class="ph-back">‹</span><span class="ph-av">${c.with.trim()[0]}</span><div><b>${c.with}</b><small>${c.sub}</small></div></div>
    <div class="ph-body">${c.msgs.map(bubble).join('')}</div>
  </div>`;




// ---------- envelope 1 ----------
export function letter() {
  return page(`<div class="pad">
    ${head('', 'L-001')}
    <div class="abs" style="top:46mm;left:16mm">${stamp('سري', { size: 30, rot: -12 })}</div>
    <div class="abs" style="bottom:30mm;left:-10mm">${fingerprint(220, '#14213d', 0.06)}</div>
    <div style="margin-top:6mm;font-family:Plex;font-size:13px;color:var(--muted)">التاريخ: الاثنين ٢٠ أكتوبر ٢٠٢٥</div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-bottom:5mm">الموضوع: <b style="color:var(--navy)">مراجعة الملف ${CASE.code} — «${CASE.title}»</b></div>
    <div style="line-height:1.95">${S.LETTER.map((p, i) => `<p style="font-size:14.5px;${i === 0 ? 'font-weight:700' : ''}">${p}</p>`).join('')}</div>
    <div><div class="hand" style="font-size:30px">Laura Bennett</div><div style="font-family:Plex;font-size:13px">${CASE.chief}<br><span class="muted">${CASE.unit}</span></div></div>
    <div style="margin-top:4mm;border:1.5px solid var(--navy);background:#fff">
      <div class="sec" style="margin:0;display:block">محتويات الظرف ١</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10mm;padding:8px 12px;font-family:Plex;font-size:12px">
        ${['① رسالة المحققة', '② محضر البلاغ والعثور', '③ ملفات الأشخاص + ٦ صور', '④ محاضر الإفادات (٥)', '⑤ رسالة الفدية', '⑥ خريطة التفتيش', '⑦ محضر تفتيش بيت كارتر', '⑧ محتويات محفظة دانيال', '⑨ رسائل هاتف دانيال', '⑩ صور المكان (٤)'].map((t) => `<div>☐ ${t}</div>`).join('')}
      </div>
    </div>
    ${foot(1, 1)}
  </div>`);
}

export function report() {
  const R = S.REPORT;
  return page(`<div class="pad">
    ${head('محضر بلاغ اختفاء وعثور', 'R-2025-4471')}
    <div class="abs" style="top:58mm;left:20mm">${stamp('قيد التحقيق', { size: 22, rot: 9, color: '#14213d' })}</div>
    <table class="fields" style="margin-top:3mm">
      <tr><td class="k">وقت البلاغ</td><td>${R.at}</td></tr>
      <tr><td class="k">المُبلّغة</td><td>${R.by}</td></tr>
      <tr><td class="k">وصول الدورية</td><td>${R.arrive}</td></tr>
      <tr><td class="k">المكان</td><td>${CASE.place}</td></tr>
    </table>
    <div class="sec">ملخص</div>
    <p style="font-size:13.5px">${R.summary}</p>
    <div class="sec">أوصاف الطفل عند الاختفاء</div>
    <table class="fields">${R.missing.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sec">معاينة مكان العثور — الأحد ١٩/١٠</div>
    <ul class="pts" style="font-size:13px">${R.scene.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="sec">رأي الطبيب</div>
    <p style="font-size:13.5px">${R.doctor}</p>
    ${note(`<b class="red" style="font-family:Plex">ملاحظة المحقق المناوب:</b> ${R.note}`)}
    ${foot(2, 1)}
  </div>`);
}

export function people() {
  const all = Object.keys(PEOPLE);
  return page(`<div class="pad">
    ${head('ملفات الأشخاص', 'P-001')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm">${all.map((k) => personCard(k, true)).join('')}</div>
    ${foot(3, 1)}
  </div>`);
}

// Two statements per page (shorter print file).
const stBlock = (key, st) => {
  const p = PEOPLE[key];
  return `<div style="border:1px solid #c8c2b4;background:#fff;padding:2.5mm 4mm;margin-top:3mm">
    <div style="display:flex;gap:4mm;align-items:center;margin-bottom:1mm">
      <div style="width:19mm;flex:none">${portrait(key, 19)}</div>
      <div><div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:16px">${p.name} <span style="color:var(--red);font-size:12px">— ${p.role}</span></div>
      <div class="muted" style="font-size:11.5px">${st.when} — ${st.where}</div></div>
    </div>
    <div class="qa" style="font-size:12.5px;line-height:1.6">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
  </div>`;
};
const stPairs = (entries, title, ref, n, env) => {
  const out = [];
  for (let i = 0; i < entries.length; i += 2) {
    const pair = entries.slice(i, i + 2), k = i / 2 + 1, tot = Math.ceil(entries.length / 2);
    out.push(page(`<div class="pad">
    ${head(tot > 1 ? `${title} (${ar(k)}/${ar(tot)})` : title, ref + ar(k))}
    ${pair.map(([key, st]) => stBlock(key, st)).join('')}
    ${foot(n, env)}
  </div>`));
  }
  return out.join('');
};

export function statements() {
  return stPairs(Object.entries(S.STATEMENTS), 'محاضر الإفادات', 'S-0', 4, 1);
}

export function ransom() {
  const fonts = ["'Courier Prime'", 'Georgia', 'Impact', 'Arial Black', 'Times New Roman', 'Verdana'];
  const bgs = ['#fff', '#f2e6c8', '#ffeb3b', '#e8f1ff', '#fff', '#ffd9d9', '#e9e9e9'];
  let k = 0;
  const letters = (line) => [...line].map((c) => {
    if (c === ' ') return '<span style="display:inline-block;width:14px"></span>';
    k++;
    const f = fonts[k * 7 % fonts.length], b = bgs[k * 5 % bgs.length], rot = ((k * 37) % 13) - 6, sz = 22 + (k * 11) % 12;
    const col = k % 9 === 0 ? '#b3261e' : k % 7 === 0 ? '#1d3c8a' : '#111';
    return `<span style="display:inline-block;font-family:${f};font-weight:700;font-size:${sz}px;color:${col};background:${b};padding:1px 4px;margin:2px 1px;transform:rotate(${rot}deg);box-shadow:0 1px 2px rgba(0,0,0,.3)">${c}</span>`;
  }).join('');
  return page(`<div class="pad kraftbg">
    ${head('رسالة الفدية', 'E-07')}
    <div style="background:#fbfbf7;border:1px solid #ccc;box-shadow:0 10px 24px rgba(0,0,0,.25);padding:12mm 8mm;margin:4mm 6mm;transform:rotate(-1deg);direction:ltr;text-align:center;line-height:1.6">
      ${S.RANSOM.map((l) => `<div>${letters(l)}</div>`).join('')}
    </div>
    <table class="fields" style="margin-top:4mm;font-size:13px">
      <tr><td class="k">الورق</td><td>ورقة طابعة بيضاء عادية، مطوية مرتين.</td></tr>
      <tr><td class="k">وُجدت</td><td>في صندوق بريد عائلة ميلر — السبت ١٩:١٠ (سارة ميلر).</td></tr>
      <tr><td class="k">الترجمة</td><td>«إيثان عندنا. عشرون ألف دولار. ضعوها تحت البلوطة الكبيرة عند الجدول. لا شرطة.»</td></tr>
    </table>
    ${foot(5, 1)}
  </div>`, 'kraftbg');
}

export function searchMap() {
  return page(`<div class="pad">
    ${head('خريطة منطقة البحث — ليلة السبت وصباح الأحد', 'M-01')}
    <div style="height:186mm;border:1px solid #9fb3d1;background:#f7f9fc;display:flex;justify-content:center">${woodsMap().replace('width="100%"', 'height="100%"')}</div>
    <div style="display:flex;gap:3mm 8mm;font-family:Plex;font-size:11.5px;margin-top:3mm;flex-wrap:wrap">
      <span>① موضع العثور على الطفل (صخور الجدول)</span><span>② موضع الدراجة</span><span>③ آثار الأقدام في الطين</span>
      <span>فُتّشت الغابة كلها ليلاً (٢١:٠٠–٠٣:٠٠). الرسم ليس بمقياس دقيق.</span>
    </div>
    ${foot(6, 1)}
  </div>`);
}

export function search() {
  const X = S.SEARCH;
  return page(`<div class="pad">
    ${head('محضر تفتيش بيت عائلة كارتر', 'H-02')}
    <table class="fields" style="margin-top:4mm;font-size:13.5px">${X.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sec">مرفق: صورة الورقة المعلقة على باب الثلاجة</div>
    <div style="display:flex;justify-content:center;margin-top:3mm">
      <div style="width:110mm;background:#fff;border:1px solid #bbb;box-shadow:0 6px 16px rgba(0,0,0,.18);padding:6mm 8mm;direction:ltr;text-align:left;transform:rotate(1.2deg);font-family:Georgia,serif">
        <div style="font-weight:700;font-size:15px">Millbrook Middle School</div>
        <div style="font-size:12px;color:#555;margin-bottom:3mm">Grade 7 — School Supply List 2025/26</div>
        ${X.list.map((i) => `<div style="font-size:13.5px;border-bottom:1px dotted #ccc;padding:1.5mm 0">☐ ${i}</div>`).join('')}
        <div style="font-size:11px;color:#777;margin-top:3mm">Please label all items with your child's name.</div>
      </div>
    </div>
    <div style="margin-top:6mm">${note(`<b>ملاحظة:</b> ${X.note}`)}</div>
    ${foot(7, 1)}
  </div>`);
}

export function wallet() {
  return page(`<div class="pad kraftbg">
    ${head('محضر محتويات محفظة دانيال كارتر', 'H-03')}
    <p style="font-size:14px;margin-top:3mm">وُجدت المحفظة في غرفة دانيال كارتر أثناء التفتيش، ودُوّنت محتوياتها بحضوره. الإيصالات منسوخة كما هي.</p>
    <table class="fields" style="font-size:13.5px">${S.WALLET.map(([k, v]) => `<tr><td class="k">${k}</td><td>${/[ء-ي]/.test(v) ? v : `<span class="mono ltr" style="font-size:12.5px">${v}</span>`}</td></tr>`).join('')}</table>
    <div style="display:flex;gap:8mm;justify-content:center;margin-top:6mm;direction:ltr">
      ${[['GAS-N-GO #118', 'COLUMBUS, OH', '10/18/2025  4:58 PM', [['UNLEADED 13.2 GAL', '46.20']], '46.20'], ['KIDS STEP', 'Millbrook Plaza', '08/23/2025  11:12 AM', [['YTH SNEAKER WHT/ORG', ''], ['SIZE Y5 (22.2 cm)', '54.99']], '54.99']].map(([s, b, t, items, tot], i) => `
        <div style="width:62mm;background:#fbfbf7;padding:5mm 4mm 7mm;font-family:'Courier Prime';font-size:12px;box-shadow:0 8px 20px rgba(0,0,0,.2);transform:rotate(${i ? 2 : -2}deg)">
          <div style="text-align:center;font-weight:700;font-size:15px">${s}</div><div style="text-align:center">${b}</div><div style="text-align:center">${t}</div>
          <div style="border-top:1.5px dashed #888;margin:5px 0"></div>
          ${items.map(([a, c]) => `<div style="display:flex;justify-content:space-between"><span>${a}</span><span>${c}</span></div>`).join('')}
          <div style="border-top:1.5px dashed #888;margin:5px 0"></div>
          <div style="display:flex;justify-content:space-between;font-weight:700"><span>TOTAL</span><span>$${tot}</span></div>
        </div>`).join('')}
    </div>
    ${foot(8, 1)}
  </div>`, 'kraftbg');
}

export function texts() {
  return page(`<div class="pad">${PHONE_CSS}
    ${head('رسائل من هاتف دانيال كارتر', 'T-01')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin-bottom:4mm">فُتح الهاتف بإذن قضائي. الرسائل الأصلية بالإنجليزية، وتُرجمت للملف.</div>
    <div style="display:flex;gap:8mm;align-items:flex-start">
      <div style="width:100mm">${phone(S.TEXTS[0], '17:46')}</div>
      <div style="flex:1;background:#fff7e0;border:1px solid #e3c766;padding:6mm;font-size:14px;line-height:1.85">
        <b style="font-family:Plex">ملاحظة المحقق:</b> سجل الشركة يبين أن هاتف دانيال كان خارج الشبكة من ١٥:٣٠ إلى ١٧:٠٠ يوم السبت. وفي ١٥:١٢ وصلته رسالة مارك الأخيرة.
      </div>
    </div>
    ${foot(9, 1)}
  </div>`);
}

export function scenePhotos() {
  const pr = (key, label, sub, n, cap, rot) => `<div class="print" style="width:74%;margin:0 auto;transform:rotate(${rot}deg)"><div style="aspect-ratio:5/3;overflow:hidden">${slot(key, sceneStub(label, sub))}</div><div class="cap"><span>${cap}</span><b>#${n}</b></div><div class="tape" style="top:-10px;right:40%;transform:rotate(${-rot * 2}deg)"></div></div>`;
  return page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور المكان (١/٢)', 'F-01')}
    ${pr('c519-treehouse', 'الكوخ فوق البلوطة', 'السلّم من الألواح', 'IMG_7710', 'الكوخ فوق شجرة البلوط الكبيرة — الأحد ٠٩:١٠', -0.8)}
    ${pr('c519-creek', 'صخور الجدول', 'أسفل الكوخ', 'IMG_7716', '① صخور الجدول أسفل الكوخ', 1)}
    ${foot(10, 1)}
  </div>`, 'kraftbg') + page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور المكان (٢/٢)', 'F-02')}
    ${pr('c519-inside', 'داخل الكوخ', 'بطانية، عصير، حبل أزرق', 'IMG_7722', 'داخل الكوخ: البطانية، وعلبتا العصير، والحبل الأزرق', -1)}
    ${pr('c519-bike', 'الدراجة الخضراء', 'بين الأشجار', 'IMG_7730', '② دراجة إيثان بين الأشجار، على بعد ٤٠ متراً من الكوخ', 0.9)}
    ${foot(10, 1)}
  </div>`, 'kraftbg');
}

// ---------- envelope 2 ----------
export function lab() {
  const L = S.LAB;
  return page(`<div class="pad">
    ${head('تقرير المختبر الجنائي', 'LAB-25-0932', '<br>تاريخ التقرير: <b>10/21/2025</b>')}
    <div style="background:#14213d;color:#fff;padding:2.5mm 5mm;font-family:Plex;font-size:13px;line-height:1.7;margin-bottom:2mm"><b style="color:#f2c200">رد المختبر:</b> ${L.intro}</div>
    <div class="sec">النتائج</div>
    <table class="fields" style="font-size:13.5px">${L.items.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sig"><div>رئيس المختبر<span class="hand">Lab</span></div><div>${stamp('المختبر الجنائي', { size: 15, rot: 6, color: '#14213d' })}</div></div>
    ${foot(11, 2)}
  </div>`);
}

export function forensic() {
  const F = S.FORENSIC;
  return page(`<div class="pad">
    ${head('تقرير الطب الشرعي', F.no, '<br>تاريخ التقرير: <b>10/21/2025</b>')}
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">المتوفى</td><td>إيثان ميلر — ١٠ سنوات — ذكر</td></tr>
      <tr><td class="k">سبب الوفاة</td><td><b>${F.cause}</b></td></tr>
    </table>
    <div class="sec">النتائج</div>
    <table class="fields">${F.findings.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85;margin-top:4mm"><b class="red" style="font-family:Plex">الخلاصة:</b> ${F.conclusion}</div>
    <div class="sec">تقرير آثار الأقدام عند الجدول</div>
    <table class="fields">${S.PRINTS.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sig"><div>الطبيب الشرعي<span class="hand">Coroner</span></div><div>${stamp('مكتب الطب الشرعي', { size: 15, rot: -5, color: '#14213d' })}</div></div>
    ${foot(12, 2)}
  </div>`);
}

export function gameLog() {
  const G = S.GAMELOG;
  return page(`<div class="pad">
    ${head('سجل خادم لعبة إلكترونية', 'D-04')}
    <div style="background:#0f1720;color:#d7e3ea;font-family:'Courier Prime',monospace;padding:6mm 7mm;margin-top:4mm;border-radius:4px;direction:ltr;text-align:left">
      <div style="color:#7fd1a8;margin-bottom:3mm">${G.head.replace(/[ء-ي«»—]+/g, '').trim() || 'SESSION LOG'}</div>
      <div style="color:#9fb0ba;margin-bottom:3mm">ACCOUNT: <b style="color:#f2c200">${G.account}</b> · Sky Raiders Online</div>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <tr style="color:#9fb0ba"><td style="padding:4px">TIME</td><td>STATUS</td><td>DETAIL</td></tr>
        ${G.rows.map(([t, s, d]) => `<tr style="border-top:1px solid #23313d"><td style="padding:6px 4px;color:#f2c200">${t}</td><td style="color:${s === 'ONLINE' ? '#7fd1a8' : '#ff8a80'}">${s}</td><td>${d}</td></tr>`).join('')}
      </table>
    </div>
    <div style="margin-top:5mm">${note(`<b>ملاحظة المحقق:</b> ${G.note}`)}</div>
    ${foot(13, 2)}
  </div>`);
}

export function records() {
  const tbl = (rows, ltr) => `<table class="fields" style="font-size:13.5px">${rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${ltr ? `<span class="ltr">${v}</span>` : v}</td></tr>`).join('')}</table>`;
  return page(`<div class="pad">
    ${head('سجلات طلبتها المحققة', 'D-05')}
    <div class="sec">سجل الدخول — صالة «ريد ستار» للرهانات، كولومبس</div>
    ${tbl(S.BETTING.rows)}
    <div class="sec">${S.BASEBALL.title}</div>
    <div style="direction:ltr">${tbl(S.BASEBALL.rows, true)}</div>
    ${foot(14, 2)}
  </div>`);
}

export function secondStatements() {
  return stPairs(Object.entries(S.SECOND), 'محاضر إفادات ثانية', 'S-1', 15, 2);
}

// ---------- envelope 3 ----------
export function solution() {
  const X = S.SOLUTION;
  return page(`<div class="pad">
    ${head('الحل — تقرير إغلاق القضية', 'ح/' + CASE.no)}
    <div class="abs" style="top:50mm;left:16mm">${stamp('مُغلقة', { size: 28, rot: -12, color: '#1f7a3a' })}</div>
    <div style="display:flex;gap:7mm;align-items:center;margin:3mm 0">
      <div style="width:36mm">${portrait('liam', 36)}</div>
      <div><div style="font-family:Plex;color:var(--red);font-weight:700">المسؤول</div><div style="font-family:Plex;font-weight:700;font-size:24px;color:var(--navy)">${X.verdict}</div>
      <div style="font-size:13.5px;margin-top:4px;line-height:1.75"><b>الدافع:</b> ${X.motive}<br><b>الطريقة:</b> ${X.method}</div></div>
    </div>
    <div class="sec">ماذا حدث</div>
    <ol style="margin:0;padding-right:20px">${X.story.map((s) => `<li style="line-height:1.75;font-size:13px;margin-bottom:2px">${s}</li>`).join('')}</ol>
    ${foot(16, 3)}
  </div>`) + page(`<div class="pad">
    ${head('الحل — الخط الزمني ولماذا ليس الآخرون', 'ح/' + CASE.no)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">
      <div style="position:relative;margin:2mm 6mm 0 0;border-right:3px solid var(--navy);padding-right:6mm">
        ${X.timeline.map(([t, e]) => { const r = /ليام/.test(e); return `<div style="position:relative;margin-bottom:1.6mm"><span style="position:absolute;right:-8.4mm;top:4px;width:11px;height:11px;border-radius:50%;background:${r ? 'var(--red)' : 'var(--navy)'}"></span><b class="mono" style="display:inline-block;width:62px;color:${r ? 'var(--red)' : 'var(--navy)'};font-size:12.5px">${t}</b><span style="font-size:12px">${e}</span></div>`; }).join('')}
      </div>
      <div>
        <div class="sec" style="margin-top:0">الأدلة الحاسمة</div>
        <ul class="pts" style="font-size:12px">${X.keys.map((k) => `<li>${k}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="sec">لماذا ليس الآخرون</div>
    <table class="fields">${X.cleared.map(([k, v]) => `<tr><td class="k">${k}</td><td style="font-size:12px;line-height:1.6">${v}</td></tr>`).join('')}</table>
    <div class="center" style="margin-top:3mm;font-family:Plex;font-size:17px;color:var(--navy)">شكراً لكم أيها المحققون. القضية القادمة بانتظاركم…</div>
    ${foot(16, 3)}
  </div>`);
}
