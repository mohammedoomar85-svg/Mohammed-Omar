import * as Q from './lib.js';
MOTION.scene({ id: 'open',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s: 0, dur: 9, from: [540, 960, 1.2], to: [540, 960, 1.05], draw: Y => Q.cover(ctx, Y, 'treehouse', 0, 0, 1080, 1920, { fx: 0.45, fy: 0.4, filter: 'brightness(.32) saturate(.7) blur(3px)' }) });
    Q.tape(ctx, X, 360, -7, at(t, -0.2, 0.7, 'expoOut'), { shift: -120 * t });
    Q.tape(ctx, X, 1560, 6, at(t, 0.3, 1.2, 'expoOut'), { fromRight: true, shift: 120 * t });
    Q.rise(ctx, X, t, ['مساء'], [w('l1', 0)], 540, 700, { size: 80, family: 'body', weight: 700, color: P.mut });
    Q.rise(ctx, X, t, ['السبت'], [w('l1', 1)], 540, 920, { size: 230 });
    Q.rise(ctx, X, t, ['في', 'بلدة', 'هادية'], [w('l2', 0), w('l2', 1), w('l2', 2)], 540, 1110, { size: 100, accent: [2] });
    Q.rise(ctx, X, t, ['بأمريكا'], [w('l2', 3)], 540, 1260, { size: 90, family: 'body', weight: 700, color: P.mut });
  } });
