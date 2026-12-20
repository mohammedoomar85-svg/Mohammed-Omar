// Folder cover for a case: one sheet (SRA3) printed on one side, folded in the middle,
// that holds the papers and the three envelopes. Arabic opens to the left, so laid flat
// face-up the front is on the LEFT, the spine in the middle, the back on the RIGHT.
// Trim 450×320 mm (each panel 222×320, spine 6 mm) + 3 mm bleed all round.
import { seal, photoFile, fingerprint } from './art.mjs';

// cfg: { CASE, hero, heroPos, difficulty, blurb: [html…], question, suspects: [{ photo, name }], items: [..], qr: svg }
let C;

const B = 3, PW = 222, SP = 6, H = 320, W = PW * 2 + SP;
const bg = (key) => `background-image:url('${photoFile(key)}');background-size:cover`;
const tape = (text, top, rot) => `<div style="position:absolute;left:-30mm;right:-30mm;top:${top};transform:rotate(${rot}deg);background:#f2c200;color:#111;font-family:Plex;font-weight:700;font-size:20px;letter-spacing:1px;white-space:nowrap;overflow:hidden;padding:6px 0;box-shadow:0 4px 14px rgba(0,0,0,.5);border-top:3px solid #111;border-bottom:3px solid #111;direction:rtl">${(text + '   ◆   ').repeat(12)}</div>`;
const chip = (t) => `<span style="border:1.5px solid rgba(255,255,255,.55);padding:7px 16px;border-radius:30px;background:rgba(0,0,0,.35)">${t}</span>`;

function front() {
  return `<div style="position:absolute;left:0;top:0;width:${PW + B}mm;height:${H + 2 * B}mm;overflow:hidden;background:#07090d;color:#fff">
    <div style="position:absolute;inset:0;${bg(C.hero)};background-position:${C.heroPos || '50% 50%'};filter:brightness(.55) saturate(.8)"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,9,13,.92) 0%,rgba(7,9,13,.55) 38%,rgba(7,9,13,.25) 60%,rgba(7,9,13,.95) 100%)"></div>
    ${tape('مسرح جريمة — ممنوع الاقتراب', '196mm', -6)}
    <div style="position:absolute;top:${B + 22}mm;left:${B + 16}mm;right:16mm;text-align:center">
      <div style="display:flex;justify-content:center">${seal(96, '#f2c200')}</div>
      <div style="font-family:'Courier Prime';letter-spacing:8px;color:#f2c200;font-size:15px;margin-top:4mm">UNDER INVESTIGATION</div>
      <div style="font-family:Plex;font-weight:700;font-size:104px;line-height:1.1;margin-top:3mm;text-shadow:0 6px 30px rgba(0,0,0,.7)">قيد التحقيق</div>
      <div style="margin-top:5mm"><span style="background:#b3261e;font-family:Plex;font-weight:700;padding:6px 16px;font-size:20px">القضية ${C.CASE.no}</span></div>
      <div style="font-family:Plex;font-weight:700;font-size:58px;color:#f2c200;margin-top:5mm;text-shadow:0 4px 20px rgba(0,0,0,.7)">«${C.CASE.title}»</div>
      <div style="font-family:Plex;font-size:22px;opacity:.9;margin-top:4mm">${C.CASE.tagline}</div>
    </div>
    <div style="position:absolute;bottom:${B + 30}mm;left:0;right:0;display:flex;justify-content:center;gap:4mm;font-family:Plex;font-size:17px">
      ${chip('👥 ' + C.CASE.players)}${chip('⏱ ' + C.CASE.time)}${chip('العمر ' + C.CASE.age)}${C.difficulty ? chip('الصعوبة: ' + C.difficulty) : ''}</div>
    <div style="position:absolute;bottom:${B + 14}mm;left:0;right:0;text-align:center;font-family:Plex;font-size:14px;opacity:.75">ملف تحقيق جنائي — صُنع في الكويت</div>
    <div style="position:absolute;top:${B + 10}mm;right:12mm;transform:rotate(8deg);border:4px solid #e8483c;color:#e8483c;font-family:Plex;font-weight:700;font-size:30px;padding:2px 16px;opacity:.85">سرّي</div>
  </div>`;
}

