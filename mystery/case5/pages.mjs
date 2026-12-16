// HTML for every printed page of case 744. Each function returns one or more A4 <section class="page">.
// Same look as the other cases (lib/style.css); all text in Fusha.
import * as S from './story.mjs';
import { qrSvg } from '../case2/pages.mjs';
import { ar, seal, stamp, fingerprint, silhouette, slot } from '../lib/art.mjs';
import { floorPlan744, studioFrame, sceneStub } from './art.mjs';
export { qrSvg };
export const VIDEO_URL = 'https://tahqeeq.fizwalaab.com/v/744/';

const { CASE, PEOPLE } = S;
const digits = (s) => String(s).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

// ---------- shared pieces ----------
const head = (title, ref, extra = '') => `
  <div class="lh">
    ${seal(70)}
    <div class="t"><b>${CASE.unit}</b><span>${CASE.unitEn} · جمهورية بنما</span></div>
    <div class="meta">رقم الملف: <b>${CASE.code}</b><br>المرجع: <b>${ref}</b>${extra}</div>
  </div>
  ${title ? `<h1 class="doc-title">${title}</h1>` : ''}`;
const foot = (n, env) => `
  <div class="docfoot"><span>${CASE.unit} — ${CASE.code}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية. أي تشابه مع الواقع محض صدفة.</span><span>الظرف ${ar(env)} · دليل ${ar(n)}</span></div>`;
const page = (body, cls = 'paper') => `<section class="page ${cls}">${body}</section>`;
const note = (html) => `<div style="background:#fff7e0;border:1px solid #e3c766;padding:10px 12px;font-size:14px;line-height:1.8">${html}</div>`;
const fields = (rows, fs = 13.5) => `<table class="fields" style="font-size:${fs}px">${rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>`;
const grid = (cols, rows, opt = {}) => `<table style="width:100%;border-collapse:collapse;font-size:${opt.fs || 13}px;${opt.ltr ? 'direction:ltr;text-align:left' : ''}">
  <tr>${cols.map((c) => `<th style="background:#14213d;color:#fff;font-family:Plex;font-weight:600;padding:5px 8px;text-align:${opt.ltr ? 'left' : 'right'}">${c}</th>`).join('')}</tr>
  ${rows.map((r, i) => `<tr style="background:${i % 2 ? '#f3f1ea' : '#fff'}">${r.map((c) => `<td style="padding:${opt.pad || 5}px 8px;border-bottom:1px solid #ddd">${c}</td>`).join('')}</tr>`).join('')}
</table>`;

function portrait(key, mm = 46) {
  const p = PEOPLE[key], f = Math.max(7.5, Math.min(14, mm * 0.3));
  return `<div class="mug" style="padding-bottom:${(f * 2.9).toFixed(1)}px">${slot(p.photo, silhouette(p.sex))}<div class="plate" style="white-space:normal;line-height:1.3;bottom:${(f * 0.45).toFixed(1)}px">` +
    `<div dir="ltr" style="font-size:${(f * 0.78).toFixed(1)}px;color:#777;letter-spacing:1px">CID-${CASE.id}</div>` +
    `<div style="font-family:Plex;font-size:${f.toFixed(1)}px;color:#111">${p.name}</div></div></div>`;
}

