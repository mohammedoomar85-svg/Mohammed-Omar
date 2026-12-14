import * as Q from './lib.js';
const QS = ['منو؟', 'شلون؟', 'ليش؟'];
MOTION.scene({ id: 'q',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i);
    Q.bg(ctx, X, '#0b0e14');
    Q.rise(ctx, X, t, ['عندكم'], [w('s7', 0)], 540, 400, { size: 80, family: 'body', weight: 700, color: P.mut });
    const k3 = at(t, w('s7', 1) - 0.1, w('s7', 1) + 0.4, 'expoOut');
    ctx.text(X, '3', 720, 590, { family: 'num', weight: 900, size: 190, color: P.acc, dir: 'ltr', alpha: k3 });
    Q.rise(ctx, X, t, ['أسئلة'], [w('s7', 2)], 470, 570, { size: 120 });
    [0, 2, 4].forEach((wi, i) => {
      const st = w('s8', wi), k = at(t, st - 0.1, st + 0.3, 'expoOut'); if (k < 0.01) return;
      const y = 850 + i * 250;
      X.save(); X.translate(540, y); X.scale(1.4 - 0.4 * k, 1.4 - 0.4 * k); X.globalAlpha = Math.min(1, k * 1.6);
      X.fillStyle = i === 0 ? P.clay : 'rgba(255,255,255,.06)'; X.beginPath(); X.roundRect(-380, -100, 760, 200, 20); X.fill();
      ctx.text(X, String(i + 1), 300, 40, { family: 'num', weight: 900, size: 110, color: i === 0 ? '#fff' : P.acc, dir: 'ltr' });
      ctx.text(X, QS[i], -40, 48, { family: 'display', weight: 900, size: 150, color: '#fff' });
      X.restore();
    });
  } });
