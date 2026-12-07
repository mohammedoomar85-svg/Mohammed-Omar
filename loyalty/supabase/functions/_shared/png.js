// Tiny PNG painter for Wallet pass images (no canvas on the server).
// Shapes are drawn with signed distance functions, so edges are smooth. zlibSync comes from fflate.

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } return t })();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 };

export function encodePNG(w, h, rgba, zlibSync) {
  const raw = new Uint8Array((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) raw.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  const chunk = (type, data) => { const out = new Uint8Array(12 + data.length), dv = new DataView(out.buffer);
    dv.setUint32(0, data.length); for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i); out.set(data, 8);
    dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length))); return out };
  const ihdr = new Uint8Array(13), dv = new DataView(ihdr.buffer); dv.setUint32(0, w); dv.setUint32(4, h); ihdr.set([8, 6, 0, 0, 0], 8);
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlibSync(raw, { level: 9 })), chunk('IEND', new Uint8Array(0))];
  const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0)); let o = 0; for (const p of parts) { out.set(p, o); o += p.length } return out;
}

export class Paint {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint8Array(w * h * 4) }
  // Vertical gradient background.
  bg(top, bottom) { for (let y = 0; y < this.h; y++) { const t = y / (this.h - 1); for (let x = 0; x < this.w; x++) { const i = (y * this.w + x) * 4;
    for (let k = 0; k < 3; k++) this.d[i + k] = top[k] + (bottom[k] - top[k]) * t; this.d[i + 3] = 255 } } }
  // Fill where sdf(x,y) < 0, blending a 1px soft edge. box limits the work to [x0,y0,x1,y1].
  fill(sdf, [r, g, b, a = 1], box = [0, 0, this.w, this.h]) {
    const [x0, y0, x1, y1] = box.map((v, i) => Math.max(0, Math.min(i % 2 ? this.h : this.w, Math.round(v))));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const cov = Math.max(0, Math.min(1, 0.5 - sdf(x + 0.5, y + 0.5))) * a; if (!cov) continue;
      const i = (y * this.w + x) * 4, A = this.d[i + 3] / 255, oa = cov + A * (1 - cov);
      this.d[i] = (r * cov + this.d[i] * A * (1 - cov)) / oa; this.d[i + 1] = (g * cov + this.d[i + 1] * A * (1 - cov)) / oa;
      this.d[i + 2] = (b * cov + this.d[i + 2] * A * (1 - cov)) / oa; this.d[i + 3] = oa * 255;
    }
  }
  circle(cx, cy, rad, col) { this.fill((x, y) => Math.hypot(x - cx, y - cy) - rad, col, [cx - rad - 2, cy - rad - 2, cx + rad + 2, cy + rad + 2]) }
  ring(cx, cy, rad, w, col, dashes = 0) { this.fill((x, y) => { const d = Math.abs(Math.hypot(x - cx, y - cy) - rad) - w / 2;
    if (!dashes) return d; const a = (Math.atan2(y - cy, x - cx) / (2 * Math.PI) + 1) * dashes; return (a % 1) < 0.55 ? d : 9 }, col, [cx - rad - w, cy - rad - w, cx + rad + w, cy + rad + w]) }
  rect(x0, y0, x1, y1, rad, col) { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2 - rad, hy = (y1 - y0) / 2 - rad;
    this.fill((x, y) => { const qx = Math.abs(x - cx) - hx, qy = Math.abs(y - cy) - hy; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad }, col, [x0 - 1, y0 - 1, x1 + 1, y1 + 1]) }
  // A tapered cup: trapezoid body with a sleeve and a dark lid.
  cup(cx, cy, s) { const top = cy - 0.32 * s, bot = cy + 0.42 * s, wt = 0.34 * s, wb = 0.26 * s;
    this.fill((x, y) => { const t = (y - top) / (bot - top), hw = wt + (wb - wt) * t; return Math.max(Math.abs(x - cx) - hw, top - y, y - bot) }, [31, 170, 120], [cx - wt - 2, top - 2, cx + wt + 2, bot + 2]);
    this.rect(cx - 0.3 * s, cy - 0.06 * s, cx + 0.3 * s, cy + 0.14 * s, 1, [255, 255, 255, 0.92]);
    this.rect(cx - 0.4 * s, cy - 0.44 * s, cx + 0.4 * s, cy - 0.3 * s, 0.05 * s, [36, 40, 44]);
    this.rect(cx - 0.26 * s, cy - 0.52 * s, cx + 0.26 * s, cy - 0.43 * s, 0.04 * s, [52, 58, 64]) }
  gift(cx, cy, s, ready) { const box = ready ? [29, 156, 114] : [87, 227, 169];
    this.rect(cx - 0.34 * s, cy - 0.12 * s, cx + 0.34 * s, cy + 0.38 * s, 0.05 * s, box);
    this.rect(cx - 0.4 * s, cy - 0.26 * s, cx + 0.4 * s, cy - 0.08 * s, 0.05 * s, [95, 240, 180]);
    this.rect(cx - 0.06 * s, cy - 0.26 * s, cx + 0.06 * s, cy + 0.38 * s, 1, [255, 255, 255]);
    this.circle(cx - 0.12 * s, cy - 0.32 * s, 0.08 * s, [255, 255, 255]); this.circle(cx + 0.12 * s, cy - 0.32 * s, 0.08 * s, [255, 255, 255]) }
  png(zlibSync) { return encodePNG(this.w, this.h, this.d, zlibSync) }
}

