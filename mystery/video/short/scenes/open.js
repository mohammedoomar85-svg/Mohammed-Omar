import * as Q from './lib.js';
MOTION.scene({ id: 'open',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), b = w('s2', 0);
    Q.bg(ctx, X, '#000');
    // ── part 2: torch finds the body in the pool
    if (t > b - 0.5) {
      const pk = at(t, b - 0.4, b + 0.3, 'sineInOut');
      X.save(); X.globalAlpha = pk;
      ctx.FX.kenBurns(ctx, t, { s: b - 0.4, dur: 5, from: [540, 900, 1.12], to: [540, 960, 1.26], draw: Y => Q.cover(ctx, Y, 'scene-body', 0, 0, 1080, 1920, { fx: 0.5 }) });
      const k = ctx.E.sineInOut(Q.cl((t - b) / (w('s2', 5) - b + 0.3)));
      const tx = 220 + 320 * k + 40 * ctx.noise1(t * 0.9, 3), ty = 540 + 360 * k + 40 * ctx.noise1(t * 0.8, 7);
      Q.torch(X, tx, ty, 330 + 900 * at(t, w('s2', 5), w('s2', 8) + 0.5, 'sineInOut'), 0.95);
      const g = X.createLinearGradient(0, 1000, 0, 1700); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.92)'); X.fillStyle = g; X.fillRect(0, 1000, 1080, 920);
      X.restore();
      Q.chip(ctx, X, 'نوال — الزوجة', 540, 300, at(t, b - 0.1, b + 0.4, 'expoOut'), { size: 48 });
      Q.rise(ctx, X, t, ['لقت', 'زوجها'], [w('s2', 1), w('s2', 2)], 540, 1100, { size: 72, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['بدر', 'الحمدان'], [w('s2', 3), w('s2', 4)], 540, 1250, { size: 120 });
      Q.rise(ctx, X, t, ['طايح', 'في', 'قاع', 'المسبح'], [w('s2', 5), w('s2', 6), w('s2', 7), w('s2', 8)], 540, 1410, { size: 96, accent: [3] });
    }
    // ── part 1: the date on black
    if (t < b + 0.3) {
      X.save(); X.globalAlpha = 1 - at(t, b - 0.35, b + 0.2, 'sineIn');
      Q.tape(ctx, X, 360, -7, at(t, -0.2, 0.7, 'expoOut'), { shift: -120 * t });
      Q.tape(ctx, X, 1500, 6, at(t, 0.3, 1.2, 'expoOut'), { fromRight: true, shift: 120 * t });
      Q.rise(ctx, X, t, ['صباح'], [w('s1', 0)], 540, 730, { size: 80, family: 'body', weight: 700, color: P.mut });
      Q.rise(ctx, X, t, ['الجمعة'], [w('s1', 1)], 540, 940, { size: 230 });
      Q.rise(ctx, X, t, ['14', 'نوفمبر'], [w('s1', 2), w('s1', 3)], 540, 1130, { size: 120, accent: [0] });
      Q.rise(ctx, X, t, ['2026'], [w('s1', 4)], 540, 1270, { size: 80, family: 'body', weight: 700, color: P.mut });
      X.restore();
    }
  } });
