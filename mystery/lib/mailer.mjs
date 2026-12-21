// One-piece folding carton (mailer box, "roll end tuck top"): cardboard, opens from the top only.
// The lid is hinged at the back and its front tuck slides into the front wall.
// Flat layout, top to bottom in the centre column: tuck, lid front lip, lid top, back wall, bottom, front wall (outer), front wall (inner).
// Beside the bottom: side walls (outer, then inner roll). Beside the lid: dust flaps. Beside the back and front walls: ears.
import { lidTop, wall, baseBottom } from './box.mjs';

// mm. Inside size W x L x H, tuck flap, bleed.
export const MAILER = { W: 240, L: 330, H: 50, TUCK: 30, B: 3 };

export function mailerGeo() {
  const { W, L, H, TUCK, B } = MAILER;
  const X0 = B + 2 * H, XR = X0 + W, cw = W + 4 * H + 2 * B;
  const yT = B, yLip = yT + TUCK, yLid = yLip + H, yBack = yLid + L, yBot = yBack + H, yFo = yBot + L, yFi = yFo + H, yEnd = yFi + H - 6;
  const TAB = 4, ch = yEnd + TAB + B;
  return { W, L, H, TUCK, B, X0, XR, cw, ch, yT, yLip, yLid, yBack, yBot, yFo, yFi, yEnd, TAB };
}

const abs = (x, y, w, h, css = '') => `position:absolute;left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm;${css}`;

// The print: outside of the carton. Lid art turned 180° in the flat so it reads upright when the box is closed.
export function mailerArt(C) {
  const g = mailerGeo(), { W, L, H, X0, XR, cw, ch, yLip, yLid, yBack, yBot, yFo } = g;
  return `<style>@page mailer { size: ${cw}mm ${ch}mm; margin: 0; }</style>
  <section style="page:mailer;width:${cw}mm;height:${ch}mm;position:relative;overflow:hidden;background:#0b0b0d;direction:rtl;page-break-after:always">
    <div style="${abs(X0, yLid, W, L, 'overflow:hidden;background:#07090d;transform:rotate(180deg)')}">${lidTop(C, W, L)}</div>
    ${wall(C, X0, yLip, W, H, 180)}
    ${wall(C, X0, yBack, W, H, 0)}
    <div style="${abs(X0, yBot, W, L, 'overflow:hidden')}">${baseBottom(C, W, L)}</div>
    ${wall(C, X0, yFo, W, H, 180)}
    ${wall(C, X0 - H, yBot, H, L, -90)}
    ${wall(C, XR, yBot, H, L, 90)}
  </section>`;
}

const CUT = '#e6007e', FOLD = '#009fe3', BLEED = '#2fa84f', DIM = '#222';

