// Builds the print-ready PDF for the card game "على الطاير" (a فز و العب game).
// Usage (from the repo root):  node print/ala-altayer/build.mjs
// Output: print/ala-altayer/ala-altayer-print.pdf
//   A4 pages, nine 63×88 mm cards per page (standard playing-card size) with cut lines.
//   Page order: rules, play deck (11 pages), category deck (7 pages), one back page per deck.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const fonts = pathToFileURL(join(here, '../../app/assets/fonts')).href;
const logoWhite = 'data:image/png;base64,' + readFileSync(join(here, '../../brand/out/logo-ar-white.png')).toString('base64');

const C = { plum: '#7B5CC9', pink: '#E25C9A', ink: '#16161A', muted: '#5E6070', bg: '#FFFBF2', sun: '#FFC23D', coral: '#F2604F', sea: '#0A7F96', line: '#E9DFC9' };
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = (n) => String(n).replace(/\d/g, (d) => AR[d]);

// ---------- the play deck ----------
// Letter cards: common letters ×3, less common ×2, the four "golden" (hard) letters ×1.
const LETTERS = [
  ...'بتجحخدرسشصعفقكلمن'.split('').flatMap((l) => [l, l, l]),
  ...'أزطغهوي'.split('').flatMap((l) => [l, l]),
];
const GOLDEN = 'ثذضظ'.split('');

// Action cards: [id, name, text, count]
const ACTIONS = [
  ['back', 'رجعة', 'الدور يرجع بالاتجاه المعاكس.', 4],
  ['skip', 'فوّت', 'اللاعب اللي بعدك يطوفه الدور.', 4],
  ['swap', 'عطني', 'بدّل كل كروتك مع لاعب تختاره.', 2],
  ['topic', 'سالفة جديدة', 'اقلب كرتين فئة واختار وحدة منهم تصير السالفة.', 6],
  ['wild', 'واسطة', 'جوكر: قل كلمة من السالفة بأي حرف تبيه.', 4],
  ['all', 'الكل يجاوب', 'اقلب كرت من الكومة. أول واحد يقول كلمة بحرفه ينزّل كرت من يده.', 3],
  ['plus', 'زود عليه', 'اللاعب اللي بعدك يسحب كرتين.', 3],
];

// ---------- the category deck: [category, example] ----------
// Main edition: only seven themes, each split into smaller categories. [category, example, theme]
const THEMES = { 'أكلات': '#F2604F', 'أفلام': '#7B5CC9', 'مسلسلات': '#E25C9A', 'سيارات': '#16161A', 'أندية': '#0A7F96', 'عواصم': '#E0A21B', 'دول': '#2E9E62' };
const T = (theme, list) => list.map(([c, e]) => [c, e, theme]);
const CATS = [
  ...T('أكلات', [['أكلات شعبية', 'مجبوس'], ['أكلات بحرية', 'زبيدي'], ['حلويات', 'لقيمات'], ['مشروبات', 'كرك'],
    ['فواكه', 'رمان'], ['خضار', 'باذنجان'], ['أكلات سريعة', 'برجر'], ['أكلات هندية', 'برياني'],
    ['أكلات إيطالية', 'بيتزا'], ['أكلات شامية', 'شاورما'], ['فطور', 'بيض'], ['أكلات رمضان', 'هريس'],
    ['مكسرات وتسالي', 'فستق'], ['أكلات العزايم', 'قوزي']]),
  ...T('أفلام', [['أفلام كرتون', 'الأسد الملك'], ['أفلام أجنبية', 'تايتانك'], ['أفلام رعب', ''], ['أفلام أكشن', ''],
    ['أفلام كوميدي', ''], ['أفلام مصرية', 'الناظر'], ['أبطال خارقين', 'سوبرمان'], ['شخصيات أفلام', '']]),
  ...T('مسلسلات', [['مسلسلات كويتية', 'درب الزلق'], ['مسلسلات خليجية', ''], ['مسلسلات مصرية', ''], ['مسلسلات تركية', 'قيامة أرطغرل'],
    ['مسلسلات سورية', 'باب الحارة'], ['مسلسلات أجنبية', 'فريندز'], ['مسلسلات كرتون', 'كابتن ماجد'], ['مسلسلات رمضان', ''],
    ['شخصيات مسلسلات', '']]),
  ...T('سيارات', [['ماركات سيارات', 'تويوتا'], ['سيارات يابانية', 'نيسان'], ['سيارات ألمانية', 'مرسيدس'], ['سيارات أمريكية', 'شفروليه'],
    ['سيارات فخمة', 'رولز رويس'], ['سيارات رياضية', 'فيراري'], ['موديلات سيارات', 'لاندكروزر']]),
  ...T('أندية', [['أندية كويتية', 'القادسية'], ['أندية سعودية', 'الهلال'], ['أندية خليجية', 'العين'], ['أندية إنجليزية', 'ليفربول'],
    ['أندية إسبانية', 'برشلونة'], ['أندية إيطالية', 'يوفنتوس'], ['أندية عربية', 'الأهلي'], ['منتخبات', 'البرازيل']]),
  ...T('عواصم', [['عواصم', 'الرياض'], ['عواصم عربية', 'عمّان'], ['عواصم أوروبية', 'باريس'], ['عواصم آسيوية', 'طوكيو'],
    ['عواصم أفريقية', 'نيروبي'], ['عواصم أمريكا', 'واشنطن']]),
  ...T('دول', [['دول', 'تونس'], ['دول عربية', 'لبنان'], ['دول أوروبية', 'إيطاليا'], ['دول آسيوية', 'الهند'],
    ['دول أفريقية', 'كينيا'], ['دول أمريكا', 'كندا'], ['دول جزر', 'المالديف'], ['دول تسافر لها', 'تركيا']]),
];


