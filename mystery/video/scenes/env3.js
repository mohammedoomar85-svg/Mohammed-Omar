import * as Q from './lib.js';
MOTION.scene({ id: 'env3',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l19', i), s = ctx.scene.start, e = ctx.scene.end;
    Q.bg(ctx, X, '#0b0e14');
    const open = at(t, w(15) + 0.6, w(15) + 1.6, 'cubicInOut');
    Q.envelope(ctx, X, 540, 520, 520, 360, 3, { alpha: at(t, s - 0.2, s + 0.4, 'expoOut'), seal: at(t, s, s + 0.4, 'backOut') * (1 - open), open, rot: -2 });
    Q.rise(ctx, X, t, ['ما', 'ينفتح', 'إلا', 'لما', 'نتفق'], [w(3), w(5), w(6), w(7), w(8)], 540, 870, { size: 66, family: 'body', weight: 700, color: P.mut });
    Q.rise(ctx, X, t, ['على', 'اتهامنا'], [w(9), w(10)], 540, 1010, { size: 120, accent: [1] });
    if (t > w(13) - 0.6) ctx.FX.checklist(ctx, t, { items: ['شلون؟', 'منو؟', 'ليش؟'], s: w(13), at: [w(13), w(14), w(15)], x: 760, y: 1150, gap: 130, size: 70 });
  } });