// ---------- start ----------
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
    ${lab(1, 'ملف القضية', 'البلاغ · الأشخاص · الإفادات · المخطط · السجلات · الهاتف · عذر البث · الصور', 'ابدأوا من هنا')}
    ${lab(2, 'نتائج المختبر', 'المختبر الرقمي · الطب الشرعي · سجل القناة · الطقس · اللوحات · قصاصة قديمة · إفادات ثانية', 'لا تفتحوه حتى تتفقوا على المشتبه بهم وعلى دليل المختبر')}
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
    ['افتحوا الظرف ١', 'اقرأوا رسالة النقيب، ثم البلاغ وملفات الأشخاص. وزّعوا الأوراق والصور على الطاولة.'],
    ['حققوا', 'اقرأوا الإفادات الست، وقارنوها بمخطط الطابق وسجل البطاقات وسجل الموقف وهاتف الضحية ومحفظته وعذر البث. ارسموا خطاً زمنياً دقيقاً بالدقيقة. انتبهوا: في هذه القضية يكذب الجميع تقريباً.'],
    ['اتفقوا على المشتبه بهم', 'قبل المختبر، اكتبوا أسماء من بقي في دائرة الشك، ولماذا.'],
    ['المختبر', 'يحق لكم إرسال دليل واحد فقط: تسجيل حلقة «حديث الليلة»، أو كأس الويسكي، أو الحاسوب ورسالة الوداع، أو علبة المنوّم. أعلنوه، ثم افتحوا الظرف ٢. أول ورقة فيه تخبركم إن كان اختياركم صحيحاً.'],
    ['الاتهام', 'اتفقوا على اتهامكم وأعلنوه: مَن قتل رافاييل مورينو؟ وكيف؟ ولماذا؟ يجب أن تصيبوا في الثلاثة.'],
    ['الحل', 'افتحوا الظرف ٣: فيه القصة كاملة والخط الزمني.'],
  ];
  return page(`<div class="pad">
    <div class="center" style="margin-top:2mm">${seal(80)}</div>
    <div class="center" style="font-family:Plex;font-size:40px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="center mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <h1 class="doc-title" style="margin-top:5mm">طريقة اللعب</h1>
    <div class="doc-sub">القضية ${CASE.no}: «${CASE.title}» · ${CASE.players} · ${CASE.time} · العمر ${CASE.age} · المستوى: صعبة</div>
    <p style="text-align:center;font-size:15px;margin:0 8mm 5mm">أنتم فريق من المحققين. هذه أصعب قضايانا: لن تجدوا الجواب في ورقة واحدة. الحقيقة مقسّمة على تفاصيل صغيرة: رقم، ولوحة، ويد، وجملة عابرة.</p>
    <div style="display:grid;gap:3mm">
      ${steps.map(([t, d], i) => `<div style="display:flex;gap:12px;align-items:flex-start;background:#f3f1ea;border-right:5px solid var(--navy);padding:8px 14px">
        <div style="font-family:Plex;font-weight:700;font-size:28px;color:var(--red);line-height:1;width:30px;text-align:center">${ar(i + 1)}</div>
        <div><div style="font-family:Plex;font-weight:700;font-size:16px;color:var(--navy)">${t}</div><div style="font-size:14px;line-height:1.7">${d}</div></div></div>`).join('')}
    </div>
    <div style="margin-top:5mm">
      <div class="sec">نصائح المحقق</div>
      <ul class="pts">
        <li>العذر القوي ليس دليل براءة. اسألوا: كيف نعرف أنه صحيح؟</li>
        <li>من يكذب ليس بالضرورة القاتل؛ قد يخفي سراً آخر.</li>
        <li>لا تفتحوا أي ظرف قبل وقته، فمتعة اللعبة في الاكتشاف.</li>
      </ul>
    </div>
    <div class="docfoot"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية.</span><span>محتويات الملف: ٣ ظروف + ١١ صورة</span></div>
  </div>`);
}

