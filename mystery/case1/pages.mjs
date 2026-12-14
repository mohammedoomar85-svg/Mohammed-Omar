// HTML for every printed page of case 107. Each function returns one or more A4 <section class="page">.
import * as S from './story.mjs';
import { ar, seal, stamp, fingerprint, barcode, silhouette, slot, photoFile, floorPlan, scenePoolTable, scenePool, sceneSink, scenePills, sceneSequin } from '../lib/art.mjs';

const { CASE, PEOPLE } = S;
const esc = (s) => s; // story text is ours and may hold <b>

// ---------- shared pieces ----------
const head = (title, ref, extra = '') => `
  <div class="lh">
    ${seal(70)}
    <div class="t"><b>${CASE.unit}</b><span>${CASE.unitEn} · قسم القضايا الخاصة</span></div>
    <div class="meta">رقم الملف: <b>${CASE.code}</b><br>المرجع: <b>${ref}</b>${extra}</div>
  </div>
  ${title ? `<h1 class="doc-title">${title}</h1>` : ''}`;
const foot = (n, env) => `
  <div class="docfoot"><span>${CASE.unit} — ${CASE.code}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية. أي تشابه مع الواقع صدفة.</span><span>الظرف ${ar(env)} · دليل ${ar(n)}</span></div>`;
const page = (body, cls = 'paper') => `<section class="page ${cls}">${body}</section>`;

function portrait(key, w = 100) {
  const p = PEOPLE[key];
  return `<div class="mug" style="width:${w}%">${slot(p.photo, silhouette(p.sex))}<div class="plate">CID-107 · ${p.photo.toUpperCase()}</div></div>`;
}

