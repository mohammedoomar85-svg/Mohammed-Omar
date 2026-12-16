// Vector art for case 519: the search map of the woods behind the houses. Scene photos reuse the case-362 stand-in.
import { marker } from '../lib/art.mjs';
export { sceneStub } from '../case3/art.mjs';

const T = (x, y, t, s = 15, fill = '#14213d', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Plex" font-weight="600" font-size="${s}" fill="${fill}" ${extra}>${t}</text>`;
const tree = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7fae6b" opacity=".75"/>`;

export function woodsMap() {
  let trees = '';
  for (let i = 0; i < 70; i++) { const x = 60 + (i * 137) % 880, y = 70 + (i * 89) % 560; if (!(x > 380 && x < 560 && y > 250 && y < 420)) trees += tree(x, y, 12 + (i % 4) * 3); }
  return `<svg viewBox="0 0 1000 1100" width="100%">
    <rect width="1000" height="1100" fill="#f7f9fc"/>
    <rect x="30" y="40" width="940" height="620" fill="#e3f0dc"/>
    <rect x="30" y="40" width="940" height="620" fill="#14213d" opacity=".05"/>
    ${trees}
    ${T(500, 100, 'الغابة', 26, '#2f6b2a')}
    <path d="M30 520 C200 470 320 560 470 470 C600 390 760 460 970 380" fill="none" stroke="#6fb3d9" stroke-width="22" stroke-linecap="round"/>
    ${T(860, 360, 'الجدول', 16, '#2b6d8c')}
    <circle cx="470" cy="420" r="58" fill="#4e7d3a"/><circle cx="470" cy="420" r="58" fill="none" stroke="#2f4f22" stroke-width="3"/>
    ${T(470, 412, 'البلوطة', 15, '#fff')}${T(470, 432, 'الكبيرة', 15, '#fff')}
    <rect x="452" y="352" width="36" height="22" fill="#a0703a" stroke="#5a3d10" stroke-width="2"/>
    ${T(560, 340, '«كوخ خشبي فوق الشجرة»', 13, '#b3261e')}${T(560, 358, 'عُثر عليه الأحد ٠٨:٣٠', 12, '#b3261e')}
    ${marker(470, 488, 1, .8)}${marker(380, 470, 3, .7)}
    <circle cx="300" cy="300" r="10" fill="#1f9d55"/>${marker(300, 270, 2, .7)}${T(300, 330, 'دراجة', 12, '#1f7a3a')}
    <path d="M200 660 C230 600 260 520 300 300" fill="none" stroke="#a58a5c" stroke-width="5" stroke-dasharray="10 8"/>${T(160, 620, 'مدخل الغابة', 13, '#6b4f1d')}
    <path d="M900 660 L900 120" stroke="#8a8a8a" stroke-width="26"/>${T(900, 100, 'طريق الجدول', 14, '#555')}
    <!-- houses -->
    <rect x="30" y="680" width="940" height="20" fill="#cfcfcf"/>
    <rect x="80" y="720" width="220" height="150" fill="#fff" stroke="#14213d" stroke-width="4"/>${T(190, 790, 'بيت عائلة ميلر', 16)}${T(190, 812, '+ صندوق البريد', 12, '#555')}
    <rect x="360" y="720" width="220" height="150" fill="#fff" stroke="#14213d" stroke-width="4"/>${T(470, 790, 'بيت عائلة كارتر', 16)}${T(470, 812, 'باب خلفي إلى الغابة', 12, '#555')}
    <rect x="80" y="980" width="840" height="60" fill="#d9d9d9"/>${T(500, 1018, 'شارع أوك لين', 16, '#444')}
    <rect x="620" y="900" width="200" height="70" fill="#fff" stroke="#14213d" stroke-width="3"/>${T(720, 943, 'بيت كارين هيل', 14)}
    <rect x="640" y="880" width="160" height="16" fill="#e3c766"/>${T(720, 875, 'الشرفة', 11, '#7a5b00')}
    ${T(500, 1080, 'المسافة من البيوت إلى البلوطة نحو ٣٥٠ متراً.', 13, '#14213d')}
  </svg>`;
}
