import * as Q from './lib.js';
const NAMES = ['نوال', 'خالد', 'ريم', 'طلال'];
MOTION.scene({ id: 'killer',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l17 = w('l17', 0);
    Q.bg(ctx, X, '#0b0e14');
    const ko = at(t, l17 - 0.3, l17 + 0.3, 'sineIn');
    if (ko < 1) {
      X.save(); X.globalAlpha = 1 - ko;
      Q.rise(ctx, X, t, ['والقاتل'], [w('l16', 0)], 540, 430, { size: 140, color: P.clay });
      Q.rise(ctx, X, t, ['موجود', 'من', 'ضمن', 'الأربعة', 'هذولا'], [w('l16', 1), w('l16', 2), w('l16', 3), w('l16', 4), w('l16', 6)], 540, 590, { size: 74, family: 'body', weight: 700, accent: [3] });
      // red scan moving across the four, never stopping on one
      const scan = (t - s) * 0.9, sx = 540 + 330 * Math.sin(scan * 2.2);
      for (let i = 0; i < 4; i++) {
        const k = at(t, s + 0.1 + i * 0.1, s + 0.6 + i * 0.1, 'expoOut'), cx = 870 - i * 220, near = Math.max(0, 1 - Math.abs(cx - sx) / 200);
        Q.suspect(ctx, X, cx, 1000 + 100 * (1 - k), 200, 290, NAMES[i], '', { alpha: k, rot: [-3, 2, -2, 3][i], nameSize: 44, q: 0.35 + 0.65 * near, ring: near * 0.9 });
      }
      X.restore();
    }
    // envelope 1 opens
    if (t > l17 - 0.4) {
      const k = at(t, l17 - 0.3, l17 + 0.3, 'expoOut'), op = at(t, w('l17', 1), w('l17', 1) + 0.9, 'cubicInOut');
      Q.envelope(ctx, X, 540, 1000 + 200 * (1 - k), 640, 450, 1, { alpha: k, open: op, rot: -2 });
      Q.rise(ctx, X, t, ['افتحوا', 'الظرف', '1'], [w('l17', 0), w('l17', 1), w('l17', 1) + 0.25], 540, 520, { size: 130, accent: [2] });
      Q.chip(ctx, X, 'وجاوبوا', 540, 1400, at(t, w('l17', 2) - 0.1, w('l17', 2) + 0.4, 'expoOut'), { size: 60 });
    }
  } });
