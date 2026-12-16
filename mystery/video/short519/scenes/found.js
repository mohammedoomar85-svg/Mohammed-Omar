import * as Q from './lib.js';
MOTION.scene({ id: 'found',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, dead = w('l7', 4);
    Q.bg(ctx, X, '#000');
    const pk = at(t, s - 0.2, s + 0.6, 'sineInOut');
    X.save(); X.globalAlpha = pk;
    Q.cover(ctx, X, 'creek', 0, 0, 1080, 1920, { fx: 0.55, fy: 0.5, zoom: 1.1 + 0.02 * (t - s) });
    Q.torch(X, 600 + 50 * ctx.noise1(t * 0.9, 3), 1000 + 60 * ctx.noise1(t * 0.8, 7), 420, 0.88);
    const g = X.createLinearGradient(0, 1250, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.92)'); X.fillStyle = g; X.fillRect(0, 1250, 1080, 670);
    const g2 = X.createLinearGradient(0, 0, 0, 600); g2.addColorStop(0, 'rgba(0,0,0,.9)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g2; X.fillRect(0, 0, 1080, 600);
    X.restore();
    Q.rise(ctx, X, t, ['وثاني', 'يوم'], [w('l7', 0), w('l7', 1)], 540, 330, { size: 110 });
    Q.rise(ctx, X, t, ['يلقون', 'الضحية'], [w('l7', 2), w('l7', 3)], 540, 1420, { size: 96, family: 'body', weight: 700 });
    Q.rise(ctx, X, t, ['ميت'], [w('l7', 4)], 540, 1620, { size: 200, color: '#e8483c' });
    Q.rise(ctx, X, t, ['بالغابة'], [w('l7', 5)], 540, 1760, { size: 80, family: 'body', weight: 700, color: P.mut });
    Q.tape(ctx, X, 520, -6, at(t, dead - 0.1, dead + 0.6, 'expoOut'), { shift: -90 * t, h: 70 });
  } });