// ---------- envelope 1 ----------
export function letter() {
  return page(`<div class="pad">
    ${head('', 'L-001')}
    <div class="abs" style="top:46mm;left:16mm">${stamp('سري للغاية', { size: 26, rot: -12 })}</div>
    <div class="abs" style="bottom:30mm;left:-10mm">${fingerprint(220, '#14213d', 0.06)}</div>
    <div style="margin-top:5mm;font-family:Plex;font-size:13px;color:var(--muted)">التاريخ: السبت ٢ مايو ٢٠٢٦</div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-bottom:4mm">الموضوع: <b style="color:var(--navy)">مراجعة الملف ${CASE.code} — «${CASE.title}»</b></div>
    <div style="line-height:1.9">${S.LETTER.map((p, i) => `<p style="font-size:14px;${i === 0 ? 'font-weight:700' : ''}">${p}</p>`).join('')}</div>
    <div><div class="hand" style="font-size:30px">Andrés Ruiz</div><div style="font-family:Plex;font-size:13px">${CASE.chief}<br><span class="muted">${CASE.unit}</span></div></div>
    <div style="margin-top:3mm;border:1.5px solid var(--navy);background:#fff">
      <div class="sec" style="margin:0;display:block">محتويات الظرف ١</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10mm;padding:7px 12px;font-family:Plex;font-size:11.5px">
        ${['① رسالة النقيب', '② محضر البلاغ والمعاينة', '③ ملفات الأشخاص + ٧ صور', '④ محاضر الإفادات (٦)', '⑤ مخطط الطابق ٢٣', '⑥ سجل البطاقات وسجل الموقف', '⑦ هاتف الضحية', '⑧ الحاسوب والمحفظة', '⑨ جدول المرشح وكلمته', '⑩ عذر البث: «حديث الليلة»', '⑪ صور الجناح (٤)'].map((t) => `<div>☐ ${t}</div>`).join('')}
      </div>
    </div>
    ${foot(1, 1)}
  </div>`);
}

export function report() {
  const R = S.REPORT;
  return page(`<div class="pad">
    ${head('محضر بلاغ وفاة ومعاينة', 'R-2026-1093')}
    <div class="abs" style="top:58mm;left:20mm">${stamp('قيد التحقيق', { size: 22, rot: 9, color: '#14213d' })}</div>
    <table class="fields" style="margin-top:3mm">
      <tr><td class="k">وقت البلاغ</td><td>${R.at}</td></tr>
      <tr><td class="k">المُبلّغة</td><td>${R.by}</td></tr>
      <tr><td class="k">وصول الدورية</td><td>${R.arrive}</td></tr>
      <tr><td class="k">المكان</td><td>${CASE.place} — الجناح ٢٣٠١</td></tr>
      <tr><td class="k">المتوفى</td><td>رافاييل مورينو — ٥٨ عاماً — مرشح رئاسي</td></tr>
    </table>
    <div class="sec">ملخص</div>
    <p style="font-size:13.5px">${R.summary}</p>
    <div class="sec">المعاينة</div>
    <ul class="pts" style="font-size:13px">${R.scene.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="sec">رأي الطبيب المناوب</div>
    <p style="font-size:13.5px">${R.doctor}</p>
    ${note(`<b class="red" style="font-family:Plex">ملاحظة المحقق المناوب:</b> ${R.note}`)}
    ${foot(2, 1)}
  </div>`);
}

function personCard(key) {
  const p = PEOPLE[key];
  return `<div style="display:flex;gap:4mm;align-items:flex-start;border:1px solid #c8c2b4;background:#fff;padding:2.2mm 4mm;position:relative">
    <div style="width:24mm;flex:none">${portrait(key, 24)}</div>
    <div style="flex:1">
      <div style="font-family:Plex;font-size:12px;color:var(--red);font-weight:700">${p.role}</div>
      <div style="font-family:Plex;font-weight:700;font-size:19px;color:var(--navy);line-height:1.2">${p.name}</div>
      <table class="fields" style="margin:2px 0;font-size:12px"><tr><td class="k">العمر</td><td>${ar(p.age)} عاماً</td></tr><tr><td class="k">العمل</td><td>${p.job}</td></tr></table>
      <ul class="pts" style="font-size:12px;line-height:1.5;margin:0">${p.lines.map((l) => `<li>${l}</li>`).join('')}</ul>
    </div>
    ${key === 'rafael' ? `<div class="abs" style="top:6mm;left:6mm">${stamp('وفاة', { size: 20, rot: -10 })}</div>` : ''}
  </div>`;
}

