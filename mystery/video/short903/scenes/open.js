import * as Q from './lib.js';
MOTION.scene({ id: 'open',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s: 0, dur: 9, from: [540, 960, 1.2], to: [540, 960, 1.05], draw: Y => Q.cover(ctx, Y, 'shabba', 0, 0, 1080, 1920, { fx: 0.5, fy: 0.5, filter: 'brightness(.3) saturate(.7) blur(3px)' }) });
    Q.tape(ctx, X, 360, -7, at(t, -0.2, 0.7, 'expoOut'), { shift: -120 * t });
    Q.tape(ctx, X, 1560, 6, at(t, 0.3, 1.2, 'expoOut'), { fromRight: true, shift: 120 * t });
    Q.rise(ctx, X, t, ['ليلة'], [w('l1', 0)], 540, 700, { size: 80, family: 'body', weight: 700, color: P.mut });
    Q.rise(ctx, X, t, ['الجمعة'], [w('l1', 1)], 540, 930, { size: 230 });
    Q.rise(ctx, X, t, ['16', 'يناير'], [w('l2', 1), w('l2', 2)], 540, 1140, { size: 130, accent: [0] });
    Q.rise(ctx, X, t, ['2026'], [w('l2', 3)], 540, 1280, { size: 80, family: 'body', weight: 700, color: P.mut });
  } });
