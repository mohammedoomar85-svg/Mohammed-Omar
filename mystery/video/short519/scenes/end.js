import * as Q from './lib.js';
// Montage only: the voice is muted for this line in the final mix.
MOTION.scene({ id: 'end',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    Q.bg(ctx, X, '#050608');
    const open = at(t, s + 1.0, s + 2.0, 'cubicInOut');
    Q.envelope(ctx, X, 540, 860, 580, 400, 1, { alpha: at(t, s - 0.2, s + 0.4, 'expoOut'), seal: at(t, s, s + 0.4, 'backOut') * (1 - open), open, rot: -2 });
    const k = at(t, s + 1.6, s + 2.3, 'expoOut');
    if (k > 0.01) {
      X.save(); X.globalAlpha = k; X.translate(0, 60 * (1 - k));
      ctx.text(X, 'قيد التحقيق', 540, 1210, { family: 'display', weight: 900, size: 120, color: '#fff' });
      ctx.text(X, 'القضية 519 · «الكوخ فوق الشجرة»', 540, 1300, { family: 'body', weight: 700, size: 52, color: P.mut });
      X.restore();
    }
    Q.chip(ctx, X, 'وابدوا التحقيق', 540, 1410, at(t, s + 2.6, s + 3.1, 'expoOut'), { size: 54 });
  } });