export function people() {
  const sheet = (keys, i) => page(`<div class="pad">
    ${head(`ملفات الأشخاص (${ar(i)}/٢)`, 'P-00' + i)}
    <div style="display:grid;gap:3mm">${keys.map(personCard).join('')}</div>
    ${foot(3, 1)}
  </div>`);
  return sheet(['rafael', 'isabel', 'tomas', 'hector'], 1) + sheet(['mateo', 'clara', 'valeria'], 2);
}

const stPage = (key, st, ref, n, env, title = 'محضر إفادة') => {
  const p = PEOPLE[key];
  return page(`<div class="pad">
    ${head(title, ref)}
    <div style="display:flex;gap:7mm;align-items:center;margin:4mm 0 4mm">
      <div style="width:42mm;flex:none">${portrait(key, 42)}</div>
      <table class="fields" style="flex:1;margin:0;font-size:14px">
        <tr><td class="k">اسم المُفاد</td><td><b>${p.name}</b> — ${p.role}</td></tr>
        <tr><td class="k">الوقت والمكان</td><td>${st.when} — ${st.where}</td></tr>
        <tr><td class="k">المحقق</td><td>${CASE.investigator}</td></tr>
      </table>
    </div>
    <div class="qa">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
    ${st.extra ? `<div style="margin-top:3mm">${note(`<b style="font-family:Plex">مرفق — تحقّقنا من عذره:</b> ${st.extra}`)}</div>` : ''}
    <div class="sig"><div>توقيع المُفاد<span class="hand">${p.short}</span></div><div>توقيع المحقق<span class="hand">المحقق</span></div></div>
    ${foot(n, env)}
  </div>`);
};

export function statements() {
  return Object.entries(S.STATEMENTS).map(([key, st], i) => stPage(key, st, 'S-0' + (i + 1), 4, 1)).join('');
}

export function floorPlan() {
  return page(`<div class="pad">
    ${head('مخطط الطابق ٢٣ — فندق مارينا ديل سول', 'M-01')}
    <div style="border:1px solid #9fb3d1;background:#f7f9fc;margin-top:2mm">${floorPlan744()}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1mm 8mm;font-family:Plex;font-size:12px;margin-top:3mm">
      <span>① الكرسي حيث وُجد المتوفى</span><span>② المكتب والحاسوب</span>
      <span>③ حوض المطبخ والكأس الثانية</span><span>④ الحمّام: حقيبة أدوات الزينة</span>
      <span>⑤ الباب الداخلي بين ٢٣٠١ و٢٣٠٢ (غير مقفل)</span><span>درج الخدمة ينزل إلى الموقف مباشرة.</span>
    </div>
    ${foot(5, 1)}
  </div>`);
}

