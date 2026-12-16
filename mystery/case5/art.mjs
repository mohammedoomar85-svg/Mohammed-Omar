// Vector art for case 744: the 23rd-floor plan and the two broadcast frames of «حديث الليلة».
import { marker } from '../lib/art.mjs';
export { sceneStub } from '../case3/art.mjs';

const T = (x, y, t, s = 15, fill = '#14213d', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Plex" font-weight="600" font-size="${s}" fill="${fill}" ${extra}>${t}</text>`;
const room = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#14213d" stroke-width="6"/>`;
const door = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f7f9fc"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#a0703a" stroke-width="2" stroke-dasharray="4 3"/>`;

export function floorPlan744() {
  return `<svg viewBox="0 0 1000 1000" width="100%">
    <rect width="1000" height="1000" fill="#f7f9fc"/>
    <!-- window wall -->
    <rect x="40" y="62" width="800" height="14" fill="#9cc9e6"/>${T(440, 50, 'واجهة زجاجية تطل على خليج بنما', 14, '#2b6d8c')}
    ${room(40, 76, 520, 424)}${room(560, 76, 280, 424)}
    <!-- suite interior -->
    <line x1="300" y1="76" x2="300" y2="300" stroke="#14213d" stroke-width="4"/>
    <line x1="300" y1="300" x2="560" y2="300" stroke="#14213d" stroke-width="4"/><line x1="300" y1="300" x2="300" y2="400" stroke="#14213d" stroke-width="4"/><line x1="300" y1="450" x2="300" y2="500" stroke="#14213d" stroke-width="4"/>
    ${T(170, 120, 'الجناح ٢٣٠١ — الصالة', 17)}${T(430, 120, 'غرفة النوم', 15)}${T(430, 380, 'الحمّام', 15)}
    <rect x="120" y="150" width="70" height="60" rx="14" fill="#c8b48a" stroke="#6b4f1d" stroke-width="2"/>${T(155, 232, 'الكرسي', 12, '#6b4f1d')}
    <rect x="210" y="160" width="40" height="40" rx="20" fill="#ddd" stroke="#888"/>${T(230, 150, 'طاولة', 11, '#666')}
    <rect x="60" y="300" width="150" height="56" fill="#e8e2d4" stroke="#6b4f1d" stroke-width="2"/>${T(135, 334, 'المكتب', 12, '#6b4f1d')}
    <rect x="60" y="410" width="120" height="70" fill="#eaeaea" stroke="#777" stroke-width="2"/>${T(120, 450, 'مطبخ صغير', 11, '#555')}
    <rect x="380" y="180" width="130" height="90" fill="#eee" stroke="#999" stroke-width="2"/>
    ${marker(155, 190, 1, .65)}${marker(160, 300, 2, .6)}${marker(120, 420, 3, .6)}${marker(470, 420, 4, .6)}
    <!-- connecting door -->
    ${door(553, 200, 14, 60)}${marker(590, 240, 5, .6)}
    ${T(700, 120, 'الغرفة ٢٣٠٢', 17)}${T(700, 142, '(إيزابيل مورينو)', 12, '#555')}
    <rect x="620" y="180" width="150" height="100" fill="#eee" stroke="#999" stroke-width="2"/>
    <!-- corridors -->
    <rect x="40" y="500" width="900" height="80" fill="#e9e5da"/>
    <rect x="840" y="76" width="100" height="424" fill="#e9e5da"/>
    ${T(430, 548, 'الممر', 15, '#6b5d3e')}
    ${door(270, 493, 60, 14)}${T(300, 488, 'باب الجناح', 11, '#6b4f1d')}
    <rect x="345" y="515" width="30" height="30" rx="4" fill="#14213d"/>${T(360, 572, 'كرسي الحارس', 11)}
    ${door(833, 330, 14, 60)}${T(890, 300, 'باب', 11, '#6b4f1d')}${T(890, 316, '٢٣٠٢', 11, '#6b4f1d')}
    <rect x="850" y="86" width="80" height="80" fill="#cfcfcf" stroke="#555" stroke-width="2"/>
    ${[0, 1, 2, 3, 4].map((i) => `<line x1="855" y1="${96 + i * 14}" x2="925" y2="${96 + i * 14}" stroke="#777" stroke-width="2"/>`).join('')}
    ${T(890, 186, 'درج الخدمة', 12, '#444')}${T(890, 202, 'إلى الموقف', 11, '#777')}
    <circle cx="890" cy="540" r="12" fill="#b3261e"/><line x1="882" y1="532" x2="898" y2="548" stroke="#fff" stroke-width="3"/>${T(890, 600, 'كاميرا الممر', 11, '#b3261e')}${T(890, 615, '(متوقفة منذ ٢٦/٤)', 10, '#b3261e')}
    <!-- lower rooms -->
    ${room(40, 580, 260, 260)}${room(300, 580, 260, 260)}${room(560, 580, 280, 180, '#eceff4')}
    ${T(170, 700, 'الغرفة ٢٣٠٣', 17)}${T(170, 722, '(توماس رييس)', 12, '#555')}
    ${T(430, 700, 'الغرفة ٢٣٠٤', 17)}${T(430, 722, '(كلارا مينديز)', 12, '#555')}
    ${T(700, 670, 'المصاعد', 17)}${T(700, 692, 'إلى البهو والموقف', 12, '#555')}
    ${door(140, 573, 60, 14)}${door(400, 573, 60, 14)}
    ${T(500, 890, 'الطابق ٢٣ — فندق مارينا ديل سول. الرسم ليس بمقياس دقيق.', 14, '#14213d')}
    ${T(500, 916, 'من كرسي الحارس لا يُرى الممر الجانبي ولا باب ٢٣٠٢، لأن الممر ينعطف عند الكاميرا.', 13, '#b3261e')}
  </svg>`;
}

// One frame of the broadcast. shipX moves the ship between frames; the guest's head hides part of the name.
export function studioFrame({ shipX = 520, clock = '21:07', tc = '00:06:41' } = {}) {
  const containers = Array.from({ length: 11 }, (_, i) => `<rect x="${shipX + 50 + i * 32}" y="${402 - (i % 3) * 8}" width="30" height="${38 + (i % 3) * 8}" fill="${['#b3261e', '#8e1f18', '#c7472a'][i % 3]}" stroke="#5a120c" stroke-width="1"/>`).join('');
  return `<svg viewBox="0 0 1600 900" width="100%" style="display:block">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb2d8"/><stop offset=".6" stop-color="#f4c88a"/><stop offset="1" stop-color="#f6a95c"/></linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6d8"/><stop offset=".35" stop-color="#ffe3a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d8fa8"/><stop offset="1" stop-color="#2f5a70"/></linearGradient>
      <clipPath id="win"><rect x="160" y="70" width="1280" height="500"/></clipPath>
    </defs>
    <rect width="1600" height="900" fill="#1b2433"/>
    <g clip-path="url(#win)">
      <rect x="160" y="70" width="1280" height="500" fill="url(#sky)"/>
      <circle cx="1330" cy="330" r="160" fill="url(#sun)"/><circle cx="1330" cy="330" r="34" fill="#fff8e0"/>
      <path d="M160 380 C300 330 420 360 560 340 C720 320 860 350 1000 335 C1150 320 1300 360 1440 340 L1440 420 L160 420 Z" fill="#4f7a45"/>
      <path d="M260 250 Q760 40 1260 250" fill="none" stroke="#3b4c5a" stroke-width="16"/>
      ${Array.from({ length: 17 }, (_, i) => { const x = 300 + i * 56, t = (x - 760) / 500, y = 250 - 210 * (1 - t * t) * 0.98; return `<line x1="${x}" y1="${y}" x2="${x}" y2="268" stroke="#3b4c5a" stroke-width="4"/>`; }).join('')}
      <rect x="160" y="262" width="1280" height="12" fill="#3b4c5a"/>
      <rect x="160" y="420" width="1280" height="150" fill="url(#sea)"/>
      <path d="M160 450 L1440 450" stroke="#f6c27a" stroke-width="3" opacity=".5"/>
      <path d="M${shipX} 440 L${shipX + 440} 440 L${shipX + 420} 500 L${shipX + 30} 500 Z" fill="#1d4f8c" stroke="#0e2f57" stroke-width="2"/>
      ${containers}
      <rect x="${shipX + 20}" y="370" width="34" height="70" fill="#eee" stroke="#999"/>
      <text x="${shipX + 412}" y="468" direction="ltr" text-anchor="end" font-family="Arial" font-weight="700" font-size="10" fill="#6f95c2">ESTRELLA DEL SUR</text>
      <path d="M${shipX + 440} 500 L${shipX + 560} 506" stroke="#d9e6ee" stroke-width="2" opacity=".6"/>
    </g>
    ${[160, 480, 800, 1120, 1440].map((x) => `<rect x="${x - 6}" y="70" width="12" height="500" fill="#121a26"/>`).join('')}
    <rect x="154" y="64" width="1292" height="12" fill="#121a26"/><rect x="154" y="566" width="1292" height="12" fill="#121a26"/>
    <rect x="0" y="578" width="1600" height="322" fill="#2a3446"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${1440 - i * 320} 578 L${1120 - i * 320} 578 L${640 - i * 320} 900 L${1060 - i * 320} 900 Z" fill="#f6c27a" opacity=".22"/>`).join('')}
    <!-- host -->
    <rect x="300" y="640" width="200" height="150" rx="18" fill="#3b2a24"/>
    <path d="M300 780 C300 640 520 640 520 780 Z" fill="#20242c"/><circle cx="410" cy="600" r="58" fill="#14171d"/>
    <!-- guest -->
    <rect x="1000" y="640" width="210" height="150" rx="18" fill="#3b2a24"/>
    <path d="M995 780 C995 630 1215 630 1215 780 Z" fill="#6a1a22"/>
    <path d="M1047 590 C1040 500 1170 500 1163 590 C1170 650 1150 680 1105 680 C1060 680 1040 650 1047 590 Z" fill="#14171d"/>
    <path d="M1030 560 C1020 460 1190 450 1180 560 L1190 660 C1160 640 1150 600 1150 600 L1060 600 C1060 600 1050 640 1020 660 Z" fill="#0d0f13"/>
    <rect x="1090" y="636" width="30" height="7" rx="3" fill="#a3141f"/>
    <!-- broadcast graphics -->
    <rect x="40" y="34" width="210" height="58" rx="10" fill="#14213d" opacity=".85"/>
    <text x="145" y="72" text-anchor="middle" font-family="Plex" font-weight="700" font-size="28" fill="#fff">ميريديانو</text>
    <rect x="1320" y="34" width="240" height="58" rx="10" fill="#b3261e"/>
    <text x="1500" y="72" text-anchor="middle" font-family="Plex" font-weight="700" font-size="26" fill="#fff">● مباشر</text>
    <text x="1365" y="72" direction="ltr" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24" fill="#fff">${clock}</text>
    <rect x="0" y="792" width="1600" height="84" fill="#0e1626" opacity=".92"/><rect x="0" y="792" width="14" height="84" fill="#b3261e"/>
    <text x="1560" y="828" text-anchor="start" font-family="Plex" font-weight="700" font-size="30" fill="#fff">فاليريا أورتيز — صحفية استقصائية</text>
    <text x="1560" y="862" text-anchor="start" font-family="Plex" font-size="22" fill="#9fb3d1">«حديث الليلة» — من استوديو أمادور</text>
    <text x="40" y="852" direction="ltr" text-anchor="start" font-family="Courier Prime, monospace" font-size="20" fill="#9fb3d1">TC ${tc}</text>
  </svg>`;
}
