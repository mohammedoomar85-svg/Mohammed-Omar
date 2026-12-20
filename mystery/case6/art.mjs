// Vector art for case 903: the chalet plan of «مزرعة السدرة». Scene photos reuse the case-362 stand-in until the real photos exist.
import { marker } from '../lib/art.mjs';
export { sceneStub } from '../case3/art.mjs';

const T = (x, y, t, s = 15, fill = '#14213d', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Plex" font-weight="600" font-size="${s}" fill="${fill}" ${extra}>${t}</text>`;
const room = (x, y, w, h, label, s = 15, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#14213d" stroke-width="3"/>${T(x + w / 2, y + h / 2 + 5, label, s)}`;
const door = (x, y, w = 44, vertical = false) => vertical
  ? `<rect x="${x - 4}" y="${y}" width="8" height="${w}" fill="#f7f9fc"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + w}" stroke="#a0703a" stroke-width="4" stroke-dasharray="4 3"/>`
  : `<rect x="${x}" y="${y - 4}" width="${w}" height="8" fill="#f7f9fc"/><line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#a0703a" stroke-width="4" stroke-dasharray="4 3"/>`;
const win = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7bb6d4" stroke-width="9"/>`;
const compass = (x, y) => `<g transform="translate(${x} ${y})"><circle r="26" fill="#fff" stroke="#14213d" stroke-width="2"/><path d="M0 -22 L7 0 L0 -5 L-7 0 Z" fill="#b3261e"/><path d="M0 22 L7 0 L0 5 L-7 0 Z" fill="#14213d"/>${T(0, -30, 'ش', 13, '#b3261e')}</g>`;

// Back yard at the top, the chalet in the middle, the front yard and the gate at the bottom.
export function chaletPlan() {
  return `<svg viewBox="0 0 1000 1120" width="100%">
    <rect width="1000" height="1120" fill="#f7f9fc"/>
    <!-- back yard (sand) -->
    <rect x="40" y="40" width="920" height="270" fill="#efe2c4"/>
    ${T(500, 80, 'الحوش الخلفي (رمل)', 20, '#7a5b1d')}
    <circle cx="520" cy="190" r="46" fill="#5a3d10" opacity=".85"/><circle cx="520" cy="190" r="22" fill="#e07b22"/>
    ${T(520, 262, 'الشبّة وجلسة السهرة', 14, '#7a5b1d')}
    <rect x="690" y="140" width="150" height="70" fill="#fff" stroke="#8a7f66" stroke-width="2"/>${T(765, 182, 'أسطوانات الغاز', 12, '#5c5340')}

    <!-- chalet -->
    <rect x="80" y="310" width="840" height="500" fill="none" stroke="#14213d" stroke-width="8"/>
    <rect x="80" y="310" width="180" height="210" fill="#fff7e0" stroke="#14213d" stroke-width="3"/>${T(150, 505, 'الغرفة ٤', 17)}
    ${room(260, 310, 170, 210, 'الغرفة ٣', 17)}
    ${room(430, 310, 170, 210, 'الغرفة ٢', 17)}
    ${room(600, 310, 160, 210, 'الغرفة ١', 17)}
    <rect x="760" y="310" width="40" height="210" fill="#eef2f8" stroke="#14213d" stroke-width="3"/>
    ${room(800, 310, 120, 210, 'المطبخ', 15, '#fdf3e3')}
    <rect x="80" y="520" width="840" height="80" fill="#eef2f8" stroke="#14213d" stroke-width="3"/>
    ${T(430, 567, 'الممر', 15, '#556')}
    ${room(80, 600, 180, 210, 'الغرفة ٥', 17)}
    ${room(260, 600, 140, 210, 'الحمّام', 14, '#eaf4f8')}
    ${room(400, 600, 520, 210, 'الصالة', 18)}
    <!-- room doors on the corridor -->
    ${door(150, 520)}${door(320, 520)}${door(490, 520)}${door(650, 520)}${door(150, 600)}${door(300, 600)}${door(820, 520, 50)}
    <!-- back door from the corridor's end to the yard -->
    <rect x="760" y="300" width="40" height="18" fill="#a0703a"/>${T(780, 292, 'الباب الخلفي', 12, '#6b4f1d')}
    <!-- room 4: window on the side wall, vent on the back wall -->
    ${win(80, 360, 80, 450)}${T(54, 470, 'نافذة', 11, '#2b6d8c', 'transform="rotate(-90 54 470)"')}
    <rect x="150" y="304" width="40" height="12" fill="#b3261e"/>${T(170, 296, 'فتحة تهوية', 11, '#b3261e')}
    <rect x="200" y="350" width="40" height="40" fill="#fde7c2" stroke="#b3261e" stroke-width="2"/>${T(220, 406, 'دفاية', 11, '#b3261e')}
    <rect x="100" y="370" width="70" height="95" fill="#f3e3c5" stroke="#8a7f66" stroke-width="2"/>
    ${marker(135, 412, 1, .7)}${marker(170, 270, 2, .7)}${marker(110, 250, 3, .65)}${marker(780, 250, 4, .7)}
    <!-- AC units -->
    ${[[350, 'مكيّف'], [515, 'مكيّف'], [680, 'مكيّف'], [170, 'مكيّف', 760]].map(([x, l, y = 330]) => `<rect x="${x - 26}" y="${y}" width="52" height="14" fill="#cfe4f2" stroke="#2b6d8c" stroke-width="1.5"/>${T(x, y + 30, l, 10, '#2b6d8c')}`).join('')}

    <!-- front yard -->
    <rect x="40" y="810" width="920" height="230" fill="#e8eee2"/>
    <rect x="620" y="804" width="70" height="14" fill="#a0703a"/>${T(655, 845, 'الباب الأمامي', 13, '#6b4f1d')}${T(655, 864, '(قفل ذكي برمز)', 11, '#6b4f1d')}
    ${T(330, 900, 'موقف السيارات', 15, '#2f6b2a')}
    <rect x="160" y="930" width="90" height="46" rx="8" fill="#fff" stroke="#556" stroke-width="2"/><rect x="290" y="930" width="90" height="46" rx="8" fill="#fff" stroke="#556" stroke-width="2"/><rect x="420" y="930" width="90" height="46" rx="8" fill="#fff" stroke="#556" stroke-width="2"/>
    ${T(500, 1080, '↓ بوابة المزرعة والطريق', 14, '#555')}
    ${compass(880, 960)}
    ${T(780, 1010, 'من الباب الخلفي إلى فتحة الغرفة ٤ نحو ٢٥ متراً', 12, '#14213d')}
  </svg>`;
}
