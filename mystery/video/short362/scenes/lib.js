// Shared drawing helpers for the «قيد التحقيق» explainer. Colours come from project.palette (ctx.P).
export const W = 1080, H = 1920;
export const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// Word timing shortcuts.
export const ws = (ctx, line, i) => ctx.wordTime(line, i).s;
export const le = (ctx, line) => ctx.lineSpan(line).e;
// Eased 0→1 for an element entering at s and leaving at e (leaves over 0.4 s, ending at e).
export const life = (ctx, t, s, e, din = 0.45, ease = 'expoOut') =>
  ctx.at(t, s, s + din, ease) * (e == null ? 1 : 1 - ctx.at(t, e - 0.4, e, 'sineInOut'));

export function bg(ctx, X, col) {
  X.fillStyle = col || ctx.P.bg; X.fillRect(0, 0, W, H);
}

// Image drawn to cover a box (like CSS object-fit: cover), with optional zoom around (fx, fy) in 0..1.
export function cover(ctx, X, name, x, y, w, h, o = {}) {
  const im = ctx.img(name); if (!im) return;
  const z = o.zoom || 1, fx = o.fx ?? 0.5, fy = o.fy ?? 0.5;
  const s = Math.max(w / im.width, h / im.height) * z, iw = im.width * s, ih = im.height * s;
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  if (o.alpha != null) X.globalAlpha *= o.alpha;
  if (o.filter) X.filter = o.filter;
  X.drawImage(im, x + (w - iw) * fx, y + (h - ih) * fy, iw, ih);
  X.restore();
}

// Photo print: white border + caption strip, rotated.
export function print(ctx, X, name, cx, cy, w, h, o = {}) {
  const P = ctx.P, b = o.border ?? 22, cap = o.cap ? 70 : 0;
  X.save(); X.translate(cx, cy); X.rotate((o.rot || 0) * Math.PI / 180); X.scale(o.scale || 1, o.scale || 1);
  if (o.alpha != null) X.globalAlpha *= o.alpha;
  X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 50; X.shadowOffsetY = 22;
  X.fillStyle = '#f7f4ec'; X.fillRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b + cap);
  X.shadowColor = 'transparent';
  cover(ctx, X, name, -w / 2, -h / 2, w, h, o);
  if (o.cap) ctx.text(X, o.cap, w / 2 - 6, h / 2 + 58, { family: 'body', weight: 700, size: 38, align: 'right', color: '#2a2a2a', maxWidth: w - 140 });
  if (o.tag) ctx.text(X, o.tag, -w / 2 + 6, h / 2 + 58, { family: 'num', weight: 800, size: 30, align: 'left', dir: 'ltr', color: P.clay });
  X.restore();
}

// Yellow police tape across the frame.
export function tape(ctx, X, cy, ang, k, o = {}) {
  if (k <= 0) return;
  const P = ctx.P, len = 1900 * k, hgt = o.h || 86;
  X.save(); X.translate(540, cy); X.rotate(ang * Math.PI / 180);
  const x0 = o.fromRight ? 950 - len : -950;
  X.beginPath(); X.rect(x0, -hgt / 2, len, hgt); X.clip();
  X.fillStyle = P.acc; X.fillRect(-950, -hgt / 2, 1900, hgt);
  X.fillStyle = 'rgba(0,0,0,.12)'; X.fillRect(-950, -hgt / 2, 1900, 6); X.fillRect(-950, hgt / 2 - 6, 1900, 6);
  const txt = o.text || 'مسرح جريمة — ممنوع الاقتراب';
  X.font = ctx.font('display', 900, hgt * 0.5); const step = X.measureText(txt).width + 90;
  for (let i = -3; i <= 3; i++) ctx.text(X, txt, i * step + (o.shift || 0), hgt * 0.17, { family: 'display', weight: 900, size: hgt * 0.5, color: '#0b0b0b' });
  X.restore();
}

// Rubber stamp that slams in at s (scale 1.7 → 1), with a slight ink wobble.
export function stamp(ctx, X, t, s, text, cx, cy, o = {}) {
  if (t < s) return 0;
  const P = ctx.P, k = ctx.at(t, s, s + 0.16, 'quadIn'), size = o.size || 120, col = o.color || P.clay;
  const sc = 1.7 - 0.7 * k, a = Math.min(1, k * 1.4) * (o.alpha ?? 1);
  X.save(); X.translate(cx, cy); X.rotate((o.rot ?? -8) * Math.PI / 180); X.scale(sc, sc); X.globalAlpha *= a;
  X.font = ctx.font('display', 900, size); const tw = Math.min(o.maxWidth || 820, X.measureText(text).width);
  const pw = tw + size * 0.9, ph = size * 1.45;
  X.strokeStyle = col; X.lineWidth = size * 0.09; X.beginPath(); X.roundRect(-pw / 2, -ph / 2, pw, ph, size * 0.18); X.stroke();
  X.lineWidth = size * 0.03; X.beginPath(); X.roundRect(-pw / 2 + size * 0.12, -ph / 2 + size * 0.12, pw - size * 0.24, ph - size * 0.24, size * 0.1); X.stroke();
  ctx.text(X, text, 0, size * 0.36, { family: 'display', weight: 900, size, color: col, maxWidth: o.maxWidth || 820 });
  X.restore();
  return k;
}

