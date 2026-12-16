import * as Q from './lib.js';
const C = [['shahd', 'شهد عبدالله', 'الخطيبة'], ['dana', 'دانة سمير', 'الأخت'], ['hamad', 'حمد بدر', 'المنافس'], ['sultan', 'سلطان يوسف', 'الصديق']];
const POS = [[680, 840], [400, 840], [680, 1260], [400, 1260]];
MOTION.scene({ id: 'four',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l10 = w('l10', 0), kill = w('l10', 3);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s, dur: 12, from: [540, 960, 1.2], to: [560, 940, 1.08], draw: Y => Q.cover(ctx, Y, 'pen', 0, 0, 1080, 1920, { fx: 0.5, filter: 'saturate(.6) brightness(.6) blur(2px)' }) });
    X.fillStyle = 'rgba(3,5,10,.72)'; X.fillRect(0, 0, 1080, 1920);
    const dim = at(t, kill - 0.2, kill + 0.3);
    for (let i = 0; i < 4; i++) {
      const st = w('l9', 1) + i * 0.18, k = at(t, st, st + 0.55, 'expoOut'); if (k < 0.01) continue;
      Q.pcard(ctx, X, POS[i][0], POS[i][1] + 140 * (1 - k), 250, 360, C[i][0], C[i][1], C[i][2], { alpha: k, rot: [2, -1.5, 1.5, -2][i], roleA: k, scale: 1, ring: 0, dim: 0.65 * dim });
    }
    const a = 1 - at(t, l10 - 0.3, l10, 'sineIn');
    if (a > 0) { X.save(); X.globalAlpha = a;
      Q.rise(ctx, X, t, ['وكل', 'اللي', 'كانوا', 'في', 'البيت'], [w('l9', 0), w('l9', 1), w('l9', 2), w('l9', 3), w('l9', 4)], 540, 330, { size: 72, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['عندهم', 'سر'], [w('l9', 5), w('l9', 6)], 540, 510, { size: 150, accent: [1] }); X.restore(); }
    if (t > l10 - 0.2) {
      Q.rise(ctx, X, t, ['وكلهم', 'عندهم'], [w('l10', 0), w('l10', 1)], 540, 330, { size: 84, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['سبب'], [w('l10', 2)], 540, 500, { size: 150, accent: [0] });
      
      Q.rise(ctx, X, t, ['إنه', 'يقتلونه'], [w('l10', 3), w('l10', 4)], 540, 1690, { size: 170, color: '#e8483c', accent: [] });
    }
  } });
