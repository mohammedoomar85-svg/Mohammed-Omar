// Box packaging for a case: a lid and a base (rigid box, wrapped), a manila folder for the papers,
// and A5 (C5) envelopes. The box holds the folder, the photo prints with clips, and the sealed solution envelope.
// Sizes are a starting point until the box maker sends its dieline: change BOX and the art follows.
import { seal, photoFile, fingerprint } from './art.mjs';

// mm. Lid: top W×L, walls D deep, turn-in T folded inside, bleed B.
export const BOX = { W: 240, L: 330, D: 50, T: 15, B: 3, baseD: 48, gap: 4 };

const bg = (key, pos = '50% 50%') => `background-image:url('${photoFile(key)}');background-size:cover;background-position:${pos}`;
const tape = (text, top, rot, size = 20) => `<div style="position:absolute;left:-30mm;right:-30mm;top:${top};transform:rotate(${rot}deg);background:#f2c200;color:#111;font-family:Plex;font-weight:700;font-size:${size}px;letter-spacing:1px;white-space:nowrap;overflow:hidden;padding:6px 0;box-shadow:0 4px 14px rgba(0,0,0,.5);border-top:3px solid #111;border-bottom:3px solid #111;direction:rtl">${(text + '   ◆   ').repeat(14)}</div>`;
const chip = (t) => `<span style="border:1.5px solid rgba(255,255,255,.55);padding:7px 16px;border-radius:30px;background:rgba(0,0,0,.35)">${t}</span>`;
// Fizz & Play company logo (white/yellow on transparent), on the lid and the base.
const logo = (wmm, css = '') => `<img src="${photoFile('brand-fizzplay')}" style="width:${wmm}mm;height:auto;display:block;${css}" alt="فز والعب">`;
const abs = (x, y, w, h, css = '') => `position:absolute;left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm;${css}`;

// The lid's top: the case's face (same look as the folder cover's front).
export function lidTop(C, w, h) {
  return `<div style="position:absolute;inset:0;${bg(C.hero, C.heroPos)};filter:brightness(.55) saturate(.8)"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,9,13,.92) 0%,rgba(7,9,13,.55) 38%,rgba(7,9,13,.25) 60%,rgba(7,9,13,.95) 100%)"></div>
    ${tape('مسرح جريمة — ممنوع الاقتراب', `${h * 0.6}mm`, -6)}
    <div style="position:absolute;top:24mm;left:12mm;right:12mm;text-align:center;color:#fff">
      <div style="display:flex;justify-content:center">${seal(96, '#f2c200')}</div>
      <div style="font-family:'Courier Prime';letter-spacing:8px;color:#f2c200;font-size:15px;margin-top:4mm">UNDER INVESTIGATION</div>
      <div style="font-family:Plex;font-weight:700;font-size:104px;line-height:1.1;margin-top:3mm;text-shadow:0 6px 30px rgba(0,0,0,.7)">قيد التحقيق</div>
      <div style="margin-top:5mm"><span style="background:#b3261e;font-family:Plex;font-weight:700;padding:6px 16px;font-size:20px">القضية ${C.CASE.no}</span></div>
      <div style="font-family:Plex;font-weight:700;font-size:58px;color:#f2c200;margin-top:5mm;text-shadow:0 4px 20px rgba(0,0,0,.7)">«${C.CASE.title}»</div>
      <div style="font-family:Plex;font-size:22px;opacity:.9;margin-top:4mm">${C.CASE.tagline}</div>
    </div>
    <div style="position:absolute;bottom:66mm;left:0;right:0;display:flex;justify-content:center;gap:4mm;font-family:Plex;font-size:17px;color:#fff">
      ${chip('👥 ' + C.CASE.players)}${chip('⏱ ' + C.CASE.time)}${chip('العمر ' + C.CASE.age)}${C.difficulty ? chip('الصعوبة: ' + C.difficulty) : ''}</div>
    <div style="position:absolute;bottom:57mm;left:0;right:0;text-align:center;font-family:Plex;font-size:14px;color:#fff;opacity:.75">ملف تحقيق جنائي من شركة فز و العب — صُنع في الكويت</div>
    <div style="position:absolute;bottom:50mm;left:50%;width:70mm;margin-left:-35mm;height:0;border-top:1px solid rgba(242,194,0,.45)"></div>
    <div style="position:absolute;bottom:10mm;left:0;right:0;display:flex;justify-content:center">${logo(92, 'filter:drop-shadow(0 3px 10px rgba(0,0,0,.8))')}</div>
    <div style="position:absolute;top:12mm;right:12mm;transform:rotate(8deg);border:4px solid #e8483c;color:#e8483c;font-family:Plex;font-weight:700;font-size:30px;padding:2px 16px;opacity:.85">سرّي</div>`;
}

