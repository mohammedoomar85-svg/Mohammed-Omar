import * as Q from './lib.js';
MOTION.scene({ id: 'found',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l3', i), s = ctx.scene.start;
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s: s, dur: 7, from: [540, 900, 1.12], to: [540, 960, 1.28], draw: Y => Q.cover(ctx, Y, 'scene-body', 0, 0, 1080, 1920, { fx: 0.5 }) });
    // torch sweeping until it finds the water
    const k = ctx.E.sineInOut(Q.cl((t - s) / (w(5) - s + 0.4)));
    const tx = 200 + 340 * k + 40 * ctx.noise1(t * 0.9, 3), ty = 520 + 380 * k + 40 * ctx.noise1(t * 0.8, 7);
    const r = 330 + 900 * at(t, w(6), w(8) + 0.5, 'sineInOut');
    Q.torch(X, tx, ty, r, 0.95);
    const g = X.createLinearGradient(0, 1050, 0, 1700); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.9)'); X.fillStyle = g; X.fillRect(0, 1050, 1080, 870);
    Q.chip(ctx, X, 'نوال — الزوجة', 540, 300, at(t, w(0) - 0.1, w(0) + 0.4, 'expoOut'), { size: 48 });
    Q.rise(ctx, X, t, ['طلعت', 'تدوّر', 'على', 'زوجها…'], [w(1), w(2), w(3), w(4)], 540, 1150, { size: 70, family: 'body', weight: 700, out: w(5) - 0.1 });
    Q.rise(ctx, X, t, ['ولقته', 'طايح', 'في', 'المسبح'], [w(5), w(6), w(7), w(8)], 540, 1330, { size: 112, accent: [3] });
  } });