// The girls' edition swaps in this category deck; the play deck is shared.
const CATS_GIRLS = [
  ['أدوات مكياج', 'روج'], ['عطور وبخور', 'دهن عود'], ['أشياء بشنطة اليد', 'مراية'], ['أكسسوارات', 'خاتم'],
  ['أنواع الأحذية', 'كعب'], ['ملابس', 'عباية'], ['أقمشة', 'شيفون'], ['ألوان', 'موف'],
  ['تسريحات وشعر', 'ويفي'], ['العناية بالبشرة', 'ماسك'], ['أشياء بالصالون', 'سشوار'], ['أشياء تنحط بالشعر', 'بكلة'],
  ['أشياء بالعرس', 'زفة'], ['أشياء بالملكة', 'دبلة'], ['أشياء ليلة الحنا', 'نقش'], ['أشياء بالحفلة', 'كيكة'],
  ['أشياء بغرفة البنات', 'تسريحة'], ['أشياء بالكوفي', 'لاتيه'], ['مشروبات', 'موهيتو'], ['حلويات', 'تشيز كيك'],
  ['أكلات شعبية', 'هريس'], ['بهارات', 'زعفران'], ['ماركات عالمية', 'شانيل'], ['ماركات عطور', 'ديور'],
  ['ممثلات خليجيات', ''], ['مطربات', ''], ['مسلسلات وأفلام', ''], ['تطبيقات ومواقع', 'إنستقرام'],
  ['أسماء بنات', 'نورة'], ['أسماء أولاد', 'فهد'], ['أشياء بالمول', 'سلم كهربائي'], ['أشياء تنشرى أونلاين', 'فستان'],
  ['أشياء بالسفر', 'شنطة'], ['دول تسافرين لها', 'تركيا'], ['مدن سياحية', 'باريس'], ['أشياء بالبحر', 'محار'],
  ['أشياء بالكشتة', 'خيمة'], ['أشياء برمضان', 'فانوس'], ['أشياء بالعيد', 'عيدية'], ['هدايا', 'ورد'],
  ['ورود ونباتات', 'جوري'], ['حيوانات أليفة', 'قطو'], ['فواكه', 'فراولة'], ['أشياء بالمطبخ', 'قدر'],
  ['أشياء بالجامعة', 'محاضرة'], ['تخصصات جامعية', 'طب'], ['مهن', 'مهندسة'], ['رياضات', 'يوغا'],
  ['أشياء بالنادي الرياضي', 'دمبل'], ['أشياء تسوينها بالويكند', 'طلعة'], ['كلمات تقولها الأم', 'يمه'], ['أشياء تخليك تبكين', 'بصل'],
  ['صفات حلوة', 'حنونة'], ['صفات مزعجة', 'غيورة'], ['أفعال', 'رقص'], ['أشياء لونها وردي', 'بالون'],
  ['أشياء تلمع', 'ذهب'], ['أشياء ناعمة', 'حرير'], ['أشياء غالية', 'ألماس'], ['أجهزة كهربائية', 'مكواة'],
];

