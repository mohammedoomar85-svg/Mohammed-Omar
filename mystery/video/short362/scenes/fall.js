import * as Q from './lib.js';
MOTION.scene({ id: 'fall',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l8 = w('l8', 0), roofW = w('l8', 3);
    Q.bg(ctx, X, '#000');
    // before midnight: a clock on black
    const ck = at(t, s - 0.1, s + 0.3) * (1 - at(t, l8 - 0.3, l8, 'sineIn'));
    if (ck > 0) { X.save(); X.globalAlpha = ck;
      Q.rise(ctx, X, t, ['وقبل', 'منتصف', 'الليل'], [w('l7', 0), w('l7', 1), w('l7', 2)], 540, 720, { size: 90, family: 'body', weight: 700, color: P.mut });
      const sec = Math.floor((t - s) * 4) % 60, kk = at(t, w('l7', 1) - 0.1, w('l7', 1) + 0.4, 'expoOut');
      ctx.text(X, '23:' + String(44 + Math.floor((t - s) / 3)).padStart(2, '0'), 540, 1060, { family: 'num', weight: 900, size: 260, color: P.ink, dir: 'ltr', alpha: kk });
      X.restore(); }
    // the garden, then tilt up to the roof
    if (t > l8 - 0.4) {
      const pk = at(t, l8 - 0.4, l8 + 0.2, 'sineInOut'), up = at(t, roofW - 0.2, roofW + 1.2, 'cubicInOut');
      X.save(); X.globalAlpha = pk;
      Q.cover(ctx, X, 'garden', 0, 0, 1080, 1920, { fx: 0.55, fy: 0.85 - 0.75 * up, zoom: 1.15 + 0.02 * (t - l8) });
      Q.torch(X, 560 + 40 * ctx.noise1(t * 0.9, 3), 1300 - 900 * up + 30 * ctx.noise1(t * 0.8, 7), 380, 0.85);
      const g = X.createLinearGradient(0, 1300, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.9)'); X.fillStyle = g; X.fillRect(0, 1300, 1080, 620);
      X.restore();
      Q.rise(ctx, X, t, ['لقوا', 'الضحية', 'طايح'], [w('l8', 0), w('l8', 1), w('l8', 2)], 540, 1560, { size: 110, accent: [2] });
      Q.rise(ctx, X, t, ['من', 'فوق', 'سطح', 'بيتهم'], [w('l8', 3), w('l8', 4), w('l8', 5), w('l8', 6)], 540, 1720, { size: 84, family: 'body', weight: 700 });
    }
  } });
