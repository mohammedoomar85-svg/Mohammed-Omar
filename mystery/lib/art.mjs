// Vector art for the case files: seal, stamps, floor plan, evidence "photos", portrait placeholders.
// Every evidence image has a photo slot: drop mystery/photos/<key>.jpg and it replaces the drawing.
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const PHOTOS = join(here, '..', 'photos');

const AR = '٠١٢٣٤٥٦٧٨٩';
export const ar = (n) => String(n).replace(/\d/g, (d) => AR[d]);

// A real photo if one was dropped in mystery/photos/, else null.
export function photoFile(key) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    const f = join(PHOTOS, `${key}.${ext}`);
    if (existsSync(f)) {
      const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
      return `data:${mime};base64,${readFileSync(f).toString('base64')}`;
    }
  }
  return null;
}

// Repeat a tile as plain vector shapes, clipped to a region. Chrome turns SVG pattern fills
// into huge uncompressed images in the PDF, so the drawings never use them.
let clipN = 0;
function tiles(x, y, w, h, tw, th, tile, clip = '') {
  const id = 'tc' + (++clipN);
  let out = '';
  for (let ty = Math.floor(y / th) * th; ty < y + h; ty += th)
    for (let tx = Math.floor(x / tw) * tw; tx < x + w; tx += tw) out += tile(tx, ty);
  return `<clipPath id="${id}">${clip || `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`}</clipPath><g clip-path="url(#${id})">${out}</g>`;
}
const gridT = (x, y) => `<path d="M${x + 20} ${y}H${x}V${y + 20}"/>`;
const waveT = (x, y, w, a) => `<path d="M${x} ${y + a} q${w / 4} ${-a} ${w / 2} 0 t${w / 2} 0"/>`;

// Film grain + flash falloff shared by the drawn "photos".
const grain = (id) => `
  <filter id="g${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${id.length * 7}" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0" result="m"/>
    <feComponentTransfer in="m" result="a"><feFuncA type="linear" slope=".18"/></feComponentTransfer>
    <feBlend in="SourceGraphic" in2="a" mode="multiply"/>
  </filter>
  <radialGradient id="v${id}" cx="50%" cy="45%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".62"/></radialGradient>`;

// Numbered yellow evidence tent, like forensic teams use.
export function marker(x, y, n, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="2" cy="27" rx="22" ry="5" fill="#000" opacity=".35"/>
    <path d="M-18 24 L-11 -14 L11 -14 L18 24 Z" fill="#f5c400" stroke="#9c7c00" stroke-width="1"/>
    <path d="M-11 -14 L11 -14 L18 24 L14 24 L8 -10 L-8 -10 Z" fill="#000" opacity=".08"/>
    <text x="0" y="14" text-anchor="middle" font-family="Courier Prime, monospace" font-weight="700" font-size="20" fill="#111">${n}</text>
  </g>`;
}

// Photographic scale ruler (forensic L-scale).
function ruler(x, y, len = 220, rot = 0) {
  let ticks = '';
  for (let i = 0; i <= 20; i++) {
    const tx = (i / 20) * len;
    ticks += `<line x1="${tx}" y1="0" x2="${tx}" y2="${i % 5 === 0 ? 10 : 5}" stroke="#111" stroke-width="1"/>`;
    if (i % 5 === 0) ticks += `<text x="${tx + 2}" y="20" font-size="8" font-family="Courier Prime, monospace" fill="#111">${i / 2}</text>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-4" y="-4" width="${len + 8}" height="28" fill="#f3f0e6" stroke="#999"/><rect x="${len - 40}" y="-4" width="44" height="28" fill="#111"/><text x="${len - 18}" y="14" text-anchor="middle" font-size="9" fill="#f5c400" font-family="Courier Prime, monospace">cm</text>${ticks}</g>`;
}