// Plain silhouette (head + shoulders) — the game shows suspects as files, not faces, in this film.
export function silhouette(X, cx, cy, s, col) {
  X.save(); X.fillStyle = col; X.translate(cx, cy); X.scale(s, s);
  X.beginPath(); X.ellipse(0, -60, 62, 74, 0, 0, Math.PI * 2); X.fill();
  X.beginPath(); X.moveTo(-150, 150); X.bezierCurveTo(-150, 40, -80, 22, 0, 22); X.bezierCurveTo(80, 22, 150, 40, 150, 150); X.closePath(); X.fill();
  X.restore();
}

// Suspect file card: navy card, silhouette, name plate, role.
export function suspect(ctx, X, cx, cy, w, h, name, role, o = {}) {
  const P = ctx.P, sc = o.scale || 1;
  X.save(); X.translate(cx, cy); X.rotate((o.rot || 0) * Math.PI / 180); X.scale(sc, sc);
  if (o.alpha != null) X.globalAlpha *= o.alpha;
  X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 40; X.shadowOffsetY = 18;
  X.fillStyle = '#f7f4ec'; X.fillRect(-w / 2, -h / 2, w, h);
  X.shadowColor = 'transparent';
  const ph = h * 0.66, px = -w / 2 + 16, py = -h / 2 + 16, pw = w - 32;
  const g = X.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, '#2b3445'); g.addColorStop(1, '#141a25'); X.fillStyle = g; X.fillRect(px, py, pw, ph);
  X.strokeStyle = 'rgba(255,255,255,.08)'; X.lineWidth = 2;
  for (let i = 1; i < 6; i++) { const yy = py + ph * i / 6; X.beginPath(); X.moveTo(px, yy); X.lineTo(px + pw, yy); X.stroke(); }
  X.save(); X.beginPath(); X.rect(px, py, pw, ph); X.clip(); silhouette(X, 0, py + ph * 0.62, pw / 330, '#06080c'); X.restore();
  if (o.q) { const qa = o.q; ctx.text(X, '?', 0, py + ph * 0.5, { family: 'display', weight: 900, size: pw * 0.55, color: P.acc, alpha: qa }); }
  X.fillStyle = P.navy || '#14213d'; X.fillRect(px, py + ph - 52, pw, 52);
  ctx.text(X, 'CID-107', 0, py + ph - 14, { family: 'num', weight: 800, size: 28, color: P.acc, dir: 'ltr' });
  ctx.text(X, name, 0, py + ph + h * 0.15, { family: 'display', weight: 900, size: o.nameSize || 62, color: '#111', maxWidth: w - 30 });
  if (role) ctx.text(X, role, 0, py + ph + h * 0.26, { family: 'body', weight: 700, size: o.roleSize || 34, color: P.clay, maxWidth: w - 30 });
  if (o.ring) { X.strokeStyle = P.clay; X.lineWidth = 10; X.globalAlpha *= o.ring; X.strokeRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); }
  X.restore();
}

// Kraft envelope with a big number; flap opens with k (0 closed → 1 open). seal: 0..1 red wax seal.
export function envelope(ctx, X, cx, cy, w, h, num, o = {}) {
  const P = ctx.P, open = o.open || 0;
  X.save(); X.translate(cx, cy); X.rotate((o.rot || 0) * Math.PI / 180); X.scale(o.scale || 1, o.scale || 1);
  if (o.alpha != null) X.globalAlpha *= o.alpha;
  // paper sliding out
  if (open > 0.3 && o.paper !== false) {
    const k = ctx.E.cubicOut(cl((open - 0.3) / 0.7)), pw = w * 0.86, ph = h * 0.9;
    X.fillStyle = '#fbfaf5'; X.fillRect(-pw / 2, -h / 2 - ph * 0.55 * k + 10, pw, ph);
    X.fillStyle = '#c9c3b4'; for (let i = 0; i < 6; i++) X.fillRect(-pw / 2 + 40, -h / 2 - ph * 0.55 * k + 60 + i * 34, pw * (i % 3 === 2 ? 0.45 : 0.75), 10);
  }
  X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 50; X.shadowOffsetY = 24;
  const g = X.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#c49a62'); g.addColorStop(1, '#a87d46');
  X.fillStyle = g; X.fillRect(-w / 2, -h / 2, w, h); X.shadowColor = 'transparent';
  // flap (rotates up around the top edge)
  const fh = h * 0.42, fk = Math.cos(Math.PI * open);
  X.save(); X.translate(0, -h / 2); X.scale(1, fk);
  X.fillStyle = fk > 0 ? '#b48850' : '#8e6837'; X.beginPath(); X.moveTo(-w / 2, 0); X.lineTo(w / 2, 0); X.lineTo(0, fh); X.closePath(); X.fill();
  X.restore();
  // label
  X.fillStyle = '#f7f4ec'; X.fillRect(-w * 0.32, h * 0.02, w * 0.64, h * 0.4);
  X.strokeStyle = P.navy || '#14213d'; X.lineWidth = 4; X.strokeRect(-w * 0.32 + 8, h * 0.02 + 8, w * 0.64 - 16, h * 0.4 - 16);
  ctx.text(X, 'الظرف', 0, h * 0.13, { family: 'body', weight: 700, size: h * 0.075, color: '#333' });
  ctx.text(X, String(num), 0, h * 0.36, { family: 'num', weight: 900, size: h * 0.22, color: P.navy || '#14213d', dir: 'ltr' });
  // wax seal
  const sk = o.seal ?? 0;
  if (sk > 0 && open < 0.05) {
    X.save(); X.translate(0, -h / 2 + fh * 0.92); X.scale(sk, sk);
    X.fillStyle = P.clay; X.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = 46 + (i % 2) * 6; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.fill();
    X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 3; X.beginPath(); X.arc(0, 0, 30, 0, Math.PI * 2); X.stroke();
    ctx.text(X, 'سري', 0, 11, { family: 'display', weight: 900, size: 30, color: '#f3d9c9' });
    X.restore();
  }
  X.restore();
}

