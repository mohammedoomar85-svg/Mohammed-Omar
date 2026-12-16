// HTML for every printed page of case 362. Each function returns one or more A4 <section class="page">.
// Same look as cases 107/108 (lib/style.css); all text in Fusha.
import * as S from './story.mjs';
import { qrSvg } from '../case2/pages.mjs';
import { ar, seal, stamp, fingerprint, barcode, silhouette, slot } from '../lib/art.mjs';
import { floorPlan362, sceneStub } from './art.mjs';
export { qrSvg };
export const VIDEO_URL = 'https://tahqeeq.fizwalaab.com/v/362/';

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
    ${lab(1, 'ملف القضية', 'البلاغ · الأشخاص · الإفادات · المخطط · السجلات · الكاميرات · المحادثات', 'ابدأوا من هنا')}
    ${lab(2, 'نتائج المختبر', 'المختبر · الطب الشرعي · الصيدلية · الحوالات · إفادات ثانية · تفتيش السطح', 'لا تفتحوه حتى تتفقوا: أي دليل سترسلونه إلى المختبر؟')}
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
    ['حققوا', 'اقرأوا الإفادات السبع، وقارنوها بالمخطط وسجل السيارات ودفتر التهاني والكاميرات والمحادثات. ارسموا خطاً زمنياً بالدقيقة. انتبهوا: أكثر من شخص يكذب، وليس كل كاذب قاتلاً، وليس كل شاهد بريئاً.'],
    ['المختبر', 'يحق لكم إرسال دليل واحد فقط إلى المختبر: السماعة الذكية، أو قلم حمد، أو هاتف الضحية، أو كوب الشاي. اتفقوا عليه وأعلنوه، ثم افتحوا الظرف ٢. أول ورقة فيه تخبركم إن كان اختياركم صحيحاً.'],
    ['الاتهام', 'بعد قراءة الظرف ٢ اتفقوا على اتهامكم وأعلنوه: مَن قتل فيصل سمير؟ وكيف؟ ولماذا؟ يجب أن تصيبوا في الثلاثة.'],
    ['الحل', 'افتحوا الظرف ٣ لتعرفوا إن كان اتهامكم صحيحاً: فيه القصة كاملة والخط الزمني.'],
  ];
  return page(`<div class="pad">
    <div class="center" style="margin-top:4mm">${seal(84)}</div>
    <div class="center" style="font-family:Plex;font-size:42px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="center mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <h1 class="doc-title" style="margin-top:6mm">طريقة اللعب</h1>
    <div class="doc-sub">القضية ${CASE.no}: «${CASE.title}» · ${CASE.players} · ${CASE.time} · العمر ${CASE.age}</div>
    <p style="text-align:center;font-size:15px;margin:0 8mm 6mm">أنتم فريق من المحققين. بين أيديكم ملف كامل، ولن يعطيكم أحد الجواب. في هذه القضية تختبئ الحقيقة في التفاصيل الصغيرة: سطر في ورقة، أو كلمة في إفادة، أو لون سيارة.</p>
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
    <div class="docfoot"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية.</span><span>محتويات الملف: ٣ ظروف + ١٢ صورة</span></div>
  </div>`);
}

// ---------- envelope 1 ----------
export function letter() {
  return page(`<div class="pad">
    ${head('', 'ت/٠٠١')}
    <div class="abs" style="top:46mm;left:16mm">${stamp('سري', { size: 30, rot: -12 })}</div>
    <div class="abs" style="bottom:30mm;left:-10mm">${fingerprint(220, '#14213d', 0.06)}</div>
    <div style="margin-top:8mm;font-family:Plex;font-size:13px;color:var(--muted)">التاريخ: الجمعة ٢٤ أبريل ٢٠٢٦</div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-bottom:6mm">الموضوع: <b style="color:var(--navy)">تكليف بمراجعة الملف ${CASE.code} — «${CASE.title}»</b></div>
    <div style="font-size:15.5px;line-height:2">${S.LETTER.map((p, i) => `<p style="font-size:15px;${i === 0 ? 'font-weight:700' : ''}">${p}</p>`).join('')}</div>
    <div><div class="hand" style="font-size:34px">عبدالله</div><div style="font-family:Plex;font-size:13px">${CASE.chief}<br><span class="muted">رئيس ${CASE.unit}</span></div></div>
    <div style="margin-top:5mm;border:1.5px solid var(--navy);background:#fff">
      <div class="sec" style="margin:0;display:block">محتويات الظرف ١</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10mm;padding:8px 12px;font-family:Plex;font-size:12px">
        ${['① رسالة التكليف', '② محضر البلاغ والمعاينة', '③ ملفات الأشخاص + ٨ صور', '④ محاضر الإفادات (٧)', '⑤ مخطط البيت', '⑥ دفتر صفّ السيارات', '⑦ صفحة دفتر التهاني', '⑧ سجل الكاميرات', '⑨ صور مسرح الحادث (٤)', '⑩ محادثات هاتف الضحية', '⑪ بيانات مكتب الاستقدام'].map((t) => `<div>☐ ${t}</div>`).join('')}
      </div>
    </div>
    ${foot(1, 1)}
  </div>`);
}

