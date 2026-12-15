import * as Q from './lib.js';
MOTION.scene({ id: 'victim',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l4 = w('l4', 0), l5 = w('l5', 0);
    Q.bg(ctx, X, '#0b0e14');
    const k = at(t, s - 0.2, s + 0.6, 'expoOut'), drift = 0.02 * (t - s);
    Q.print(ctx, X, 'nasser', 540, 640 + 200 * (1 - k), 760, 620, { rot: -2.5, alpha: k, zoom: 1.35 + drift, fx: 0.5, fy: 0.25, cap: 'الضحية', tag: 'CASE 108' });
    const a1 = 1 - at(t, l4 - 0.35, l4 - 0.05, 'sineIn');
    if (a1 > 0) { X.save(); X.globalAlpha = a1;
      Q.rise(ctx, X, t, ['ناصر', 'راكان'], [w('l3', 0), w('l3', 1)], 540, 1270, { size: 150, accent: [1] });
      Q.rise(ctx, X, t, ['من', 'أشهر', 'جامعي', 'المخطوطات'], [w('l3', 2), w('l3', 3), w('l3', 4), w('l3', 5)], 540, 1420, { size: 56, family: 'body', weight: 700, color: P.mut }); X.restore(); }
    const a2 = at(t, l4 - 0.1, l4 + 0.2) * (1 - at(t, l5 - 0.35, l5 - 0.05, 'sineIn'));
    if (a2 > 0) { X.save(); X.globalAlpha = a2;
      Q.rise(ctx, X, t, ['عزم'], [w('l4', 0)], 640, 1330, { size: 90, family: 'body', weight: 700 });
      ctx.text(X, '5', 420, 1380, { family: 'num', weight: 900, size: 220, color: P.acc, dir: 'ltr', alpha: at(t, w('l4', 1) - 0.1, w('l4', 1) + 0.35, 'expoOut') });
      Q.rise(ctx, X, t, ['أشخاص'], [w('l4', 2)], 640, 1460, { size: 90, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['في', 'بيته'], [w('l4', 3), w('l4', 4)], 540, 1640, { size: 80, family: 'body', weight: 700, color: P.mut }); X.restore(); }
    if (t > l5 - 0.2) {
      Q.rise(ctx, X, t, ['عشان', 'يكشف', 'لهم', 'عن'], [w('l5', 0), w('l5', 1), w('l5', 2), w('l5', 3)], 540, 1260, { size: 70, family: 'body', weight: 700, color: P.mut });
      Q.rise(ctx, X, t, ['مخطوطة', 'نادرة'], [w('l5', 4), w('l5', 5)], 540, 1410, { size: 104, accent: [1] });
      Q.rise(ctx, X, t, ['ما', 'شافها', 'أحد', 'من', 'قبل'], [w('l5', 6), w('l5', 7), w('l5', 8), w('l5', 9), w('l5', 10)], 540, 1540, { size: 58, family: 'body', weight: 700, color: P.mut });
      const g = at(t, w('l5', 5), w('l5', 5) + 0.8, 'sineInOut');
      if (g > 0) { const r = X.createRadialGradient(540, 1400, 10, 540, 1400, 520); r.addColorStop(0, `rgba(242,194,0,${0.18 * g})`); r.addColorStop(1, 'rgba(242,194,0,0)'); X.fillStyle = r; X.fillRect(0, 900, 1080, 1000); }
    }
  } });
