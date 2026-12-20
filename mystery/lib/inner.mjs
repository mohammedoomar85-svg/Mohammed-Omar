// Envelope designs: printed on the front of each C4 envelope (case file, lab results, solution).
// One A4 page each, styled from the case's own photos. Text is Fusha, like the case papers.
// cfg: { CASE, photos: { file, lab, solution }, pos: { file, lab, solution }, contents: { file: [..], lab: [..] } }
import { seal, photoFile, fingerprint, barcode } from './art.mjs';

const bg = (key, pos = '50% 50%') => `background-image:url('${photoFile(key)}');background-size:cover;background-position:${pos}`;
const tape = (text, top, rot, h = 11) => `<div style="position:absolute;left:-25mm;right:-25mm;top:${top};transform:rotate(${rot}deg);background:#f2c200;color:#111;font-family:Plex;font-weight:700;font-size:16px;white-space:nowrap;overflow:hidden;height:${h}mm;display:flex;align-items:center;border-top:2.5px solid #111;border-bottom:2.5px solid #111;box-shadow:0 3mm 8mm rgba(0,0,0,.35);z-index:4">${(text + '   ◆   ').repeat(10)}</div>`;
const page = (style, body) => `<section class="page" style="${style}">${body}</section>`;
const head = (C, n, color, sub) => `<div style="position:absolute;top:12mm;left:14mm;right:14mm;display:flex;justify-content:space-between;align-items:center;z-index:5">
  <div style="font-family:'Courier Prime';font-size:13px;letter-spacing:2px;color:${color}">CASE ${C.id || '107'} · ENV-${n}</div>
  <div style="font-family:Plex;font-size:13px;color:${color};opacity:.85">${sub}</div></div>`;
const list = (items, color, line) => items.map((t) => `<div style="font-family:Plex;font-size:15.5px;padding:2.2mm 0;border-bottom:1px solid ${line};color:${color}">◆ ${t}</div>`).join('');

// Envelope 1: a manila case folder, the scene photo clipped on, police tape across.
function file(c) {
  const C = c.CASE;
  return page('background:#d9bd86;background-image:radial-gradient(120% 80% at 30% 20%,#e6cf9c 0%,#d4b57a 55%,#b9965c 100%)', `
    ${head(C, 1, '#3b2a12', C.unit)}
    <div style="position:absolute;top:0;right:22mm;width:62mm;height:9mm;background:#c9a868;border-radius:0 0 4mm 4mm;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)"></div>
    <div style="position:absolute;top:24mm;left:16mm;right:16mm;display:flex;align-items:center;gap:6mm">
      ${seal(70, '#3b2a12')}
      <div>
        <div style="font-family:Plex;font-size:18px;color:#7a1d16;font-weight:700">الظرف ١</div>
        <div style="font-family:Plex;font-weight:700;font-size:58px;line-height:1.1;color:#1d1408">ملف القضية</div>
        <div style="font-family:Plex;font-size:17px;color:#3b2a12">القضية ${C.no} · «${C.title}»</div>
      </div>
    </div>
    <div style="position:absolute;top:24mm;left:18mm;transform:rotate(-9deg);border:4px solid #a3231b;color:#a3231b;font-family:Plex;font-weight:700;font-size:30px;padding:0 12px;opacity:.85">سرّي</div>
    <div style="position:absolute;top:70mm;left:24mm;right:24mm;height:118mm;background:#f7f4ec;padding:5mm 5mm 14mm;box-shadow:0 4mm 10mm rgba(0,0,0,.35);transform:rotate(-1.6deg)">
      <div style="width:100%;height:100%;${bg(c.photos.file, c.pos?.file)}"></div>
      <div style="position:absolute;top:-7mm;right:22mm;width:9mm;height:26mm;border:2.4px solid #8a8f96;border-radius:5mm;"></div>
    </div>
    ${tape('مسرح جريمة — ممنوع الاقتراب', '176mm', -5)}
    <div style="position:absolute;top:202mm;left:18mm;right:18mm">
      <div style="font-family:Plex;font-weight:700;font-size:17px;color:#7a1d16;margin-bottom:1mm">محتويات الظرف</div>
      ${list(c.contents.file, '#1d1408', 'rgba(59,42,18,.25)')}
    </div>
    <div style="position:absolute;bottom:12mm;left:18mm;right:18mm;display:flex;justify-content:space-between;align-items:center">
      <div style="font-family:Plex;font-weight:700;font-size:16px;background:#1d1408;color:#f2c200;padding:2mm 6mm">افتحوا هذا الظرف أولاً</div>
      <div style="font-family:'Courier Prime';font-size:12px;color:#3b2a12">${C.date}</div>
    </div>`);
}

