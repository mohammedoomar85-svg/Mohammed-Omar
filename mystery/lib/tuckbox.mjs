// Book-style folding carton (tuck end box): stands upright like a book, cardboard, opens from the top only.
// Front 200 x 280, depth 40. The top lid is hinged on the back panel and tucks in at the front;
// the bottom flap (on the front panel) is glued closed at packing.
// Flat layout, left to right: glue flap, back, side, front, side. Printed side = outside.
import { lidTop, wall, baseBottom } from './box.mjs';

// 200 x 280 x 40 mm: holds C5 envelopes (162 x 229) with A4 papers folded in half, and 10 x 15 photos.
// (Earlier sizes: 240 x 330 x 50, 229 x 315 x 35, 166 x 236 x 35.)
export const TUCKBOX = { W: 200, H: 280, D: 40, TUCK: 20, GLUE: 15, B: 3 };
// The front and back art is laid out for 240 x 330 mm; it is scaled down to the box.
const ART_W = 240, ART_H = 330;

export function tuckGeo() {
  const { W, H, D, TUCK, GLUE, B } = TUCKBOX;
  const xg = B, xb = B + GLUE, xs1 = xb + W, xf = xs1 + D, xs2 = xf + W, xe = xs2 + D;
  const yT = B, yLid = yT + TUCK, yP = yLid + D, yPB = yP + H, yBf = yPB + D, yEnd = yBf + TUCK;
  return { W, H, D, TUCK, GLUE, B, xg, xb, xs1, xf, xs2, xe, yT, yLid, yP, yPB, yBf, yEnd, cw: xe + B, ch: yEnd + B, DF: D - 5 };
}

const abs = (x, y, w, h, css = '') => `position:absolute;left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm;${css}`;

const fit = (html, W, H) => {
  const k = Math.max(W / ART_W, H / ART_H);
  return `<div style="position:absolute;left:${(W - ART_W * k) / 2}mm;top:${(H - ART_H * k) / 2}mm;width:${ART_W}mm;height:${ART_H}mm;transform:scale(${k});transform-origin:0 0">${html}</div>`;
};

export function tuckArt(C) {
  const g = tuckGeo(), { W, H, D, xb, xs1, xf, xs2, yLid, yP, cw, ch } = g;
  return `<style>@page tuck { size: ${cw}mm ${ch}mm; margin: 0; }</style>
  <section style="page:tuck;width:${cw}mm;height:${ch}mm;position:relative;overflow:hidden;background:#0b0b0d;direction:rtl;page-break-after:always">
    <div style="${abs(xf, yP, W, H, 'overflow:hidden;background:#07090d')}">${fit(lidTop(C, ART_W, ART_H), W, H)}</div>
    <div style="${abs(xb, yP, W, H, 'overflow:hidden')}">${fit(baseBottom(C, ART_W, ART_H), W, H)}</div>
    ${wall(C, xs1, yP, D, H, 90)}
    ${wall(C, xs2, yP, D, H, 90)}
    ${wall(C, xb, yLid, W, D, 180)}
  </section>`;
}

const CUT = '#e6007e', FOLD = '#009fe3', BLEED = '#2fa84f', DIM = '#222';

