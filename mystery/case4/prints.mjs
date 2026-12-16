// Photo prints (10×15 cm) for case 519: 6 portraits and 4 scene photos. Same layout as the other cases.
import { CASE, PEOPLE } from './story.mjs';
import { slot, silhouette } from '../lib/art.mjs';
import { sceneStub } from './art.mjs';
export { PRINT_CSS } from '../case1/prints.mjs';

const scene = (key, label, img, cap) => `<section class="pr l">
  <div class="ph" style="top:3.5mm;left:6.2mm;width:140mm;height:84mm">${slot(key, sceneStub(label, ''))}</div>
  <div class="cap" style="top:90mm;font-size:9.5px"><span>${cap}</span><b>${img} · دليل ١٠</b></div>
</section>`;

const mug = (key) => {
  const p = PEOPLE[key];
  return `<section class="pr p">
  <div class="ph" style="top:5mm;left:7mm;width:87.6mm;height:111mm">${slot(p.photo, silhouette(p.sex))}</div>
  <div style="position:absolute;top:119mm;left:7mm;right:7mm;background:#14213d;color:#fff;text-align:center;padding:2.5mm 2mm">
    <div style="font-family:'Courier Prime';font-weight:700;letter-spacing:2px;font-size:11px;color:#f2c200">CID-519 · ${p.photo.replace('c519-', '').toUpperCase()}</div>
    <div style="font-weight:700;font-size:15px;margin-top:1mm">${p.name}</div>
    <div style="font-size:10px;opacity:.8">${p.role}</div>
  </div>
  <div style="position:absolute;bottom:3mm;left:7mm;right:7mm;display:flex;justify-content:space-between;font-size:8.5px;color:#666"><span>${CASE.unit}</span><span>دليل ٣</span></div>
</section>`;
};

export const PRINTS = [
  ['01-ethan', () => mug('ethan')], ['02-sarah', () => mug('sarah')], ['03-mark', () => mug('mark')],
  ['04-daniel', () => mug('daniel')], ['05-liam', () => mug('liam')], ['06-karen', () => mug('karen')],
  ['07-treehouse', () => scene('c519-treehouse', 'الكوخ فوق البلوطة', 'IMG_7710', 'الكوخ فوق شجرة البلوط الكبيرة — الأحد ٠٩:١٠')],
  ['08-creek', () => scene('c519-creek', 'صخور الجدول', 'IMG_7716', '① صخور الجدول أسفل الكوخ — ③ آثار الأقدام في الطين')],
  ['09-inside', () => scene('c519-inside', 'داخل الكوخ', 'IMG_7722', 'داخل الكوخ: البطانية، وعلبتا العصير، والحبل الأزرق')],
  ['10-bike', () => scene('c519-bike', 'الدراجة الخضراء', 'IMG_7730', '② دراجة إيثان بين الأشجار، على بعد ٤٠ متراً من الكوخ')],
];

// A4 sheets for a copy shop: portraits on page 1, scenes on pages 2–3.
export function printSheets() {
  const box = (html, k, w, h) => `<div style="width:${w * k}mm;height:${h * k}mm;outline:.25mm dashed #999;position:relative;overflow:hidden">
    <div style="position:absolute;top:0;right:0;transform:scale(${k});transform-origin:top right">${html.replace(/<section class="pr (.)">/, '<div class="pr $1" style="page:auto;page-break-after:auto">').replace('</section>', '</div>')}</div></div>`;
  const P = PRINTS.map(([, f]) => f());
  const m = (h) => box(h, 0.62, 101.6, 152.4), s = (h) => box(h, 0.86, 152.4, 101.6);
  const sheet = (inner) => `<section class="page" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm">${inner}</section>`;
  return sheet(`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:6mm">${P.slice(0, 6).map(m).join('')}</div>`)
    + sheet(P.slice(6, 8).map(s).join('')) + sheet(P.slice(8).map(s).join(''));
}
