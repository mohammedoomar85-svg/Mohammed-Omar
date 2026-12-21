import * as Q from './lib.js';
MOTION.scene({ id: 'night',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start;
    Q.bg(ctx, X, '#000');
    // warm night around the fire pit
    ctx.FX.kenBurns(ctx, t, { s, dur: 6, from: [600, 1000, 1.55], to: [540, 1020, 1.3], draw: Y => Q.cover(ctx, Y, 'shabba', 0, 0, 1080, 1920, { fx: 0.55, fy: 0.75, filter: 'brightness(.55) sepia(.55) saturate(1.6) hue-rotate(-12deg)' }) });
    const fl = 0.08 * (1 + ctx.noise1(t * 3, 5));
    const g = X.createRadialGradient(560, 1220, 60, 560, 1220, 900); g.addColorStop(0, `rgba(255,120,40,${0.22 + fl})`); g.addColorStop(1, 'rgba(0,0,0,.55)');
    X.fillStyle = g; X.fillRect(0, 0, 1080, 1920);
    const g2 = X.createLinearGradient(0, 0, 0, 700); g2.addColorStop(0, 'rgba(0,0,0,.85)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g2; X.fillRect(0, 0, 1080, 700);
    Q.rise(ctx, X, t, ['وبعد', 'السهر'], [w('l6', 0), w('l6', 1)], 540, 300, { size: 120, accent: [1] });
    Q.rise(ctx, X, t, ['والضحك'], [w('l6', 2)], 540, 460, { size: 110 });
    Q.rise(ctx, X, t, ['وسوالف', 'أيام', 'الجامعة'], [w('l6', 3), w('l6', 4), w('l6', 5)], 540, 610, { size: 90, family: 'body', weight: 700, accent: [2] });
  } });
