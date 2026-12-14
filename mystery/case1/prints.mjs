// Photo prints (10×15 cm) handed out loose with the case file: 6 police portraits and the
// scene photos. A PDF for checking, plus one JPG per print for the photo lab.
import { CASE, PEOPLE } from './story.mjs';
import { slot, silhouette, scenePool, scenePoolTable, sceneSink, sceneSequin } from '../lib/art.mjs';

export const PRINT_CSS = `
  @page pland { size: 152.4mm 101.6mm; margin: 0; }
  @page pport { size: 101.6mm 152.4mm; margin: 0; }
  .pr { position: relative; overflow: hidden; background: #fff; page-break-after: always; direction: rtl; font-family: Plex; }
  .pr.l { width: 152.4mm; height: 101.6mm; page: pland; }
  .pr.p { width: 101.6mm; height: 152.4mm; page: pport; }
  .pr img.photo, .pr svg { display: block; width: 100%; height: 100%; object-fit: cover; }
  .pr .ph { position: absolute; overflow: hidden; background: #222; }
  .pr .cap { position: absolute; left: 6mm; right: 6mm; display: flex; justify-content: space-between; align-items: baseline; color: #222; }
  .pr .cap b { font-family: 'Courier Prime'; color: #b3261e; font-size: 11px; }
`;

// Landscape scene photo: 140×93 mm picture, caption on the white strip under it.
const scene = (key, art, img, cap, ev) => `<section class="pr l">
  <div class="ph" style="top:3.5mm;left:6.2mm;width:140mm;height:84mm">${slot(key, art)}</div>
  <div class="cap" style="top:90mm;font-size:9.5px"><span>${cap}</span><b>${img} · دليل ${ev}</b></div>
</section>`;

// Portrait: mugshot with a name plate under it.
const mug = (key) => {
  const p = PEOPLE[key];
  return `<section class="pr p">
  <div class="ph" style="top:5mm;left:7mm;width:87.6mm;height:111mm">${slot(p.photo, silhouette(p.sex))}</div>
  <div style="position:absolute;top:119mm;left:7mm;right:7mm;background:#14213d;color:#fff;text-align:center;padding:2.5mm 2mm">
    <div style="font-family:'Courier Prime';font-weight:700;letter-spacing:2px;font-size:11px;color:#f2c200">CID-107 · ${p.photo.toUpperCase()}</div>
    <div style="font-weight:700;font-size:15px;margin-top:1mm">${p.name}</div>
    <div style="font-size:10px;opacity:.8">${p.role}</div>
  </div>
  <div style="position:absolute;bottom:3mm;left:7mm;right:7mm;display:flex;justify-content:space-between;font-size:8.5px;color:#666"><span>${CASE.unit}</span><span>دليل ٣</span></div>
</section>`;
};

export const PRINTS = [
  ['01-badr', () => mug('badr')], ['02-ramadan', () => mug('ramadan')], ['03-nawal', () => mug('nawal')],
  ['04-khalid', () => mug('khalid')], ['05-reem', () => mug('reem')], ['06-talal', () => mug('talal')],
  ['07-body', () => scene('scene-body', scenePool(), 'IMG_0391', 'الجثة قبل الانتشال — ٧:٤٠ ص. ① الطاولة ③ النعال', '٦')],
  ['08-pool', () => scene('scene-pool', scenePool(), 'IMG_0398', 'المسبح بعد انتشال الجثة. ② مقابل موقع الجثة', '٦')],
  ['09-table', () => scene('scene-table', scenePoolTable(), 'IMG_0412', 'طاولة المسبح: ① كوب الكرك ④ هاتف الضحية', '٦')],
  ['10-sink', () => scene('scene-sink', sceneSink(), 'IMG_0427', 'مجلى المطبخ: ⑤ ثلاثة أكواب مغسولة', '٦')],
  ['11-talal-phone', () => scene('sleeve', sceneSequin(), 'IMG_7731', 'من هاتف طلال — الخميس ٩:٣١ م، مجلس الشاليه (مقطع مكبّر)', '٨')],
];

// The same prints laid out on A4 for a copy shop, cut on the dashed lines:
// page 1 holds the six portraits, pages 2 and 3 the five scene photos.
export function printSheets() {
  const box = (html, k, w, h) => `<div style="width:${w * k}mm;height:${h * k}mm;outline:.25mm dashed #999;position:relative;overflow:hidden">
    <div style="position:absolute;top:0;right:0;transform:scale(${k});transform-origin:top right">${html.replace(/<section class="pr (.)">/, '<div class="pr $1" style="page:auto;page-break-after:auto">').replace('</section>', '</div>')}</div></div>`;
  const P = PRINTS.map(([, f]) => f());
  const mug = (h) => box(h, 0.62, 101.6, 152.4), scene = (h) => box(h, 0.86, 152.4, 101.6);
  const sheet = (inner) => `<section class="page" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm">${inner}</section>`;
  return sheet(`<div style="display:grid;grid-template-columns:repeat(3,auto);gap:6mm">${P.slice(0, 6).map(mug).join('')}</div>`)
    + sheet(P.slice(6, 9).map(scene).join(''))
    + sheet(P.slice(9).map(scene).join(''));
}
