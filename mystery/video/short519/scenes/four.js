import * as Q from './lib.js';
const C = [['daniel', 'دانيال كارتر', 'صديق العائلة'], ['mark', 'مارك ميلر', 'الأب'], ['karen', 'كارين هيل', 'الجارة'], ['liam', 'ليام كارتر', 'الشاهد']];
const POS = [[680, 860], [400, 860], [680, 1280], [400, 1280]];
MOTION.scene({ id: 'four',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l9 = w('l9', 0);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s, dur: 9, from: [540, 960, 1.2], to: [560, 940, 1.08], draw: Y => Q.cover(ctx, Y, 'inside', 0, 0, 1080, 1920, { fx: 0.5, filter: 'saturate(.6) brightness(.6) blur(2px)' }) });
    X.fillStyle = 'rgba(3,5,10,.72)'; X.fillRect(0, 0, 1080, 1920);
    const dim = at(t, w('l9', 2) - 0.2, w('l9', 2) + 0.3);
    for (let i = 0; i < 4; i++) {
      const st = w('l8', 1) + i * 0.18, k = at(t, st, st + 0.55, 'expoOut'); if (k < 0.01) continue;
      Q.pcard(ctx, X, POS[i][0], POS[i][1] + 140 * (1 - k), 250, 360, C[i][0], C[i][1], C[i][2], { alpha: k, rot: [2, -1.5, 1.5, -2][i], roleA: k, ring: 0, dim: 0.6 * dim });
    }
    const a = 1 - at(t, l9 - 0.3, l9, 'sineIn');
    if (a > 0) { X.save(); X.globalAlpha = a;
      Q.rise(ctx, X, t, ['وكل', 'واحد'], [w('l8', 0), w('l8', 1)], 540, 330, { size: 90, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['عنده', 'سر'], [w('l8', 2), w('l8', 3)], 540, 510, { size: 150, accent: [1] }); X.restore(); }
    if (t > l9 - 0.2) {
      Q.rise(ctx, X, t, ['وواحد', 'منهم'], [w('l9', 0), w('l9', 1)], 540, 330, { size: 110, accent: [1] });
      Q.rise(ctx, X, t, ['يعرف'], [w('l9', 2)], 540, 1600, { size: 170, color: '#e8483c' });
      Q.rise(ctx, X, t, ['شنو', 'صار', 'بالضبط'], [w('l9', 3), w('l9', 4), w('l9', 5)], 540, 1745, { size: 80, family: 'body', weight: 700 });
    }
  } });