export function report() {
  const R = S.REPORT;
  return page(`<div class="pad">
    ${head('محضر بلاغ ومعاينة أولية', 'ب/٠٤١٢')}
    <div class="abs" style="top:58mm;left:20mm">${stamp('قيد التحقيق', { size: 22, rot: 9, color: '#14213d' })}</div>
    <table class="fields" style="margin-top:3mm">
      <tr><td class="k">وقت البلاغ</td><td>${R.at}</td></tr>
      <tr><td class="k">المُبلّغ</td><td>${R.by}</td></tr>
      <tr><td class="k">وصول الدورية</td><td>${R.arrive} — دورية مخفر عبدالله السالم + الإسعاف</td></tr>
      <tr><td class="k">مكان الواقعة</td><td>${CASE.place}</td></tr>
      <tr><td class="k">المتوفى</td><td>فيصل سمير — ٢٩ عاماً — ابن صاحب البيت</td></tr>
    </table>
    <div class="sec">ملخص البلاغ</div>
    <p style="font-size:13.5px">${R.summary}</p>
    <div class="sec">المعاينة الأولية</div>
    <ul class="pts" style="font-size:13px">${R.scene.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="sec">رأي الطبيب المناوب</div>
    <p style="font-size:13.5px">${R.doctor}</p>
    <table class="fields">
      <tr><td class="k">التصنيف المبدئي</td><td><b>${R.initial}</b></td></tr>
      <tr><td class="k">ذوو الصلة</td><td>حمد بدر (المنافس) · شهد عبدالله (الخطيبة) · دانة سمير (الأخت) · سلطان يوسف (الصديق) — والشهود: سمير علي (الأب) · جودي سانتوس (عاملة البيت) · راجيش كومار (السائق)</td></tr>
    </table>
    ${note(`<b class="red" style="font-family:Plex">ملاحظة المحقق المناوب:</b> ${R.note}`)}
    ${foot(2, 1)}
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
    ${key === 'faisal' ? `<div class="abs" style="top:6mm;left:6mm">${stamp('وفاة', { size: 20, rot: -10 })}</div>` : ''}
  </div>`;
}

export function people() {
  const all = Object.keys(PEOPLE);
  return page(`<div class="pad">
    ${head('ملفات الأشخاص', 'P-001')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm">${all.map((k) => personCard(k, true)).join('')}</div>
    ${foot(3, 1)}
  </div>`);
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

// Two statements per page (shorter print file).
const stBlock = (key, st) => {
  const p = PEOPLE[key];
  return `<div style="border:1px solid #c8c2b4;background:#fff;padding:2mm 4mm;margin-top:2mm">
    <div style="display:flex;gap:4mm;align-items:center;margin-bottom:1mm">
      <div style="width:19mm;flex:none">${portrait(key, 19)}</div>
      <div><div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:16px">${p.name} <span style="color:var(--red);font-size:12px">— ${p.role}</span></div>
      <div class="muted" style="font-size:11.5px">${st.when} — ${st.where}</div></div>
    </div>
    <div class="qa" style="font-size:12px;line-height:1.5">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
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
  return stPairs(Object.entries(S.STATEMENTS), 'محاضر الإفادات', 'إ/٠', 4, 1);
}

export function plan() {
  return page(`<div class="pad">
    ${head('مخطط فيلا سمير علي', 'خ/٠١')}
    <div style="height:196mm;display:flex;justify-content:center;border:1px solid #9fb3d1;background:#f7f9fc">${floorPlan362().replace('width="100%"', 'height="100%"')}</div>
    <div style="display:flex;gap:3mm 8mm;font-family:Plex;font-size:11.5px;margin-top:3mm;flex-wrap:wrap">
      <span>① موضع الجثة على البلاط</span><span>② طاولة الهدايا ودفتر التهاني</span><span>③ موضع القلم على السطح</span><span>④ أثر الاحتكاك على حافة السور</span>
      <span>الرسم ليس بمقياس دقيق.</span>
    </div>
    ${foot(5, 1)}
  </div>`);
}

export function valetBook() {
  return page(`<div class="pad" style="background:#f6f1e3">
    <style>
      .ledger{width:100%;border-collapse:collapse;background:repeating-linear-gradient(#fbf8ef 0 33px,#bcd0e6 33px 34px);font-family:Plex}
      .ledger th{background:#2c4a7a;color:#fff;font-size:12px;padding:6px;border:1px solid #2c4a7a}
      .ledger td{height:34px;border-left:1px solid #d99;padding:0 8px;color:#1d3c8a;font-size:14px}
      .ledger td:first-child{font-family:'Courier Prime';font-weight:700;direction:ltr;text-align:center}
    </style>
    <div style="display:flex;justify-content:space-between;align-items:end;border-bottom:2px solid #2c4a7a;padding-bottom:6px;margin-bottom:8px">
      <div style="font-family:Plex;font-weight:700;font-size:24px;color:#2c4a7a">دفتر صفّ السيارات — البوابة الأمامية</div>
      <div style="font-family:Plex;font-size:13px;color:#2c4a7a;text-align:left"><span class="hand" style="font-size:20px">الخميس ٢٣ أبريل ٢٠٢٦</span></div>
    </div>
    <table class="ledger">
      <tr><th style="width:13%">الوقت</th><th>الضيف / السيارة</th><th style="width:12%">الحركة</th><th style="width:20%">ملاحظات</th></tr>
      ${S.VALET.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}
      ${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(6)}
    </table>
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-top:3mm">* مقتطف: نُقلت الصفحة كاملة إلى ملف الأدلة، ويظهر هنا ما يخص الساعات من ٢٠:٣٠ إلى ٠٠:١٥ مع أبرز الحركات.</div>
    <div style="display:flex;justify-content:space-between;margin-top:5mm;font-family:Plex;font-size:12px;color:#2c4a7a">
      <div>السائق: راجيش كومار <span class="hand" style="font-size:22px">Rajesh</span></div>
      <div>${stamp('نسخة مطابقة للأصل', { size: 15, rot: -4, color: '#14213d', sub: 'المباحث الجنائية' })}</div>
    </div>
    ${foot(6, 1)}
  </div>`, '');
}

export function guestBook() {
  return page(`<div class="pad kraftbg">
    ${head('صفحة من دفتر التهاني', 'د/٠١')}
    <div style="background:#fffdf6;border:1px solid #d8cfb8;box-shadow:0 8px 20px rgba(0,0,0,.18);padding:8mm 10mm;transform:rotate(-.6deg);margin-top:3mm">
      <div class="center" style="font-family:Plex;font-size:22px;color:#7a5b00;font-weight:700">دفتر التهاني</div>
      <div class="center" style="font-family:Plex;font-size:13px;color:#7a5b00;margin-bottom:5mm">خطوبة فيصل وشهد — ٢٣ / ٤ / ٢٠٢٦</div>
      ${S.GUESTBOOK.map(([t, n, m]) => `<div style="display:flex;gap:6mm;align-items:baseline;border-bottom:1px solid #e7dcc2;padding:3mm 0">
        <span class="mono" style="color:#999;font-size:12px;width:14mm">${t}</span>
        <span class="hand" style="font-size:24px;color:#1d3c8a;flex:1">${m}</span>
        <span style="font-family:Plex;font-size:13px;color:#555">— ${n}</span></div>`).join('')}
    </div>
    <div style="margin-top:6mm">${note('<b>ملاحظة المحقق:</b> الأوقات بجانب التوقيعات دوّنتها المسؤولة عن طاولة التهاني. صُوّرت الطاولة صباح الجمعة: عليها الدفتر، وعلبة أقلام الضيافة، ولا يوجد عليها أي قلم شخصي.')}</div>
    ${foot(7, 1)}
  </div>`, 'kraftbg');
}

export function cameras() {
  const C = S.CAMERAS;
  const block = (b) => `<div style="background:#0f1720;color:#d7e3ea;padding:5mm 6mm;border-radius:4px;font-family:Plex;margin-bottom:5mm">
      <div style="color:#7fd1a8;font-family:'Courier Prime';margin-bottom:2mm">${b.cam} — 23/04/2026</div>
      <table style="width:100%;border-collapse:collapse;font-size:13.5px">${b.rows.map(([t, e]) => `<tr style="border-top:1px solid #23313d"><td style="padding:6px;width:20%;font-family:'Courier Prime';color:#f2c200;direction:ltr;text-align:right">${t}</td><td>${e}</td></tr>`).join('')}</table>
    </div>`;
  return page(`<div class="pad">
    ${head('سجل كاميرات المراقبة الداخلية', 'ك/٠١')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin-bottom:3mm">راجع الفني التسجيلات بين ٢٣:٠٠ و٠٠:٠٠، ودوّن كل حركة تظهر فيها. الوجوه بعيدة، والوصف بحسب اللباس.</div>
    ${block(C.stairs)}${block(C.garage)}
    ${note(`<b>ملاحظة الفني:</b> ${C.note}`)}
    ${foot(8, 1)}
  </div>`);
}

export function scenePhotos() {
  const pr = (key, label, sub, n, cap, rot) => `<div class="print" style="width:74%;margin:0 auto;transform:rotate(${rot}deg)"><div style="aspect-ratio:5/3;overflow:hidden">${slot(key, sceneStub(label, sub))}</div><div class="cap"><span>${cap}</span><b>#${n}</b></div><div class="tape" style="top:-10px;right:40%;transform:rotate(${-rot * 2}deg)"></div></div>`;
  return page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور مسرح الحادث (١/٢)', 'ص/٠١')}
    ${pr('c362-roof', 'جلسة السطح', 'السماعة والكوب والأريكة المزاحة', 'IMG_3301', 'جلسة الضحية على السطح — ٠٠:٢٥', -0.8)}
    ${pr('c362-pen', 'القلم قرب السور', 'محفور عليه H.B', 'IMG_3307', '③ القلم الفضي على أرض السطح، على بعد متر من السور', 1)}
    ${foot(9, 1)}
  </div>`, 'kraftbg') + page(`<div class="pad kraftbg" style="gap:6mm">
    ${head('صور مسرح الحادث (٢/٢)', 'ص/٠٢')}
    ${pr('c362-garden', 'الحديقة الخلفية', 'البلاط أسفل السطح', 'IMG_3312', '① موضع الجثة في الحديقة الخلفية — ٠٠:٣٠', -1)}
    ${pr('c362-kitchen', 'المطبخ', 'الشباك وباب درج الخدمة', 'IMG_3320', 'المطبخ: الشباك، وباب درج الخدمة في الزاوية — ٠٠:٤٠', 0.9)}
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
  const body = v ? `<span class="voice"><span class="pl"></span><span class="wv"></span><small>${v[1]} 🎤</small></span>` : `<span${/[ء-ي]/.test(m) ? '' : ' dir="ltr" style="text-align:left"'}>${m}</span>`;
  return `<div class="bub ${d}">${body}<i>${digits(t)}${d === 'out' ? ' ✓✓' : ''}</i></div>`;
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
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-bottom:4mm">لقطات شاشة من تطبيق المراسلة في هاتف فيصل سمير، فتحه الفني بإذن النيابة. الأوقات كما تظهر على الهاتف؛ ما لا تاريخ له فهو من يوم الحادث.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm;flex:1;align-items:start">
      <div style="display:grid;gap:5mm">${phone(S.CHATS[0], '23:58')}${phone(S.CHATS[2], '23:58')}</div>
      <div style="display:grid;gap:5mm">${phone(S.CHATS[1], '23:58')}${phone(S.CHATS[3], '23:58')}</div>
    </div>
    ${foot(10, 1)}
  </div>`);
}

export function workers() {
  const card = (w) => {
    const p = PEOPLE[w.key];
    return `<div style="display:flex;gap:6mm;border:1.5px solid #14213d;background:#fff;padding:5mm;margin-bottom:5mm">
      <div style="width:32mm;flex:none">${portrait(w.key, 32)}</div>
      <table class="fields" style="flex:1;margin:0;font-size:12.5px">${w.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${/[A-Z]/.test(v) && !/[ء-ي]/.test(v) ? `<span class="ltr">${v}</span>` : v}</td></tr>`).join('')}</table>
    </div>`;
  };
  return page(`<div class="pad">
    ${head('بيانات العاملين في البيت — مكتب الاستقدام', 'ع/٠٢')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin-bottom:4mm">صورة من ملفي العاملين المنزليين كما وردت من مكتب «النخبة للاستقدام»، أرفقها صاحب البيت بطلب من المحقق.</div>
    ${S.WORKERS.map(card).join('')}
    ${foot(11, 1)}
  </div>`);
}

// ---------- envelope 2 ----------
export function lab() {
  const L = S.LAB;
  return page(`<div class="pad">
    ${head('تقرير المختبر الجنائي', 'م.ج/٢٠٢٦/٠١٧٤', '<br>تاريخ التقرير: <b>25/04/2026</b>')}
    <div style="background:#14213d;color:#fff;padding:2.5mm 5mm;font-family:Plex;font-size:13px;line-height:1.7;margin-bottom:2mm"><b style="color:#f2c200">رد المختبر:</b> ${L.intro}</div>
    <div class="sec">النتائج</div>
    <table class="fields" style="font-size:13.5px">${L.items.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="margin:4mm auto 0;width:150mm;background:#0f1720;border-radius:6px;padding:4mm 6mm;color:#d7e3ea;font-family:Plex;font-size:12px">
      <div style="display:flex;justify-content:space-between;color:#7fd1a8;font-family:'Courier Prime'"><span>CLIP_02.wav</span><span>23:43:52 — 00:04</span></div>
      <svg viewBox="0 0 400 50" width="100%" height="50">${Array.from({ length: 80 }, (_, i) => { const h = i < 22 ? 6 + 38 * Math.abs(Math.sin(i * 1.7)) : i < 30 ? 4 : i < 38 ? 30 + 10 * Math.sin(i) : 3 + 6 * Math.abs(Math.sin(i * 3)); return `<rect x="${i * 5}" y="${25 - h / 2}" width="3" height="${h}" fill="${i < 22 ? '#f2c200' : '#7fd1a8'}"/>`; }).join('')}</svg>
      <div style="display:flex;justify-content:space-between;color:#9fb0ba;direction:ltr"><span>«هِنْدي!» — صوت امرأة</span><span>ارتطام وجرّ أثاث</span></div>
    </div>
    <div class="sig"><div>رئيس المختبر الجنائي<span class="hand">المختبر</span></div><div>${stamp('المختبر الجنائي', { size: 15, rot: 6, color: '#14213d' })}</div></div>
    ${foot(12, 2)}
  </div>`);
}

export function forensic() {
  const F = S.FORENSIC;
  return page(`<div class="pad">
    ${head('تقرير الطب الشرعي', F.no, '<br>تاريخ التقرير: <b>25/04/2026</b>')}
    <div class="abs" style="top:52mm;left:18mm">${stamp('عاجل', { size: 24, rot: 10 })}</div>
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">المتوفى</td><td>فيصل سمير — ٢٩ عاماً — ذكر — الطول ١٨١ سم</td></tr>
      <tr><td class="k">سبب الوفاة</td><td><b>${F.cause}</b></td></tr>
    </table>
    <div class="sec">النتائج</div>
    <table class="fields">${F.findings.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="display:flex;justify-content:center;margin:2mm 0 4mm">
      <svg viewBox="0 0 320 170" style="height:46mm"><g fill="none" stroke="#14213d" stroke-width="2.4">
        <path d="M20 70 Q90 50 160 62 L300 62 Q312 85 300 108 L160 108 Q90 120 20 100 Z"/></g>
        ${[[190, 70], [215, 72], [240, 74], [200, 100], [228, 98]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#7b3f8c" opacity=".6"/>`).join('')}
        <text x="160" y="150" text-anchor="middle" font-family="Plex" font-size="12" fill="#7b3f8c">كدمات على شكل أصابع — الساعد الأيمن (والأيسر مثله)</text>
        <text x="40" y="40" font-family="Plex" font-size="11" fill="#555">المرفق</text><text x="280" y="40" font-family="Plex" font-size="11" fill="#555">الرسغ</text></svg>
    </div>
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85"><b class="red" style="font-family:Plex">الخلاصة:</b> ${F.conclusion}</div>
    <div class="sig"><div>الطبيب الشرعي<span class="hand">الطب الشرعي</span></div><div>${stamp('الطب الشرعي', { size: 15, rot: -5, color: '#14213d', sub: 'نسخة المباحث' })}</div></div>
    ${foot(13, 2)}
  </div>`);
}

export function pharmacy() {
  const R = S.RECEIPT;
  return page(`<div class="pad kraftbg">
    <style>
      .rcpt{width:80mm;background:#fbfbf7;padding:6mm 5mm 9mm;font-family:Plex;font-size:12.5px;box-shadow:0 8px 20px rgba(0,0,0,.2);
        -webkit-mask: conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/10px 100%;}
      .rcpt .dash{border-top:1.5px dashed #888;margin:6px 0}
      .rcpt table{width:100%;border-collapse:collapse}.rcpt td{padding:2px 0}.rcpt td.c{text-align:center;width:12%}.rcpt td.n{text-align:left;font-family:'Courier Prime';width:24%}
      .rcpt .kv{display:flex;justify-content:space-between;font-size:11.5px}.rcpt .kv b{font-family:'Courier Prime';direction:ltr}
    </style>
    ${head('إيصال صيدلية من سيارة الضحية', 'ف/٠٢')}
    <div style="display:flex;gap:10mm;align-items:flex-start;margin-top:6mm">
      <div class="rcpt" style="transform:rotate(-2deg)">
        <div class="center" style="font-weight:700;font-size:20px">${R.shop}</div>
        <div class="center" style="font-size:11px">${R.branch}</div>
        <div class="dash"></div>
        <div class="kv"><span>رقم الإيصال</span><b>${digits(R.no)}</b></div>
        <div class="kv"><span>التاريخ والوقت</span><b>${R.when}</b></div>
        <div class="dash"></div>
        <table>${R.items.map((it) => `<tr><td>${it[0]}</td><td class="c">${it[1]}</td><td class="n">${it[2]}</td></tr>`).join('')}</table>
        <div class="dash"></div>
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px"><span>الإجمالي</span><span class="mono">${R.total} KD</span></div>
        <div style="font-size:11px;margin-top:3px">الدفع: ${R.pay}</div>
        <div class="dash"></div>
        <div class="center">${barcode(digits(R.no), 150, 28)}</div>
      </div>
      <div style="flex:1;background:#fff;padding:6mm 7mm;box-shadow:0 6px 18px rgba(0,0,0,.18);transform:rotate(1deg);margin-top:10mm">
        <div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:15px">ملاحظة المحقق</div>
        <p style="font-size:14px;line-height:1.85;margin-top:4px">${R.note}</p>
      </div>
    </div>
    ${foot(14, 2)}
  </div>`, 'kraftbg');
}

export function transfers() {
  const X = S.TRANSFERS;
  return page(`<div class="pad">
    ${head(X.title, 'م/٠٣', '<br>البنك: بنك الخليج الوطني')}
    <table style="width:100%;border-collapse:collapse;font-family:Plex;font-size:13px;margin-top:4mm">
      <tr style="background:#14213d;color:#fff"><th style="padding:6px;width:18%">التاريخ</th><th style="text-align:right;padding:6px">الجهة</th><th style="width:26%">المستفيد</th><th style="width:14%">المبلغ (د.ك)</th></tr>
      ${X.rows.map(([d, via, to, amt], i) => `<tr style="background:${i % 2 ? '#f3f1ea' : '#fff'}"><td class="center mono" style="padding:7px">${d}</td><td class="ltr" style="padding:7px;text-align:right">${via}</td><td class="center mono">${to}</td><td class="center mono">${amt}</td></tr>`).join('')}
    </table>
    <div style="margin-top:6mm">${note(`<b>ملاحظة المحقق:</b> ${X.note}`)}</div>
    ${foot(15, 2)}
  </div>`);
}

export function secondStatements() {
  const keys = ['rajesh', 'shahd', 'dana', 'sultan', 'hamad'];
  const block = (key) => {
    const st = S.SECOND[key], p = PEOPLE[key];
    return `<div style="border:1px solid #c8c2b4;background:#fff;padding:3mm 4mm;margin-bottom:3mm">
      <div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:14px">${p.name} <span class="muted" style="font-weight:400;font-size:11.5px">— ${st.when} — ${st.where}</span></div>
      <div class="qa" style="font-size:12.5px">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
    </div>`;
  };
  return page(`<div class="pad">
    ${head('محاضر إفادات ثانية (١/٢)', 'إ/١٠')}
    ${keys.slice(0, 2).map(block).join('')}
    ${foot(16, 2)}
  </div>`) + page(`<div class="pad">
    ${head('محاضر إفادات ثانية (٢/٢)', 'إ/١١')}
    ${keys.slice(2).map(block).join('')}
    ${foot(16, 2)}
  </div>`);
}

export function roofSearch() {
  const R = S.ROOF;
  return page(`<div class="pad">
    ${head('محضر تفتيش السطح وغرف الخدم', 'ت/٠٤')}
    <table class="fields" style="margin-top:4mm;font-size:14px">${R.rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="margin-top:6mm">${note(`<b>ملاحظة:</b> ${R.note}`)}</div>
    <div class="sig"><div>محرر المحضر<span class="hand">المحقق</span></div><div>${stamp('تفتيش بإذن النيابة', { size: 15, rot: -5, color: '#14213d' })}</div></div>
    ${foot(17, 2)}
  </div>`);
}

// ---------- envelope 3 ----------
export function solution() {
  const X = S.SOLUTION;
  return page(`<div class="pad">
    ${head('الحل — تقرير إغلاق القضية', 'ح/' + CASE.no)}
    <div class="abs" style="top:50mm;left:16mm">${stamp('مُغلقة', { size: 28, rot: -12, color: '#1f7a3a' })}</div>
    <div style="display:flex;gap:7mm;align-items:center;margin:3mm 0">
      <div style="width:36mm">${portrait('judy', 36)}</div>
      <div><div style="font-family:Plex;color:var(--red);font-weight:700">الجانية</div><div style="font-family:Plex;font-weight:700;font-size:24px;color:var(--navy)">${X.verdict}</div>
      <div style="font-size:13.5px;margin-top:4px;line-height:1.75"><b>الدافع:</b> ${X.motive}<br><b>الطريقة:</b> ${X.method}</div></div>
    </div>
    <div class="sec">ماذا حدث</div>
    <ol style="margin:0;padding-right:20px">${X.story.map((s) => `<li style="line-height:1.75;font-size:13px;margin-bottom:2px">${s}</li>`).join('')}</ol>
    ${foot(18, 3)}
  </div>`) + page(`<div class="pad">
    ${head('الحل — الخط الزمني ولماذا ليس الآخرون', 'ح/' + CASE.no)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">
      <div style="position:relative;margin:2mm 6mm 0 0;border-right:3px solid var(--navy);padding-right:6mm">
        ${X.timeline.map(([t, e]) => { const r = /جودي/.test(e); return `<div style="position:relative;margin-bottom:1.6mm"><span style="position:absolute;right:-8.4mm;top:4px;width:11px;height:11px;border-radius:50%;background:${r ? 'var(--red)' : 'var(--navy)'}"></span><b class="mono" style="display:inline-block;width:62px;color:${r ? 'var(--red)' : 'var(--navy)'};font-size:12.5px">${t}</b><span style="font-size:12px">${e}</span></div>`; }).join('')}
      </div>
      <div>
        <div class="sec" style="margin-top:0">الأدلة الحاسمة</div>
        <ul class="pts" style="font-size:12px">${X.keys.map((k) => `<li>${k}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="sec">لماذا ليس الآخرون</div>
    <table class="fields">${X.cleared.map(([k, v]) => `<tr><td class="k">${k}</td><td style="font-size:12px;line-height:1.6">${v}</td></tr>`).join('')}</table>
    <div class="center" style="margin-top:3mm;font-family:Plex;font-size:17px;color:var(--navy)">شكراً لكم أيها المحققون. القضية القادمة بانتظاركم…</div>
    ${foot(18, 3)}
  </div>`);
}