// Envelope 2: clinical lab paper, the evidence photo sealed in an evidence bag with its tag.
function lab(c) {
  const C = c.CASE, teal = '#0f5f6b';
  const grid = 'background-color:#f4f7f7;background-image:linear-gradient(rgba(15,95,107,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(15,95,107,.08) 1px,transparent 1px);background-size:5mm 5mm';
  const row = (k, v) => `<div style="display:flex;gap:3mm;border-bottom:1px solid #9aa;padding:1.4mm 0"><span style="color:#556;min-width:24mm">${k}</span><b>${v}</b></div>`;
  return page(grid, `
    ${head(C, 2, teal, 'المختبر الجنائي · قسم الأدلة')}
    <div style="position:absolute;top:0;left:0;right:0;height:6mm;background:${teal}"></div>
    <div style="position:absolute;top:24mm;left:16mm;right:16mm;display:flex;justify-content:space-between;align-items:flex-end">
      <div>
        <div style="font-family:Plex;font-size:18px;color:${teal};font-weight:700">ظرف مختوم</div>
        <div style="font-family:Plex;font-weight:700;font-size:56px;line-height:1.1;color:#0d2226">نتائج المختبر</div>
        <div style="font-family:Plex;font-size:17px;color:#33494d">القضية ${C.no} · «${C.title}»</div>
      </div>
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${teal}" stroke-width="3" stroke-linecap="round"><path d="M24 6h16M28 6v18L12 52a5 5 0 0 0 4 8h32a5 5 0 0 0 4-8L36 24V6"/><path d="M18 42h28"/><circle cx="30" cy="50" r="2" fill="${teal}"/><circle cx="38" cy="46" r="1.5" fill="${teal}"/></svg>
    </div>
    <div style="position:absolute;top:66mm;left:20mm;right:20mm;height:142mm;border-radius:3mm;background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(220,235,238,.35));border:1.5px solid rgba(15,95,107,.35);box-shadow:0 3mm 9mm rgba(0,0,0,.18);padding:16mm 7mm 7mm">
      <div style="position:absolute;top:0;left:0;right:0;height:10mm;background:#b3261e;border-radius:3mm 3mm 0 0;color:#fff;font-family:'Courier Prime';font-weight:700;letter-spacing:5px;font-size:15px;display:flex;align-items:center;justify-content:center">EVIDENCE · دليل</div>
      <div style="display:flex;gap:6mm;height:100%">
        <div style="flex:1.35;${bg(c.photos.lab, c.pos?.lab)};border:1px solid rgba(0,0,0,.15)"></div>
        <div style="flex:1;background:#fff;border:1.5px solid #333;padding:4mm;font-family:Plex;font-size:13px;color:#111;display:flex;flex-direction:column;gap:.5mm">
          <div style="font-weight:700;font-size:15px;text-align:center;border-bottom:2px solid #111;padding-bottom:1.5mm;margin-bottom:1mm">بطاقة دليل</div>
          ${row('رقم القضية', C.code)}${row('رقم الدليل', '……………')}${row('أُرسل من', 'فريق التحقيق')}${row('الفحص', '……………')}${row('النتيجة', 'مرفقة')}
          <div style="margin-top:6mm;display:flex;justify-content:center">${barcode('CID' + (C.id || '107') + '-EV', 150, 34)}</div>
          <div style="margin-top:auto;position:relative;height:24mm"><div style="position:absolute;inset-inline-start:2mm;bottom:2mm;transform:rotate(-8deg);border:3px solid #b3261e;color:#b3261e;font-weight:700;font-size:18px;padding:0 8px;opacity:.85">تم الفحص</div><div style="position:absolute;inset-inline-end:0;bottom:0;opacity:.6">${fingerprint(70, '#0f5f6b', 1)}</div></div>
          <div style="font-size:11.5px;color:#556;line-height:1.6">سلسلة الحيازة: لا يُفتح الختم إلا في المختبر.</div>
        </div>
      </div>
    </div>
    <div style="position:absolute;top:216mm;left:18mm;right:18mm">
      <div style="font-family:Plex;font-weight:700;font-size:17px;color:${teal};margin-bottom:1mm">محتويات الظرف</div>
      ${list(c.contents.lab, '#0d2226', 'rgba(15,95,107,.25)')}
    </div>
    <div style="position:absolute;bottom:10mm;left:18mm;right:18mm;background:${teal};color:#fff;font-family:Plex;font-weight:700;font-size:15px;padding:3mm 5mm;text-align:center">لا تفتحوا هذا الظرف قبل أن تتفقوا على المشتبه بهم وعلى الدليل الذي سترسلونه إلى المختبر.</div>`);
}