// Small heading chip (navy bar with yellow text).
export function chip(ctx, X, text, cx, cy, k, o = {}) {
  if (k <= 0.01) return;
  const P = ctx.P, size = o.size || 44;
  X.save(); X.globalAlpha *= Math.min(1, k * 1.5);
  X.font = ctx.font('body', 700, size); const tw = X.measureText(text).width + size * 1.2, th = size * 1.6;
  X.translate(cx, cy + 30 * (1 - k));
  X.fillStyle = o.bg || P.acc; X.beginPath(); X.roundRect(-tw / 2, -th / 2, tw, th, 8); X.fill();
  ctx.text(X, text, 0, size * 0.36, { family: 'body', weight: 700, size, color: o.color || P.onAcc });
  X.restore();
}

// Words rising out of a baseline mask, timed to the voice. words: array of strings, times: array of start seconds.
export function rise(ctx, X, t, words, times, x, y, o = {}) {
  const size = o.size || 130, L = ctx.text.layout(X, words.join(' '), { family: o.family || 'display', weight: o.weight || 900, size, maxWidth: o.maxWidth || 920, lineHeight: o.lh || 1.15 });
  const out = o.out;
  ctx.text.drawLayout(X, L, x, y, { align: o.align || 'center', perWord: (i) => {
    const s = times[Math.min(i, times.length - 1)], k = ctx.at(t, s - 0.08, s + 0.32, 'expoOut'), ko = out != null ? ctx.at(t, out - 0.4, out, 'sineIn') : 0;
    return { clipUp: 1, dy: (1 - k) * size * 0.9 - ko * size * 0.4, alpha: (k > 0.01 ? 1 : 0) * (1 - ko), color: (o.accent || []).includes(i) ? (o.accentColor || ctx.P.acc) : (o.color || ctx.P.ink) };
  } });
}

// Torch / flashlight reveal: darkness with a soft hole at (x, y).
export function torch(X, x, y, r, dark = 0.92) {
  const g = X.createRadialGradient(x, y, r * 0.15, x, y, r);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${dark})`);
  X.fillStyle = g; X.fillRect(0, 0, W, H);
}

// Photo card for a real portrait: white border, photo (face high), name + role underneath.
export function pcard(ctx, X, cx, cy, w, h, img, name, role, o = {}) {
  const P = ctx.P, sc = o.scale || 1;
  X.save(); X.translate(cx, cy); X.rotate((o.rot || 0) * Math.PI / 180); X.scale(sc, sc);
  if (o.alpha != null) X.globalAlpha *= o.alpha;
  X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 40; X.shadowOffsetY = 18;
  X.fillStyle = '#f7f4ec'; X.fillRect(-w / 2, -h / 2, w, h); X.shadowColor = 'transparent';
  const ph = h * 0.68, px = -w / 2 + 14, py = -h / 2 + 14, pw = w - 28;
  cover(ctx, X, img, px, py, pw, ph, { fx: 0.5, fy: 0.2, zoom: o.zoom || 1.25, filter: o.dim ? `brightness(${1 - o.dim})` : undefined });
  ctx.text(X, name, 0, py + ph + h * 0.13, { family: 'display', weight: 900, size: o.nameSize || 46, color: '#111', maxWidth: w - 24 });
  if (role) ctx.text(X, role, 0, py + ph + h * 0.235, { family: 'body', weight: 700, size: o.roleSize || 28, color: P.clay, maxWidth: w - 24, alpha: o.roleA ?? 1 });
  if (o.ring) { X.strokeStyle = P.acc; X.lineWidth = 9; X.globalAlpha *= o.ring; X.strokeRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24); }
  X.restore();
}