// ---------- card faces ----------
const shapes = `<span class="dots"><i class="d1"></i><i class="d2"></i><i class="d3"></i></span>`;

function letterCard(l, i, golden = false) {
  const col = golden ? C.sun : [C.coral, C.sea, C.ink][i % 3];
  return `<div class="card letter${golden ? ' golden' : ''}" style="--c:${col}">
    <span class="cn tl">${l}</span><span class="cn br">${l}</span>
    <div class="big">${l}</div>
    ${golden ? '<div class="gold-note">حرف ذهبي: نزّل معه كرت حرف ثاني</div>' : ''}
    <div class="name">على الطاير</div>
  </div>`;
}

const ICONS = {
  back: `<svg viewBox="0 0 100 100"><path d="M22 38h50M60 24l14 14-14 14" /><path d="M78 64H28M40 50 26 64l14 14" /></svg>`,
  skip: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" /><path d="M29 71 71 29" /></svg>`,
  swap: `<svg viewBox="0 0 100 100"><rect x="14" y="22" width="30" height="44" rx="5" /><rect x="56" y="34" width="30" height="44" rx="5" /><path d="M36 80q14 10 28 0M58 18q-14-10-28 0" /></svg>`,
  topic: `<svg viewBox="0 0 100 100"><rect x="26" y="14" width="48" height="72" rx="7" /><text x="50" y="66" text-anchor="middle">؟</text></svg>`,
  wild: `<svg viewBox="0 0 100 100"><path d="M50 14l10 25 27 2-21 17 7 27-23-15-23 15 7-27-21-17 27-2z" /></svg>`,
  all: `<svg viewBox="0 0 100 100"><circle cx="24" cy="44" r="10"/><circle cx="50" cy="36" r="10"/><circle cx="76" cy="44" r="10"/><path d="M10 78q14-20 28 0M36 70q14-20 28 0M62 78q14-20 28 0"/></svg>`,
  plus: `<svg viewBox="0 0 100 100"><rect x="18" y="26" width="34" height="50" rx="5" /><rect x="40" y="18" width="34" height="50" rx="5" /><text x="72" y="92" text-anchor="middle" class="t2">+٢</text></svg>`,
};
const ACOL = { back: C.sea, skip: C.coral, swap: C.ink, topic: C.sea, wild: C.ink, all: C.coral, plus: C.coral };

function actionCard([id, name, text]) {
  return `<div class="card action" style="--c:${ACOL[id]}">
    <div class="kind">كرت أكشن</div>
    <div class="icon">${ICONS[id]}</div>
    <h2>${name}</h2>
    <p>${text}</p>
    <div class="name">على الطاير</div>
  </div>`;
}

function refCard() {
  return `<div class="card ref">
    <h3>دورك؟ سوّ وحدة من هذي</h3>
    <ol>
      <li><b>نزّل حرف</b> وقل كلمة من السالفة تبدأ فيه</li>
      <li><b>العب كرت أكشن</b></li>
      <li><b>ما عندك؟</b> اسحب كرت ويروح الدور</li>
    </ol>
    <h3>تذكّر</h3>
    <ul>
      <li>«ال» التعريف ما تنحسب: «السالمية» على حرف س</li>
      <li>أ إ آ كلها حرف واحد</li>
      <li>ممنوع تكرار كلمة بنفس السالفة</li>
      <li>تأخرت لين يعدّون ١٠؟ اسحب كرت</li>
      <li>«ما تمشي!» = طعن، والأغلبية تقرر</li>
      <li>آخر كرت لازم يكون حرف</li>
    </ul>
    <div class="name">على الطاير</div>
  </div>`;
}