// Strip image behind the stamps on an Apple Wallet store card: 375×123 points (@1x), ×2 and ×3 for sharper screens.
export function stampStrip({ filled, goal, scale = 2 }, zlibSync) {
  const W = 375 * scale, H = 123 * scale, p = new Paint(W, H);
  p.bg([22, 70, 50], [11, 31, 23]);
  const n = Math.max(1, Math.min(goal, 12)), rows = n > 6 ? 2 : 1, perRow = Math.ceil(n / rows);
  const cell = Math.min((W - 24 * scale) / perRow, (H - 14 * scale) / rows), r = cell * 0.4;
  const x0 = (W - cell * perRow) / 2 + cell / 2, y0 = (H - cell * rows) / 2 + cell / 2;
  for (let i = 0; i < n; i++) {
    const cx = x0 + (i % perRow) * cell, cy = y0 + Math.floor(i / perRow) * cell, last = i === n - 1;
    const shown = Math.round(Math.min(filled, goal) / goal * n);
    if (last) { if (filled >= goal) { p.circle(cx, cy, r, [255, 215, 94]); } else p.ring(cx, cy, r - scale, 2 * scale, [255, 255, 255, 0.28], 14); p.gift(cx, cy, r * 1.25, filled >= goal) }
    else if (i < shown) { p.circle(cx, cy + 2 * scale, r, [0, 0, 0, 0.35]); p.circle(cx, cy, r, [240, 247, 242]); p.ring(cx, cy, r - 2 * scale, 3 * scale, [207, 232, 207]); p.cup(cx, cy, r * 1.25) }
    else p.ring(cx, cy, r - scale, 2 * scale, [255, 255, 255, 0.28], 14);
  }
  return p.png(zlibSync);
}

// Square app-style mark: lime-to-teal tile with a dark leaf.
export function markPNG(size, zlibSync, pad = 0) {
  const p = new Paint(size, size), s = size, g0 = [47, 198, 160], g1 = [216, 247, 108];
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const t = (x + (s - y)) / (2 * s), i = (y * s + x) * 4; for (let k = 0; k < 3; k++) p.d[i + k] = g0[k] + (g1[k] - g0[k]) * t; p.d[i + 3] = 0 }
  const col = p.d.slice(); p.d.fill(0);
  p.rect(pad, pad, s - pad, s - pad, s * 0.27, [255, 255, 255]);
  for (let i = 0; i < p.d.length; i += 4) { const a = p.d[i + 3]; p.d[i] = col[i]; p.d[i + 1] = col[i + 1]; p.d[i + 2] = col[i + 2]; p.d[i + 3] = a }
  // leaf: intersection of two circles
  const c1 = [s * 0.78, s * 0.78], c2 = [s * 0.22, s * 0.22], R = s * 0.5;
  p.fill((x, y) => Math.max(Math.hypot(x - c1[0], y - c1[1]) - R, Math.hypot(x - c2[0], y - c2[1]) - R), [7, 19, 14]);
  return p.png(zlibSync);
}