// A wall: black with a strip of police tape and the case name, upright when the lid is closed.
export function wall(C, x, y, w, h, rot) {
  const long = rot % 180 === 0, iw = long ? w : h, ih = long ? h : w;
  return `<div style="${abs(x, y, w, h, 'background:#0b0b0d;overflow:hidden')}">
    <div style="position:absolute;left:50%;top:50%;width:${iw}mm;height:${ih}mm;transform:translate(-50%,-50%) rotate(${rot}deg);display:flex;align-items:center;justify-content:center">
      <div style="position:absolute;left:0;right:0;top:${ih * 0.18}mm;height:2.5mm;background:repeating-linear-gradient(-45deg,#f2c200 0 6px,#111 6px 12px)"></div>
      <div style="position:absolute;left:0;right:0;bottom:${ih * 0.18}mm;height:2.5mm;background:repeating-linear-gradient(-45deg,#f2c200 0 6px,#111 6px 12px)"></div>
      <div style="font-family:Plex;font-weight:700;font-size:${ih > 40 ? 24 : 20}px;color:#fff;white-space:nowrap">قيد التحقيق <span style="color:#f2c200">◆</span> القضية ${C.CASE.no} <span style="color:#f2c200">◆</span> «${C.CASE.title}»</div>
    </div></div>`;
}

// A flat wrap: top panel in the middle, four walls round it, turn-ins and bleed outside.
function wrap(C, W, L, D, face) {
  const { T, B } = BOX, o = B + T + D, cw = W + 2 * (D + T + B), ch = L + 2 * (D + T + B);
  return `<style>@page wrap${W} { size: ${cw}mm ${ch}mm; margin: 0; }</style>
  <section style="page:wrap${W};width:${cw}mm;height:${ch}mm;position:relative;overflow:hidden;background:#0b0b0d;direction:rtl;page-break-after:always">
    <div style="${abs(o, o, W, L, 'overflow:hidden;background:#07090d')}">${face}</div>
    ${wall(C, o, o - D, W, D, 180)}${wall(C, o, o + L, W, D, 0)}${wall(C, o - D, o, D, L, 90)}${wall(C, o + W, o, D, L, -90)}
  </section>`;
}

export const lidWrap = (C) => wrap(C, BOX.W, BOX.L, BOX.D, lidTop(C, BOX.W, BOX.L));