let CAT_COLS = [C.coral, C.sea, C.sun];
function catCard([cat, ex, theme], i) {
  const col = theme ? THEMES[theme] : CAT_COLS[i % 3];
  return `<div class="card cat" style="--c:${col}">
    <div class="band"><span>${theme || 'السالفة'}</span>${shapes}</div>
    <h2>${cat}</h2>
    <div class="ex">${ex ? `مثال: ${ex}` : ''}</div>
    <div class="name">على الطاير</div>
  </div>`;
}
function blankCat() {
  return `<div class="card cat blank" style="--c:${C.ink}">
    <div class="band"><span>السالفة</span>${shapes}</div>
    <div class="write">اكتب سالفة من عندك</div>
    <div class="line"></div>
    <div class="name">على الطاير</div>
  </div>`;
}

const backPlay = () => `<div class="card back-play">
  ${shapes}
  <div class="title">على<br>الطاير</div>
  <div class="sub">كرت لعب</div>
  <img src="${logoWhite}" alt="فز و العب">
</div>`;
let ED = '', BACK_CAT = C.sun, BACK_Q = C.coral;
const backCat = () => `<div class="card back-cat" style="background:${BACK_CAT}">
  <div class="q" style="color:${BACK_Q}">؟</div>
  <div class="title">السالفة</div>
  <div class="sub">على الطاير${ED ? ' · ' + ED : ''} · كرت فئة</div>
</div>`;

// ---------- assemble ----------
const play = [
  ...LETTERS.map((l, i) => letterCard(l, i)),
  ...GOLDEN.map((l, i) => letterCard(l, i, true)),
  ...ACTIONS.flatMap((a) => Array.from({ length: a[3] }, () => actionCard(a))),
  ...Array.from({ length: 4 }, refCard),
];

const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));
const sheet = (cards, label) => `<section class="sheet"><div class="grid">${cards.join('')}</div><div class="label">${label}</div></section>`;

const countLetters = LETTERS.length + GOLDEN.length;
const countActions = ACTIONS.reduce((s, a) => s + a[3], 0);

const rulesPage = (cats, CATS) => `<section class="sheet rules">
  <header>
    <div>
      <h1>على الطاير${ED ? ` <span class="ed">${ED}</span>` : ''}</h1>
      <p class="lead">لعبة كلمات سريعة: عندك حرف، وعندك سالفة، وعندك عشر ثواني. أول واحد يخلّص كروته يفوز.</p>
    </div>
    <div class="facts"><b>${ar('2–8')}</b> لاعبين<br><b>${ar('16')}+</b> سنة<br><b>${ar('15–20')}</b> دقيقة</div>
  </header>

  <div class="cols2">
    <div>
      <h2>بالعلبة</h2>
      <ul>
        <li><b>${ar(play.length)} كرت لعب</b>: ${ar(countLetters)} حرف (منها ${ar(GOLDEN.length)} حروف ذهبية)، ${ar(countActions)} أكشن، و${ar(4)} كروت ملخّص</li>
        <li><b>${ar(cats.length)} كرت سالفة</b>: ${ar(CATS.length)} فئة و${ar(3)} فاضية تكتب فيها من عندك</li>
      </ul>

      <h2>التجهيز</h2>
      <ol>
        <li>اخلطوا كروت اللعب لحالها وكروت السالفة لحالها.</li>
        <li>وزّعوا <b>${ar(7)} كروت لعب</b> لكل لاعب، والباقي كومة سحب مقلوبة بالنص.</li>
        <li>اقلبوا أول كرت سالفة جنب الكومة. هذي السالفة اللي تلعبون عليها.</li>
        <li>أصغر لاعب يبدأ، والدور يمشي مع عقارب الساعة.</li>
      </ol>

      <h2>دورك</h2>
      <p>سوّ وحدة بس من هذي الثلاث:</p>
      <ol>
        <li><b>نزّل كرت حرف</b> على المرمى وقل كلمة من السالفة تبدأ بنفس الحرف. السالفة «حلويات» وعندك «ل»؟ قل «لقيمات».</li>
        <li><b>العب كرت أكشن</b> ونفّذ اللي مكتوب فيه.</li>
        <li><b>ما عندك شي؟</b> اسحب كرت من الكومة، ويروح الدور للي بعدك.</li>
      </ol>

      <h2>الوقت</h2>
      <p>ما تحتاجون ساعة. إذا تأخرت، الباقين يعدّون بصوت عالي من ${ar(1)} لين ${ar(10)}. خلصوا العد وأنت ساكت؟ اسحب كرت ويروح دورك.</p>
    </div>

    <div>
      <h2>قواعد الكلمات</h2>
      <ul>
        <li><b>«ال» التعريف ما تنحسب.</b> «السالمية» تنحسب على حرف س.</li>
        <li>أ و إ و آ كلها حرف واحد.</li>
        <li>ممنوع تقول كلمة انقالت قبل على نفس السالفة.</li>
        <li><b>«ما تمشي!»</b> أي لاعب يقدر يطعن في كلمة. الكل يصوّت، والأغلبية تقرر، وإذا تعادلوا الكلمة تمشي. إذا انرفضت، ترجع الكرت ليدك وتسحب كرت زيادة.</li>
      </ul>

      <h2>الحروف الذهبية</h2>
      <p>ث ذ ض ظ صعبة، فلها مكافأة: لما تلعب واحد منها بكلمة صح، نزّل معه أي كرت حرف ثاني من يدك بدون كلمة.</p>

      <h2>كروت الأكشن</h2>
      <table>
        ${ACTIONS.map(([, n, t, c]) => `<tr><th>${n} <span>×${ar(c)}</span></th><td>${t}</td></tr>`).join('')}
      </table>

      <h2>الفوز</h2>
      <p>أول واحد يخلّص كروته يفوز. <b>آخر كرت لازم يكون حرف</b>، مو أكشن. إذا مر دور كامل والكل سحب، اقلبوا سالفة جديدة.</p>

      <h2>طرق ثانية تلعبون فيها</h2>
      <ul>
        <li><b>فرق:</b> ${ar(2)} ضد ${ar(2)} أو ${ar(3)} ضد ${ar(3)}، وأعضاء الفريق يقعدون بالتناوب. يفوز الفريق إذا خلّص واحد منهم.</li>
        <li><b>نقاط:</b> الفايز ياخذ نقطة عن كل كرت باقي بيد غيره. أول واحد يوصل ${ar(30)} نقطة يفوز باللعبة.</li>
      </ul>
    </div>
  </div>

  <footer>
    <span>للطباعة: صفحات الكروت على ورق مقوّى، وقصّوا على الخطوط. ظهر كروت اللعب واطبعوا ظهر السالفة بآخر الملف، كل صفحة بعدد صفحات الكروت اللي تبيها.</span>
    <span>لعبة من فز و العب</span>
  </footer>
</section>`;

