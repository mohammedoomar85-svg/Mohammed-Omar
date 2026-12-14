// Vector art for case 108: the floor plan of the house and drawn stand-ins for the scene photos.
// Drop mystery/photos/<key>.jpg (see photos/PROMPTS-108.md) and the real photo replaces the drawing.
import { marker } from '../lib/art.mjs';

const T = (x, y, t, s = 15, fill = '#14213d', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Plex" font-weight="600" font-size="${s}" fill="${fill}" ${extra}>${t}</text>`;

// ---------------- floor plan ----------------
export function floorPlan108() {
  const wall = 'fill="none" stroke="#14213d" stroke-width="6"';
  const door = (x, y, r, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><line x1="0" y1="0" x2="${r}" y2="0" stroke="#fff" stroke-width="8"/><path d="M0 0 L0 ${-r} A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="#14213d" stroke-width="1.4"/><line x1="0" y1="0" x2="0" y2="${-r}" stroke="#14213d" stroke-width="2"/></g>`;
  return `<svg viewBox="0 0 1000 1240" width="100%">
    <rect width="1000" height="1240" fill="#f7f9fc"/>
    <!-- outer wall -->
    <rect x="30" y="30" width="940" height="1180" fill="none" stroke="#6b4f1d" stroke-width="10" stroke-dasharray="2 0"/>
    ${T(500, 22, 'السور الخارجي — ارتفاع ٣ م', 13, '#6b4f1d')}
    <!-- back garden (top) -->
    <rect x="40" y="40" width="920" height="250" fill="#e3f0dc"/>
    <circle cx="500" cy="160" r="46" fill="#bfe1ef" stroke="#14213d" stroke-width="3"/>${T(500, 166, 'نافورة', 13)}
    ${T(500, 80, 'الحديقة الخلفية', 20, '#2f6b2a')}
    <g transform="translate(900 70)"><rect x="-16" y="-10" width="32" height="20" rx="4" fill="#14213d"/><path d="M-16 0 L-40 22 L-40 -22 Z" fill="#14213d" opacity=".25"/></g>
    ${T(860, 112, 'كاميرا CAM-03', 12, '#b3261e')}
    <!-- house -->
    <rect x="80" y="300" width="840" height="560" ${wall}/>
    <!-- hall (right/middle) -->
    <line x1="520" y1="300" x2="520" y2="860" ${wall}/>
    ${T(720, 470, 'القاعة (الديوانية)', 22)}
    <rect x="600" y="520" width="240" height="60" rx="8" fill="#fff" stroke="#14213d" stroke-width="2"/>${T(720, 556, 'الأرائك', 12)}
    <rect x="850" y="380" width="50" height="60" fill="#fff" stroke="#14213d" stroke-width="2"/>${T(875, 460, 'طاولة', 11)}${T(875, 475, 'جانبية', 11)}
    ${marker(875, 360, 5, .8)}
    <rect x="600" y="640" width="90" height="56" rx="6" fill="#fff" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/>${T(645, 674, 'حافظة', 11, '#b3261e')}
    ${marker(710, 640, 6, .8)}
    <circle cx="840" cy="330" r="16" fill="#fff" stroke="#14213d" stroke-width="2"/><line x1="840" y1="330" x2="840" y2="320" stroke="#14213d" stroke-width="2"/><line x1="840" y1="330" x2="848" y2="333" stroke="#14213d" stroke-width="2"/>${T(800, 336, 'ساعة', 11)}
    <!-- back door of hall to garden -->
    <line x1="660" y1="300" x2="740" y2="300" stroke="#7bb6d4" stroke-width="10"/>${T(700, 292, 'باب خلفي', 11, '#2b6d8c')}
    <!-- corridor (vertical strip) -->
    <line x1="400" y1="300" x2="400" y2="860" ${wall}/>
    ${T(460, 580, 'الممر', 18, '#14213d', 'transform="rotate(-90 460 580)"')}
    ${door(520, 700, 40, 90)}
    <!-- study (left top) -->
    <line x1="80" y1="600" x2="400" y2="600" ${wall}/>
    ${T(240, 340, 'المكتب', 22)}
    <rect x="150" y="430" width="170" height="70" fill="#fff" stroke="#14213d" stroke-width="2"/>${T(235, 470, 'مكتب خشبي', 12)}
    ${marker(150, 430, 1, .8)}
    <path d="M140 515 l60 -8 l30 30 l-20 40 l-60 4 z" fill="none" stroke="#b3261e" stroke-width="3" stroke-dasharray="5 4"/>
    ${marker(200, 560, 2, .8)}
    <rect x="96" y="380" width="22" height="200" fill="#e9dcc3" stroke="#14213d" stroke-width="2"/>${T(107, 372, 'رف', 11)}
    ${marker(107, 400, 3, .8)}
    <line x1="80" y1="440" x2="80" y2="520" stroke="#7bb6d4" stroke-width="12"/>${T(60, 600, '', 11)}
    ${marker(66, 480, 4, .8)}
    <rect x="300" y="380" width="70" height="40" fill="#e6eef5" stroke="#14213d"/>${T(335, 405, 'خزانة', 11)}
    ${door(400, 560, 34, -90)}
    <rect x="404" y="548" width="12" height="22" fill="#b3261e"/>${T(430, 540, 'قفل', 10, '#b3261e')}
    <!-- bathroom + kitchen (left bottom) -->
    <line x1="80" y1="740" x2="400" y2="740" ${wall}/>
    ${T(240, 680, 'دورة المياه', 16)}${door(400, 690, 30, -90)}
    ${T(240, 810, 'المطبخ', 16)}${door(400, 820, 30, -90)}
    <!-- side passage outside study window -->
    <rect x="40" y="300" width="36" height="560" fill="#d8c7a6"/>
    ${T(58, 760, 'ممر جانبي — حوض زرع', 12, '#6b4f1d', 'transform="rotate(-90 58 760)"')}
    <!-- east wing -->
    <rect x="80" y="880" width="420" height="200" fill="#fff" stroke="#14213d" stroke-width="4"/>${T(290, 985, 'الجناح الشرقي (غرفة محمد)', 15)}
    <!-- courtyard + gate -->
    <rect x="520" y="880" width="400" height="200" fill="#ececec" stroke="#14213d" stroke-width="2" stroke-dasharray="8 6"/>${T(720, 985, 'الفناء والمواقف', 15)}
    ${door(720, 860, 40, 180)}${T(720, 850, 'المدخل', 11)}
    <rect x="620" y="1110" width="200" height="70" fill="#fff" stroke="#14213d" stroke-width="3"/>${T(720, 1150, 'غرفة الحارس', 14)}
    <line x1="840" y1="1210" x2="940" y2="1210" stroke="#fff" stroke-width="14"/>${T(890, 1195, 'البوابة', 14, '#b3261e')}
    <!-- compass -->
    <g transform="translate(120 1150)"><circle r="26" fill="#fff" stroke="#14213d" stroke-width="2"/><path d="M0 -22 L7 0 L0 -4 L-7 0 Z" fill="#b3261e"/><path d="M0 22 L7 0 L0 4 L-7 0 Z" fill="#14213d"/><text y="-30" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="14">N</text></g>
  </svg>`;
}

// ---------------- drawn scene stand-ins ----------------
const frame = (w, h, body, bg = '#2a2420') => `<svg viewBox="0 0 ${w} ${h}" width="100%" preserveAspectRatio="xMidYMid slice"><rect width="${w}" height="${h}" fill="${bg}"/>${body}<rect width="${w}" height="${h}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="20"/></svg>`;

// Study: desk, body outline, open window.
export function sceneStudy() {
  return frame(600, 400, `
    <rect x="0" y="260" width="600" height="140" fill="#5a4636"/>
    <rect x="40" y="40" width="120" height="190" fill="#9cc4dc" stroke="#e8e0cf" stroke-width="8"/><line x1="100" y1="40" x2="100" y2="230" stroke="#e8e0cf" stroke-width="6"/>
    <rect x="250" y="190" width="260" height="90" fill="#6d4a2f" stroke="#3a2718" stroke-width="4"/><rect x="340" y="160" width="80" height="34" fill="#a88a5c"/>
    <path d="M200 330 q40 -30 110 -10 l70 10 q20 20 -10 30 l-150 10 q-30 -10 -20 -40z" fill="none" stroke="#f2f2f2" stroke-width="4" stroke-dasharray="10 7"/>
    <circle cx="260" cy="284" r="10" fill="#7a1010"/>
    ${T(300, 385, 'المكتب — المشهد كما وُجد (رسم توضيحي)', 15, '#eee')}`);
}

// The two brass lion bookends: the left one faces the other way.
export function sceneBookends() {
  const lion = (x, flip) => `<g transform="translate(${x} 0) scale(${flip ? -1 : 1} 1)">
    <rect x="-60" y="250" width="120" height="30" fill="#a77b2c" stroke="#5a3d10" stroke-width="3"/>
    <path d="M-50 250 L-50 170 Q-40 120 0 118 Q40 120 46 160 L50 250 Z" fill="#c9952f" stroke="#5a3d10" stroke-width="3"/>
    <circle cx="20" cy="150" r="26" fill="#d9a63a" stroke="#5a3d10" stroke-width="3"/><circle cx="30" cy="146" r="4" fill="#3a2508"/>
    <path d="M40 160 l16 4" stroke="#5a3d10" stroke-width="3"/></g>`;
  return frame(600, 400, `
    <rect x="0" y="280" width="600" height="120" fill="#4b3424"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${215 + i * 28}" y="${140 + (i % 2) * 10}" width="24" height="${140 - (i % 2) * 10}" fill="${['#7b2d26', '#2e4a6b', '#6b5a2e', '#3d5a3a', '#7b2d26', '#4a3b6b'][i]}"/>`).join('')}
    ${lion(140, false)}${lion(460, false)}
    <rect x="80" y="275" width="120" height="8" fill="#e8d9a8" opacity=".7"/>
    ${marker(140, 100, 3, .9)}
    ${T(300, 380, 'المسندان على الرف — أحدهما بعكس اتجاه توأمه (رسم توضيحي)', 14, '#eee')}`, '#1f1a16');
}

// Window from outside: wet soil, no footprints.
export function sceneWindow() {
  return frame(600, 400, `
    <rect x="0" y="0" width="600" height="250" fill="#cdbf9f"/>
    <rect x="200" y="40" width="200" height="180" fill="#2b2b33" stroke="#f0eadc" stroke-width="10"/><path d="M200 40 L150 60 L150 230 L200 220Z" fill="#9cc4dc" stroke="#f0eadc" stroke-width="6"/>
    <rect x="0" y="250" width="600" height="150" fill="#3d2a1c"/>
    ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 47) % 600}" cy="${262 + ((i * 29) % 130)}" r="${2 + (i % 3)}" fill="#6a4a31"/>`).join('')}
    <rect x="0" y="246" width="600" height="8" fill="#6b5a40"/>
    ${marker(470, 300, 4, .9)}
    ${T(300, 385, 'تحت النافذة: تراب مبلل بلا آثار أقدام (رسم توضيحي)', 15, '#eee')}`);
}

// Side table in the hall: the reading glasses next to the coffee tray.
export function sceneGlasses() {
  return frame(600, 400, `
    <ellipse cx="300" cy="250" rx="250" ry="110" fill="#6d4a2f"/>
    <ellipse cx="380" cy="230" rx="110" ry="50" fill="#c0a060" stroke="#7a5a20" stroke-width="4"/>
    ${[0, 1, 2].map((i) => `<path d="M${330 + i * 40} 220 l16 0 l-3 22 l-10 0z" fill="#f3f0e6"/>`).join('')}
    <path d="M310 200 q20 -40 0 -60" fill="none" stroke="#c0a060" stroke-width="8"/>
    <g transform="translate(170 250) rotate(-12)" fill="none" stroke="#111" stroke-width="5"><circle cx="-35" cy="0" r="28"/><circle cx="35" cy="0" r="28"/><path d="M-7 -4 q7 -8 14 0"/><path d="M-63 -6 l-30 -14 M63 -6 l30 -14"/></g>
    ${marker(170, 200, 5, .9)}
    ${T(300, 385, 'الطاولة الجانبية في القاعة — ٢٣:٠٥ (رسم توضيحي)', 15, '#eee')}`, '#2b241f');
}

// Jasim's 22:06 photo of the hall: two people, the wall clock.
export function sceneHall() {
  const person = (x, label, tray) => `<g transform="translate(${x} 0)"><circle cx="0" cy="150" r="34" fill="#1a1a1a"/><path d="M-60 330 Q-56 200 0 196 Q56 200 60 330Z" fill="#1a1a1a"/>${tray ? '<rect x="20" y="232" width="70" height="10" fill="#c0a060"/>' : ''}<rect x="-55" y="338" width="110" height="24" rx="4" fill="#fff" opacity=".85"/>${T(0, 355, label, 13)}</g>`;
  return frame(600, 400, `
    <rect x="0" y="0" width="600" height="300" fill="#8a6f52"/><rect x="0" y="300" width="600" height="100" fill="#5c4532"/>
    <circle cx="520" cy="70" r="34" fill="#f3efe4" stroke="#3a2a1a" stroke-width="5"/><line x1="520" y1="70" x2="522" y2="44" stroke="#111" stroke-width="4"/><line x1="520" y1="70" x2="546" y2="72" stroke="#111" stroke-width="3"/>
    <rect x="440" y="240" width="60" height="60" fill="#6d4a2f"/>
    <rect x="80" y="250" width="240" height="60" rx="10" fill="#7b2d26"/>
    ${person(200, 'سامي', false)}${person(400, 'هيا', true)}
    ${T(300, 30, 'IMG_2214 — 22:06:41 (رسم توضيحي)', 14, '#fff')}`, '#3b2d22');
}