// ---------------- seal of the (fictional) unit ----------------
export function seal(size = 96, color = '#14213d') {
  const ring = 'المباحث الجنائية • قسم القضايا الخاصة • ';
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200">
    <defs><path id="sealRing" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs>
    <circle cx="100" cy="100" r="96" fill="none" stroke="${color}" stroke-width="5"/>
    <circle cx="100" cy="100" r="86" fill="none" stroke="${color}" stroke-width="1.5"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="${color}" stroke-width="1.5"/>
    <text font-family="Plex" font-weight="700" font-size="15" fill="${color}" letter-spacing=".5"><textPath href="#sealRing" startOffset="0">${ring}${ring}</textPath></text>
    <g transform="translate(100 100)" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round">
      <circle cx="-6" cy="-6" r="24"/>
      <line x1="11" y1="11" x2="32" y2="32" stroke-width="9"/>
      <path d="M-18 -6 a12 12 0 0 1 12 -12" stroke-width="3"/>
    </g>
    <text x="100" y="178" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="11" fill="${color}" letter-spacing="2">C·I·D</text>
  </svg>`;
}

// Rubber stamp: rotated, inked unevenly.
export function stamp(text, { color = '#b3261e', rot = -8, size = 26, sub = '' } = {}) {
  return `<span class="stamp" style="--c:${color};--r:${rot}deg;font-size:${size}px">${text}${sub ? `<small>${sub}</small>` : ''}</span>`;
}

// Fingerprint ornament (generated loops).
export function fingerprint(size = 160, color = '#000', op = 0.08) {
  let p = '';
  for (let i = 0; i < 17; i++) {
    const rx = 8 + i * 4.2, ry = 11 + i * 5.4, gap = (i * 37) % 90;
    p += `<ellipse cx="80" cy="${92 - i * 0.6}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="2.1" stroke-dasharray="${40 + i * 9} ${6 + (i % 3) * 4}" stroke-dashoffset="${gap}"/>`;
  }
  return `<svg width="${size}" height="${size * 1.2}" viewBox="0 0 160 192" style="opacity:${op}">${p}</svg>`;
}

export function barcode(text = 'CID107', w = 160, h = 34) {
  let x = 0, bars = '', seed = [...text].reduce((a, c) => a + c.charCodeAt(0), 7);
  while (x < w) {
    seed = (seed * 9301 + 49297) % 233280;
    const bw = 1 + (seed % 3);
    if (seed % 2) bars += `<rect x="${x}" y="0" width="${bw}" height="${h}" fill="#111"/>`;
    x += bw + 1;
  }
  return `<svg width="${w}" height="${h + 12}" viewBox="0 0 ${w} ${h + 12}">${bars}<text x="${w / 2}" y="${h + 11}" text-anchor="middle" font-family="Courier Prime" font-size="10">${text}</text></svg>`;
}

// ---------------- portrait placeholder ----------------
// Studio-lit head-and-shoulders silhouette in the person's dress, shown until a real photo is dropped in.
export function silhouette(sex, w = 300, h = 380, label = '') {
  const id = 'p' + Math.random().toString(36).slice(2, 7);
  // Height board behind the figure (mugshot wall).
  let board = '';
  for (let i = 0; i <= 19; i++) {
    const y = 20 + i * 18, major = i % 5 === 0;
    board += `<line x1="0" y1="${y}" x2="${major ? 300 : 34}" y2="${y}" stroke="#2a2f38" stroke-width="${major ? 1.4 : 1}" opacity="${major ? .55 : .8}"/>`;
    board += `<line x1="${major ? 0 : 266}" y1="${y}" x2="300" y2="${y}" stroke="#2a2f38" stroke-width="1" opacity=".8"/>`;
    if (major) board += `<text x="8" y="${y - 4}" font-family="Courier Prime" font-weight="700" font-size="11" fill="#2a2f38">${200 - i * 5}</text>`;
  }
  const fig = sex === 'f'
    ? `<path d="M150 46 C98 46 80 92 84 146 C86 192 98 222 108 236 C80 250 56 290 50 380 L250 380 C244 290 220 250 192 236 C202 222 214 192 216 146 C220 92 202 46 150 46 Z"/>`
    : `<path d="M150 58 C112 58 98 90 100 132 C102 176 120 206 150 210 C180 206 198 176 200 132 C202 90 188 58 150 58 Z"/>
       <path d="M102 120 C96 76 120 50 150 50 C182 50 206 74 198 122 C192 96 176 82 150 82 C124 82 108 96 102 120 Z"/>
       <path d="M128 196 L128 236 L172 236 L172 196 Z"/>
       <path d="M44 380 C46 296 84 246 150 234 C216 246 254 296 256 380 Z"/>`;
  return `<svg class="silhouette" width="${w}" height="${h}" viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice">
    <defs>${grain(id)}
      <linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ccd1"/><stop offset="1" stop-color="#9da2aa"/></linearGradient>
      <linearGradient id="fg${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22262d"/><stop offset=".35" stop-color="#0f1115"/><stop offset="1" stop-color="#07080a"/></linearGradient>
      <radialGradient id="sp${id}" cx="50%" cy="35%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    <g>
      <rect width="300" height="380" fill="url(#bg${id})"/>
      <rect width="300" height="380" fill="url(#sp${id})"/>
      ${board}
      <g fill="url(#fg${id})">${fig}</g>
      <rect width="300" height="380" fill="url(#v${id})" opacity=".55"/>
    </g>
    ${label ? `<text x="150" y="364" text-anchor="middle" font-family="Plex" font-size="13" fill="#fff" opacity=".7">${label}</text>` : ''}
  </svg>`;
}