function spine() {
  return `<div style="position:absolute;left:${B + PW}mm;top:0;width:${SP}mm;height:${H + 2 * B}mm;background:#b3261e;display:flex;align-items:center;justify-content:center">
    <div style="transform:rotate(90deg);white-space:nowrap;font-family:Plex;font-weight:700;font-size:15px;color:#fff;letter-spacing:1px">قيد التحقيق ◆ القضية ${C.CASE.no} ◆ «${C.CASE.title}»</div></div>`;
}

function back() {
  const mw = C.suspects.length > 4 ? 35 : 40;
  const mug = (p) => `<div style="background:#f7f4ec;padding:5px 5px 0;box-shadow:0 6px 16px rgba(0,0,0,.5)"><div style="width:${mw}mm;height:${mw * 1.29}mm;${bg(p.photo)};background-position:50% 20%"></div><div style="font-family:Plex;font-weight:700;font-size:14px;color:#111;text-align:center;padding:4px 0 5px">${p.name}</div></div>`;
  return `<div style="position:absolute;left:${B + PW + SP}mm;top:0;width:${PW + B}mm;height:${H + 2 * B}mm;overflow:hidden;background:#0d1118;color:#fff">
    <div style="position:absolute;left:8mm;bottom:10mm;opacity:.5">${fingerprint(260, '#f2c200', 0.1)}</div>
    <div style="position:absolute;top:${B + 18}mm;left:16mm;right:${B + 16}mm">
      <div style="font-family:Plex;font-weight:700;font-size:50px;color:#f2c200">«${C.CASE.title}»</div>
      ${C.blurb.map((b, i) => `<p style="font-family:Plex;font-size:20px;line-height:2;color:#e8e8e8;margin:${i ? 4 : 6}mm 0 0">${b}</p>`).join('')}
      <p style="font-family:Plex;font-weight:700;font-size:24px;margin:6mm 0 0">${C.question}</p>
      <div style="display:flex;justify-content:space-between;margin-top:10mm">${C.suspects.map((p, i) => `<div style="transform:rotate(${[-3, 2, -1.5, 2.5, -2][i]}deg)">${mug(p)}</div>`).join('')}</div>
      <div style="font-family:Plex;font-size:13px;opacity:.7;text-align:center;margin-top:3mm">${C.suspectsLabel}</div>
      <div style="display:flex;gap:8mm;margin-top:11mm;align-items:flex-start">
        <div style="flex:1">
          <div style="font-family:Plex;font-weight:700;font-size:18px;color:#f2c200;margin-bottom:2mm">داخل الملف</div>
          ${C.items.map((t) => `<div style="font-family:Plex;font-size:17px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.15)">◆ ${t}</div>`).join('')}
        </div>
        <div style="flex:none;text-align:center">
          <div style="background:#fff;padding:3mm;border-radius:3mm">${C.qr}</div>
          <div style="font-family:Plex;font-size:13px;margin-top:2mm;color:#f2c200">فيديو الافتتاح</div>
        </div>
      </div>
      <div style="margin-top:10mm;font-family:Plex;font-size:12px;opacity:.6;line-height:1.7">جميع الشخصيات والأحداث في هذه القضية خيالية، وأي تشابه مع أشخاص أو وقائع حقيقية محض صدفة. صُنع في الكويت.</div>
    </div>
  </div>`;
}

// Fold guides sit in the bleed, so they are trimmed off with it.
const ticks = () => [B + PW, B + PW + SP].map((x) => `<div style="position:absolute;left:${x}mm;top:0;height:${B}mm;border-left:.25mm solid #000"></div><div style="position:absolute;left:${x}mm;bottom:0;height:${B}mm;border-left:.25mm solid #000"></div>`).join('');

export function folderCover(cfg) {
  C = cfg;
  return `<style>@page folder { size: ${W + 2 * B}mm ${H + 2 * B}mm; margin: 0; }</style>
  <section style="page:folder;width:${W + 2 * B}mm;height:${H + 2 * B}mm;position:relative;overflow:hidden;direction:rtl;background:#07090d">${front()}${spine()}${back()}${ticks()}</section>`;
}