const buildPages = (CATS) => {
  const cats = [...CATS.map(catCard), ...Array.from({ length: 3 }, blankCat)];
  return [
  rulesPage(cats, CATS),
  ...chunk(play, 9).map((c, i, a) => sheet(c, `كروت اللعب · صفحة ${ar(i + 1)} من ${ar(a.length)}`)),
  ...chunk(cats, 9).map((c, i, a) => sheet(c, `كروت السالفة · صفحة ${ar(i + 1)} من ${ar(a.length)}`)),
  sheet(Array.from({ length: 9 }, backPlay), 'ظهر كروت اللعب · اطبعوها ١١ مرة على ظهر صفحات كروت اللعب'),
  sheet(Array.from({ length: 9 }, backCat), 'ظهر كروت السالفة · اطبعوها ٧ مرات على ظهر صفحات السالفة'),
  ];
};

const css = `
@font-face { font-family: 'Baloo'; src: url('${fonts}/BalooBhaijaan2_800ExtraBold.ttf'); font-weight: 800; }
@font-face { font-family: 'Baloo'; src: url('${fonts}/BalooBhaijaan2_700Bold.ttf'); font-weight: 700; }
@font-face { font-family: 'Tajawal'; src: url('${fonts}/Tajawal_500Medium.ttf'); font-weight: 500; }
@font-face { font-family: 'Tajawal'; src: url('${fonts}/Tajawal_700Bold.ttf'); font-weight: 700; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html, body { margin: 0; }
body { font-family: 'Tajawal', sans-serif; color: ${C.ink}; font-size: 10pt; line-height: 1.45; direction: rtl; }
h1, h2, h3 { font-family: 'Baloo', 'Tajawal', sans-serif; margin: 0; line-height: 1.2; }
.sheet { width: 210mm; height: 297mm; position: relative; page-break-after: always; overflow: hidden; }
.grid { position: absolute; top: 12mm; left: 10.5mm; display: grid; grid-template-columns: repeat(3, 63mm); grid-template-rows: repeat(3, 88mm); outline: 0.2mm dashed #B9B2A2; }
.label { position: absolute; bottom: 8mm; left: 0; right: 0; text-align: center; font-size: 8pt; color: ${C.muted}; }
.card { position: relative; overflow: hidden; border: 0.2mm dashed #B9B2A2; background: ${C.bg}; padding: 5mm; display: flex; flex-direction: column; align-items: center; text-align: center; }
.card .name { position: absolute; bottom: 3.5mm; left: 0; right: 0; font-family: 'Baloo'; font-weight: 700; font-size: 7pt; color: ${C.muted}; }

.dots { display: inline-flex; gap: 1.6mm; align-items: center; }
.dots i { display: block; width: 3.4mm; height: 3.4mm; }
.dots .d1 { background: ${C.sun}; border-radius: 50%; }
.dots .d2 { background: ${C.coral}; border-radius: 0.6mm; }
.dots .d3 { width: 0; height: 0; border-left: 1.9mm solid transparent; border-right: 1.9mm solid transparent; border-bottom: 3.4mm solid ${C.sea}; }

/* letters */
.letter { justify-content: center; border-top: 4mm solid var(--c); }
.letter .big { font-family: 'Baloo'; font-weight: 800; font-size: 96pt; line-height: 1; color: var(--c); margin-top: -4mm; }
.letter .cn { position: absolute; font-family: 'Baloo'; font-weight: 800; font-size: 15pt; color: var(--c); line-height: 1; }
.letter .tl { top: 5mm; right: 5mm; } .letter .br { bottom: 9mm; left: 5mm; }
.golden { background: ${C.ink}; border-top-color: ${C.sun}; }
.golden .big { color: ${C.sun}; }
.golden .gold-note { color: #fff; font-weight: 700; font-size: 8pt; background: rgba(255,255,255,.1); border-radius: 99px; padding: 0.8mm 3mm; }
.golden .name { color: ${C.sun}; }

/* actions */
.action { background: var(--c); color: #fff; justify-content: flex-start; padding-top: 6mm; }
.action .kind { font-size: 7.5pt; font-weight: 700; opacity: .8; }
.action .icon svg { width: 30mm; height: 30mm; margin: 5mm 0 3mm; fill: none; stroke: #fff; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
.action .icon text { fill: #fff; stroke: none; font-family: 'Baloo'; font-weight: 800; font-size: 42px; }
.action .icon text.t2 { font-size: 30px; fill: ${C.sun}; }
.action h2 { font-size: 20pt; font-weight: 800; }
.action p { margin: 2mm 0 0; font-size: 9.5pt; font-weight: 700; line-height: 1.4; }
.action .name { color: rgba(255,255,255,.7); }

/* reference */
.ref { align-items: stretch; text-align: right; padding: 5mm 4.5mm; border-top: 4mm solid ${C.sun}; }
.ref h3 { font-size: 10pt; margin: 1mm 0 1mm; }
.ref ol, .ref ul { margin: 0 0 2mm; padding-inline-start: 4mm; font-size: 7.6pt; line-height: 1.38; }

/* categories */
.cat { background: #fff; padding: 0; justify-content: flex-start; }
.cat .band { width: 100%; background: var(--c); color: #fff; display: flex; justify-content: space-between; align-items: center; padding: 3mm 4mm; font-family: 'Baloo'; font-weight: 800; font-size: 11pt; }
.cat .band .dots { background: #fff; padding: 1mm 1.8mm; border-radius: 99px; }
.cat h2 { flex: 1; display: flex; align-items: center; padding: 0 5mm; font-size: 23pt; font-weight: 800; line-height: 1.15; }
.cat .ex { font-size: 9pt; color: ${C.muted}; margin-bottom: 11mm; font-weight: 700; }
.cat .write { margin-top: 26mm; font-weight: 700; color: ${C.muted}; }
.cat .line { width: 46mm; border-bottom: 0.4mm solid ${C.line}; margin-top: 12mm; }

/* backs */
.back-play { background: ${C.ink}; color: #fff; justify-content: center; gap: 3mm; }
.back-play .dots i { width: 5mm; height: 5mm; } .back-play .dots .d3 { width: 0; height: 0; border-left-width: 2.8mm; border-right-width: 2.8mm; border-bottom-width: 5mm; }
.back-play .title { font-family: 'Baloo'; font-weight: 800; font-size: 34pt; line-height: 1.05; }
.back-play .sub { font-size: 8pt; color: ${C.sun}; font-weight: 700; }
.back-play img { position: absolute; bottom: 5mm; width: 20mm; }
.back-cat { background: ${C.sun}; justify-content: center; }
.back-cat .q { font-family: 'Baloo'; font-weight: 800; font-size: 80pt; line-height: 1; color: ${C.coral}; }
.back-cat .title { font-family: 'Baloo'; font-weight: 800; font-size: 28pt; }
.back-cat .sub { font-size: 8pt; font-weight: 700; margin-top: 2mm; }

/* rules page */
.rules { padding: 13mm 14mm; font-size: 11pt; line-height: 1.5; }
.rules header { display: flex; justify-content: space-between; align-items: flex-end; gap: 8mm; border-bottom: 1mm solid ${C.ink}; padding-bottom: 4mm; margin-bottom: 4mm; }
.rules h1 { font-size: 34pt; font-weight: 800; }
.rules h1 .ed { font-size: 18pt; color: #fff; background: ${C.plum}; border-radius: 99px; padding: 0 4mm; vertical-align: middle; }
.rules .lead { margin: 1mm 0 0; font-size: 11.5pt; max-width: 115mm; }
.rules .facts { font-size: 9.5pt; text-align: left; white-space: nowrap; }
.rules .facts b { font-family: 'Baloo'; font-size: 12pt; color: ${C.coral}; }
.cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
.rules h2 { font-size: 14pt; margin: 4mm 0 1.2mm; color: ${C.sea}; }
.rules p { margin: 0 0 1.5mm; }
.rules ol, .rules ul { margin: 0 0 1.5mm; padding-inline-start: 5mm; }
.rules li { margin-bottom: 0.8mm; }
.rules table { width: 100%; border-collapse: collapse; font-size: 9.6pt; }
.rules th, .rules td { border-bottom: 0.3mm solid ${C.line}; padding: 1mm 1.5mm; text-align: right; vertical-align: top; }
.rules th { white-space: nowrap; font-family: 'Baloo'; font-weight: 700; }
.rules th span { color: ${C.muted}; font-family: 'Tajawal'; font-size: 8pt; }
.rules footer { position: absolute; bottom: 10mm; left: 14mm; right: 14mm; display: flex; justify-content: space-between; gap: 8mm; font-size: 8pt; color: ${C.muted}; border-top: 0.3mm solid ${C.line}; padding-top: 2mm; }
`;

