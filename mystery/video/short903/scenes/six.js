import * as Q from './lib.js';
const C = [['lama', 'لمى'], ['ghadeer', 'غدير'], ['farah', 'فرح'], ['noof', 'نوف'], ['mariam', 'مريم'], ['shaima', 'شيماء']];
const POS = [[830, 820], [540, 820], [250, 820], [830, 1250], [540, 1250], [250, 1250]];
const ROT = [-2, 1.5, -1, 2, -1.5, 1];
MOTION.scene({ id: 'six',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l4 = w('l4', 0), l5 = w('l5', 0);
    Q.bg(ctx, X, '#000');
    // the farm yard, blurred, until "في مزرعة" brings it into focus
    const farm = at(t, l5 - 0.3, l5 + 0.6, 'sineInOut');
    ctx.FX.kenBurns(ctx, t, { s, dur: 13, from: [540, 960, 1.22], to: [540, 960, 1.06], draw: Y => Q.cover(ctx, Y, 'shabba', 0, 0, 1080, 1920, { fx: 0.5, fy: 0.5, filter: `brightness(${0.28 + 0.4 * farm}) saturate(${0.6 + 0.3 * farm}) blur(${3 - 3 * farm}px)` }) });
    X.fillStyle = `rgba(3,5,10,${0.6 * (1 - farm)})`; X.fillRect(0, 0, 1080, 1920);
    // six friends
    const out = at(t, l5 - 0.4, l5 + 0.1, 'sineIn');
    for (let i = 0; i < 6; i++) {
      const st = w('l3', 1) + i * 0.16, k = at(t, st, st + 0.55, 'expoOut'); if (k < 0.01 || out > 0.99) continue;
      Q.pcard(ctx, X, POS[i][0], POS[i][1] + 140 * (1 - k) - 200 * out, 260, 360, C[i][0], C[i][1], '', { alpha: k * (1 - out), rot: ROT[i], nameSize: 44 });
    }
    const a = 1 - at(t, l4 - 0.3, l4, 'sineIn');
    if (a > 0) { X.save(); X.globalAlpha = a;
      Q.rise(ctx, X, t, ['ست', 'صديقات'], [w('l3', 0), w('l3', 1)], 540, 380, { size: 140, accent: [0] });
      Q.rise(ctx, X, t, ['من', 'دفعة', '2016'], [w('l3', 2), w('l3', 3), w('l3', 4)], 540, 1640, { size: 100, accent: [2] }); X.restore(); }
    const b = at(t, l4 - 0.2, l4 + 0.1) * (1 - out);
    if (b > 0) { X.save(); X.globalAlpha = b;
      Q.rise(ctx, X, t, ['يجتمعون'], [w('l4', 2)], 540, 380, { size: 130 });
      Q.rise(ctx, X, t, ['بعد', '10', 'سنين'], [w('l4', 3), w('l4', 4), w('l4', 5)], 540, 1640, { size: 130, accent: [1] }); X.restore(); }
    if (t > l5 - 0.2) {
      Q.rise(ctx, X, t, ['في', 'مزرعة'], [w('l5', 0), w('l5', 1)], 540, 1420, { size: 130 });
      Q.rise(ctx, X, t, ['بالوفرة'], [w('l5', 2)], 540, 1620, { size: 170, accent: [0] });
    }
  } });