export function tuckLines({ labels = false } = {}) {
  const g = tuckGeo(), { W, H, D, TUCK, GLUE, B, xg, xb, xs1, xf, xs2, xe, yT, yLid, yP, yPB, yBf, yEnd, cw, ch, DF } = g;
  const pts = [
    [xb, yP], [xb, yLid], [xb + 2, yLid], [xb + 2, yT + 8], [xb + 4, yT + 3], [xb + 10, yT], [xs1 - 10, yT], [xs1 - 4, yT + 3], [xs1 - 2, yT + 8], [xs1 - 2, yLid], [xs1, yLid], [xs1, yP],
    [xs1 + 2, yP - DF + 6], [xs1 + 8, yP - DF], [xf - 3, yP - DF], [xf - 1, yP - 3], [xf, yP],
    [xs2, yP],
    [xs2 + 1, yP - 3], [xs2 + 3, yP - DF], [xe - 8, yP - DF], [xe - 2, yP - DF + 6], [xe, yP],
    [xe, yPB],
    [xe - 2, yPB + DF - 6], [xe - 8, yPB + DF], [xs2 + 3, yPB + DF], [xs2 + 1, yPB + 3], [xs2, yPB],
    [xs2, yBf], [xs2 - 2, yBf], [xs2 - 2, yEnd - 8], [xs2 - 4, yEnd - 3], [xs2 - 10, yEnd], [xf + 10, yEnd], [xf + 4, yEnd - 3], [xf + 2, yEnd - 8], [xf + 2, yBf], [xf, yBf], [xf, yPB],
    [xf - 1, yPB + 3], [xf - 3, yPB + DF], [xs1 + 8, yPB + DF], [xs1 + 2, yPB + DF - 6], [xs1, yPB],
    [xb, yPB], [xg, yPB - 12], [xg, yP + 12],
  ].map((p) => p.join(',')).join(' ');
  const folds = [
    [xb, yP, xb, yPB], [xs1, yP, xs1, yPB], [xf, yP, xf, yPB], [xs2, yP, xs2, yPB],
    [xb, yP, xs1, yP], [xb + 2, yLid, xs1 - 2, yLid], [xs1, yP, xf, yP], [xs2, yP, xe, yP],
    [xs1, yPB, xf, yPB], [xf, yPB, xs2, yPB], [xs2, yPB, xe, yPB], [xf + 2, yBf, xs2 - 2, yBf],
  ];
  const t = (x, y, s, txt, rot = 0, w = 400) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="middle" fill="${DIM}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${txt}</text>`;
  const cx = (a, b) => (a + b) / 2;
  const lab = labels ? `<g>
    ${t(cx(xf, xs2), yP + 40, 10, 'FRONT', 0, 700)}${t(cx(xf, xs2), yP + 52, 5, `${W} x ${H} mm`)}
    ${t(cx(xb, xs1), yP + 40, 10, 'BACK', 0, 700)}${t(cx(xb, xs1), yP + 52, 5, `${W} x ${H} mm`)}
    ${t(cx(xs1, xf), cx(yP, yPB), 5, `SIDE ${D} x ${H} mm`, 90)}${t(cx(xs2, xe), cx(yP, yPB), 5, `SIDE ${D} x ${H} mm`, 90)}
    ${t(cx(xg, xb), cx(yP, yPB), 4, `GLUE FLAP ${GLUE} mm`, -90)}
    ${t(cx(xb, xs1), cx(yLid, yP) + 1.5, 4.5, `TOP LID ${W} x ${D} mm (hinged on the back, opens)`)}
    ${t(cx(xb, xs1), cx(yT, yLid) + 1.5, 4, `TUCK FLAP ${TUCK} mm`)}
    ${t(cx(xf, xs2), cx(yPB, yBf) + 1.5, 4.5, `BOTTOM ${W} x ${D} mm (glued closed)`)}
    ${t(cx(xf, xs2), cx(yBf, yEnd) + 1.5, 4, `TUCK ${TUCK} mm`)}
    ${t(cx(xs1, xf), yP - DF / 2 + 1.5, 3.6, 'DUST FLAP')}${t(cx(xs2, xe), yP - DF / 2 + 1.5, 3.6, 'DUST FLAP')}
    ${t(cx(xs1, xf), yPB + DF / 2 + 1.5, 3.6, 'DUST FLAP')}${t(cx(xs2, xe), yPB + DF / 2 + 1.5, 3.6, 'DUST FLAP')}
    <g transform="translate(${cx(xf, xs2)} ${yP + 90})" font-size="5" fill="${DIM}">
      ${t(0, 0, 7, 'TUCK END BOX — DIELINE', 0, 700)}
      ${t(0, 11, 5, 'Stands upright like a book · opens from the top only')}
      ${t(0, 20, 5, `Size: ${W} (W) x ${H} (H) x ${D} (D) mm`)}
      ${t(0, 29, 5, `Sheet with bleed: ${cw} x ${ch} mm`)}
      ${t(0, 38, 5, 'Board: 350-400 gsm carton board (or E-flute)')}
      <line x1="-40" y1="50" x2="-24" y2="50" stroke="${CUT}" stroke-width="0.6"/><text x="-20" y="51.7">CUT (solid)</text>
      <line x1="-40" y1="59" x2="-24" y2="59" stroke="${FOLD}" stroke-width="0.6" stroke-dasharray="3 1.6"/><text x="-20" y="60.7">FOLD (dashed)</text>
      <line x1="-40" y1="68" x2="-24" y2="68" stroke="${BLEED}" stroke-width="0.6" stroke-dasharray="0.8 1.2"/><text x="-20" y="69.7">BLEED 3 mm (dotted)</text>
      ${t(0, 84, 4, 'Scale 1:1 · sizes in mm · printed side = outside')}
      ${t(0, 92, 4, 'Allowances for board thickness to be added by the box factory.')}
    </g></g>` : '';
  const sw = 0.35;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}mm" height="${ch}mm" viewBox="0 0 ${cw} ${ch}" style="position:absolute;inset:0;direction:ltr;font-family:Arial,Helvetica,sans-serif">
    <rect x="0.2" y="0.2" width="${cw - 0.4}" height="${ch - 0.4}" fill="none" stroke="${BLEED}" stroke-width="${sw}" stroke-dasharray="0.8 1.2"/>
    ${folds.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${FOLD}" stroke-width="${sw}" stroke-dasharray="3 1.6"/>`).join('')}
    <polygon points="${pts}" fill="none" stroke="${CUT}" stroke-width="${sw + 0.15}"/>
    ${lab}
  </svg>`;
}

export const tuckDieline = () => {
  const g = tuckGeo();
  return `<style>@page td { size: ${g.cw}mm ${g.ch}mm; margin: 0; }</style>
  <section style="page:td;width:${g.cw}mm;height:${g.ch}mm;position:relative;overflow:hidden;background:#fff">${tuckLines({ labels: true })}</section>`;
};
export const tuckArtWithLines = (C) => tuckArt(C).replace(/<\/section>\s*$/, `${tuckLines()}</section>`);