// The base's underside: the story, the suspects, what's in the box, and the opening video.
export function baseBottom(C, w, h) {
  const n = C.suspects.length, mw = n > 4 ? 33 : 38;
  const mug = (p) => `<div style="background:#f7f4ec;padding:4px 4px 0;box-shadow:0 6px 16px rgba(0,0,0,.5)"><div style="width:${mw}mm;height:${mw * 1.29}mm;${bg(p.photo, '50% 20%')}"></div><div style="font-family:Plex;font-weight:700;font-size:13px;color:#111;text-align:center;padding:3px 0 4px">${p.name}</div></div>`;
  return `<div style="position:absolute;inset:0;background:#0d1118"></div>
    <div style="position:absolute;left:6mm;bottom:8mm;opacity:.5">${fingerprint(240, '#f2c200', 0.1)}</div>
    <div style="position:absolute;top:16mm;left:14mm;right:14mm;color:#fff">
      <div style="font-family:Plex;font-weight:700;font-size:46px;color:#f2c200">«${C.CASE.title}»</div>
      ${C.blurb.map((b, i) => `<p style="font-family:Plex;font-size:18px;line-height:1.95;color:#e8e8e8;margin:${i ? 3 : 5}mm 0 0">${b}</p>`).join('')}
      <p style="font-family:Plex;font-weight:700;font-size:22px;margin:5mm 0 0">${C.question}</p>
      <div style="display:flex;justify-content:space-between;margin-top:8mm">${C.suspects.map((p, i) => `<div style="transform:rotate(${[-3, 2, -1.5, 2.5, -2][i % 5]}deg)">${mug(p)}</div>`).join('')}</div>
      <div style="font-family:Plex;font-size:13px;opacity:.7;text-align:center;margin-top:3mm">${C.suspectsLabel}</div>
      <div style="display:flex;gap:8mm;margin-top:9mm;align-items:flex-start">
        <div style="flex:1">
          <div style="font-family:Plex;font-weight:700;font-size:18px;color:#f2c200;margin-bottom:2mm">داخل الصندوق</div>
          ${C.boxItems.map((t) => `<div style="font-family:Plex;font-size:16px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.15)">◆ ${t}</div>`).join('')}
        </div>
        <div style="flex:none;text-align:center">
          <div style="background:#fff;padding:3mm;border-radius:3mm">${C.qr}</div>
          <div style="font-family:Plex;font-size:13px;margin-top:2mm;color:#f2c200">فيديو الافتتاح</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6mm;margin-top:7mm">${logo(56, 'flex:none')}<div style="font-family:Plex;font-size:12px;opacity:.6;line-height:1.7">جميع الشخصيات والأحداث في هذه القضية خيالية، وأي تشابه مع أشخاص أو وقائع حقيقية محض صدفة. صُنع في الكويت — شركة فز و العب.</div></div>
    </div>`;
}
export const baseWrap = (C) => wrap(C, BOX.W - BOX.gap, BOX.L - BOX.gap, BOX.baseD, baseBottom(C, BOX.W - BOX.gap, BOX.L - BOX.gap));