// Envelope 3: the solution, sealed. No text from the answer: a page that hides it, dressed in the case's own look.
// c.theme: { accent, tint, filter, motif: 'waves' | 'manuscript' | 'lights' | 'ransom' | 'embers' }
const MOTIF = {
  // 107: the chalet pool — water lines across the page.
  waves: (a) => `<svg style="position:absolute;left:0;top:150mm;width:210mm;height:70mm;opacity:.5" viewBox="0 0 210 70" preserveAspectRatio="none">${
    [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M0 ${8 + i * 9} ${Array.from({ length: 8 }, (_, k) => `Q ${k * 30 + 7.5} ${8 + i * 9 + (k % 2 ? 4 : -4)} ${k * 30 + 15} ${8 + i * 9} T ${k * 30 + 30} ${8 + i * 9}`).join(' ')}" fill="none" stroke="${a}" stroke-width="${0.35 + (i % 3) * 0.15}" opacity="${1 - i * 0.11}"/>`).join('')}</svg>`,
  // 108: the manuscript library — an illuminated frame with corner rosettes.
  manuscript: (a) => {
    const ros = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="${a}" stroke-width=".6">${[0, 45, 90, 135].map((r) => `<ellipse rx="7" ry="2.4" transform="rotate(${r})"/>`).join('')}<circle r="2.2" fill="${a}"/></g>`;
    return `<svg style="position:absolute;inset:0;width:210mm;height:297mm" viewBox="0 0 210 297"><rect x="7" y="7" width="196" height="283" fill="none" stroke="${a}" stroke-width="1.1"/><rect x="9.5" y="9.5" width="191" height="278" fill="none" stroke="${a}" stroke-width=".4" stroke-dasharray="1.6 1.2"/>${ros(7, 7)}${ros(203, 7)}${ros(7, 290)}${ros(203, 290)}</svg>`;
  },
  // 362: the engagement on the roof — a string of lights and a ring.
  lights: (a) => `<svg style="position:absolute;left:0;top:0;width:210mm;height:60mm" viewBox="0 0 210 60"><path d="M-5 6 Q 52 34 105 14 T 215 10" fill="none" stroke="#333" stroke-width=".6"/>${
    Array.from({ length: 15 }, (_, i) => { const t = i / 14, x = -5 + t * 220, y = t < .5 ? 6 + Math.sin(t * 2 * Math.PI) * 15 + t * 16 : 14 - Math.sin((t - .5) * 2 * Math.PI) * 9 - (t - .5) * 8;
      return `<circle cx="${x.toFixed(1)}" cy="${(y + 2.2).toFixed(1)}" r="3.4" fill="${a}" opacity=".18"/><circle cx="${x.toFixed(1)}" cy="${(y + 2.2).toFixed(1)}" r="1.3" fill="#fff3c4"/>`; }).join('')}</svg>`,
  // 519: the ransom note — cut-out letters.
  ransom: () => '',
  // 903: the heater and the fire pit — embers rising from the bottom of the page.
  embers: (a) => `<svg style="position:absolute;left:0;bottom:0;width:210mm;height:120mm" viewBox="0 0 210 120">${
    Array.from({ length: 46 }, (_, i) => { const x = (i * 37.7) % 210, y = 120 - ((i * 53.3) % 115), r = 0.4 + (i % 5) * 0.28;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 3).toFixed(2)}" fill="${a}" opacity=".12"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#ffd9a0" opacity="${(0.9 - y / 160).toFixed(2)}"/>`; }).join('')}</svg>`,
};
const RING = (a) => `<svg width="70" height="70" viewBox="0 0 70 70" fill="none" stroke="${a}" stroke-width="3"><circle cx="35" cy="44" r="18"/><path d="M27 22 l8 -10 l8 10 z" fill="${a}" fill-opacity=".35"/></svg>`;
const cutout = (word, a) => word.split('').map((ch, i) => ch === ' ' ? '<span style="width:5mm;display:inline-block"></span>' :
  `<span style="display:inline-block;margin:0 .6mm;padding:0 2.2mm;font-family:${['Courier Prime', 'Plex', 'Georgia,serif'][i % 3]};font-weight:700;font-size:${[30, 26, 34, 28][i % 4]}px;color:${i % 4 === 1 ? '#f1ead8' : '#111'};background:${[a, '#111', '#f1ead8', '#d9d2c0'][i % 4]};transform:rotate(${[-6, 4, -3, 7, -5][i % 5]}deg);box-shadow:0 1mm 2mm rgba(0,0,0,.5)">${ch}</span>`).join('');

function solution(c) {
  const C = c.CASE, T = c.theme, a = T.accent;
  return page('background:#0a0a0b', `
    <div style="position:absolute;inset:0;${bg(c.photos.solution, c.pos?.solution)};filter:${T.filter || 'grayscale(1) contrast(1.15) brightness(.4)'}"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,${T.tint} 0%,rgba(10,10,11,.55) 45%,rgba(10,10,11,.96) 100%)"></div>
    ${MOTIF[T.motif](a)}
    ${head(C, 3, '#ece6dc', C.unit)}
    <div style="position:absolute;top:58mm;left:0;right:0;text-align:center;z-index:3">
      ${T.motif === 'lights' ? `<div style="display:flex;justify-content:center;margin-bottom:2mm">${RING(a)}</div>` : ''}
      <div style="font-family:Plex;font-size:19px;color:${a};font-weight:700;letter-spacing:1px">ظرف مختوم</div>
      <div style="font-family:Plex;font-weight:700;font-size:120px;line-height:1.05;color:#fff;text-shadow:0 4mm 14mm rgba(0,0,0,.85)">الحل</div>
      <div style="font-family:Plex;font-size:19px;color:#ece6dc;margin-top:1mm">القضية ${C.no} · «${C.title}»</div>
      ${T.motif === 'ransom' ? `<div style="margin-top:9mm;direction:ltr">${cutout('THE TRUTH', a)}</div>` : ''}
    </div>
    <div style="position:absolute;top:168mm;left:0;right:0;display:flex;justify-content:center;z-index:3">
      <div style="width:64mm;height:64mm;border-radius:50%;background:radial-gradient(circle at 38% 32%,${T.wax[0]},${T.wax[1]} 70%);box-shadow:0 3mm 8mm rgba(0,0,0,.6),inset 0 -2mm 4mm rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;position:relative">
        <div style="opacity:.75">${seal(170, 'rgba(255,255,255,.85)')}</div>
      </div>
    </div>
    <div style="position:absolute;top:232mm;left:0;right:0;text-align:center;z-index:3;font-family:Plex;font-weight:700;font-size:22px;color:${a};letter-spacing:3px">مختوم</div>
    <div style="position:absolute;bottom:12mm;left:18mm;right:18mm;border-top:1.5px solid ${a};border-bottom:1.5px solid ${a};color:#ece6dc;font-family:Plex;font-weight:700;font-size:15.5px;padding:3mm 4mm;text-align:center;z-index:3">لا تفتحوا هذا الظرف حتى تتفقوا جميعاً على الاتهام: مَن؟ كيف؟ لماذا؟</div>`);
}

export const innerCovers = (cfg) => ({ file: file(cfg), lab: lab(cfg), solution: solution(cfg) });
