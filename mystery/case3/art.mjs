// Vector art for case 362: the villa plan (ground floor + roof) and drawn stand-ins for scene photos.
// Drop mystery/photos/<key>.jpg (see photos/PROMPTS-362.md) and the real photo replaces the drawing.
import { marker } from '../lib/art.mjs';

const T = (x, y, t, s = 15, fill = '#14213d', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Plex" font-weight="600" font-size="${s}" fill="${fill}" ${extra}>${t}</text>`;
const wall = 'fill="none" stroke="#14213d" stroke-width="6"';
const room = (x, y, w, h, label, s = 15, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#14213d" stroke-width="3"/>${T(x + w / 2, y + h / 2 + 5, label, s)}`;
const win = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7bb6d4" stroke-width="9"/>`;
const compass = (x, y) => `<g transform="translate(${x} ${y})"><circle r="26" fill="#fff" stroke="#14213d" stroke-width="2"/><path d="M0 -22 L7 0 L0 -5 L-7 0 Z" fill="#b3261e"/><path d="M0 22 L7 0 L0 5 L-7 0 Z" fill="#14213d"/>${T(0, -30, 'ش', 13, '#b3261e')}</g>`;

// Ground floor (left) and roof (right). The street and the front gate are at the bottom; the back garden at the top.
export function floorPlan362() {
  return `<svg viewBox="0 0 1000 1240" width="100%">
    <rect width="1000" height="1240" fill="#f7f9fc"/>
    ${T(250, 34, 'الطابق الأرضي', 22, '#b3261e')}${T(750, 34, 'السطح', 22, '#b3261e')}
    <line x1="500" y1="20" x2="500" y2="1220" stroke="#9fb3d1" stroke-width="2" stroke-dasharray="8 6"/>

    <!-- ===== ground floor ===== -->
    <rect x="30" y="60" width="440" height="1080" fill="none" stroke="#6b4f1d" stroke-width="8"/>
    <rect x="38" y="68" width="424" height="210" fill="#e3f0dc"/>
    ${T(250, 110, 'الحديقة الخلفية', 18, '#2f6b2a')}
    <rect x="150" y="200" width="200" height="60" fill="#d8d2c4" stroke="#8a7f66" stroke-width="2"/>${T(250, 236, 'بلاط', 12, '#5c5340')}
    ${marker(250, 186, 1, .8)}
    <rect x="30" y="140" width="10" height="70" fill="#6b4f1d"/>${T(78, 182, 'باب خلفي', 11, '#6b4f1d')}${T(80, 198, '(مقفل)', 10, '#6b4f1d')}
    <!-- house -->
    <rect x="60" y="290" width="380" height="640" ${wall}/>
    ${room(60, 290, 200, 220, 'الديوانية', 16)}
    ${room(260, 290, 180, 220, 'صالة النساء', 15)}
    ${room(60, 510, 130, 160, 'درج رئيسي', 12, '#eef2f8')}
    ${room(190, 510, 250, 160, 'الصالة الداخلية', 13)}
    ${room(60, 670, 160, 260, 'المرآب', 15, '#eceae4')}
    ${room(220, 670, 220, 260, 'المطبخ', 16, '#fff7e0')}
    <!-- service stair inside kitchen -->
    <rect x="370" y="690" width="60" height="110" fill="#fde7c2" stroke="#b3261e" stroke-width="2" stroke-dasharray="6 4"/>${T(400, 735, 'درج', 11, '#b3261e')}${T(400, 750, 'الخدمة', 11, '#b3261e')}
    <!-- kitchen window: on the front wall (bottom), facing the street -->
    ${win(270, 930, 380, 930)}${T(325, 956, 'شباك المطبخ', 12, '#2b6d8c')}
    <!-- guest book table -->
    <rect x="200" y="455" width="54" height="30" fill="#fff" stroke="#b3261e" stroke-width="2"/>${T(140, 478, 'طاولة التهاني', 11, '#b3261e')}
    ${marker(232, 440, 2, .7)}
    <!-- front yard and gate -->
    <rect x="38" y="940" width="424" height="190" fill="#e8eee2"/>
    ${T(250, 1010, 'الحديقة الأمامية (الفرقة الموسيقية)', 14, '#2f6b2a')}
    <rect x="200" y="1132" width="100" height="14" fill="#6b4f1d"/>${T(250, 1170, 'البوابة الأمامية — دفتر السيارات', 13, '#6b4f1d')}
    ${T(250, 1200, '↓ الشارع والأرض الفضاء (موقف الضيوف)', 13, '#555')}
    ${compass(420, 1080)}

    <!-- ===== roof ===== -->
    <rect x="560" y="290" width="380" height="640" fill="#eef1f5" stroke="#14213d" stroke-width="10"/>
    ${T(880, 278, 'السور: ٩٠ سم', 12, '#14213d')}
    <!-- back side of the roof (top) is where he fell -->
    <line x1="660" y1="290" x2="780" y2="290" stroke="#b3261e" stroke-width="10"/>${T(680, 268, 'موضع السقوط (فوق الحديقة الخلفية)', 12, '#b3261e')}
    <rect x="640" y="330" width="160" height="120" rx="8" fill="#fff" stroke="#14213d" stroke-width="2"/>${T(720, 366, 'جلسة فيصل', 14)}
    <rect x="700" y="385" width="40" height="26" fill="#14213d"/>${T(720, 432, 'سماعة ذكية + كوب', 11)}
    ${marker(820, 360, 3, .7)}${marker(690, 315, 4, .6)}
    ${room(560, 520, 170, 150, 'غرفة الخدم ١', 13, '#fff7e0')}${T(645, 640, '(جودي)', 11, '#7a5b00')}
    ${room(560, 670, 170, 130, 'غرفة الخدم ٢', 13)}${T(645, 776, '(خالية)', 11, '#555')}
    ${room(800, 760, 140, 170, 'تخزين', 13, '#eceae4')}
    <rect x="740" y="560" width="60" height="100" fill="#fde7c2" stroke="#b3261e" stroke-width="2" stroke-dasharray="6 4"/>${T(770, 600, 'درج', 11, '#b3261e')}${T(770, 615, 'الخدمة', 11, '#b3261e')}
    ${room(820, 520, 120, 140, 'الدرج', 12, '#eef2f8')}${T(880, 610, 'الرئيسي', 11)}
    ${T(750, 1000, 'الدرج الرئيسي يمر بالطابق الثاني (كاميرا CAM-02).', 13, '#14213d')}
    ${T(750, 1024, 'درج الخدمة يصل المطبخ بالسطح مباشرة، ولا كاميرا عليه.', 13, '#14213d')}
    ${T(750, 1060, 'الطابق الثاني (غرف النوم والحمّام) غير مرسوم.', 12, '#555')}
  </svg>`;
}

// A dark "photo" stand-in with a caption, used until the real photo exists.
export const sceneStub = (label, sub = '') => `<svg viewBox="0 0 600 360" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3340"/><stop offset="1" stop-color="#0f1319"/></linearGradient></defs>
  <rect width="600" height="360" fill="url(#sg)"/>
  ${T(300, 170, label, 26, '#e8edf3')}${sub ? T(300, 205, sub, 15, '#9fb0ba') : ''}
  ${T(300, 330, 'تُستبدل بالصورة الحقيقية', 12, '#6d7a88')}
</svg>`;
