import * as Q from './lib.js';
MOTION.scene({ id: 'victim',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l4', i);
    Q.bg(ctx, X, '#0b0e14');
    X.strokeStyle = 'rgba(255,255,255,.04)'; X.lineWidth = 2;
    for (let y = 0; y < 1920; y += 60) { X.beginPath(); X.moveTo(0, y); X.lineTo(1080, y); X.stroke(); }
    Q.chip(ctx, X, 'الضحية', 540, 250, at(t, w(0) - 0.1, w(0) + 0.4, 'expoOut'), { size: 50, bg: P.clay, color: '#fff' });
    const d = at(t, w(1) - 0.25, w(1) + 0.35, 'expoOut');
    if (d > 0.01) Q.print(ctx, X, 'badr', 540, 700 - 120 * (1 - d), 470, 596, { rot: -3 + 5 * (1 - d), scale: 1.15 - 0.15 * d, alpha: d, tag: 'CID-107' });
    Q.rise(ctx, X, t, ['بدر', 'الحمدان'], [w(1), w(2)], 540, 1150, { size: 120 });
    // age: digits roll in
    const ka = at(t, w(3) - 0.1, w(3) + 0.6, 'expoOut');
    if (ka > 0.01) { const v = Math.round(54 * ctx.E.cubicOut(Q.cl((t - w(3) + 0.1) / 0.8)));
      ctx.text(X, String(v), 640, 1300, { family: 'num', weight: 900, size: 110, color: P.acc, dir: 'ltr', alpha: ka });
      ctx.text(X, 'سنة', 470, 1292, { family: 'body', weight: 700, size: 64, color: P.ink, alpha: at(t, w(4) - 0.1, w(4) + 0.3) }); }
    Q.rise(ctx, X, t, ['صاحب', 'مطاعم', '«سنبوك»'], [w(5), w(6), w(7)], 540, 1440, { size: 66, family: 'body', weight: 700, accent: [2] });
  } });
