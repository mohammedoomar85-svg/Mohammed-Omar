import * as Q from './lib.js';
MOTION.scene({ id: 'end',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l16', i), s = ctx.scene.start;
    Q.bg(ctx, X, '#050608');
    const open = at(t, w(1) + 0.1, w(1) + 1.1, 'cubicInOut');
    Q.envelope(ctx, X, 540, 860, 580, 400, 1, { alpha: at(t, s - 0.2, s + 0.4, 'expoOut'), seal: at(t, s, s + 0.4, 'backOut') * (1 - open), open, rot: -2 });
    Q.rise(ctx, X, t, ['افتحوا', 'الظرف'], [w(0), w(1)], 540, 330, { size: 110, accent: [1] });
    Q.rise(ctx, X, t, ['الأول'], [w(1) + 0.35], 540, 480, { size: 90, color: P.acc });
    const k = at(t, w(2) - 0.1, w(2) + 0.6, 'expoOut');
    if (k > 0.01) {
      X.save(); X.globalAlpha = k; X.translate(0, 60 * (1 - k));
      ctx.text(X, 'قيد التحقيق', 540, 1210, { family: 'display', weight: 900, size: 120, color: '#fff' });
      ctx.text(X, 'القضية 108 · «المخطوطة الأخيرة»', 540, 1300, { family: 'body', weight: 700, size: 52, color: P.mut });
      X.restore();
    }
    Q.chip(ctx, X, 'وابدوا التحقيق', 540, 1410, at(t, w(3) - 0.1, w(3) + 0.4, 'expoOut'), { size: 54 });
  } });