// The dieline: cut (solid), fold (dashed), bleed (dotted); with labels for the technical drawing.
export function mailerLines({ labels = false } = {}) {
  const g = mailerGeo(), { W, L, H, TUCK, B, X0, XR, cw, ch, yT, yLip, yLid, yBack, yBot, yFo, yFi, yEnd, TAB } = g;
  const FL = H - 4, EAR = H - 5, R = 8;
  // Right half of the outline, top to bottom; the left half is its mirror.
  const tabs = [[XR - 3, yEnd], [XR - 40, yEnd], [XR - 42, yEnd + TAB], [XR - 78, yEnd + TAB], [XR - 80, yEnd]];
  const right = [
    [XR - 2 - R, yT], [XR - 2 - R * 0.3, yT + R * 0.3], [XR - 2, yT + R],
    [XR - 2, yLip], [XR, yLip], [XR, yLid + 2],
    [XR + FL, yLid + 22], [XR + FL, yBack - 22], [XR, yBack - 2],          // lid dust flap
    [XR, yBack], [XR + EAR, yBack + 6], [XR + EAR, yBot],                  // back ear
    [XR + 2 * H, yBot + 3], [XR + 2 * H, yFo - 3],                         // side wall (outer + inner)
    [XR + EAR, yFo], [XR + EAR, yFi - 6], [XR, yFi],                       // front ear
    [XR - 3, yFi], ...tabs,
  ];
  const mid = X0 + W / 2, mirror = (pts) => pts.map(([x, y]) => [2 * mid - x, y]).reverse();
  const outline = [...right, ...mirror(right)].map((p) => p.map((n) => +n.toFixed(2)).join(',')).join(' ');
  const cuts = [[XR, yBot, XR + EAR, yBot], [XR, yFo, XR + EAR, yFo], [X0 - EAR, yBot, X0, yBot], [X0 - EAR, yFo, X0, yFo]];
  // Slots in the bottom for the front wall's lock tabs.
  const slotRects = [[XR - 80, XR - 40], [X0 + 40, X0 + 80]].map(([a, b]) => `<rect x="${a + 1}" y="${yFo - 3}" width="${b - a - 2}" height="1.5" fill="none" stroke="${CUT}" stroke-width="0.4"/>`).join('');
  const folds = [
    [X0 + 2, yLip, XR - 2, yLip], [X0, yLid, XR, yLid], [X0, yBack, XR, yBack], [X0, yBot, XR, yBot], [X0, yFo, XR, yFo], [X0, yFi, XR, yFi],
    [XR, yLid + 2, XR, yBack - 2], [X0, yLid + 2, X0, yBack - 2],
    [XR, yBack, XR, yBot], [X0, yBack, X0, yBot],
    [XR, yBot, XR, yFo], [X0, yBot, X0, yFo], [XR + H, yBot + 1.5, XR + H, yFo - 1.5], [X0 - H, yBot + 1.5, X0 - H, yFo - 1.5],
    [XR, yFo, XR, yFi], [X0, yFo, X0, yFi],
  ];
  const t = (x, y, s, txt, rot = 0, w = 400) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="middle" fill="${DIM}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${txt}</text>`;
  const lab = labels ? `<g>
    ${t(mid, yT + TUCK / 2 + 1.5, 4, `TUCK FLAP ${TUCK} mm`)}
    ${t(mid, yLip + H / 2 + 1.5, 4.2, `LID FRONT ${W} x ${H} mm`)}
    ${t(mid, yLid + 40, 9, 'LID (TOP OF BOX)', 0, 700)}
    ${t(mid, yLid + 52, 5, `${W} x ${L} mm`)}
    ${t(mid, yBack + H / 2 + 1.5, 4.2, `BACK WALL / HINGE ${W} x ${H} mm`)}
    ${t(mid, yBot + 40, 9, 'BOTTOM', 0, 700)}
    ${t(mid, yBot + 52, 5, `${W} x ${L} mm`)}
    ${t(mid, yFo + H / 2 + 1.5, 4.2, `FRONT WALL (outer) ${W} x ${H} mm`)}
    ${t(mid, yFi + H / 2 - 2, 4.2, `FRONT WALL (inner, rolls inside) with 2 lock tabs`)}
    ${t(XR + H / 2, yBot + L / 2, 4.2, `SIDE WALL (outer) ${L} x ${H}`, 90)}
    ${t(XR + 1.5 * H, yBot + L / 2, 4.2, `SIDE WALL (inner, rolls inside)`, 90)}
    ${t(X0 - H / 2, yBot + L / 2, 4.2, `SIDE WALL (outer) ${L} x ${H}`, -90)}
    ${t(X0 - 1.5 * H, yBot + L / 2, 4.2, `SIDE WALL (inner, rolls inside)`, -90)}
    ${t(XR + FL / 2, yLid + L / 2, 4, 'DUST FLAP', 90)}${t(X0 - FL / 2, yLid + L / 2, 4, 'DUST FLAP', -90)}
    ${t(XR + EAR / 2, yBack + H / 2 + 1.5, 3.6, 'EAR')}${t(X0 - EAR / 2, yBack + H / 2 + 1.5, 3.6, 'EAR')}
    ${t(XR + EAR / 2, yFo + H / 2 + 1.5, 3.6, 'EAR')}${t(X0 - EAR / 2, yFo + H / 2 + 1.5, 3.6, 'EAR')}
    <g transform="translate(${mid - 70} ${yBot + 80})" font-size="5" fill="${DIM}">
      <text x="70" y="0" text-anchor="middle" font-size="7.5" font-weight="700">ONE-PIECE MAILER BOX — DIELINE</text>
      <text x="70" y="11" text-anchor="middle">Roll end tuck top (RETT) · opens from the top only</text>
      <text x="70" y="20" text-anchor="middle">Inside size: ${W} x ${L} x ${H} mm</text>
      <text x="70" y="29" text-anchor="middle">Sheet with bleed: ${cw} x ${ch} mm</text>
      <text x="70" y="38" text-anchor="middle">Board: E-flute corrugated or 400–450 gsm carton board</text>
      <line x1="30" y1="50" x2="46" y2="50" stroke="${CUT}" stroke-width="0.6"/><text x="50" y="51.7">CUT (solid)</text>
      <line x1="30" y1="59" x2="46" y2="59" stroke="${FOLD}" stroke-width="0.6" stroke-dasharray="3 1.6"/><text x="50" y="60.7">FOLD (dashed)</text>
      <line x1="30" y1="68" x2="46" y2="68" stroke="${BLEED}" stroke-width="0.6" stroke-dasharray="0.8 1.2"/><text x="50" y="69.7">BLEED 3 mm (dotted)</text>
      <text x="70" y="84" text-anchor="middle" font-size="4">Scale 1:1 · sizes in mm · printed side = outside.</text>
      <text x="70" y="92" text-anchor="middle" font-size="4">Allowances for board thickness to be added by the box factory.</text>
    </g></g>` : '';
  const sw = 0.35;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}mm" height="${ch}mm" viewBox="0 0 ${cw} ${ch}" style="position:absolute;inset:0;direction:ltr;font-family:Arial,Helvetica,sans-serif">
    <rect x="0.2" y="0.2" width="${cw - 0.4}" height="${ch - 0.4}" fill="none" stroke="${BLEED}" stroke-width="${sw}" stroke-dasharray="0.8 1.2"/>
    ${folds.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${FOLD}" stroke-width="${sw}" stroke-dasharray="3 1.6"/>`).join('')}
    <polygon points="${outline}" fill="none" stroke="${CUT}" stroke-width="${sw + 0.15}"/>
    ${cuts.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${CUT}" stroke-width="${sw + 0.15}"/>`).join('')}
    ${slotRects}
    ${lab}
  </svg>`;
}

export const mailerDieline = () => {
  const g = mailerGeo();
  return `<style>@page md { size: ${g.cw}mm ${g.ch}mm; margin: 0; }</style>
  <section style="page:md;width:${g.cw}mm;height:${g.ch}mm;position:relative;overflow:hidden;background:#fff">${mailerLines({ labels: true })}</section>`;
};
export const mailerArtWithLines = (C) => mailerArt(C).replace(/<\/section>\s*$/, `${mailerLines()}</section>`);
