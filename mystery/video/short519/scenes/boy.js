import * as Q from './lib.js';
MOTION.scene({ id: 'boy',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l4 = w('l4', 0), l5 = w('l5', 0);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s, dur: 9, from: [540, 960, 1.25], to: [540, 960, 1.08], draw: Y => Q.cover(ctx, Y, 'bike', 0, 0, 1080, 1920, { fx: 0.45, fy: 0.5, filter: 'brightness(.35) saturate(.7) blur(2px)' }) });
    X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(0, 0, 1080, 1920);
    // the mother
    const mk = at(t, s - 0.1, s + 0.6, 'expoOut') * (1 - at(t, l4 - 0.3, l4, 'sineIn'));
    if (mk > 0.01) {
      Q.print(ctx, X, 'sarah', 540, 820 + 160 * (1 - mk), 640, 700, { rot: -2.5, alpha: mk, zoom: 1.5, fx: 0.5, fy: 0.3, cap: 'الأم', tag: 'CASE 519' });
      X.save(); X.globalAlpha = mk;
      Q.rise(ctx, X, t, ['أم', 'تدور'], [w('l3', 0), w('l3', 1)], 540, 1400, { size: 110 });
      Q.rise(ctx, X, t, ['على', 'ولدها'], [w('l3', 2), w('l3', 3)], 540, 1560, { size: 130, accent: [1] });
      X.restore();
    }
    // the boy
    const bk = at(t, l4 - 0.1, l4 + 0.6, 'expoOut');
    if (bk > 0.01) {
      Q.print(ctx, X, 'ethan', 540, 820 + 160 * (1 - bk), 640, 700, { rot: 2, alpha: bk, zoom: 1.5, fx: 0.5, fy: 0.3, cap: 'إيثان ميلر', tag: 'CASE 519' });
      const a = 1 - at(t, l5 - 0.3, l5, 'sineIn');
      if (a > 0) { X.save(); X.globalAlpha = a;
        Q.rise(ctx, X, t, ['عمره'], [w('l4', 0)], 540, 1400, { size: 84, family: 'body', weight: 700, color: P.mut });
        Q.rise(ctx, X, t, ['10', 'سنين'], [w('l4', 1), w('l4', 2)], 540, 1590, { size: 170, accent: [0] }); X.restore(); }
      if (t > l5 - 0.2) {
        Q.rise(ctx, X, t, ['طلع'], [w('l5', 0)], 540, 1420, { size: 120 });
        Q.rise(ctx, X, t, ['ولا', 'رجع'], [w('l5', 1), w('l5', 2)], 540, 1620, { size: 170, color: '#e8483c' });
      }
    }
  } });
