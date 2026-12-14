// Photo prints (10×15 cm) for case 108: 7 portraits and 5 scene photos. Same layout as case 107.
import { CASE, PEOPLE } from './story.mjs';
import { slot, silhouette } from '../lib/art.mjs';
import { sceneStudy, sceneBookends, sceneWindow, sceneGlasses, sceneHall } from './art.mjs';
export { PRINT_CSS } from '../case1/prints.mjs';

const scene = (key, art, img, cap, ev) => `<section class="pr l">
  <div class="ph" style="top:3.5mm;left:6.2mm;width:140mm;height:84mm">${slot(key, art)}</div>
  <div class="cap" style="top:90mm;font-size:9.5px"><span>${cap}</span><b>${img} · دليل ${ev}</b></div>
</section>`;

const mug = (key) => {
  const p = PEOPLE[key];
  return `<section class="pr p">
  <div class="ph" style="top:5mm;left:7mm;width:87.6mm;height:111mm">${slot(p.photo, silhouette(p.sex))}</div>
  <div style="position:absolute;top:119mm;left:7mm;right:7mm;background:#14213d;color:#fff;text-align:center;padding:2.5mm 2mm">
    <div style="font-family:'Courier Prime';font-weight:700;letter-spacing:2px;font-size:11px;color:#f2c200">CID-108 · ${p.photo.replace('c108-', '').toUpperCase()}</div>
    <div style="font-weight:700;font-size:15px;margin-top:1mm">${p.name}</div>
    <div style="font-size:10px;opacity:.8">${p.role}</div>
  </div>
  <div style="position:absolute;bottom:3mm;left:7mm;right:7mm;display:flex;justify-content:space-between;font-size:8.5px;color:#666"><span>${CASE.unit}</span><span>دليل ٣</span></div>
</section>`;
};

export const PRINTS = [
  ['01-nasser', () => mug('nasser')], ['02-anwar', () => mug('anwar')], ['03-mohammed', () => mug('mohammed')], ['04-haya', () => mug('haya')],
  ['05-sami', () => mug('sami')], ['06-waleed', () => mug('waleed')], ['07-jasim', () => mug('jasim')],
  ['08-study', () => scene('c108-study', sceneStudy(), 'IMG_0518', 'المكتب كما وُجد — ٢٣:٠٢', '٩')],
  ['09-bookends', () => scene('c108-bookends', sceneBookends(), 'IMG_0524', 'مسندا الكتب على الرف خلف المكتب', '٩')],
  ['10-window', () => scene('c108-window', sceneWindow(), 'IMG_0531', 'حوض الزرع تحت نافذة المكتب — ٢٣:١٠', '٩')],
  ['11-glasses', () => scene('c108-glasses', sceneGlasses(), 'IMG_0540', 'الطاولة الجانبية في القاعة: نظارة الضحية', '٩')],
  ['12-hall', () => scene('c108-hall', sceneHall(), 'IMG_2214', 'من هاتف جاسم حمود — 22:06:41', '٨')],
];
export const PHOTO_TITLES = { '01-nasser': 'ناصر راكان (الضحية)', '02-anwar': 'أنور منصور (الحارس)', '03-mohammed': 'محمد ناصر', '04-haya': 'هيا علي', '05-sami': 'سامي محمد',
  '06-waleed': 'وليد عبدالله', '07-jasim': 'جاسم حمود', '08-study': 'المكتب كما وُجد', '09-bookends': 'مسندا الكتب', '10-window': 'تحت النافذة', '11-glasses': 'نظارة الضحية في القاعة', '12-hall': 'صورة جاسم 22:06' };

// A4 sheets for a copy shop: portraits on pages 1–2, scenes on 3–4.
export function printSheets() {
  const box = (html, k, w, h) => `<div style="width:${w * k}mm;height:${h * k}mm;outline:.25mm dashed #999;position:relative;overflow:hidden">
    <div style="position:absolute;top:0;right:0;transform:scale(${k});transform-origin:top right">${html.replace(/<section class="pr (.)">/, '<div class="pr $1" style="page:auto;page-break-after:auto">').replace('</section>', '</div>')}</div></div>`;
  const P = PRINTS.map(([, f]) => f());
  const m = (h) => box(h, 0.62, 101.6, 152.4), s = (h) => box(h, 0.86, 152.4, 101.6);
  const sheet = (inner) => `<section class="page" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm">${inner}</section>`;
  return sheet(`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:6mm">${P.slice(0, 6).map(m).join('')}</div>`)
    + sheet(`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:6mm">${m(P[6])}</div>`)
    + sheet(P.slice(7, 10).map(s).join('')) + sheet(P.slice(10).map(s).join(''));
}
