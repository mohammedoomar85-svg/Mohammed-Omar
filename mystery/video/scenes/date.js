import * as Q from './lib.js';
MOTION.scene({ id: 'date',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), l2 = w('l2', 0);
    Q.bg(ctx, X, '#050608');
    // ── part 2: the chalet by the pool at dawn
    const pk = at(t, l2 - 0.3, l2 + 0.6, 'sineInOut');
    if (pk > 0) {
      X.save(); X.globalAlpha = pk;
      ctx.FX.kenBurns(ctx, t, { s: l2 - 0.3, dur: 7.5, from: [560, 960, 1.05], to: [520, 1000, 1.16], draw: Y => Q.cover(ctx, Y, 'scene-pool', 0, 0, 1080, 1920, { fx: 0.42 }) });
      const g = X.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, 'rgba(5,6,8,.85)'); g.addColorStop(0.35, 'rgba(5,6,8,.15)'); g.addColorStop(0.62, 'rgba(5,6,8,.25)'); g.addColorStop(1, 'rgba(5,6,8,.95)');
      X.fillStyle = g; X.fillRect(0, 0, 1080, 1920); X.restore();
      const kc = at(t, w('l2', 1) - 0.1, w('l2', 1) + 0.4, 'expoOut');
      ctx.text(X, '7:10', 540, 560 + 40 * (1 - kc), { family: 'num', weight: 900, size: 260, color: P.acc, dir: 'ltr', alpha: kc });
      ctx.text(X, 'الصبح', 540, 680, { family: 'body', weight: 700, size: 64, color: P.ink, alpha: at(t, w('l2', 4) - 0.1, w('l2', 4) + 0.3) });
      Q.chip(ctx, X, 'شاليه · الخيران', 540, 1390, at(t, w('l2', 6) - 0.1, w('l2', 6) + 0.4, 'expoOut'), { size: 58 });
    }
    // ── part 1: the date (on black, leaves when part 2 comes in)
    const out = l2 + 0.1;
    if (t < out + 0.5) {
      X.save(); X.globalAlpha = 1 - at(t, out - 0.2, out + 0.4, 'sineIn');
      Q.tape(ctx, X, 360, -7, at(t, -0.2, 0.7, 'expoOut'), { shift: -120 * t });
      Q.tape(ctx, X, 1500, 6, at(t, 0.3, 1.2, 'expoOut'), { fromRight: true, shift: 120 * t });
      Q.rise(ctx, X, t, ['يوم'], [w('l1', 0)], 540, 720, { size: 80, family: 'body', weight: 700, color: P.mut });
      Q.rise(ctx, X, t, ['الجمعة'], [w('l1', 1)], 540, 930, { size: 230 });
      Q.rise(ctx, X, t, ['14', 'نوفمبر', '2025'], [w('l1', 2), w('l1', 3), w('l1', 4)], 540, 1120, { size: 110, accent: [0] });
      X.restore();
    }
  } });
