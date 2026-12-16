import * as Q from './lib.js';
const NOTE = ['WE HAVE', 'ETHAN'];
const BG = ['#fff', '#f2e6c8', '#ffeb3b', '#e8f1ff', '#ffd9d9', '#e9e9e9'];
MOTION.scene({ id: 'ransom',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, rs = w('l6', 4);
    Q.bg(ctx, X, '#0b0e14');
    Q.rise(ctx, X, t, ['وفجأة'], [w('l6', 0)], 540, 360, { size: 110, color: P.mut, family: 'body', weight: 700 });
    Q.rise(ctx, X, t, ['تلقى', 'بصندوق', 'البريد'], [w('l6', 1), w('l6', 2), w('l6', 3)], 540, 520, { size: 92 });
    // paper with cut-out letters
    const pk = at(t, w('l6', 2), w('l6', 2) + 0.6, 'expoOut');
    if (pk > 0.01) {
      X.save(); X.translate(540, 1030 + 120 * (1 - pk)); X.rotate(-0.03); X.globalAlpha = pk;
      X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 50; X.shadowOffsetY = 20;
      X.fillStyle = '#fbfaf5'; X.fillRect(-400, -230, 800, 460); X.shadowColor = 'transparent';
      let k = 0;
      NOTE.forEach((ln, r) => {
        const ch = [...ln], cw = 82, x0 = -(ch.length * cw) / 2 + cw / 2;
        ch.forEach((c, i) => {
          if (c === ' ') return; k++;
          const st = w('l6', 3) + k * 0.07, kk = at(t, st, st + 0.18, 'backOut'); if (kk < 0.01) return;
          X.save(); X.translate(x0 + i * cw, -70 + r * 170); X.rotate(((k * 37) % 13 - 6) * Math.PI / 180); X.scale(kk, kk);
          X.fillStyle = BG[k % BG.length]; X.fillRect(-36, -58, 72, 110);
          ctx.text(X, c, 0, 30, { family: 'num', weight: 900, size: 88, color: k % 4 === 0 ? P.clay : '#111', dir: 'ltr' });
          X.restore();
        });
      });
      X.restore();
    }
    Q.rise(ctx, X, t, ['رسالة'], [w('l6', 4)], 540, 1480, { size: 120 });
    Q.rise(ctx, X, t, ['فدية'], [w('l6', 5)], 540, 1700, { size: 210, color: '#e8483c' });
    if (t > rs) Q.stamp(ctx, X, t, w('l6', 5) + 0.15, 'سري', 860, 820, { size: 70, rot: 12 });
  } });