// Folder front: red ink only, printed on a ready manila folder (no background, so the manila shows).
// 225×305 mm face; the tab is left plain.
export const FOLDER = { W: 225, H: 305, B: 3 };
export function folderFront(C, { preview = false } = {}) {
  const { W, H, B } = FOLDER, ink = '#b3261e', cw = W + 2 * B, ch = H + 2 * B;
  const field = (k, v) => `<div style="display:flex;align-items:baseline;gap:4mm;padding:3.2mm 0;border-bottom:1.6px solid ${ink}"><span style="min-width:36mm;font-size:17px">${k}</span><b style="font-size:21px">${v}</b></div>`;
  const ring = `<svg width="300" height="300" viewBox="0 0 200 200">
    <defs><path id="fr1" d="M100,100 m-80,0 a80,80 0 1,1 160,0"/><path id="fr2" d="M100,100 m-80,0 a80,80 0 0,0 160,0"/></defs>
    <circle cx="100" cy="100" r="97" fill="none" stroke="${ink}" stroke-width="4"/><circle cx="100" cy="100" r="90" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle cx="100" cy="100" r="64" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <text font-family="Courier Prime" font-weight="700" font-size="17" fill="${ink}" letter-spacing="3"><textPath href="#fr1" startOffset="50%" text-anchor="middle">UNDER INVESTIGATION</textPath></text>
    <text font-family="Plex" font-weight="700" font-size="15" fill="${ink}"><textPath href="#fr2" startOffset="50%" text-anchor="middle" dy="12">◆ المباحث الجنائية ◆</textPath></text>
    <g transform="translate(100 92)" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"><circle cx="-6" cy="-6" r="26"/><line x1="13" y1="13" x2="36" y2="36" stroke-width="11"/><path d="M-20 -6 a14 14 0 0 1 14 -14" stroke-width="3.5"/></g>
    <text x="100" y="152" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="12" fill="${ink}" letter-spacing="2">C·I·D</text></svg>`;
  return `<style>@page folder2 { size: ${cw}mm ${ch}mm; margin: 0; }</style>
  <section style="page:folder2;width:${cw}mm;height:${ch}mm;position:relative;overflow:hidden;direction:rtl;${preview ? 'background:#ecdcac;' : ''}color:${ink};font-family:Plex">
    <div style="position:absolute;top:${B + 26}mm;left:0;right:0;display:flex;justify-content:center;opacity:.92">${ring}</div>
    <div style="position:absolute;top:${B + 112}mm;left:0;right:0;text-align:center">
      <div style="display:inline-block;border:4px solid ${ink};padding:0 12mm;font-weight:700;font-size:64px;line-height:1.35;letter-spacing:1px">قيد التحقيق</div>
    </div>
    <div style="position:absolute;top:${B + 160}mm;left:${B + 26}mm;right:${B + 26}mm">
      ${field('رقم القضية', `<bdi dir="ltr">${C.CASE.id || '107'}</bdi>`)}${field('اسم القضية', '«' + C.CASE.title + '»')}${field('الجهة', C.CASE.unit)}${field('التصنيف', 'سرّي للغاية')}${field('المحققون', '')}
    </div>
    <div style="position:absolute;top:${B + 16}mm;left:${B + 16}mm;transform:rotate(-12deg);border:4px double ${ink};font-weight:700;font-size:30px;padding:0 10px;opacity:.85">سرّي</div>
    <div style="position:absolute;bottom:${B + 12}mm;left:0;right:0;text-align:center;font-size:13px;opacity:.85">لا يُفتح هذا الملف إلا من قِبل فريق التحقيق المكلّف</div>
  </section>`;
}

// C5 envelope (162×229 mm, holds A4 folded once): an A4 design scaled down, + 3 mm bleed.
export function c5(sectionHtml) {
  const w = 168, h = 235;
  return `<style>@page c5 { size: ${w}mm ${h}mm; margin: 0; }</style>
  <div style="page:c5;width:${w}mm;height:${h}mm;position:relative;overflow:hidden;page-break-after:always">
    <div style="position:absolute;left:${(w - 210) / 2}mm;top:${(h - 297) / 2}mm;transform:scale(${w / 210},${h / 297});transform-origin:50% 50%">${sectionHtml}</div></div>`;
}