const EDITIONS = [
  { file: 'ala-altayer-print', ed: '', cats: CATS, cols: [C.coral, C.sea, C.sun], back: C.sun, q: C.coral },
  { file: 'ala-altayer-banat-print', ed: 'نسخة البنات', cats: CATS_GIRLS, cols: [C.pink, C.plum, C.sea], back: C.pink, q: '#fff' },
];

// Render to PDF with the pre-installed Chromium.
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
for (const e of EDITIONS) {
  ED = e.ed; CAT_COLS = e.cols; BACK_CAT = e.back; BACK_Q = e.q;
  const pages = buildPages(e.cats);
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>على الطاير${ED ? ' · ' + ED : ''} · ملف الطباعة</title><style>${css}</style></head><body>${pages.join('\n')}</body></html>`;
  const htmlPath = join(here, `${e.file}.html`);
  writeFileSync(htmlPath, html);
  await page.goto(pathToFileURL(htmlPath).href);
  await page.waitForTimeout(800);
  await page.pdf({ path: join(here, `${e.file}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (process.argv.includes('--shots')) {
    await page.setViewportSize({ width: 794, height: 1123 });
    const secs = await page.$$('section.sheet');
    for (const i of [0, 12, 20]) if (secs[i]) await secs[i].screenshot({ path: join(here, `shot-${e.file}-${i}.png`) });
  }
  console.log(`Built ${pages.length} pages: ${play.length} play cards, ${e.cats.length + 3} category cards → print/ala-altayer/${e.file}.pdf`);
}
await browser.close();