export function logs() {
  return page(`<div class="pad">
    ${head('سجل أقفال البطاقات وسجل بوابة الموقف', 'H-02')}
    <div class="sec">سجل أقفال البطاقات — الطابق ٢٣ — من مساء الخميس إلى صباح الجمعة</div>
    ${grid(['الوقت', 'الباب', 'البطاقة'], S.KEYCARDS.rows)}
    <div style="margin-top:2mm;font-size:12.5px;color:#555">${S.KEYCARDS.note}</div>
    <div class="sec">سجل بوابة الموقف السفلي — مساء الخميس</div>
    <div style="display:flex;gap:6mm;align-items:flex-start">
      <div style="flex:1">${grid(['اللوحة', 'دخول', 'خروج'], S.PARKING.map(([p, a, b]) => [`<span class="mono ltr">${p}</span>`, a, b]))}</div>
      <div style="width:62mm;font-size:12.5px;line-height:1.75">${note('الكاميرا عند البوابة تصوّر اللوحات فقط، ولا تُظهر السائقين بسبب انعكاس المطر على الزجاج. طُلب من إدارة المرور الاستعلام عن ملكية اللوحات.')}</div>
    </div>
    ${foot(6, 1)}
  </div>`);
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
</style>`;
const bubble = ([d, t, m]) => `<div class="bub ${d}"><span>${m}</span><i>${digits(t)}</i></div>`;
const phone = (c, clock) => `
  <div class="phone">
    <div class="ph-bar"><span class="mono">${clock}</span><span>●●● 5G ▮</span></div>
    <div class="ph-head"><span class="ph-back">‹</span><span class="ph-av">${c.with.trim()[0]}</span><div><b>${c.with}</b><small>${c.sub}</small></div></div>
    <div class="ph-body">${c.msgs.map(bubble).join('')}</div>
  </div>`;

export function phoneLog() {
  return page(`<div class="pad">${PHONE_CSS}
    ${head('هاتف رافاييل مورينو', 'T-01')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin-bottom:3mm">وُجد الهاتف على المكتب. فُتح بإذن قضائي. سجل المكالمات من مساء الخميس ٣٠/٤ حتى صباح الجمعة.</div>
    ${grid(['الوقت', 'النوع', 'الطرف الآخر', 'المدة'], S.CALLS.map(([a, b, c, d]) => [a, b, /\+/.test(c) ? `<span class="mono ltr">${c.replace(/ \(.+/, '')}</span> (غير محفوظ)` : c, d]))}
    <div style="display:flex;gap:7mm;margin-top:5mm;align-items:flex-start">
      <div style="flex:1">${phone(S.TEXTS[0], '07:40')}</div>
      <div style="flex:1">${phone(S.TEXTS[1], '07:40')}</div>
    </div>
    ${foot(7, 1)}
  </div>`);
}

export function suiteItems() {
  return page(`<div class="pad">
    ${head('الحاسوب ومحتويات المحفظة', 'H-03')}
    <div class="sec">صورة شاشة الحاسوب كما وُجدت صباح الجمعة</div>
    <div style="margin:2mm auto 0;width:150mm;background:#2b2f36;border-radius:10px;padding:5mm 5mm 7mm;box-shadow:0 8px 20px rgba(0,0,0,.25)">
      <div style="background:#fff;padding:6mm 9mm;font-family:Georgia,serif;min-height:52mm">
        <div class="mono" style="font-size:10px;color:#888;direction:ltr;text-align:left;margin-bottom:3mm">A_mi_pueblo.docx</div>
        ${S.REPORT.farewell.map((l, i) => `<div style="font-family:Plex;font-size:${i === 0 ? 17 : 15}px;line-height:2;${i === 0 ? 'font-weight:700' : ''}">${l}</div>`).join('')}
      </div>
    </div>
    <div style="font-size:12.5px;color:#555;margin-top:2mm;text-align:center">الرسالة مطبوعة بالحاسوب. لا توقيع بخط اليد.</div>
    <div class="sec">محضر محتويات محفظة المتوفى (من جيب سترته)</div>
    ${fields(S.WALLET.map(([k, v]) => [k, /[ء-ي]/.test(v) ? v : `<span class="mono ltr" style="font-size:12.5px">${v}</span>`]), 13)}
    ${foot(8, 1)}
  </div>`);
}

export function schedule() {
  const X = S.SCHEDULE;
  return page(`<div class="pad">
    ${head('جدول المرشح وكلمته الأخيرة', 'D-01')}
    <div style="margin:4mm auto 0;width:150mm;background:#fff;border:1px solid #bbb;box-shadow:0 6px 16px rgba(0,0,0,.18);padding:6mm 8mm;transform:rotate(-.8deg)">
      <div style="font-family:Plex;font-weight:700;font-size:15px;color:var(--navy);margin-bottom:3mm">${X.head}</div>
      ${X.rows.map(([t, e]) => `<div style="display:flex;gap:6mm;border-bottom:1px dotted #ccc;padding:2mm 0;font-size:14px"><b class="mono" style="width:16mm">${t}</b><span>${e}</span></div>`).join('')}
    </div>
    <div class="sec" style="margin-top:8mm">من تفريغ كلمة المرشح في ساحة الاستقلال — الخميس ١٩:٠٠</div>
    <div style="border-right:5px solid var(--red);background:#f3f1ea;padding:5mm 7mm;font-size:16px;line-height:2">«…${X.speech}»</div>
    <div style="margin-top:5mm">${note('انتهت الكلمة في ١٩:٤٠. عاد المرشح ومدير حملته إلى الفندق في ١٩:٥٠.')}</div>
    ${foot(9, 1)}
  </div>`);
}

export function broadcast() {
  const B = S.BROADCAST;
  return page(`<div class="pad">
    ${head('عذر فاليريا أورتيز: حلقة «حديث الليلة»', 'V-01')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin-bottom:2mm">إطاران من الحلقة كما عُرضت على شاشة قناة «ميريديانو» مساء الخميس.</div>
    <div style="border:3px solid #111;margin-bottom:2mm">${studioFrame({ shipX: 470, clock: '21:06', tc: '00:06:41' })}</div>
    <div style="border:3px solid #111">${studioFrame({ shipX: 760, clock: '21:09', tc: '00:09:12' })}</div>
    ${foot(10, 1)}
  </div>`) + page(`<div class="pad">
    ${head('عذر فاليريا أورتيز: جدول البث وتفريغ الحلقة', 'V-02')}
    <div class="sec">جدول بث قناة «ميريديانو» — الخميس ٣٠/٤</div>
    ${grid(['الوقت', 'البرنامج', 'النوع'], B.grid, { fs: 13.5 })}
    <div class="sec">التفريغ</div>
    <div class="qa" style="margin-top:2mm">${B.transcript.map(([w, t]) => `<div class="${w === 'المذيع' ? 'q' : 'a'}"><span class="who">${w}:</span><span>${t}</span></div>`).join('')}</div>
    <div style="margin-top:6mm">${note(`<b style="font-family:Plex">ملاحظة المحقق المناوب:</b> ${B.note}`)}</div>
    ${foot(10, 1)}
  </div>`);
}

export function scenePhotos() {
  const pr = (key, label, sub, n, cap, rot) => `<div class="print" style="width:74%;margin:0 auto;transform:rotate(${rot}deg)"><div style="aspect-ratio:5/3;overflow:hidden">${slot(key, sceneStub(label, sub))}</div><div class="cap"><span>${cap}</span><b>#${n}</b></div><div class="tape" style="top:-10px;right:40%;transform:rotate(${-rot * 2}deg)"></div></div>`;
  return page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور الجناح (١/٢)', 'F-01')}
    ${pr('c744-suite', 'الكرسي أمام النافذة', 'الكأس في اليد اليمنى', 'IMG_2301', '① الكرسي أمام النافذة — الجمعة ٠٧:٤٠', -0.8)}
    ${pr('c744-table', 'الطاولة الجانبية', 'الويسكي وعلبة المنوّم', 'IMG_2304', 'الطاولة الجانبية: زجاجة الويسكي وعلبة المنوّم الفارغة', 1)}
    ${foot(11, 1)}
  </div>`, 'kraftbg') + page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور الجناح (٢/٢)', 'F-02')}
    ${pr('c744-sink', 'حوض المطبخ', 'الكأس الثانية مقلوبة', 'IMG_2309', '③ الكأس الثانية مغسولة ومقلوبة على منشفة', -1)}
    ${pr('c744-corridor', 'الممر الجانبي', 'باب ٢٣٠٢ ودرج الخدمة', 'IMG_2315', 'الممر الجانبي: باب الغرفة ٢٣٠٢ وباب درج الخدمة', 0.9)}
    ${foot(11, 1)}
  </div>`, 'kraftbg');
}

// ---------- envelope 2 ----------
export function lab() {
  const L = S.LAB;
  return page(`<div class="pad">
    ${head('تقرير المختبر الجنائي — قسم الأدلة الرقمية', 'LAB-26-0418', '<br>تاريخ التقرير: <b>02/05/2026</b>')}
    <div style="background:#14213d;color:#fff;padding:2.5mm 5mm;font-family:Plex;font-size:13px;line-height:1.7;margin-bottom:2mm"><b style="color:#f2c200">رد المختبر:</b> ${L.intro}</div>
    <div class="sec">تحليل تسجيل البث: «حديث الليلة» (الملف الأصلي من أرشيف القناة، ٤٥ دقيقة)</div>
    ${fields(L.video, 13)}
    <div class="sec">فحوص أخرى طلبها الفريق</div>
    ${fields(L.items, 13)}
    <div class="sig"><div>رئيس قسم الأدلة الرقمية<span class="hand">Lab</span></div><div>${stamp('المختبر الجنائي', { size: 15, rot: 6, color: '#14213d' })}</div></div>
    ${foot(12, 2)}
  </div>`);
}

export function forensic() {
  const F = S.FORENSIC;
  return page(`<div class="pad">
    ${head('تقرير الطب الشرعي', F.no, '<br>تاريخ التقرير: <b>02/05/2026</b>')}
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">المتوفى</td><td>رافاييل مورينو — ٥٨ عاماً — ذكر</td></tr>
      <tr><td class="k">سبب الوفاة</td><td><b>${F.cause}</b></td></tr>
    </table>
    <div class="sec">النتائج</div>
    ${fields(F.findings, 14)}
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85;margin-top:5mm"><b class="red" style="font-family:Plex">الخلاصة:</b> ${F.conclusion}</div>
    <div class="sig"><div>الطبيب الشرعي<span class="hand">Dr. Herrera</span></div><div>${stamp('معهد الطب الشرعي', { size: 15, rot: -5, color: '#14213d' })}</div></div>
    ${foot(13, 2)}
  </div>`);
}

export function canal() {
  const C = S.CANAL;
  return page(`<div class="pad">
    ${head('سجل عبور السفن — طلبه النقيب رويز', 'D-02')}
    <div style="font-family:Plex;font-weight:600;font-size:13px;color:var(--navy);margin:3mm 0 2mm">${C.head}</div>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;direction:ltr;font-family:'Courier Prime',monospace">
      <tr>${['TIME', 'VESSEL', 'FLAG', 'TYPE', 'DIRECTION'].map((c) => `<th style="background:#14213d;color:#fff;padding:4px 6px;text-align:left">${c}</th>`).join('')}</tr>
      ${C.rows.map((r, i) => r[0] === '—'
        ? `<tr><td colspan="5" style="padding:5px 6px;background:#fde8e6;color:#b3261e;text-align:center;font-family:Plex;direction:rtl">${r[3]}: من ${r[1].replace(' – ', ' حتى ')}</td></tr>`
        : `<tr style="background:${i % 2 ? '#f3f1ea' : '#fff'}"><td style="padding:3.5px 6px">${r[0]}</td><td style="font-weight:700">${r[1]}</td><td>${r[2]}</td><td style="font-family:Plex;direction:rtl;text-align:right">${r[3]}</td><td style="font-family:Plex;direction:rtl;text-align:right">${r[4]}</td></tr>`).join('')}
    </table>
    <div style="margin-top:3mm">${note(C.note)}</div>
    ${foot(14, 2)}
  </div>`);
}

export function records() {
  return page(`<div class="pad">
    ${head('سجلات أخرى طلبها النقيب رويز', 'D-03')}
    <div class="sec">${S.WEATHER.head}</div>
    ${fields(S.WEATHER.rows)}
    <div class="sec">${S.VEHICLES.head}</div>
    ${grid(['اللوحة', 'المالك المسجّل'], S.VEHICLES.rows.map(([p, o]) => [`<span class="mono ltr">${p}</span>`, o]))}
    ${foot(15, 2)}
  </div>`);
}

export function clipping() {
  const X = S.CLIPPING;
  return page(`<div class="pad kraftbg">
    ${head('قصاصة صحفية وُجدت في حقيبة أوراق المتوفى', 'D-04')}
    <div style="background:#f4ecd8;border:1px solid #c9b88f;box-shadow:0 10px 24px rgba(0,0,0,.22);padding:9mm 10mm;margin:6mm 8mm;transform:rotate(1deg);font-family:Georgia,serif">
      <div style="font-family:Plex;font-size:12px;color:#6b5d3e;border-bottom:2px solid #6b5d3e;padding-bottom:2mm;margin-bottom:4mm">${X.paper}</div>
      <div style="font-family:Plex;font-weight:700;font-size:23px;line-height:1.4;color:#1a1a1a;margin-bottom:4mm">${X.title}</div>
      ${X.body.map((p) => `<p style="font-family:Plex;font-size:14.5px;line-height:1.9;margin:0 0 3mm">${p}</p>`).join('')}
    </div>
    <div style="margin:2mm 8mm">${note('على هامش القصاصة بقلم أزرق، بخط مائل إلى اليسار: «لا تنشر قبل الأحد».')}</div>
    ${foot(16, 2)}
  </div>`, 'kraftbg');
}

export function secondStatements() {
  return Object.entries(S.SECOND).map(([key, st], i) => stPage(key, st, 'S-1' + i, 17, 2, 'محضر إفادة ثانية')).join('');
}

// ---------- envelope 3 ----------
export function solution() {
  const X = S.SOLUTION;
  return page(`<div class="pad">
    ${head('الحل — تقرير إغلاق القضية', 'ح/' + CASE.no)}
    <div class="abs" style="top:50mm;left:16mm">${stamp('مُغلقة', { size: 28, rot: -12, color: '#1f7a3a' })}</div>
    <div style="display:flex;gap:7mm;align-items:center;margin:3mm 0">
      <div style="width:34mm;flex:none">${portrait('valeria', 34)}</div>
      <div><div style="font-family:Plex;color:var(--red);font-weight:700">القاتلة</div><div style="font-family:Plex;font-weight:700;font-size:24px;color:var(--navy)">${X.verdict}</div>
      <div style="font-size:13px;margin-top:4px;line-height:1.7"><b>الدافع:</b> ${X.motive}<br><b>الطريقة:</b> ${X.method}</div></div>
    </div>
    <div class="sec">ماذا حدث</div>
    <ol style="margin:0;padding-right:20px">${X.story.map((s) => `<li style="line-height:1.7;font-size:12.5px;margin-bottom:2px">${s}</li>`).join('')}</ol>
    ${foot(18, 3)}
  </div>`) + page(`<div class="pad">
    ${head('الحل — الخط الزمني والأدلة الحاسمة', 'ح/' + CASE.no)}
    <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:6mm">
      <div style="position:relative;margin:2mm 6mm 0 0;border-right:3px solid var(--navy);padding-right:6mm">
        ${X.timeline.map(([t, e]) => { const r = /فاليريا|سيارتها/.test(e); return `<div style="position:relative;margin-bottom:1.2mm"><span style="position:absolute;right:-8.4mm;top:4px;width:11px;height:11px;border-radius:50%;background:${r ? 'var(--red)' : 'var(--navy)'}"></span><b class="mono" style="display:inline-block;width:50px;color:${r ? 'var(--red)' : 'var(--navy)'};font-size:12px">${t}</b><span style="font-size:11.5px">${e}</span></div>`; }).join('')}
      </div>
      <div>
        <div class="sec" style="margin-top:0">الأدلة الحاسمة</div>
        <ul class="pts" style="font-size:11.5px;line-height:1.6">${X.keys.map((k) => `<li>${k}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="sec">لماذا ليس الآخرون</div>
    <table class="fields">${X.cleared.map(([k, v]) => `<tr><td class="k">${k}</td><td style="font-size:11.5px;line-height:1.55">${v}</td></tr>`).join('')}</table>
    <div class="center" style="margin-top:3mm;font-family:Plex;font-size:16px;color:var(--navy)">شكراً لكم أيها المحققون. القضية القادمة بانتظاركم…</div>
    ${foot(18, 3)}
  </div>`);
}