// One-ink envelope fronts (red only, like the folder) for plain kraft C5 envelopes: cheap to print.
// kind: 'lab' (envelope 2) or 'solution' (envelope 3). 168×235 mm = C5 162×229 + 3 mm bleed.
export function c5Mono(C, kind, contents = []) {
  const ink = '#b3261e', w = 168, h = 235;
  // kind: 'file' (envelope 1, the case file: opened first), 'lab' (envelope 2) or 'solution' (envelope 3).
  const lab = kind === 'lab', file = kind === 'file';
  const no = file ? '١' : lab ? '٢' : '٣', title = file ? 'ملف القضية' : lab ? 'نتائج المختبر' : 'الحل';
  const rule = file ? 'ابدأوا من هنا: شاهدوا فيديو الافتتاح، ثم افتحوا هذا الظرف.'
    : lab ? 'لا يُفتح إلا بعد أن تتفقوا على دليل واحد وترسلوه إلى المختبر.' : 'لا يُفتح إلا بعد أن تعلنوا اتهامكم: مَن، وكيف، ولماذا؟';
  const ring = `<svg width="150" height="150" viewBox="0 0 200 200">
    <defs><path id="m${kind}1" d="M100,100 m-80,0 a80,80 0 1,1 160,0"/><path id="m${kind}2" d="M100,100 m-80,0 a80,80 0 0,0 160,0"/></defs>
    <circle cx="100" cy="100" r="97" fill="none" stroke="${ink}" stroke-width="4"/><circle cx="100" cy="100" r="90" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <circle cx="100" cy="100" r="64" fill="none" stroke="${ink}" stroke-width="1.4"/>
    <text font-family="Courier Prime" font-weight="700" font-size="17" fill="${ink}" letter-spacing="3"><textPath href="#m${kind}1" startOffset="50%" text-anchor="middle">UNDER INVESTIGATION</textPath></text>
    <text font-family="Plex" font-weight="700" font-size="15" fill="${ink}"><textPath href="#m${kind}2" startOffset="50%" text-anchor="middle">◆ المباحث الجنائية ◆</textPath></text>
    <g transform="translate(100 92)" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"><circle cx="-6" cy="-6" r="26"/><line x1="13" y1="13" x2="36" y2="36" stroke-width="11"/></g>
    <text x="100" y="152" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="12" fill="${ink}" letter-spacing="2">C·I·D</text></svg>`;
  return `<style>@page c5m { size: ${w}mm ${h}mm; margin: 0; }</style>
  <section style="page:c5m;width:${w}mm;height:${h}mm;position:relative;overflow:hidden;direction:rtl;color:${ink};font-family:Plex;page-break-after:always">
    <div style="position:absolute;top:13mm;right:14mm;left:14mm;display:flex;justify-content:space-between;font-family:'Courier Prime';font-weight:700;font-size:12px;letter-spacing:1px"><span>CID-${C.CASE.id}</span><span>رقم الملف: ${C.CASE.no || C.CASE.id}/٢٠٢٦</span></div>
    <div style="position:absolute;top:30mm;left:16mm;transform:rotate(-10deg);border:3px double ${ink};font-weight:700;font-size:22px;padding:0 8px">سرّي</div>
    <div style="position:absolute;top:30mm;left:0;right:0;display:flex;justify-content:center">${ring}</div>
    <div style="position:absolute;top:76mm;left:0;right:0;text-align:center">
      <div style="font-size:19px;font-weight:700;letter-spacing:1px">الظرف ${no}</div>
      <div style="display:inline-block;border:3.5px solid ${ink};padding:0 9mm;margin-top:2mm;font-weight:700;font-size:${file ? 44 : 50}px;line-height:1.35">${title}</div>
      <div style="font-size:17px;font-weight:700;margin-top:3mm">القضية ${C.CASE.no || C.CASE.id} · «${C.CASE.title}»</div>
    </div>
    <div style="position:absolute;top:${contents.length ? 128 : 140}mm;left:18mm;right:18mm;border:1.6px solid ${ink};padding:3mm 5mm;text-align:center;font-weight:700;font-size:15px;line-height:1.7">⚠ ${rule}</div>
    ${contents.length ? `<div style="position:absolute;top:150mm;left:22mm;right:22mm">
      <div style="font-weight:700;font-size:14px;margin-bottom:1mm">محتويات الظرف</div>
      ${contents.map((t) => `<div style="font-size:13.5px;padding:1.6mm 0;border-bottom:1.2px solid ${ink}">◆ ${t}</div>`).join('')}</div>` : ''}
    ${lab || file ? '' : `<div style="position:absolute;top:150mm;left:0;right:0;display:flex;justify-content:center"><div style="width:42mm;height:42mm;border-radius:50%;border:3px solid ${ink};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg)"><div style="font-weight:700;font-size:24px">مختوم</div><div style="font-size:12px">بالشمع الأحمر</div></div></div>`}
    <div style="position:absolute;bottom:12mm;left:0;right:0;text-align:center;font-size:11.5px">قيد التحقيق — شركة فز و العب · صُنع في الكويت</div>
  </section>`;
}
