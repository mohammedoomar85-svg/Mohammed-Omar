// HTML for every printed page of case 903. Each function returns one or more A4 <section class="page">.
// Same look as cases 107/108 (lib/style.css); all text in Fusha.
import * as S from './story.mjs';
import { qrSvg } from '../case2/pages.mjs';
import { ar, seal, stamp, fingerprint, barcode, silhouette, slot } from '../lib/art.mjs';
import { chaletPlan, sceneStub } from './art.mjs';
export { qrSvg };
export const VIDEO_URL = 'https://tahqeeq.fizwalaab.com/v/903/';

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
    ${lab(1, 'ملف القضية', 'البلاغ · الأشخاص · الإفادات · المخطط · المحادثات · التفتيش · الصور', 'ابدأوا من هنا')}
    ${lab(2, 'نتائج المختبر', 'المختبر · الطب الشرعي · سجلات · إفادات ثانية', 'لا تفتحوه حتى تتفقوا: أي دليل سترسلونه إلى المختبر؟')}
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
    ['حققوا', 'اقرأوا الإفادات الخمس، وقارنوها بالمخطط والمحادثات ومحضر التفتيش. ارسموا خطاً زمنياً لليلة: من كانت أين، ومتى؟ انتبهوا: من تكذب ليست بالضرورة القاتلة.'],
    ['المختبر', 'يحق لكم إرسال دليل واحد فقط إلى المختبر: الدفاية، أو كوب الماء بجانب السرير، أو هاتف لمى، أو الوسادة. اتفقوا عليه وأعلنوه، ثم افتحوا الظرف ٢. أول ورقة فيه تخبركم إن كان اختياركم صحيحاً.'],
    ['الاتهام', 'بعد قراءة الظرف ٢ اتفقوا على اتهامكم وأعلنوه: مَن قتل لمى خطيب؟ وكيف؟ ولماذا؟ يجب أن تصيبوا في الثلاثة.'],
    ['الحل', 'افتحوا الظرف ٣ لتعرفوا إن كان اتهامكم صحيحاً: فيه القصة كاملة والخط الزمني.'],
  ];
  return page(`<div class="pad">
    <div class="center" style="margin-top:4mm">${seal(84)}</div>
    <div class="center" style="font-family:Plex;font-size:42px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="center mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <h1 class="doc-title" style="margin-top:6mm">طريقة اللعب</h1>
    <div class="doc-sub">القضية ${CASE.no}: «${CASE.title}» · ${CASE.players} · ${CASE.time} · العمر ${CASE.age}</div>
    <p style="text-align:center;font-size:15px;margin:0 8mm 6mm">أنتم فريق من المحققين. بين أيديكم ملف كامل، ولن يعطيكم أحد الجواب. في هذه القضية كل الصديقات كذبن في شيء، ولأكثر من واحدة سبب. والحقيقة لا تظهر من ورقة واحدة، بل من تفاصيل صغيرة متفرقة في أوراق كثيرة.</p>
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
    ${key === 'lama' ? `<div class="abs" style="top:6mm;left:6mm">${stamp('وفاة', { size: 20, rot: -10 })}</div>` : ''}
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

// Two statements on one A4 page (shorter print run): small portrait, tighter type, a rule between them.
const stHalf = (key, st, ref) => {
  const p = PEOPLE[key];
  return `<div class="sthalf">
    <div style="display:flex;gap:4mm;align-items:center;margin:0 0 2mm">
      <div style="width:19mm;flex:none">${portrait(key, 19)}</div>
      <table class="fields" style="flex:1;margin:0;font-size:12px">
        <tr><td class="k">اسم المُفاد</td><td><b>${p.name}</b> — ${p.role} <span style="float:left;color:var(--muted);font-size:11px">المرجع: ${ref}</span></td></tr>
        <tr><td class="k">الوقت والمكان</td><td>${st.when} — ${st.where}</td></tr>
        <tr><td class="k">المحقق</td><td>${CASE.investigator}</td></tr>
      </table>
    </div>
    <div class="qa qa-s">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
    <div class="sig" style="margin-top:2px;align-items:baseline"><div>توقيع المُفاد: <span class="hand" style="font-size:15px;display:inline">${p.short}</span></div><div>توقيع المحقق: <span class="hand" style="font-size:15px;display:inline">المحقق</span></div></div>
  </div>`;
};
const ST_CSS = `<style>
  .qa-s { font-size: 12.2px; line-height: 1.55; }
  .qa-s .q, .qa-s .a { grid-template-columns: 50px 1fr; gap: 6px; margin-bottom: 1px; }
  .qa-s .q { font-size: 11.8px; margin-top: 3px; }
  .sthalf .fields td { padding: 3px 8px; line-height: 1.45; }
  .qa-s .who { font-size: 11px; padding-top: 2px; }
  .sthalf + .sthalf { border-top: 1.5px dashed #b9b4a8; margin-top: 3mm; padding-top: 3mm; }
</style>`;
const stPages = (list, n, env, title) => {
  const out = [];
  for (let i = 0; i < list.length; i += 2) {
    const two = list.slice(i, i + 2);
    out.push(page(`${ST_CSS}<div class="pad">
    ${head(title, two.map((x) => x[2]).join(' و '))}
    <div style="flex:1;display:flex;flex-direction:column">${two.map(([k, st, ref]) => stHalf(k, st, ref)).join('')}</div>
    ${foot(n, env)}
  </div>`));
  }
  return out.join('');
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

const GROUP_CSS = `<style>
  .gname{font-size:10.5px;font-weight:700;margin-bottom:1px}
  .bub .pic{width:210px;aspect-ratio:16/10;overflow:hidden;border-radius:6px;margin:2px 0}
  .bub .pic img,.bub .pic svg{display:block;width:100%;height:100%;object-fit:cover}
  .sysd{align-self:center;background:#182229;color:#8696a0;font-size:10px;padding:2px 10px;border-radius:6px}
</style>`;
const GCOL = { 'غدير': '#f2a35b', 'فرح': '#7fd1a8', 'نوف': '#d58ee8', 'مريم': '#6ec3f4', 'شيماء': '#f28b9b' };
const gBubble = ([who, t, m]) => {
  const out = who === 'لمى';
  const body = m === 'img'
    ? `<div class="pic">${slot('c903-selfie', sceneStub('صورة من لمى', 'قدمان تحت البطانية أمام الدفاية'))}</div>`
    : `<span>${m.replace(/\n/g, '<br>')}</span>`;
  return `<div class="bub ${out ? 'out' : 'in'}">${out ? '' : `<div class="gname" style="color:${GCOL[who]}">${who}</div>`}${body}<i>${digits(t.replace(/^\d\d\/\d\d /, ''))}${out ? ' ✓✓' : ''}</i></div>`;
};
const groupPhone = (msgs, clock, day) => `
  <div class="phone">
    <div class="ph-bar"><span class="mono">${clock}</span><span>●●● 5G ▮</span></div>
    <div class="ph-head"><span class="ph-back">‹</span><span class="ph-av">🎓</span><div><b>${S.GROUP.name}</b><small>${S.GROUP.sub}</small></div></div>
    <div class="ph-body"><div class="sysd">${day}</div>${msgs.map(gBubble).join('')}</div>
  </div>`;

// ---------- envelope 1 ----------
export function letter() {
  return page(`<div class="pad">
    ${head('', 'ك/٩٠٣/١')}
    <div class="abs" style="top:46mm;left:16mm">${stamp('سري', { size: 30, rot: -12 })}</div>
    <div class="abs" style="bottom:30mm;left:-10mm">${fingerprint(220, '#14213d', 0.06)}</div>
    <div style="margin-top:6mm;font-family:Plex;font-size:13px;color:var(--muted)">التاريخ: الاثنين ١٩ يناير ٢٠٢٦</div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-bottom:5mm">الموضوع: <b style="color:var(--navy)">مراجعة الملف ${CASE.code} — «${CASE.title}»</b></div>
    <div style="line-height:1.9">${S.LETTER.map((p, i) => `<p style="font-size:14.5px;${i === 0 ? 'font-weight:700' : ''}">${p}</p>`).join('')}</div>
    <div><div class="hand" style="font-size:34px">عبدالله</div><div style="font-family:Plex;font-size:13px">${CASE.chief}<br><span class="muted">رئيس ${CASE.unit}</span></div></div>
    <div style="margin-top:4mm;border:1.5px solid var(--navy);background:#fff">
      <div class="sec" style="margin:0;display:block">محتويات الظرف ١</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10mm;padding:8px 12px;font-family:Plex;font-size:12px">
        ${['① رسالة المقدّم', '② محضر البلاغ والمعاينة', '③ ملفات الأشخاص + ٦ صور', '④ محاضر الإفادات (٥)', '⑤ مخطط المزرعة', '⑥ قروب «دفعة ٢٠١٦»', '⑦ محادثات من هاتف لمى', '⑧ محضر التفتيش', '⑨ إيصال الدفاية', '⑩ صور المكان (٤ صور ١٠×١٥)'].map((t) => `<div>☐ ${t}</div>`).join('')}
      </div>
    </div>
    ${foot(1, 1)}
  </div>`);
}

export function report() {
  const R = S.REPORT;
  return page(`<div class="pad">
    ${head('محضر بلاغ ومعاينة وفاة', 'ب/٢٠٢٦/٠٤١٧')}
    <div class="abs" style="top:58mm;left:20mm">${stamp('قيد التحقيق', { size: 22, rot: 9, color: '#14213d' })}</div>
    <table class="fields" style="margin-top:3mm">
      <tr><td class="k">وقت البلاغ</td><td>${R.at}</td></tr>
      <tr><td class="k">المُبلّغة</td><td>${R.by}</td></tr>
      <tr><td class="k">الوصول</td><td>${R.arrive}</td></tr>
      <tr><td class="k">المكان</td><td>${CASE.place}</td></tr>
    </table>
    <div class="sec">ملخص</div>
    <p style="font-size:13.5px">${R.summary}</p>
    <div class="sec">المعاينة</div>
    <ul class="pts" style="font-size:13px">${R.scene.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="sec">رأي المسعف</div>
    <p style="font-size:13.5px">${R.medic}</p>
    ${note(`<b class="red" style="font-family:Plex">ملاحظة الضابط المناوب:</b> ${R.note}`)}
    ${foot(2, 1)}
  </div>`);
}

export function people() {
  const sheet = (keys, i) => page(`<div class="pad">
    ${head(`ملفات الأشخاص (${ar(i)}/٢)`, 'ش/٠' + i)}
    <div style="display:grid;gap:3mm">${keys.map((k) => personCard(k)).join('')}</div>
    ${foot(3, 1)}
  </div>`);
  return sheet(['lama', 'ghadeer', 'farah'], 1) + sheet(['noof', 'mariam', 'shaima'], 2);
}

export function statements() {
  return stPages(Object.entries(S.STATEMENTS).map(([key, st], i) => [key, st, 'إ/٠' + ar(i + 1)]), 4, 1, 'محاضر الإفادات');
}

// Digital edition: one statement per page (the print run pairs them).
export function statementsEach() {
  return Object.entries(S.STATEMENTS).map(([key, st], i) => ({ title: 'إفادة ' + PEOPLE[key].short, html: stPage(key, st, 'إ/٠' + ar(i + 1), 4, 1) }));
}
export function secondEach() {
  return Object.entries(S.SECOND).map(([key, st], i) => ({ title: 'إفادة ثانية: ' + PEOPLE[key].short, html: stPage(key, st, 'إ/١' + ar(i), 14, 2, 'محضر إفادة ثانية') }));
}

export function plan() {
  return page(`<div class="pad">
    ${head('مخطط المزرعة', 'خ/٠١')}
    <div style="height:192mm;display:flex;justify-content:center;border:1px solid #9fb3d1;background:#f7f9fc">${chaletPlan().replace('width="100%"', 'height="100%"')}</div>
    <div style="display:flex;gap:3mm 8mm;font-family:Plex;font-size:11.5px;margin-top:3mm;flex-wrap:wrap">
      <span>① موضع المتوفاة</span><span>② فتحة تهوية الغرفة ٤ (من جهة الحوش)</span><span>③ موضع عقبي السجائر</span><span>④ الباب الخلفي (قفل يدوي)</span>
      <span>الرسم ليس بمقياس دقيق.</span>
    </div>
    ${foot(5, 1)}
  </div>`);
}

export function group() {
  const G = S.GROUP;
  return page(`<div class="pad">${PHONE_CSS}${GROUP_CSS}
    ${head('قروب «دفعة ٢٠١٦» — من هاتف المتوفاة', 'هـ/٠١')}
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-bottom:4mm">لقطتا شاشة من تطبيق المراسلة في هاتف لمى خطيب، فتحه الفني بإذن النيابة. الرسائل كما هي؛ رسائل لمى باللون الأخضر.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm;flex:1;align-items:start">
      ${groupPhone(G.before, '21:30', 'الإثنين ١٢ يناير')}
      ${groupPhone(G.night, '01:04', 'الجمعة ١٦ يناير')}
    </div>
    ${foot(6, 1)}
  </div>`);
}

export function chats() {
  return page(`<div class="pad">${PHONE_CSS}
    ${head('محادثات خاصة من هاتف المتوفاة', 'هـ/٠٢')}
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-bottom:4mm">من هاتف لمى خطيب. لا تاريخ للرسائل التي أُرسلت ليلة الحادث. محادثة مريم محذوفة من هاتف مريم، وبقيت في هاتف لمى.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm;flex:1;align-items:start">
      ${phone(S.CHATS[0], '20:31')}${phone(S.CHATS[1], '00:46')}
    </div>
    ${foot(7, 1)}
  </div>`);
}

export function search() {
  const X = S.SEARCH, C = X.clip;
  return page(`<div class="pad">
    ${head('محضر تفتيش البيت والحوش والسيارات', 'ت/٠١')}
    <table class="fields" style="margin-top:3mm;font-size:13px">${X.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sec">مرفق: القصاصة الموجودة في حقيبة فرح مطر</div>
    <div style="display:flex;justify-content:center;margin-top:2mm">
      <div style="width:125mm;background:#f4efe1;border:1px solid #c9bf9f;box-shadow:0 6px 16px rgba(0,0,0,.18);padding:5mm 7mm;transform:rotate(-1deg);font-family:Georgia,serif;position:relative">
        <div style="display:flex;justify-content:space-between;border-bottom:2px solid #333;padding-bottom:1mm;font-family:Plex;font-size:11px"><b>${C.paper}</b><span>${C.date}</span></div>
        <div style="font-family:Plex;font-weight:700;font-size:16px;line-height:1.45;margin:2mm 0">${C.head}</div>
        <div style="font-size:12.5px;line-height:1.75;text-align:justify">${C.body}</div>
        <div class="hand" style="position:absolute;bottom:2mm;left:6mm;font-size:22px;color:#1d3c8a;transform:rotate(-6deg)">${C.hand}</div>
      </div>
    </div>
    <div style="margin-top:5mm">${note(`<b>ملاحظة:</b> ${X.note}`)}</div>
    ${foot(8, 1)}
  </div>`);
}

export function receipt() {
  const R = S.RECEIPT;
  return page(`<div class="pad">
    ${head('إيصالان من مطبخ المزرعة', 'ت/٠٢')}
    <p style="font-size:13.5px;margin-top:2mm">إيصال الدفاية وكتيّبها في كرتونتها الفارغة في مخزن المطبخ، وإيصال الحجز في درج المطبخ مع المفاتيح.</p>
    <div style="width:120mm;margin:2mm auto 4mm;background:#fff;border:1px solid #bbb;box-shadow:0 6px 16px rgba(0,0,0,.15);padding:4mm 6mm;transform:rotate(.8deg)">
      <div style="font-family:Plex;font-weight:700;font-size:15px;text-align:center;border-bottom:1.5px solid #333;padding-bottom:1.5mm;margin-bottom:2mm">${S.BOOKING.title}</div>
      <table class="fields" style="font-size:12.5px;margin:0">${S.BOOKING.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    </div>
    <div style="display:flex;gap:10mm;justify-content:center;align-items:flex-start;margin-top:4mm">
      <div style="width:70mm;background:#fbfbf7;padding:5mm 4mm 7mm;font-family:'Courier Prime',Plex;font-size:12px;box-shadow:0 8px 20px rgba(0,0,0,.2);transform:rotate(-2deg)">
        <div style="text-align:center;font-family:Plex;font-weight:700;font-size:15px">${R.shop}</div><div style="text-align:center;font-family:Plex">${R.branch}</div><div style="text-align:center;direction:ltr">${R.at}</div>
        <div style="border-top:1.5px dashed #888;margin:5px 0"></div>
        ${R.items.map(([a, c]) => `<div style="display:flex;justify-content:space-between;gap:6px;font-family:Plex"><span>${a}</span><span class="mono">${c}</span></div>`).join('')}
        <div style="border-top:1.5px dashed #888;margin:5px 0"></div>
        <div style="display:flex;justify-content:space-between;font-weight:700;font-family:Plex"><span>المجموع (د.ك)</span><span class="mono">${R.total}</span></div>
        <div style="margin-top:3mm;font-size:11px;direction:ltr;text-align:center">${R.card}</div>
      </div>
      <div style="width:82mm;background:#fff;border:2px solid #b3261e;padding:5mm;transform:rotate(1.5deg);box-shadow:0 8px 20px rgba(0,0,0,.15)">
        <div style="font-family:Plex;font-weight:700;color:#b3261e;font-size:15px;margin-bottom:2mm">⚠ تحذيرات السلامة — موديل H-9</div>
        <ul class="pts" style="font-size:13px;line-height:1.8">${R.warn.map((w) => `<li>${w}</li>`).join('')}</ul>
      </div>
    </div>
    ${foot(9, 1)}
  </div>`);
}

export function scenePhotos() {
  const pr = (key, label, sub, n, cap, rot) => `<div class="print" style="width:74%;margin:0 auto;transform:rotate(${rot}deg)"><div style="aspect-ratio:5/3;overflow:hidden">${slot(key, sceneStub(label, sub))}</div><div class="cap"><span>${cap}</span><b>#${n}</b></div><div class="tape" style="top:-10px;right:40%;transform:rotate(${-rot * 2}deg)"></div></div>`;
  return page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور المكان (١/٢)', 'ص/٠١')}
    ${pr('c903-room4', 'الغرفة ٤', 'الدفاية ولوحة الجمل', 'IMG_2201', 'الغرفة ٤ صباح السبت: السرير، والدفاية المنطفئة، ولوحة الجمل', -0.8)}
    ${pr('c903-room2', 'الغرفة ٢', 'المكيّف ولوحة النخيل', 'IMG_2207', 'الغرفة ٢: السرير الذي نامت فيه فرح، والمكيّف، ولوحة النخيل', 1)}
    ${foot(10, 1)}
  </div>`, 'kraftbg') + page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور المكان (٢/٢)', 'ص/٠٢')}
    ${pr('c903-wall', 'جدار الغرفة ٤ من الحوش', 'فتحة التهوية', 'IMG_2214', '② فتحة تهوية الغرفة ٤ من جهة الحوش — ③ عقبا السجائر على الرمل', -1)}
    ${pr('c903-shabba', 'الشبّة', 'جلسة السهرة', 'IMG_2219', 'الشبّة وجلسة السهرة في الحوش الخلفي', 0.9)}
    ${foot(10, 1)}
  </div>`, 'kraftbg');
}

// ---------- envelope 2 ----------
export function lab() {
  const L = S.LAB;
  return page(`<div class="pad">
    ${head('تقرير المختبر الجنائي', 'م/٢٦/٠٠٤١', '<br>تاريخ التقرير: <b>١٩/٠١/٢٠٢٦</b>')}
    <div style="background:#14213d;color:#fff;padding:2.5mm 5mm;font-family:Plex;font-size:13px;line-height:1.7;margin-bottom:2mm"><b style="color:#f2c200">رد المختبر:</b> ${L.intro}</div>
    <div class="sec">النتائج</div>
    <table class="fields" style="font-size:13.5px">${L.items.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sig"><div>رئيس المختبر<span class="hand">المختبر</span></div><div>${stamp('المختبر الجنائي', { size: 15, rot: 6, color: '#14213d' })}</div></div>
    ${foot(11, 2)}
  </div>`);
}

export function forensic() {
  const F = S.FORENSIC;
  return page(`<div class="pad">
    ${head('تقرير الطب الشرعي', F.no, '<br>تاريخ التقرير: <b>١٩/٠١/٢٠٢٦</b>')}
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">المتوفاة</td><td>لمى خطيب — ٣٢ عاماً — أنثى</td></tr>
      <tr><td class="k">سبب الوفاة</td><td><b>${F.cause}</b></td></tr>
    </table>
    <div class="sec">النتائج</div>
    <table class="fields">${F.findings.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85;margin-top:4mm"><b class="red" style="font-family:Plex">الخلاصة:</b> ${F.conclusion}</div>
    <div class="sig"><div>الطبيب الشرعي<span class="hand">الطبيب</span></div><div>${stamp('الطب الشرعي', { size: 15, rot: -5, color: '#14213d' })}</div></div>
    ${foot(12, 2)}
  </div>`);
}

export function records() {
  const R = S.READS, L = S.LOCK;
  return page(`<div class="pad">${PHONE_CSS}
    ${head('سجلات طلبها المقدّم', 'س/٠١')}
    <div class="sec">«معلومات الرسالة» — صورة لمى في القروب (من هاتف لمى)</div>
    <div style="display:flex;gap:8mm;align-items:flex-start">
      <div class="phone" style="width:88mm">
        <div class="ph-bar"><span class="mono">15:20</span><span>●●● 5G ▮</span></div>
        <div class="ph-head"><span class="ph-back">‹</span><div><b>معلومات الرسالة</b><small>${R.msg.replace(/[0-9:]+$/, (t) => digits(t))}</small></div></div>
        <div class="ph-body" style="gap:0">
          <div style="color:#00a884;font-size:12px;font-weight:700;padding:4px 0 6px">✓✓ قُرئت بواسطة</div>
          ${R.rows.map(([n, r]) => `<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #1f2c34;padding:7px 2px;color:#e9edef;font-size:13px"><span>${n}</span><span style="color:#8696a0;font-size:11.5px">${digits(r)}</span></div>`).join('')}
        </div>
      </div>
      <div style="flex:1">${note('<b>ملاحظة الفني:</b> «قُرئت» يعني أن صاحبة الهاتف فتحت المحادثة ورأت الرسالة. الأوقات من الهاتف نفسه، يوم الجمعة ١٦/٠١ وصباح السبت ١٧/٠١.')}</div>
    </div>
    <div class="sec">${L.head}</div>
    <div style="background:#0f1720;color:#d7e3ea;font-family:'Courier Prime',Plex;padding:4mm 6mm;border-radius:4px">
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${L.rows.map(([t, e]) => `<tr style="border-top:1px solid #23313d"><td style="padding:5px 4px;color:#f2c200;direction:ltr;text-align:right;width:40%">${t}</td><td style="font-family:Plex">${e}</td></tr>`).join('')}
      </table>
    </div>
    <div style="margin-top:3mm">${note(`<b>ملاحظة:</b> ${L.note}`)}</div>
    ${foot(13, 2)}
  </div>`);
}

export function secondStatements() {
  return stPages(Object.entries(S.SECOND).map(([key, st], i) => [key, st, 'إ/١' + ar(i)]), 14, 2, 'محاضر الإفادات الثانية');
}

// ---------- envelope 3 ----------
export function solution() {
  const X = S.SOLUTION;
  return page(`<div class="pad">
    ${head('الحل — تقرير إغلاق القضية', 'ح/' + CASE.no)}
    <div class="abs" style="top:50mm;left:16mm">${stamp('مُغلقة', { size: 28, rot: -12, color: '#1f7a3a' })}</div>
    <div style="display:flex;gap:7mm;align-items:center;margin:3mm 0">
      <div style="width:36mm;flex:none">${portrait('ghadeer', 36)}</div>
      <div><div style="font-family:Plex;color:var(--red);font-weight:700">القاتلة</div><div style="font-family:Plex;font-weight:700;font-size:24px;color:var(--navy)">${X.verdict}</div>
      <div style="font-size:13px;margin-top:4px;line-height:1.7"><b>الدافع:</b> ${X.motive}<br><b>الطريقة:</b> ${X.method}</div></div>
    </div>
    <div class="sec">ماذا حدث</div>
    <ol style="margin:0;padding-right:20px">${X.story.map((s) => `<li style="line-height:1.7;font-size:12.8px;margin-bottom:2px">${s}</li>`).join('')}</ol>
    ${foot(15, 3)}
  </div>`) + page(`<div class="pad">
    ${head('الحل — الخط الزمني ولماذا ليس الأخريات', 'ح/' + CASE.no)}
    <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:6mm">
      <div style="position:relative;margin:2mm 6mm 0 0;border-right:3px solid var(--navy);padding-right:6mm">
        ${X.timeline.map(([t, e]) => { const r = /غدير/.test(e); return `<div style="position:relative;margin-bottom:1.3mm"><span style="position:absolute;right:-8.4mm;top:4px;width:11px;height:11px;border-radius:50%;background:${r ? 'var(--red)' : 'var(--navy)'}"></span><b class="mono" style="display:inline-block;width:52px;color:${r ? 'var(--red)' : 'var(--navy)'};font-size:12px">${digits(t)}</b><span style="font-size:11.5px">${e}</span></div>`; }).join('')}
      </div>
      <div>
        <div class="sec" style="margin-top:0">الأدلة الحاسمة</div>
        <ul class="pts" style="font-size:11.3px;line-height:1.5">${X.keys.map((k) => `<li>${k}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="sec">لماذا ليس الأخريات</div>
    <table class="fields">${X.cleared.map(([k, v]) => `<tr><td class="k">${k}</td><td style="font-size:11.5px;line-height:1.55">${v}</td></tr>`).join('')}</table>
    <div class="center" style="margin-top:2mm;font-family:Plex;font-size:16px;color:var(--navy)">شكراً لكم أيها المحققون. القضية القادمة بانتظاركم…</div>
    ${foot(15, 3)}
  </div>`);
}
