// Photo prints (10×15 cm) for case 362: 8 portraits and 4 scene photos. Same layout as cases 107/108.
import { CASE, PEOPLE } from './story.mjs';
import { slot, silhouette } from '../lib/art.mjs';
import { sceneStub } from './art.mjs';
export { PRINT_CSS } from '../case1/prints.mjs';

const scene = (key, label, img, cap) => `<section class="pr l">
  <div class="ph" style="top:3.5mm;left:6.2mm;width:140mm;height:84mm">${slot(key, sceneStub(label, ''))}</div>
  <div class="cap" style="top:90mm;font-size:9.5px"><span>${cap}</span><b>${img} · دليل ٩</b></div>
</section>`;

const mug = (key) => {
  const p = PEOPLE[key];
  return `<section class="pr p">
  <div class="ph" style="top:5mm;left:7mm;width:87.6mm;height:111mm">${slot(p.photo, silhouette(p.sex))}</div>
  <div style="position:absolute;top:119mm;left:7mm;right:7mm;background:#14213d;color:#fff;text-align:center;padding:2.5mm 2mm">
    <div style="font-family:'Courier Prime';font-weight:700;letter-spacing:2px;font-size:11px;color:#f2c200">CID-362 · ${p.photo.replace('c362-', '').toUpperCase()}</div>
    <div style="font-weight:700;font-size:15px;margin-top:1mm">${p.name}</div>
    <div style="font-size:10px;opacity:.8">${p.role}</div>
  </div>
  <div style="position:absolute;bottom:3mm;left:7mm;right:7mm;display:flex;justify-content:space-between;font-size:8.5px;color:#666"><span>${CASE.unit}</span><span>دليل ٣</span></div>
</section>`;
};

export const PRINTS = [
  ['01-faisal', () => mug('faisal')], ['02-samir', () => mug('samir')], ['03-hamad', () => mug('hamad')], ['04-shahd', () => mug('shahd')],
  ['05-dana', () => mug('dana')], ['06-sultan', () => mug('sultan')], ['07-judy', () => mug('judy')], ['08-rajesh', () => mug('rajesh')],
  ['09-roof', () => scene('c362-roof', 'جلسة السطح', 'IMG_3301', 'جلسة الضحية على السطح: السماعة والكوب والأريكة المزاحة — ٠٠:٢٥')],
  ['10-pen', () => scene('c362-pen', 'القلم قرب السور', 'IMG_3307', 'القلم الفضي على أرض السطح، على بعد متر من السور (محفور عليه H.B)')],
  ['11-garden', () => scene('c362-garden', 'الحديقة الخلفية', 'IMG_3312', 'موضع الجثة في الحديقة الخلفية أسفل السطح — ٠٠:٣٠')],
  ['12-kitchen', () => scene('c362-kitchen', 'المطبخ', 'IMG_3320', 'المطبخ: الشباك، وباب درج الخدمة في الزاوية — ٠٠:٤٠')],
];
export const PHOTO_TITLES = { '01-faisal': 'فيصل سمير (الضحية)', '02-samir': 'سمير علي (والد الضحية)', '03-hamad': 'حمد بدر', '04-shahd': 'شهد عبدالله',
  '05-dana': 'دانة سمير', '06-sultan': 'سلطان يوسف', '07-judy': 'جودي سانتوس (عاملة البيت)', '08-rajesh': 'راجيش كومار (السائق)',
  '09-roof': 'جلسة السطح', '10-pen': 'القلم قرب السور', '11-garden': 'الحديقة الخلفية', '12-kitchen': 'المطبخ' };

// A4 sheets for a copy shop: portraits on pages 1–2, scenes on 3–4.
export function printSheets() {
  const box = (html, k, w, h) => `<div style="width:${w * k}mm;height:${h * k}mm;outline:.25mm dashed #999;position:relative;overflow:hidden">
    <div style="position:absolute;top:0;right:0;transform:scale(${k});transform-origin:top right">${html.replace(/<section class="pr (.)">/, '<div class="pr $1" style="page:auto;page-break-after:auto">').replace('</section>', '</div>')}</div></div>`;
  const P = PRINTS.map(([, f]) => f());
  const m = (h) => box(h, 0.62, 101.6, 152.4), s = (h) => box(h, 0.86, 152.4, 101.6);
  const sheet = (inner) => `<section class="page" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm">${inner}</section>`;
  return sheet(`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:6mm">${P.slice(0, 6).map(m).join('')}</div>`)
    + sheet(`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:6mm">${P.slice(6, 8).map(m).join('')}</div>`)
    + sheet(P.slice(8, 11).map(s).join('')) + sheet(P.slice(11).map(s).join(''));
}
