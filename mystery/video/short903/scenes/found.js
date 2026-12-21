import * as Q from './lib.js';
MOTION.scene({ id: 'found',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l8 = w('l8', 0), dead = w('l8', 2);
    Q.bg(ctx, X, '#000');
    const pk = at(t, s - 0.2, s + 0.8, 'sineInOut');
    X.save(); X.globalAlpha = pk;
    Q.cover(ctx, X, 'room4', 0, 0, 1080, 1920, { fx: 0.35, fy: 0.5, zoom: 1.05 + 0.02 * (t - s), filter: 'saturate(.55) brightness(.8)' });
    Q.torch(X, 420 + 40 * ctx.noise1(t * 0.9, 3), 1080 + 50 * ctx.noise1(t * 0.8, 7), 520, 0.85);
    const g = X.createLinearGradient(0, 1250, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.92)'); X.fillStyle = g; X.fillRect(0, 1250, 1080, 670);
    const g2 = X.createLinearGradient(0, 0, 0, 600); g2.addColorStop(0, 'rgba(0,0,0,.9)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g2; X.fillRect(0, 0, 1080, 600);
    X.restore();
    Q.rise(ctx, X, t, ['ولما', 'صار'], [w('l7', 0), w('l7', 1)], 540, 260, { size: 90, family: 'body', weight: 700 });
    Q.rise(ctx, X, t, ['الصبح'], [w('l7', 2)], 540, 440, { size: 160, accent: [0] });
    Q.rise(ctx, X, t, ['لقوا', 'الضحية'], [w('l8', 0), w('l8', 1)], 540, 1420, { size: 96, family: 'body', weight: 700 });
    Q.rise(ctx, X, t, ['ميتة'], [dead], 540, 1620, { size: 200, color: '#e8483c' });
    Q.rise(ctx, X, t, ['في', 'فراشها'], [w('l8', 3), w('l8', 4)], 540, 1760, { size: 80, family: 'body', weight: 700, color: P.mut });
    Q.tape(ctx, X, 640, -6, at(t, dead - 0.1, dead + 0.6, 'expoOut'), { shift: -90 * t, h: 70 });
  } });
