// Inner covers: the first sheet inside each envelope (case file, lab results, solution).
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
      <div style="font-family:Plex;font-weight:700;font-size:16px;background:#1d1408;color:#f2c200;padding:2mm 6mm">ابدأوا من هنا</div>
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
        <div style="font-family:Plex;font-size:18px;color:${teal};font-weight:700">الظرف ٢</div>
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
    <div style="position:absolute;bottom:10mm;left:18mm;right:18mm;background:${teal};color:#fff;font-family:Plex;font-weight:700;font-size:15px;padding:3mm 5mm;text-align:center">لا تقرأوا هذه الأوراق قبل أن تتفقوا على المشتبه بهم وعلى الدليل الذي سترسلونه إلى المختبر.</div>`);
}

// Envelope 3: black and red, the scene blacked out, and space to write the accusation first.
function solution(c) {
  const C = c.CASE, red = '#c8312a';
  const field = (k) => `<div style="display:flex;align-items:flex-end;gap:4mm;margin-top:6mm"><span style="font-family:Plex;font-weight:700;font-size:19px;color:#fff;min-width:26mm">${k}</span><span style="flex:1;border-bottom:1.5px dashed rgba(255,255,255,.55);height:8mm"></span></div>`;
  return page('background:#0a0a0b', `
    <div style="position:absolute;top:0;left:0;right:0;height:132mm;${bg(c.photos.solution, c.pos?.solution)};filter:grayscale(1) contrast(1.2) brightness(.42)"></div>
    <div style="position:absolute;top:0;left:0;right:0;height:132mm;background:linear-gradient(180deg,rgba(150,20,15,.35),rgba(10,10,11,.2) 40%,#0a0a0b 100%)"></div>
    ${head(C, 3, '#e8d9d6', 'الملف الختامي')}
    <div style="position:absolute;top:30mm;left:22mm;right:22mm;z-index:3">
      ${[78, 52, 66, 40].map((w, i) => `<div style="height:5.5mm;width:${w}%;background:#000;margin-top:${i ? 3 : 0}mm;margin-inline-start:auto"></div>`).join('')}
    </div>
    <div style="position:absolute;top:66mm;left:16mm;right:16mm;text-align:center;z-index:3">
      <div style="font-family:Plex;font-size:18px;color:${red};font-weight:700">الظرف ٣</div>
      <div style="font-family:Plex;font-weight:700;font-size:96px;line-height:1.05;color:#fff;text-shadow:0 4mm 12mm rgba(0,0,0,.8)">الحل</div>
      <div style="font-family:Plex;font-size:18px;color:#e8d9d6">القضية ${C.no} · «${C.title}»</div>
    </div>
    <div style="position:absolute;top:112mm;right:18mm;transform:rotate(7deg);border:4px solid ${red};color:${red};font-family:Plex;font-weight:700;font-size:24px;padding:0 12px;z-index:3;background:rgba(10,10,11,.6)">سرّي للغاية</div>
    <div style="position:absolute;top:142mm;left:20mm;right:20mm;border:1.5px solid rgba(255,255,255,.25);padding:7mm 8mm 9mm">
      <div style="font-family:Plex;font-weight:700;font-size:21px;color:${red}">اكتبوا اتهامكم قبل أن تقلبوا الصفحة</div>
      <div style="font-family:Plex;font-size:14px;color:#bbb;margin-top:1mm">لا يكتمل الحل إلا إذا أصبتم في الثلاثة معاً.</div>
      ${field('مَن؟')}${field('كيف؟')}${field('لماذا؟')}
      <div style="display:flex;gap:4mm;margin-top:8mm;align-items:flex-end"><span style="font-family:Plex;font-size:14px;color:#bbb">أسماء المحققين:</span><span style="flex:1;border-bottom:1.5px dashed rgba(255,255,255,.35);height:7mm"></span></div>
    </div>
    <div style="position:absolute;bottom:10mm;left:0;right:0;height:14mm;background:${red};color:#fff;font-family:Plex;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;padding:0 10mm;text-align:center">لا تقلبوا هذه الصفحة حتى تتفقوا جميعاً على الاتهام: مَن؟ كيف؟ لماذا؟</div>`);
}

export const innerCovers = (cfg) => ({ file: file(cfg), lab: lab(cfg), solution: solution(cfg) });