// ---------- envelope labels ----------
export function envelopeLabels(qr) {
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
    ${lab(1, 'ملف القضية', 'البلاغ · المشتبه بهم · الإفادات · مسرح الحادث · الأدلة', 'ابدأوا من هنا')}
    ${lab(2, 'نتائج المختبر', 'الطب الشرعي · المختبر · أوراق من لابتوب الضحية', 'لا تفتحوه إلا لما يطلب منكم الموقع')}
    ${lab(3, 'الحل', 'الحقيقة الكاملة وخط الزمن', 'لا تفتحوه قبل ما تقدمون اتهامكم')}
    <div class="center muted" style="font-family:Plex;font-size:10px">اطبع على ورق ستيكر A4 وقص على الخطوط. يُلصق على ظرف بحجم C4.</div>
  </div>`);
}

// ---------- envelope 1 ----------
export function letter(qr, site) {
  return page(`<div class="pad">
    ${head('', 'ت/٠٠١')}
    <div class="abs" style="top:46mm;left:16mm">${stamp('سري', { size: 30, rot: -12 })}</div>
    <div class="abs" style="bottom:30mm;left:-10mm">${fingerprint(220, '#14213d', 0.06)}</div>
    <div style="margin-top:8mm;font-family:Plex;font-size:13px;color:var(--muted)">التاريخ: السبت ١٥ نوفمبر ٢٠٢٥</div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-bottom:8mm">الموضوع: <b style="color:var(--navy)">تكليف بمراجعة الملف ${CASE.code} — «${CASE.title}»</b></div>
    <div style="font-size:16px;line-height:2.05">${S.LETTER.map((p, i) => `<p style="font-size:16px;${i === 0 ? 'font-weight:700' : ''}">${p}</p>`).join('')}</div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:6mm">
      <div><div class="hand" style="font-size:34px">سعود الراشد</div><div style="font-family:Plex;font-size:13px">${CASE.chief}<br><span class="muted">رئيس ${CASE.unit}</span></div></div>
      <div class="center" style="font-family:Plex;font-size:11px;color:var(--navy)"><div style="border:1.5px solid var(--navy);padding:6px;background:#fff">${qr}</div><div style="margin-top:4px">موقع المباحث</div><div class="mono ltr" style="font-size:10px">${site}</div></div>
    </div>
    <div style="margin-top:8mm;border:1.5px solid var(--navy);background:#fff">
      <div class="sec" style="margin:0;display:block">محتويات الظرف ١</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10mm;padding:8px 12px;font-family:Plex;font-size:12.5px">
        ${['① رسالة التكليف', '② محضر البلاغ والمعاينة', '③ ملفات الأشخاص + ٦ صور', '④ محاضر الإفادات (٥)', '⑤ مخطط الشاليه', '⑥ صور مسرح الحادث (٤ صور)', '⑦ دفتر حركة البوابة', '⑧ صورة من هاتف طلال (صورة)', '⑨ محادثات هاتف الضحية', '⑩ فواتير المشتبه بهم'].map((t) => `<div>☐ ${t}</div>`).join('')}
      </div>
    </div>
    ${foot(1, 1)}
  </div>`);
}

export function rules(qr, site) {
  const steps = [
    ['افتحوا الظرف ١', 'اقرأوا رسالة المقدّم، والبلاغ، وملفات المشتبه بهم. وزّعوا الأوراق على الطاولة.'],
    ['حققوا', 'اقرأوا الإفادات، وقارنوا الأوقات مع دفتر البوابة والفواتير والرسايل. استخدموا ورقة المحقق لتسجيل الملاحظات.'],
    ['المختبر', 'لما تعرفون شنو لازم ينفحص، ادخلوا الموقع واختاروا الدليل. إذا كان صح، بيقول لكم تفتحون الظرف ٢.'],
    ['الاتهام', 'على الموقع، اختاروا مَن وكيف وليش. لازم الثلاثة يكونون صح. عندكم محاولات غير محدودة، بس كل محاولة غلط تتسجل في تقييمكم.'],
    ['الحل', 'الموقع يكشف لكم القصة كاملة. والظرف ٣ فيه الحل مطبوع إذا تبون تتأكدون بدون إنترنت.'],
  ];
  return page(`<div class="pad">
    <div class="center" style="margin-top:4mm">${seal(84)}</div>
    <div class="center" style="font-family:Plex;font-size:42px;color:var(--navy);font-weight:700;margin-top:4px">قيد التحقيق</div>
    <div class="center mono" style="letter-spacing:6px;font-size:12px;color:var(--red)">UNDER INVESTIGATION</div>
    <h1 class="doc-title" style="margin-top:6mm">طريقة اللعب</h1>
    <div class="doc-sub">القضية ${CASE.no}: «${CASE.title}» · ${CASE.players} · ${CASE.time} · العمر ${CASE.age}</div>
    <p style="text-align:center;font-size:15px;margin:0 8mm 6mm">إنتو فريق محققين. عندكم ملف حقيقي فيه كل الأوراق، وما في أحد بيعطيكم الجواب. اقرأوا، قارنوا، وارسموا الخط الزمني. القاتل كذب في مكان ما، ودوركم تلقونه.</p>
    <div style="display:grid;gap:4mm">
      ${steps.map(([t, d], i) => `<div style="display:flex;gap:12px;align-items:flex-start;background:#f3f1ea;border-right:5px solid var(--navy);padding:10px 14px">
        <div style="font-family:Plex;font-weight:700;font-size:30px;color:var(--red);line-height:1;width:30px;text-align:center">${ar(i + 1)}</div>
        <div><div style="font-family:Plex;font-weight:700;font-size:16px;color:var(--navy)">${t}</div><div style="font-size:14px;line-height:1.75">${d}</div></div></div>`).join('')}
    </div>
    <div style="display:flex;gap:6mm;margin-top:6mm;align-items:center">
      <div style="flex:1">
        <div class="sec">نصايح المحقق</div>
        <ul class="pts">
          <li>ما في دليل زايد بالصدفة، بس مو كل دليل يأشر على القاتل.</li>
          <li>الأوقات هي مفتاح القضية: رتبوها بالدقيقة.</li>
          <li>إذا علقتوا، في الموقع ٦ تلميحات بالترتيب. استخدموها وحدة وحدة.</li>
          <li>لا تفتحون أي ظرف قبل وقته، المتعة كلها في الاكتشاف.</li>
        </ul>
      </div>
      <div class="center" style="font-family:Plex;font-size:11px"><div style="border:1.5px solid var(--navy);padding:6px;background:#fff">${qr}</div><div class="mono ltr" style="font-size:10px;margin-top:3px">${site}</div></div>
    </div>
    <div class="docfoot"><span>قيد التحقيق — القضية ${CASE.no}</span><span class="fiction">جميع الأسماء والأماكن والأحداث خيالية. أي تشابه مع الواقع صدفة.</span><span>محتويات الملف: ٣ ظروف + ورقة المحقق</span></div>
  </div>`);
}

export function report() {
  const R = S.REPORT;
  return page(`<div class="pad">
    ${head('محضر بلاغ ومعاينة أولية', 'ب/٤٤١٢')}
    <div class="abs" style="top:58mm;left:20mm">${stamp('قيد التحقيق', { size: 22, rot: 9, color: '#14213d' })}</div>
    <table class="fields" style="margin-top:6mm">
      <tr><td class="k">وقت البلاغ</td><td>${R.at}</td></tr>
      <tr><td class="k">المُبلّغ</td><td>${R.by}</td></tr>
      <tr><td class="k">وصول الدورية</td><td>${R.arrive} — دورية مخفر الوفرة + الإسعاف</td></tr>
      <tr><td class="k">مكان الواقعة</td><td>${CASE.place}</td></tr>
      <tr><td class="k">المتوفى</td><td>بدر يوسف الحمدان — ٥٤ سنة — كويتي — مالك الشاليه</td></tr>
    </table>
    <div class="sec">ملخص البلاغ</div>
    <p>${R.summary}</p>
    <div class="sec">المعاينة الأولية لمسرح الحادث</div>
    <ul class="pts">${R.scene.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="sec">رأي الطبيب المناوب</div>
    <p>${R.doctor}</p>
    <table class="fields">
      <tr><td class="k">التصنيف المبدئي</td><td><b>${R.initial}</b></td></tr>
      <tr><td class="k">الحاضرون ليلة الواقعة</td><td>نوال الصالح (الزوجة) · خالد الحمدان (الأخ) · ريم النجار (المديرة المالية) · طلال السعيد (صديق) — وحارس البوابة رمضان عبدالحميد</td></tr>
    </table>
    <div style="background:#fff7e0;border:1px solid #e3c766;padding:10px 12px;font-size:14px;line-height:1.8"><b class="red" style="font-family:Plex">ملاحظة المحقق المناوب:</b> ${R.note}</div>
    <div class="sig"><div>محرر المحضر: ملازم أول / ناصر العبدالله<span class="hand">ناصر</span></div><div>ختم المخفر<div style="margin-top:4px">${stamp('مخفر الوفرة', { size: 16, rot: -6, color: '#14213d', sub: '١٤/١١/٢٠٢٥' })}</div></div></div>
    ${foot(2, 1)}
  </div>`);
}

function personCard(key) {
  const p = PEOPLE[key];
  return `<div class="pcard" style="display:flex;gap:6mm;align-items:flex-start;border:1px solid #c8c2b4;background:#fff;padding:4mm 5mm;position:relative">
    <div style="flex:1">
      <div style="font-family:Plex;font-size:12px;color:var(--red);font-weight:700;letter-spacing:.5px">${p.role}</div>
      <div style="font-family:Plex;font-weight:700;font-size:26px;color:var(--navy);line-height:1.3">${p.name}</div>
      <table class="fields" style="margin:8px 0">
        <tr><td class="k">العمر</td><td>${ar(p.age)} سنة</td></tr>
        <tr><td class="k">العمل</td><td>${p.job}</td></tr>
        ${p.car && p.car !== '—' ? `<tr><td class="k">السيارة</td><td>${p.car}</td></tr>` : ''}
      </table>
      <ul class="pts">${p.lines.map((l) => `<li>${l}</li>`).join('')}</ul>
    </div>
    ${key === 'badr' ? `<div class="abs" style="top:6mm;left:6mm">${stamp('وفاة', { size: 20, rot: -10 })}</div>` : ''}
  </div>`;
}

export function people() {
  // The portraits are separate photo prints (see prints.mjs), so the cards are text only.
  return page(`<div class="pad">
    ${head('ملفات الأشخاص', 'م/٠٠١')}
    <div class="muted" style="font-family:Plex;font-size:12px;margin:-2mm 0 3mm">صور الأشخاص مرفقة منفصلة (٦ صور). المشتبه بهم: نوال، خالد، ريم، طلال.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${['badr', 'ramadan', 'nawal', 'khalid', 'reem', 'talal'].map((k) => personCard(k)).join('')}</div>
    ${foot(3, 1)}
  </div>`);
}

export function statements() {
  return Object.entries(S.STATEMENTS).map(([key, st], i) => {
    const p = PEOPLE[key];
    return page(`<div class="pad">
      ${head('محضر إفادة', 'إ/٠' + (i + 1))}
      <div style="display:flex;gap:6mm;align-items:center;margin:4mm 0 2mm">
        <div style="width:28mm">${portrait(key)}</div>
        <table class="fields" style="flex:1;margin:0">
          <tr><td class="k">اسم المُفاد</td><td><b>${p.name}</b> — ${p.role}</td></tr>
          <tr><td class="k">الوقت والمكان</td><td>${st.when} — ${st.where}</td></tr>
          <tr><td class="k">المحقق</td><td>ملازم أول / ناصر العبدالله</td></tr>
        </table>
      </div>
      <div class="muted" style="font-family:Plex;font-size:11px;margin-bottom:2mm">* دُوّنت الإفادة بلهجة المُفاد كما قالها.</div>
      <div class="qa">${st.qa.map(([q, a]) => `<div class="q"><span class="who">المحقق:</span><span>${q}</span></div><div class="a"><span class="who">${p.short}:</span><span>${a}</span></div>`).join('')}</div>
      <div class="sig"><div>توقيع المُفاد<span class="hand">${p.short}</span></div><div>توقيع المحقق<span class="hand">ناصر</span></div></div>
      ${foot(4, 1)}
    </div>`);
  }).join('');
}

export function plan() {
  return page(`<div class="pad">
    ${head('مخطط الشاليه رقم ١٤ ومسرح الحادث', 'خ/٠١')}
    <div style="height:196mm;display:flex;justify-content:center;border:1px solid #9fb3d1;background:#f7f9fc">${floorPlan().replace('width="100%"', 'height="100%"')}</div>
    <div style="display:flex;gap:8mm;font-family:Plex;font-size:12px;margin-top:4mm;flex-wrap:wrap">
      <span>① كوب الكرك على طاولة المسبح</span><span>② مكان الجثة (الجهة العميقة، ٢٫٢ م)</span><span>③ النعال، وحدة مقلوبة، ٤٠ سم من الحافة</span><span>④ هاتف الضحية (غير مقفول)</span><span>⑤ ثلاثة أكواب مغسولة في مجلى المطبخ</span>
      <span><b class="red">- - -</b> سيارة لم تكن موجودة صباحاً</span><span>الرسم ليس بمقياس رسم دقيق</span>
    </div>
    ${foot(5, 1)}
  </div>`);
}

export function scenePhotos() {
  const pr = (key, art, n, cap, rot, w = '100%') => `<div class="print" style="width:${w};transform:rotate(${rot}deg)">${slot(key, art)}<div class="cap"><span>${cap}</span><b>#${n}</b></div><div class="tape" style="top:-10px;right:40%;transform:rotate(${-rot * 2}deg)"></div></div>`;
  return page(`<div class="pad kraftbg" style="gap:8mm">
    ${head('صور مسرح الحادث (١/٢)', 'ص/٠١')}
    ${photoFile('scene-body') ? pr('scene-body', '', 'IMG_0391', 'الجثة قبل الانتشال — ٧:٤٠ ص. ① طاولة المسبح ③ النعال.', -0.8) : ''}
    <div style="display:flex;gap:6mm;align-items:flex-start">
      ${pr('scene-pool', scenePool(), 'IMG_0398', 'بعد انتشال الجثة. ② مقابل موقع الجثة.', -1.2, '50%')}
      ${pr('scene-table', scenePoolTable(), 'IMG_0412', 'الطاولة: ① الكرك ④ الهاتف.', 1.4, '50%')}
    </div>
    ${foot(6, 1)}
  </div>`, 'kraftbg') + page(`<div class="pad kraftbg" style="gap:8mm">
    ${head('صور مسرح الحادث (٢/٢)', 'ص/٠٢')}
    ${pr('scene-sink', sceneSink(), 'IMG_0427', 'مجلى المطبخ: ⑤ ثلاثة أكواب مغسولة.', -1)}
    <div style="background:#fff;padding:8mm;box-shadow:0 6px 18px rgba(0,0,0,.18);transform:rotate(.8deg)">
      <div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:15px;margin-bottom:4px">سجل الصور — الأدلة المرقّمة</div>
      <table class="fields" style="margin:0">
        <tr><td class="k">①</td><td>كوب شاي كرك (بقايا) — طاولة المسبح. <i class="muted">تم التحفظ عليه.</i></td></tr>
        <tr><td class="k">②</td><td>موقع الجثة في الجهة العميقة (٢٫٢ م).</td></tr>
        <tr><td class="k">③</td><td>نعال الضحية — مقلوبة إحداهما — على بعد ٤٠ سم من الحافة.</td></tr>
        <tr><td class="k">④</td><td>هاتف الضحية (غير مقفول). <i class="muted">طُبعت المحادثات — انظر دليل ٩.</i></td></tr>
        <tr><td class="k">⑤</td><td>ثلاثة أكواب مغسولة على مجلى المطبخ.</td></tr>
      </table>
    </div>
    ${foot(6, 1)}
  </div>`, 'kraftbg');
}

export function gateBook() {
  return page(`<div class="pad" style="background:#f6f1e3">
    <style>
      .ledger{width:100%;border-collapse:collapse;background:repeating-linear-gradient(#fbf8ef 0 33px,#bcd0e6 33px 34px);font-family:Plex}
      .ledger th{background:#2c4a7a;color:#fff;font-size:12px;padding:6px;border:1px solid #2c4a7a}
      .ledger td{height:34px;border-left:1px solid #d99;padding:0 8px;font-family:Plex;color:#1d3c8a;font-size:15px;white-space:nowrap}
      .ledger td:first-child{font-family:'Courier Prime';font-weight:700;font-size:15px;direction:ltr;text-align:center}
      .ledger tr.hl td{}
    </style>
    <div style="display:flex;justify-content:space-between;align-items:end;border-bottom:2px solid #2c4a7a;padding-bottom:6px;margin-bottom:8px">
      <div style="font-family:Plex;font-weight:700;font-size:26px;color:#2c4a7a">مجمع لؤلؤة الخيران</div>
      <div style="font-family:Plex;font-size:13px;color:#2c4a7a;text-align:left">دفتر حركة البوابة الرئيسية<br><span class="hand" style="font-size:20px">ليلة الخميس ١٣ → الجمعة ١٤ نوفمبر</span></div>
    </div>
    <table class="ledger">
      <tr><th style="width:15%">الوقت</th><th style="width:9%">شاليه</th><th>السيارة / الاسم</th><th style="width:15%">الحركة</th><th style="width:17%">ملاحظات</th></tr>
      ${S.GATE.map((r) => `<tr><td>${r[0].replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}
      ${'<tr><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(3)}
    </table>
    <div style="display:flex;justify-content:space-between;margin-top:6mm;font-family:Plex;font-size:12px;color:#2c4a7a">
      <div>الحارس المناوب: رمضان عبدالحميد <span class="hand" style="font-size:22px">رمضان</span></div>
      <div>${stamp('نسخة مطابقة للأصل', { size: 15, rot: -4, color: '#14213d', sub: 'المباحث الجنائية' })}</div>
    </div>
    ${foot(7, 1)}
  </div>`, '');
}

export function partyPhoto() {
  return page(`<div class="pad kraftbg">
    ${head('صورة من هاتف طلال السعيد', 'ص/٠٣')}
    <div class="print" style="transform:rotate(-1.2deg);margin:4mm 6mm 0">${slot('sleeve', sceneSequin())}<div class="cap"><span>الخميس ١٣/١١ — ٩:٣١ م — مجلس الشاليه (مقطع مكبّر من الصورة)</span><b>IMG_7731</b></div><div class="tape" style="top:-10px;right:12%;transform:rotate(-8deg)"></div><div class="tape" style="top:-10px;left:12%;transform:rotate(6deg)"></div></div>
    <div style="background:#fff;padding:7mm 8mm;margin:8mm 10mm 0;box-shadow:0 6px 18px rgba(0,0,0,.18);transform:rotate(1deg)">
      <div style="font-family:Plex;font-weight:700;color:var(--navy);font-size:15px">ملاحظة المحقق:</div>
      <p style="margin:4px 0 0">طلال صوّر الحاضرين بالمجلس بعد العشا، والصورة الأصلية طلعت مهزوزة ومظلمة. هذا المقطع الوحيد الواضح فيها: كمّ ريم وهي ماسكة كوب الكرك.</p>
      <p style="margin:6px 0 0"><b>لبس الحاضرين (حسب إفادة طلال):</b> خالد دشداشة بيضاء · نوال جلابية بيج سادة · بدر دشداشة بيضاء · ريم عباءة سوداء بتطريز ذهبي لامع على الأكمام.</p>
      <div class="marker-note" style="font-size:20px;margin-top:6px;transform:rotate(-2deg)">ركّز على اللبس!</div>
    </div>
    ${foot(8, 1)}
  </div>`, 'kraftbg');
}

export function chats() {
  const phone = (c) => `
    <div class="phone">
      <div class="ph-bar"><span class="mono">12:58</span><span>●●● 4G ▮</span></div>
      <div class="ph-head"><span class="ph-back">‹</span><span class="ph-av">${c.with.trim()[0] === '+' ? '#' : c.with.trim()[0]}</span><div><b>${c.with}</b><small>${c.sub}</small></div></div>
      <div class="ph-body">${c.msgs.map(([d, t, m]) => `<div class="bub ${d}"><span>${m}</span><i>${t}${d === 'out' ? ' ✓✓' : ''}</i></div>`).join('')}</div>
    </div>`;
  const style = `<style>
    .phone{background:#0b141a;border-radius:22px;border:7px solid #1f1f1f;overflow:hidden;box-shadow:0 10px 26px rgba(0,0,0,.25);font-family:Plex;display:flex;flex-direction:column}
    .ph-bar{display:flex;justify-content:space-between;color:#fff;font-size:10px;padding:5px 14px 2px;direction:ltr}
    .ph-head{background:#1f2c34;color:#e9edef;display:flex;align-items:center;gap:8px;padding:8px 10px}
    .ph-head b{display:block;font-size:13px}.ph-head small{font-size:10px;color:#8696a0}
    .ph-back{font-size:22px;color:#8696a0}.ph-av{width:30px;height:30px;border-radius:50%;background:#53606a;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
    .ph-body{background:#0b141a radial-gradient(circle at 20% 20%,#11202a,#0b141a);padding:10px 10px 14px;display:flex;flex-direction:column;gap:6px;flex:1}
    .bub{max-width:84%;padding:6px 10px 4px;border-radius:9px;font-size:14px;line-height:1.6;color:#e9edef;display:flex;flex-direction:column}
    .bub i{font-style:normal;font-size:9.5px;color:#9fb0ba;align-self:flex-end;direction:ltr}
    .bub.in{background:#202c33;align-self:flex-start;border-top-right-radius:2px}
    .bub.out{background:#005c4b;align-self:flex-end;border-top-left-radius:2px}
  </style>`;
  const sheet = (a, b) => page(`<div class="pad">${style}
    ${head('محادثات من هاتف الضحية', 'هـ/٠١')}
    <div class="muted" style="font-family:Plex;font-size:11.5px;margin-bottom:4mm">لقطات شاشة مطبوعة من تطبيق المراسلة في هاتف بدر الحمدان (دليل ④). الأوقات كما تظهر على الهاتف.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7mm;flex:1;align-items:start"><div style="display:grid;gap:6mm">${a.map(phone).join('')}</div><div style="display:grid;gap:6mm">${b.map(phone).join('')}</div></div>
    ${foot(9, 1)}
  </div>`);
  return sheet([S.CHATS[0], S.CHATS[2]], [S.CHATS[1], S.CHATS[3]]);
}

export function receipts() {
  const K = S.RECEIPTS.khalid, T = S.RECEIPTS.talal;
  const line = (it) => `<tr><td>${it[0]}</td><td class="c">${it[1]}</td><td class="n">${it[2]}</td></tr>`;
  const r = (x, extra, rot) => `<div class="rcpt" style="transform:rotate(${rot}deg)">
    <div class="center" style="font-family:Plex;font-weight:700;font-size:20px">${x.shop}</div>
    <div class="center" style="font-size:11px">${x.branch}</div>
    <div class="dash"></div>
    ${extra}
    <div class="dash"></div>
    <table>${x.items.map(line).join('')}</table>
    <div class="dash"></div>
    <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px"><span>الإجمالي</span><span class="mono">${x.total} KD</span></div>
    <div style="font-size:11px;margin-top:3px">الدفع: ${x.pay}</div>
    <div class="dash"></div>
    <div class="center">${barcode(x.no.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 150, 28)}</div>
    <div class="center" style="font-size:11px">شكراً لزيارتكم</div>
  </div>`;
  return page(`<div class="pad kraftbg">
    <style>
      .rcpt{width:78mm;background:#fbfbf7;padding:6mm 5mm 9mm;font-family:Plex;font-size:12.5px;box-shadow:0 8px 20px rgba(0,0,0,.2);
        -webkit-mask: conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/10px 100%;}
      .rcpt .dash{border-top:1.5px dashed #888;margin:6px 0}
      .rcpt table{width:100%;border-collapse:collapse}.rcpt td{padding:2px 0}.rcpt td.c{text-align:center;width:14%}.rcpt td.n{text-align:left;font-family:'Courier Prime';width:26%}
      .rcpt .kv{display:flex;justify-content:space-between;font-size:11.5px}.rcpt .kv b{font-family:'Courier Prime';direction:ltr}
    </style>
    ${head('فواتير مقدّمة من المشتبه بهم', 'ف/٠١')}
    <div style="display:flex;justify-content:space-around;align-items:flex-start;flex:1;margin-top:4mm">
      <div><div class="marker-note" style="font-size:17px;margin-bottom:4px">قدّمها: خالد الحمدان</div>
      ${r(K, `<div class="kv"><span>رقم الفاتورة</span><b>${K.no}</b></div><div class="kv"><span>${K.table}</span></div><div class="kv"><span>فتح الطلب</span><b>${K.open}</b></div><div class="kv"><span>إغلاق الحساب</span><b>${K.close}</b></div>`, -2)}</div>
      <div style="margin-top:22mm"><div class="marker-note" style="font-size:17px;margin-bottom:4px">قدّمها: طلال السعيد</div>
      ${r(T, `<div class="kv"><span>طلب رقم</span><b>${T.no}</b></div><div class="kv"><span>وقت الطلب</span><b>${T.ordered}</b></div><div class="kv"><span>وقت التسليم</span><b>${T.delivered}</b></div><div class="kv"><span>العنوان</span></div><div style="font-size:11px">${T.to}</div><div class="kv" style="margin-top:4px"><span>توقيع المستلم:</span><span class="hand" style="font-size:22px;color:#222">طلال</span></div>`, 2.5)}</div>
    </div>
    ${foot(10, 1)}
  </div>`, 'kraftbg');
}

// Investigator's worksheet (not evidence).
export function worksheet() {
  const rows = S.SUSPECTS.map((k) => PEOPLE[k]);
  return page(`<div class="pad">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px double var(--navy);padding-bottom:6px">
      <div style="font-family:Plex;font-weight:700;font-size:28px;color:var(--navy)">ورقة المحقق</div><div class="mono" style="color:var(--red)">${CASE.code}</div></div>
    <div style="font-family:Plex;font-size:13px;color:var(--muted);margin-top:3mm">هذي ورقتكم إنتو: فاضية عشان تكتبون فيها وإنتو تحققون. اكتبوا اللي تلقونه عن كل مشتبه به، ورتبوا الأحداث على الخط الزمني بالدقيقة، وبالأخير اكتبوا اتهامكم.</div>
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k" style="width:18%">المشتبه به</td><td class="k" style="width:27%">الدافع</td><td class="k" style="width:27%">وينه وقت الوفاة؟</td><td class="k">تناقضات / ملاحظات</td></tr>
      ${rows.map((p) => `<tr style="height:21mm"><td><b style="font-family:Plex">${p.name}</b></td><td></td><td></td><td></td></tr>`).join('')}
    </table>
    <div class="sec">الخط الزمني</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(8,auto);grid-auto-flow:column;gap:0 8mm">
      ${['٢١:٠٠', '٢٢:٠٠', '٢٣:٠٠', '٢٣:٣٠', '٢٣:٤٥', '٠٠:٠٠', '٠٠:١٥', '٠٠:٣٠', '٠٠:٤٥', '٠٠:٥٠', '٠٠:٥٥', '٠١:٠٠', '٠١:٠٥', '٠١:١٠', '٠١:٢٠', '٠١:٣٠'].map((t) => `<div style="display:flex;gap:8px;border-bottom:1px solid #ccc;height:10mm;align-items:end;padding-bottom:2px"><b class="mono" style="color:var(--navy);width:44px">${t.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))}</b></div>`).join('')}
    </div>
    <div class="sec" style="margin-top:6mm">اتهامنا</div>
    <table class="fields"><tr style="height:12mm"><td class="k">مَن؟</td><td></td></tr><tr style="height:12mm"><td class="k">كيف؟</td><td></td></tr><tr style="height:12mm"><td class="k">ليش؟</td><td></td></tr></table>
    <div class="docfoot"><span>قيد التحقيق</span><span>اطبعوا نسخة لكل اثنين</span><span>ورقة عمل</span></div>
  </div>`);
}

// ---------- envelope 2 ----------
export function forensic() {
  const F = S.FORENSIC;
  return page(`<div class="pad">
    ${head('تقرير الطب الشرعي', F.no, '<br>تاريخ التقرير: <b>15/11/2025</b>')}
    <div class="abs" style="top:52mm;left:18mm">${stamp('عاجل', { size: 24, rot: 10 })}</div>
    <table class="fields" style="margin-top:4mm">
      <tr><td class="k">المتوفى</td><td>بدر يوسف الحمدان — ٥٤ سنة — ذكر</td></tr>
      <tr><td class="k">سبب الوفاة</td><td><b>${F.cause}</b></td></tr>
    </table>
    <div class="sec">النتائج</div>
    <table class="fields">${F.findings.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div style="display:flex;gap:6mm;align-items:center;margin:2mm 0 4mm">
      <div class="print" style="width:50%">${slot('lab-sequin', sceneSequin())}<div class="cap"><span>عينة F-03 تحت المجهر</span><b>×40</b></div></div>
      <div style="flex:1">
        <svg viewBox="0 0 200 260" width="100%" style="max-height:62mm"><g fill="none" stroke="#14213d" stroke-width="2.2">
          <circle cx="100" cy="36" r="26"/><path d="M60 72 Q100 62 140 72 L156 190 L44 190 Z"/><path d="M60 76 L28 170 M140 76 L172 170"/><path d="M70 190 L66 252 M130 190 L134 252"/></g>
          <ellipse cx="80" cy="96" rx="12" ry="8" fill="#7b3f8c" opacity=".55"/><ellipse cx="120" cy="96" rx="12" ry="8" fill="#7b3f8c" opacity=".55"/>
          <text x="100" y="126" text-anchor="middle" font-family="Plex" font-size="12" fill="#b3261e">كدمات أعلى الظهر</text>
          <text x="100" y="214" text-anchor="middle" font-family="Plex" font-size="11" fill="#555">منظر خلفي</text></svg>
      </div>
    </div>
    <div style="background:#fbeaea;border:1.5px solid var(--red);padding:10px 12px;font-size:14.5px;line-height:1.85"><b class="red" style="font-family:Plex">الخلاصة:</b> ${F.conclusion}</div>
    <div class="sig"><div>الطبيب الشرعي: د. منيرة الخالد<span class="hand">منيرة الخالد</span></div><div>${stamp('الطب الشرعي', { size: 15, rot: -5, color: '#14213d', sub: 'نسخة المباحث' })}</div></div>
    ${foot(11, 2)}
  </div>`);
}

export function lab() {
  const L = S.LAB, b = L.bottle.label;
  return page(`<div class="pad">
    ${head('تقرير المختبر الجنائي', 'م.ج/٢٠٢٥/١١٨٧', '<br>تاريخ التقرير: <b>15/11/2025</b>')}
    <div class="sec">الأدلة المرسلة من مسرح الحادث</div>
    <table class="fields">${L.items.map(([k, v]) => `<tr><td class="k">${k}</td><td>${v}</td></tr>`).join('')}</table>
    <div class="sec">دليل إضافي — بطلب المحقق</div>
    <p style="margin-bottom:6px">بعد ظهور «زولبيديم» في الكوب، تم البحث في الشاليه عن أي مصدر للدواء. عُثر على العلبة التالية في ${L.bottle.from}:</p>
    <div class="print" style="width:66%;margin:1mm auto 3mm;transform:rotate(-.8deg)">${slot('lab-pills', scenePills())}<div class="cap"><span>علبة الدواء ومحتواها بعد العد</span><b>LAB-22</b></div></div>
    <table class="fields">
      <tr><td class="k">ملصق الصيدلية</td><td>${b.pharmacy} — المريضة: <b>${b.patient}</b> — ${b.drug} — الكمية المصروفة: ${b.qty} — الجرعة: ${b.dose} — تاريخ الصرف: <b>${b.date}</b> — ${b.doctor}</td></tr>
      <tr><td class="k">عدد الأقراص الموجودة</td><td><b>${L.bottle.count}</b></td></tr>
      <tr><td class="k">البصمات</td><td>${L.bottle.prints}</td></tr>
    </table>
    <div class="marker-note" style="font-size:19px;transform:rotate(-1.5deg);margin-top:2mm">كم المفروض يكون باقي؟ 🤔</div>
    <div class="sig"><div>رئيس المختبر: م. عبدالعزيز الرومي<span class="hand">عبدالعزيز</span></div><div>${stamp('المختبر الجنائي', { size: 15, rot: 6, color: '#14213d' })}</div></div>
    ${foot(12, 2)}
  </div>`);
}

export function email() {
  const E = S.EMAIL;
  return page(`<div class="pad" style="background:#eef1f5">
    <div style="font-family:Plex;font-size:11px;color:var(--muted);display:flex;justify-content:space-between;margin-bottom:3mm"><span>طباعة من لابتوب الضحية — تم استخراجها بواسطة المباحث</span><span class="mono">CID-107 / LAPTOP-01</span></div>
    <div style="background:#fff;border:1px solid #c9d1dc;box-shadow:0 8px 24px rgba(0,0,0,.12);flex:1;display:flex;flex-direction:column">
      <div style="background:#1f3b63;color:#fff;font-family:Plex;padding:8px 14px;display:flex;justify-content:space-between;font-size:13px"><span>✉ البريد — مسودات</span><span class="mono" style="font-size:11px">sanbouk-kw.com</span></div>
      <div style="padding:6mm 9mm;font-family:Plex">
        <div style="background:#fff4d6;border:1px solid #e9cc78;color:#7a5a00;font-size:12.5px;padding:6px 10px;margin-bottom:5mm">⚠ ${E.saved}</div>
        <table style="width:100%;font-size:13px;border-collapse:collapse">
          <tr><td style="width:18%;color:var(--muted);padding:4px 0">من:</td><td class="ltr" style="text-align:right">${E.from.replace('<', '&lt;').replace('>', '&gt;')}</td></tr>
          <tr><td style="color:var(--muted);padding:4px 0">إلى:</td><td class="ltr" style="text-align:right">${E.to.replace('<', '&lt;').replace('>', '&gt;')}</td></tr>
          <tr><td style="color:var(--muted);padding:4px 0">الموضوع:</td><td><b>${E.subject}</b></td></tr>
        </table>
        <div style="border-top:1px solid #dde3ea;margin:4mm 0"></div>
        ${E.body.map((p) => `<p style="font-family:Plex;font-size:16.5px;line-height:2.1">${p}</p>`).join('')}
        <div style="margin-top:8mm;border:1px solid #dde3ea;border-radius:8px;padding:10px 12px;display:flex;align-items:center;gap:10px;width:62%"><span style="background:#c0392b;color:#fff;font-weight:700;font-size:11px;padding:6px 7px;border-radius:4px">PDF</span><span><b class="mono" style="font-size:13px">statement_Jan-Oct_2025.pdf</b><br><span class="muted" style="font-size:11px">مرفق — ٢٤٨ KB — (انظر دليل ١٤)</span></span></div>
      </div>
    </div>
    ${foot(13, 2)}
  </div>`, '');
}

export function bank() {
  const B = S.BANK;
  return page(`<div class="pad">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #0b5d3b;padding-bottom:6px">
      <div style="font-family:Plex;font-weight:700;font-size:26px;color:#0b5d3b">${B.bank}</div>
      <div style="font-family:Plex;font-size:12px;text-align:left">كشف حساب<br><span class="mono">Statement of Account</span></div>
    </div>
    <table class="fields" style="margin-top:4mm"><tr><td class="k">الحساب</td><td>${B.account}</td></tr><tr><td class="k">الفترة</td><td>${B.period}</td></tr></table>
    <table style="width:100%;border-collapse:collapse;font-family:Plex;font-size:12.5px">
      <tr style="background:#0b5d3b;color:#fff"><th style="padding:6px;width:18%">التاريخ</th><th style="text-align:right;padding:6px">البيان</th><th style="width:22%;padding:6px">مدين (د.ك)</th></tr>
      ${B.rows.map(([d, t, v, f], i) => `<tr style="background:${i % 2 ? '#f3f6f4' : '#fff'}"><td class="mono center" style="padding:5px">${d}</td><td style="padding:5px;${f ? 'background:rgba(255,230,0,.45)' : ''}">${t}</td><td class="mono" style="text-align:left;padding:5px 10px">${v}</td></tr>`).join('')}
    </table>
    <div class="hand" style="font-size:24px;margin-top:6mm;transform:rotate(-2deg);color:#1d3c8a">${B.note.replace('ملاحظة بخط اليد على الكشف: ', '').replace(/[«»]/g, '')}</div>
    <div class="muted" style="font-family:Plex;font-size:11px;margin-top:2mm">* التظليل والملاحظة من الضحية نفسه (وُجدت الورقة في حقيبة اللابتوب).</div>
    ${foot(14, 2)}
  </div>`);
}

export function registry() {
  const R = S.REGISTRY;
  return page(`<div class="pad" style="background:#fbfaf5">
    <div class="center" style="border:3px double #6b4f1d;padding:6mm 8mm;flex:1;display:flex;flex-direction:column;position:relative">
      <div class="abs" style="inset:0;display:grid;place-items:center;pointer-events:none">${fingerprint(300, '#6b4f1d', 0.05)}</div>
      <div style="font-family:Plex;font-size:12px;color:#6b4f1d">مستخرج إلكتروني — بوابة البيانات التجارية</div>
      <div style="font-family:Plex;font-weight:700;font-size:30px;color:#6b4f1d;margin:3mm 0">شهادة بيانات سجل تجاري</div>
      <div class="mono" style="font-size:12px;letter-spacing:2px;color:#6b4f1d">COMMERCIAL REGISTRATION EXTRACT</div>
      <table class="fields" style="margin-top:8mm;text-align:right">
        <tr><td class="k">اسم الشركة</td><td><b>${R.name}</b></td></tr>
        <tr><td class="k">رقم السجل</td><td>${R.no}</td></tr>
        <tr><td class="k">تاريخ القيد</td><td>${R.date}</td></tr>
        <tr><td class="k">رأس المال</td><td>${R.capital}</td></tr>
        <tr><td class="k">المالك / الشركاء</td><td><b>${R.owner}</b> — ${R.share}</td></tr>
        <tr><td class="k">العنوان</td><td>${R.address}</td></tr>
        <tr><td class="k">النشاط</td><td>${R.activity}</td></tr>
        <tr><td class="k">عدد العمال المسجلين</td><td>${R.employees}</td></tr>
      </table>
      <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:end">${barcode('CR488120', 170, 30)}<div class="muted" style="font-family:Plex;font-size:11px">طُلب المستخرج بتاريخ ١٥/١١/٢٠٢٥ بطلب من المباحث الجنائية</div></div>
    </div>
    ${foot(15, 2)}
  </div>`, '');
}

// ---------- envelope 3 ----------
export function solution() {
  const X = S.SOLUTION;
  return page(`<div class="pad">
    ${head('الحل — تقرير إغلاق القضية', 'ح/١٠٧')}
    <div class="abs" style="top:50mm;left:16mm">${stamp('مُغلقة', { size: 28, rot: -12, color: '#1f7a3a' })}</div>
    <div style="display:flex;gap:7mm;align-items:center;margin:4mm 0">
      <div style="width:40mm">${portrait('reem')}</div>
      <div><div style="font-family:Plex;color:var(--red);font-weight:700">الجاني</div><div style="font-family:Plex;font-weight:700;font-size:26px;color:var(--navy)">${X.verdict}</div>
      <div style="font-size:15px;margin-top:4px"><b>الدافع:</b> كشف الاختلاس (٣٨٬٤٥٠ د.ك) قبل اجتماع الأحد مع المحامي.<br><b>الطريقة:</b> ٨ أقراص من دواء نوال في كوب الكرك، ثم دفع الضحية في المسبح.</div></div>
    </div>
    <div class="sec">ماذا حدث</div>
    <ol style="margin:0;padding-right:20px">${X.story.map((s) => `<li style="line-height:1.8;font-size:13.8px;margin-bottom:3px">${s}</li>`).join('')}</ol>
    <div class="sec">لماذا ليس الآخرون</div>
    <table class="fields">${X.cleared.map(([k, v]) => `<tr><td class="k">${k}</td><td style="font-size:13px">${v}</td></tr>`).join('')}</table>
    ${foot(16, 3)}
  </div>`) + page(`<div class="pad">
    ${head('الحل — الخط الزمني الكامل', 'ح/١٠٧')}
    <div style="position:relative;margin:6mm 10mm 0 0;border-right:3px solid var(--navy);padding-right:8mm">
      ${X.timeline.map(([t, e]) => `<div style="position:relative;margin-bottom:5.2mm"><span style="position:absolute;right:-10.6mm;top:5px;width:13px;height:13px;border-radius:50%;background:${/ريم/.test(e) ? 'var(--red)' : 'var(--navy)'}"></span><b class="mono" style="display:inline-block;width:64px;color:${/ريم/.test(e) ? 'var(--red)' : 'var(--navy)'};font-size:15px">${t.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))}</b><span style="font-size:15px">${e}</span></div>`).join('')}
    </div>
    <div class="sec">الأدلة الحاسمة</div>
    <ul class="pts">
      <li><b>الكذبة:</b> ريم قالت إنها طلعت ١٢:١٥، ودفتر البوابة يقول ١:٠٩، وطلال شاف سيارتها ١٢:٤٥.</li>
      <li><b>الوسيلة:</b> ريم سوت كوب بدر لحاله، ودخلت حمام نوال (وأنكرت). نقص من العلبة ٨ أقراص.</li>
      <li><b>الدليل المادي:</b> ترتر ذهبي تحت أظافر الضحية، من عباءة ريم المطرزة (صورة هاتف طلال).</li>
      <li><b>الدافع:</b> «الخط الذهبي» مملوكة لفراس عادل النجار، أخو ريم. والتحويلات معتمدة بصلاحيتها.</li>
    </ul>
    <div class="center" style="margin-top:auto;font-family:Plex;font-size:22px;color:var(--navy)">شكراً لكم أيها المحققون. القضية القادمة بانتظاركم…</div>
    ${foot(16, 3)}
  </div>`);
}

// ---------------- offline host sheet (play-test without the website) ----------------
// The host knows the solution and plays the part of the website: lab check, hints, accusation.
export function hostSheet() {
  const opt = (list, ok) => list.map(([k, t]) => `<li style="${k === ok ? 'font-weight:700;color:#1f7a3a' : ''}">${t}${k === ok ? ' ✔' : ''}</li>`).join('');
  const F = S.FINAL;
  const box = (title, body) => `<div style="background:#f3f1ea;border-right:5px solid var(--navy);padding:8px 12px;margin-top:3mm"><b style="font-family:Plex;color:var(--navy);font-size:14px">${title}</b><div style="font-size:12.5px;line-height:1.65">${body}</div></div>`;
  return page(`<div class="pad">
    ${head('ورقة المضيف — تجربة بدون موقع', 'تجربة')}
    <div style="color:#b3261e;font-weight:700;font-family:Plex">سري: لا يشوفها غير المضيف. إنت اليوم «الموقع».</div>
    ${box('قبل البداية', 'عطهم ورقة طريقة اللعب، وورقتين محقق، والظرف ١ مع الصور الـ ١١ بس. خل الظرف ٢ والظرف ٣ عندك. قل لهم: «إذا تبون ترسلون دليل للمختبر، أو تبون تلميح، أو جاهزين تتهمون، تعالوا لي». سجّل الوقت.')}
    ${box('المرحلة ١ — المختبر', `اسألهم: <b>${S.STAGE1.q}</b><br>${S.STAGE1.options.map(([k, t]) => k === S.STAGE1.answer ? `<b style="color:#1f7a3a">${t} ✔</b>` : t).join(' · ')}<br>
      <b>إذا غلط</b> قل لهم: «${S.STAGE1.wrong}»<br><b>إذا صح:</b> عطهم <b>الظرف ٢</b>.`)}
    ${box('التلميحات — وحدة وحدة وبالترتيب، بس إذا طلبوها', `<ol style="margin:3px 0">${S.HINTS.map((h) => `<li>${h}</li>`).join('')}</ol>`)}
    ${box('المرحلة ٢ — الاتهام', `لازم يقولون الثلاثة مع بعض. إذا واحد منهم غلط، قل «الاتهام مرفوض» بس، لا تقول أي واحد غلط.
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;margin-top:2px">
        <div><b>${F.who.q}</b><ul style="margin:0">${opt(F.who.options, F.answer.who)}</ul></div>
        <div><b>${F.how.q}</b><ul style="margin:0">${opt(F.how.options, F.answer.how)}</ul></div>
        <div><b>${F.why.q}</b><ul style="margin:0">${opt(F.why.options, F.answer.why)}</ul></div>
      </div>إذا الثلاثة صح: عطهم <b>الظرف ٣</b> وخلهم يقرون الحل بصوت عالي.`)}
    ${box('سجّل للتجربة', 'كم دقيقة لين المختبر؟ ______ &nbsp; كم دقيقة لين الحل؟ ______ &nbsp; كم تلميح؟ ______ &nbsp; كم اتهام غلط؟ ______<br>وين علقوا؟ ________________________________________ &nbsp; وش عجبهم؟ ________________________________')}
    <div class="docfoot"><span>قيد التحقيق — ورقة المضيف</span><span>${CASE.code}</span></div>
  </div>`);
}
