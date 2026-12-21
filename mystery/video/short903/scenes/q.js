import * as Q from './lib.js';
const QS = ['منو؟', 'شلون؟', 'ليش؟', 'متى؟'];
MOTION.scene({ id: 'q',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i);
    Q.bg(ctx, X, '#0b0e14');
    Q.rise(ctx, X, t, ['والحين', 'دوركم'], [w('l12', 0), w('l12', 1)], 540, 400, { size: 120, accent: [1] });
    Q.rise(ctx, X, t, ['إنكم', 'تعرفون'], [w('l13', 0), w('l13', 1)], 540, 550, { size: 74, family: 'body', weight: 700, color: P.mut });
    [w('l13', 2), w('l14', 0), w('l14', 1), w('l14', 2)].forEach((st, i) => {
      const k = at(t, st - 0.1, st + 0.3, 'expoOut'); if (k < 0.01) return;
      const y = 760 + i * 220;
      X.save(); X.translate(540, y); X.scale(1.4 - 0.4 * k, 1.4 - 0.4 * k); X.globalAlpha = Math.min(1, k * 1.6);
      X.fillStyle = i === 0 ? P.clay : 'rgba(255,255,255,.06)'; X.beginPath(); X.roundRect(-380, -88, 760, 176, 20); X.fill();
      ctx.text(X, String(i + 1), 300, 42, { family: 'num', weight: 900, size: 110, color: i === 0 ? '#fff' : P.acc, dir: 'ltr' });
      ctx.text(X, QS[i], -40, 50, { family: 'display', weight: 900, size: 140, color: '#fff' });
      X.restore();
    });
  } });