// <img> if a real photo exists, else the drawing passed in.
export function slot(key, drawing) {
  const f = photoFile(key);
  return f ? `<img class="photo" src="${f}" alt="">` : drawing;
}

// ---------------- floor plan of chalet 14 ----------------
export function floorPlan() {
  const wall = 'fill="none" stroke="#14213d" stroke-width="6"';
  const thin = 'fill="none" stroke="#14213d" stroke-width="2"';
  const label = (x, y, t, s = 15, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Plex" font-weight="600" font-size="${s}" fill="#14213d" ${extra}>${t}</text>`;
  const door = (x, y, r, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><line x1="0" y1="0" x2="${r}" y2="0" stroke="#fff" stroke-width="8"/><path d="M0 0 L0 ${-r} A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="#14213d" stroke-width="1.4"/><line x1="0" y1="0" x2="0" y2="${-r}" stroke="#14213d" stroke-width="2"/></g>`;
  return `<svg viewBox="0 0 1000 1240" width="100%">
    <defs>
    </defs>
    <rect width="1000" height="1240" fill="#f7f9fc"/>
    <g fill="none" stroke="#9fb3d1" stroke-width=".5">${tiles(0, 0, 1000, 1240, 20, 20, gridT)}</g>
    <!-- sea + beach -->
    <rect x="0" y="0" width="1000" height="90" fill="#cfe6f1"/><g fill="none" stroke="#5aa6c8" stroke-width="1.4">${tiles(0, 0, 1000, 90, 24, 12, (x, y) => waveT(x, y, 24, 6))}</g>
    ${label(500, 52, 'البحر', 22, 'fill="#2b6d8c"')}
    <rect x="0" y="90" width="1000" height="80" fill="#f3e6cf"/><g fill="#c8a678">${tiles(0, 90, 1000, 80, 8, 8, (x, y) => `<circle cx="${x + 2}" cy="${y + 2}" r=".9"/><circle cx="${x + 6}" cy="${y + 5}" r=".7"/>`)}</g>
    <line x1="40" y1="170" x2="960" y2="170" stroke="#14213d" stroke-width="3" stroke-dasharray="2 8"/>
    ${label(500, 140, 'سور + شبك (لا يوجد مدخل من البحر)', 14, 'font-weight="500"')}
    <!-- deck + pool -->
    <rect x="80" y="190" width="840" height="330" fill="#f4ede0"/><g stroke="#d9cdb4">${tiles(80, 190, 840, 330, 840, 14, (x, y) => `<line x1="80" y1="${y + 14}" x2="920" y2="${y + 14}"/>`)}</g><rect x="80" y="190" width="840" height="330" fill="none" stroke="#14213d" stroke-width="2"/>
    <rect x="300" y="230" width="420" height="200" rx="10" fill="#bfe1ef" stroke="#14213d" stroke-width="4"/>
    <g fill="none" stroke="#5aa6c8" stroke-width="1.4">${tiles(300, 230, 420, 200, 24, 12, (x, y) => waveT(x, y, 24, 6), '<rect x="300" y="230" width="420" height="200" rx="10"/>')}</g>
    <line x1="560" y1="230" x2="560" y2="430" stroke="#14213d" stroke-dasharray="6 6"/>
    ${label(430, 340, 'الجهة الضحلة ١٫٢م', 13)}${label(640, 340, 'الجهة العميقة ٢٫٢م', 13)}
    <!-- body position -->
    <path d="M610 290 l40 10 l10 25 l-25 18 l-35 -8 z" fill="none" stroke="#b3261e" stroke-width="3" stroke-dasharray="5 4"/>
    <!-- table + loungers -->
    <circle cx="785" cy="300" r="28" fill="#fff" stroke="#14213d" stroke-width="2"/>
    <rect x="820" y="270" width="36" height="90" rx="6" fill="#fff" stroke="#14213d" stroke-width="2"/>
    <rect x="160" y="250" width="36" height="90" rx="6" fill="#fff" stroke="#14213d" stroke-width="2"/>
    <rect x="210" y="250" width="36" height="90" rx="6" fill="#fff" stroke="#14213d" stroke-width="2"/>
    <ellipse cx="736" cy="410" rx="9" ry="5" fill="#14213d"/><ellipse cx="748" cy="398" rx="9" ry="5" fill="#14213d" transform="rotate(40 748 398)"/>
    ${marker(785, 270, 1, .9)}${marker(620, 300, 2, .9)}${marker(760, 420, 3, .9)}
    ${label(500, 495, 'الديك والمسبح', 17)}
    <!-- house -->
    <rect x="80" y="540" width="840" height="520" ${wall}/>
    <line x1="80" y1="540" x2="920" y2="540" stroke="#14213d" stroke-width="6"/>
    <!-- glass doors to deck -->
    <line x1="420" y1="540" x2="580" y2="540" stroke="#7bb6d4" stroke-width="10"/>
    <!-- rooms: right = master, office; middle = hall; left = kitchen, guest -->
    <line x1="660" y1="540" x2="660" y2="1060" ${wall}/>
    <line x1="660" y1="800" x2="920" y2="800" ${wall}/>
    <line x1="340" y1="540" x2="340" y2="1060" ${wall}/>
    <line x1="80" y1="760" x2="340" y2="760" ${wall}/>
    <line x1="660" y1="690" x2="790" y2="690" ${thin}/><line x1="790" y1="540" x2="790" y2="690" ${thin}/>
    <line x1="80" y1="900" x2="200" y2="900" ${thin}/><line x1="200" y1="900" x2="200" y2="1060" ${thin}/>
    ${door(660, 760, 34, 90)}${door(660, 860, 34, 90)}${door(340, 700, 34, -90)}${door(340, 900, 34, -90)}${door(790, 640, 26, 0)}${door(200, 990, 26, 180)}
    ${label(790, 750, 'غرفة النوم الرئيسية', 15)}${label(725, 610, 'حمام', 13)}${label(725, 630, 'رئيسي', 13)}
    <rect x="672" y="660" width="40" height="18" fill="#fff" stroke="#14213d"/><text x="692" y="673" text-anchor="middle" font-size="10" font-family="Plex" fill="#b3261e">درج</text>
    ${label(790, 930, 'المكتب', 16)}
    <rect x="720" y="960" width="140" height="50" fill="#fff" stroke="#14213d" stroke-width="2"/>
    ${label(500, 700, 'الصالة', 18)}
    <rect x="390" y="760" width="220" height="70" rx="8" fill="#fff" stroke="#14213d" stroke-width="2"/>
    ${label(500, 900, 'المجلس', 16)}
    ${label(210, 640, 'المطبخ', 16)}
    <rect x="100" y="560" width="220" height="30" fill="#fff" stroke="#14213d" stroke-width="2"/>
    <rect x="200" y="563" width="50" height="24" rx="4" fill="#e6eef5" stroke="#14213d"/>${label(225, 610, 'المجلى', 11)}
    ${label(270, 860, 'غرفة الضيوف', 15)}
    ${label(140, 980, 'حمام', 13)}${label(140, 1000, 'الضيوف', 13)}
    <!-- entrance + parking -->
    ${door(500, 1060, 40, 180)}
    <rect x="80" y="1080" width="840" height="120" fill="#ececec" stroke="#14213d" stroke-width="2" stroke-dasharray="8 6"/>
    ${label(500, 1185, 'المواقف أمام الشاليه', 14)}
    <rect x="140" y="1100" width="120" height="56" rx="10" fill="#fff" stroke="#14213d" stroke-width="2"/>${label(200, 1134, 'لكزس (بدر)', 12)}
    <rect x="300" y="1100" width="120" height="56" rx="10" fill="#fff" stroke="#14213d" stroke-width="2"/>${label(360, 1134, 'رنج (طلال)', 12)}
    <rect x="580" y="1100" width="120" height="56" rx="10" fill="#fff" stroke="#b3261e" stroke-width="2" stroke-dasharray="6 4"/>${label(640, 1134, 'كيا (ريم)', 12)}
    <rect x="740" y="1100" width="120" height="56" rx="10" fill="#fff" stroke="#14213d" stroke-width="2" stroke-dasharray="6 4"/>${label(800, 1134, 'لاندكروزر', 12)}
    ${label(500, 1230, '← إلى بوابة المجمع (٥ دقائق مشياً)', 14, 'font-weight="700"')}
    <!-- compass -->
    <g transform="translate(940 1000)"><circle r="26" fill="#fff" stroke="#14213d" stroke-width="2"/><path d="M0 -22 L7 0 L0 -4 L-7 0 Z" fill="#b3261e"/><path d="M0 22 L7 0 L0 4 L-7 0 Z" fill="#14213d"/><text y="-30" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="14">N</text></g>
  </svg>`;
}

// ---------------- evidence photos (drawn) ----------------
function photoFrame(id, w, h, body) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" preserveAspectRatio="xMidYMid slice"><defs>${grain(id)}</defs><g>${body}<rect width="${w}" height="${h}" fill="url(#v${id})"/></g></svg>`;
}

// 1: poolside table, top-down, night flash.
export function scenePoolTable() {
  const id = 'pt';
  return photoFrame(id, 900, 600, `
    <defs>
      <radialGradient id="flash" cx="45%" cy="45%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
      <radialGradient id="top" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fdfdfb"/><stop offset="1" stop-color="#d9d9d4"/></radialGradient>
      <radialGradient id="tea" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#c79a63"/><stop offset="1" stop-color="#8d6239"/></radialGradient>
      <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2f3a"/><stop offset="1" stop-color="#0c0e12"/></linearGradient>
    </defs>
    <rect width="900" height="600" fill="#cbbfa9"/><g fill="#d8cdb8">${tiles(0, 0, 900, 600, 90, 90, (x, y) => `<rect x="${x + 1}" y="${y + 1}" width="88" height="88"/>`)}</g>
    <ellipse cx="430" cy="300" rx="330" ry="250" fill="#000" opacity=".25"/>
    <circle cx="420" cy="290" r="250" fill="url(#top)" stroke="#a9a9a3" stroke-width="6"/>
    <!-- mug -->
    <ellipse cx="350" cy="250" rx="78" ry="78" fill="#000" opacity=".22" transform="translate(10 12)"/>
    <circle cx="350" cy="250" r="74" fill="#f4f1ea" stroke="#c9c3b6" stroke-width="3"/>
    <path d="M422 230 q48 0 48 26 q0 26 -48 26" fill="none" stroke="#e9e4da" stroke-width="18"/>
    <circle cx="350" cy="250" r="60" fill="url(#tea)"/>
    <ellipse cx="335" cy="236" rx="30" ry="12" fill="#fff" opacity=".18"/>
    <circle cx="350" cy="250" r="60" fill="none" stroke="#6e4a2a" stroke-width="3" stroke-dasharray="3 5" opacity=".6"/>
    <!-- phone -->
    <g transform="rotate(-18 520 380)">
      <rect x="460" y="300" width="118" height="230" rx="18" fill="#000" opacity=".25" transform="translate(9 11)"/>
      <rect x="460" y="300" width="118" height="230" rx="18" fill="#1d1f24" stroke="#555" stroke-width="2"/>
      <rect x="468" y="312" width="102" height="206" rx="12" fill="url(#scr)"/>
      <rect x="500" y="318" width="38" height="8" rx="4" fill="#000"/>
      <path d="M478 340 L560 330 M478 362 L548 352" stroke="#fff" stroke-opacity=".08" stroke-width="10"/>
    </g>
    <!-- wet ring + drips -->
    <ellipse cx="240" cy="380" rx="28" ry="10" fill="#9a8f80" opacity=".35"/>
    <rect width="900" height="600" fill="url(#flash)"/>
    ${marker(250, 130, 1, 1.4)}${marker(640, 300, 4, 1.4)}
    ${ruler(470, 560, 300, -4)}
    <text x="24" y="584" font-family="Courier Prime" font-size="15" fill="#fff" opacity=".85">CID-107 · IMG_0412 · 14/11/2026 07:52</text>`);
}

// 2: the pool from the deck, wide (night, after recovery).
export function scenePool() {
  const id = 'pl';
  return photoFrame(id, 900, 600, `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1424"/><stop offset="1" stop-color="#1b2b44"/></linearGradient>
      <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd0e6"/><stop offset="1" stop-color="#0b6f99"/></linearGradient>
      <radialGradient id="lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e9fbff" stop-opacity=".9"/><stop offset="1" stop-color="#3fd0e6" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="900" height="600" fill="url(#sky)"/>
    <rect x="0" y="0" width="900" height="150" fill="#0a111d"/>
    <path d="M0 150 L900 150 L900 165 L0 165 Z" fill="#23324a"/>
    ${[...Array(9)].map((_, i) => `<line x1="${40 + i * 105}" y1="70" x2="${40 + i * 105}" y2="150" stroke="#3b4a63" stroke-width="3"/>`).join('')}
    <line x1="0" y1="80" x2="900" y2="80" stroke="#3b4a63" stroke-width="2"/>
    <rect x="0" y="200" width="900" height="400" fill="#5b4b3a"/><g stroke="#3c3126" stroke-width="2">${tiles(0, 200, 900, 400, 900, 20, (x, y) => `<line x1="0" y1="${y + 19}" x2="900" y2="${y + 19}"/>`)}</g>
    <polygon points="110,560 800,560 690,250 220,250" fill="url(#pool)" stroke="#d8e6ea" stroke-width="8"/>
    <g fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2">${tiles(110, 250, 690, 310, 60, 18, (x, y) => waveT(x, y, 60, 9), '<polygon points="110,560 800,560 690,250 220,250"/>')}</g>
    <ellipse cx="455" cy="470" rx="120" ry="40" fill="url(#lamp)"/>
    <ellipse cx="300" cy="330" rx="60" ry="18" fill="url(#lamp)" opacity=".6"/>
    <!-- lounger + table silhouettes -->
    <rect x="740" y="250" width="110" height="34" rx="8" fill="#e8e3d8" transform="skewX(-14)"/>
    <ellipse cx="820" cy="330" rx="46" ry="16" fill="#eeeae2"/><rect x="814" y="330" width="12" height="40" fill="#999"/>
    <!-- slippers by the edge -->
    <ellipse cx="640" cy="545" rx="18" ry="8" fill="#111"/><ellipse cx="668" cy="532" rx="18" ry="8" fill="#111" transform="rotate(35 668 532)"/>
    <!-- markers -->
    ${marker(560, 330, 2, 1.1)}${marker(650, 500, 3, 1.3)}${marker(820, 290, 1, 1)}
    <rect x="0" y="0" width="900" height="600" fill="#081018" opacity=".15"/>
    <text x="24" y="584" font-family="Courier Prime" font-size="15" fill="#fff" opacity=".85">CID-107 · IMG_0398 · 14/11/2026 07:44</text>`);
}

// 3: kitchen sink: three washed mugs.
export function sceneSink() {
  const id = 'sk';
  const mug = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="6" cy="8" rx="64" ry="64" fill="#000" opacity=".2"/><circle r="60" fill="#f6f3ec" stroke="#cfc8b9" stroke-width="3"/><circle r="48" fill="#e7e1d4"/><circle r="48" fill="none" stroke="#c8b79c" stroke-width="2" opacity=".6"/><path d="M58 -12 q40 0 40 14 q0 14 -40 14" fill="none" stroke="#ebe6dc" stroke-width="14"/><ellipse cx="-14" cy="-16" rx="18" ry="8" fill="#fff" opacity=".7"/><circle cx="10" cy="14" r="4" fill="#fff" opacity=".8"/><circle cx="-20" cy="20" r="2.5" fill="#fff" opacity=".8"/></g>`;
  return photoFrame(id, 900, 600, `
    <defs>
      <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6dade"/><stop offset=".5" stop-color="#9aa1a8"/><stop offset="1" stop-color="#c7ccd1"/></linearGradient>
      <radialGradient id="basin" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#b9c0c6"/><stop offset="1" stop-color="#6c737a"/></radialGradient>
    </defs>
    <rect width="900" height="600" fill="#2b2b2b"/>
    <rect x="0" y="0" width="900" height="600" fill="#3a3632"/>
    <rect x="60" y="40" width="780" height="520" rx="30" fill="url(#steel)"/>
    <rect x="110" y="80" width="680" height="440" rx="40" fill="url(#basin)" stroke="#8b9299" stroke-width="6"/>
    <circle cx="450" cy="300" r="22" fill="#4a5056" stroke="#9aa1a8" stroke-width="5"/>
    ${[...Array(8)].map((_, i) => `<circle cx="${450 + Math.cos(i) * 10}" cy="${300 + Math.sin(i) * 10}" r="2.5" fill="#222"/>`).join('')}
    ${mug(260, 220, 10)}${mug(560, 200, -30)}${mug(420, 400, 60)}
    ${[...Array(40)].map((_, i) => `<circle cx="${130 + ((i * 97) % 640)}" cy="${100 + ((i * 53) % 400)}" r="${1 + (i % 3)}" fill="#fff" opacity=".5"/>`).join('')}
    ${marker(150, 470, 5, 1.2)}
    ${ruler(560, 540, 240, 0)}
    <text x="24" y="584" font-family="Courier Prime" font-size="15" fill="#fff" opacity=".85">CID-107 · IMG_0427 · 14/11/2026 08:05</text>`);
}

// 4: pill bottle (lab photo, white sweep).
export function scenePills() {
  const id = 'pb';
  const pill = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="22" ry="11" fill="#000" opacity=".12" transform="translate(3 4)"/><ellipse rx="22" ry="11" fill="#fbfbf8" stroke="#ddd"/><line x1="0" y1="-10" x2="0" y2="10" stroke="#d6d6d0" stroke-width="2"/></g>`;
  let pills = '';
  for (let i = 0; i < 18; i++) pills += pill(540 + (i % 6) * 50, 400 + Math.floor(i / 6) * 40, (i * 37) % 180);
  return photoFrame(id, 900, 600, `
    <defs>
      <linearGradient id="sweep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f1"/><stop offset="1" stop-color="#d7d7d2"/></linearGradient>
      <linearGradient id="amber" x1="0" x2="1"><stop offset="0" stop-color="#5a2d07"/><stop offset=".3" stop-color="#b8661a"/><stop offset=".55" stop-color="#d98a2f"/><stop offset="1" stop-color="#5a2d07"/></linearGradient>
      <linearGradient id="cap" x1="0" x2="1"><stop offset="0" stop-color="#cfcfcf"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#b5b5b5"/></linearGradient>
    </defs>
    <rect width="900" height="600" fill="url(#sweep)"/>
    <ellipse cx="290" cy="520" rx="150" ry="24" fill="#000" opacity=".18"/>
    <rect x="170" y="140" width="240" height="380" rx="26" fill="url(#amber)"/>
    <rect x="150" y="70" width="280" height="90" rx="14" fill="url(#cap)" stroke="#aaa"/>
    ${[...Array(22)].map((_, i) => `<line x1="${160 + i * 12}" y1="78" x2="${160 + i * 12}" y2="152" stroke="#bdbdbd" stroke-width="2"/>`).join('')}
    <rect x="180" y="220" width="220" height="230" fill="#fff"/>
    <rect x="180" y="220" width="220" height="40" fill="#0b6b4f"/>
    <text x="290" y="247" text-anchor="middle" font-family="Plex" font-weight="700" font-size="17" fill="#fff">صيدلية النخيل</text>
    <text x="390" y="285" text-anchor="end" font-family="Plex" font-size="15" fill="#111">نوال محمد الصالح</text>
    <text x="390" y="315" text-anchor="end" font-family="Plex" font-weight="700" font-size="17" fill="#111">زولبيديم ١٠ ملغ</text>
    <text x="390" y="342" text-anchor="end" font-family="Plex" font-size="14" fill="#111">قرص واحد عند النوم</text>
    <text x="390" y="368" text-anchor="end" font-family="Plex" font-size="14" fill="#111">الكمية: ٣٠ قرص</text>
    <text x="390" y="394" text-anchor="end" font-family="Plex" font-size="13" fill="#444">تاريخ الصرف: ١٠/١١/٢٠٢٦</text>
    <rect x="200" y="410" width="120" height="24" fill="#111" opacity=".85"/>
    <rect x="182" y="150" width="14" height="360" fill="#fff" opacity=".22"/>
    ${pills}
    ${marker(820, 160, 6, 1.2)}
    ${ruler(500, 540, 320, 0)}
    <text x="24" y="584" font-family="Courier Prime" font-size="15" fill="#222" opacity=".8">CID-107 · LAB-22 · 15/11/2026 · COUNT 18</text>`);
}

// 5: macro of the gold sequin from under the fingernails.
export function sceneSequin() {
  const id = 'sq';
  return photoFrame(id, 900, 600, `
    <defs>
      <radialGradient id="gold" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".35" stop-color="#e5bb48"/><stop offset=".75" stop-color="#9c7016"/><stop offset="1" stop-color="#5e420b"/></radialGradient>
      <radialGradient id="dish" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#2d3038"/><stop offset="1" stop-color="#0c0d10"/></radialGradient>
    </defs>
    <rect width="900" height="600" fill="url(#dish)"/>
    ${[...Array(14)].map((_, i) => `<path d="M${120 + i * 30} ${460 - i * 6} C ${260 + i * 20} ${380 - i * 9}, ${420 + i * 8} ${520 - i * 12}, ${780 - i * 10} ${300 + i * 8}" fill="none" stroke="#050505" stroke-width="${3 + (i % 3)}" opacity=".9"/>`).join('')}
    ${[...Array(14)].map((_, i) => `<path d="M${120 + i * 30} ${460 - i * 6} C ${260 + i * 20} ${380 - i * 9}, ${420 + i * 8} ${520 - i * 12}, ${780 - i * 10} ${300 + i * 8}" fill="none" stroke="#4a4f5c" stroke-width="1" opacity=".5"/>`).join('')}
    <g transform="translate(440 270) rotate(-14)">
      <ellipse cx="10" cy="14" rx="150" ry="140" fill="#000" opacity=".45"/>
      <circle r="140" fill="url(#gold)"/>
      <circle r="140" fill="none" stroke="#ffeaa0" stroke-width="3" opacity=".7"/>
      <circle r="26" fill="#0c0d10" stroke="#7d5a12" stroke-width="6"/>
      <path d="M-100 -60 A120 120 0 0 1 40 -118" fill="none" stroke="#fff" stroke-width="10" opacity=".55" stroke-linecap="round"/>
      <path d="M120 40 l40 -10 l-10 30 z" fill="#0c0d10"/>
    </g>
    <g transform="translate(70 540)"><line x1="0" y1="0" x2="140" y2="0" stroke="#fff" stroke-width="5"/><text x="70" y="-12" text-anchor="middle" font-family="Courier Prime" font-size="18" fill="#fff">1 mm</text></g>
    <text x="880" y="40" text-anchor="end" font-family="Courier Prime" font-size="16" fill="#fff" opacity=".85">×40 · SAMPLE F-03 · R. HAND NAILS</text>`);
}

// Torn-paper-ish edge clip path helper not needed: CSS handles paper.
