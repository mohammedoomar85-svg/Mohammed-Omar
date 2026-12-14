import * as Q from './lib.js';
const NAMES = ['نوال', 'خالد', 'ريم', 'طلال'];
MOTION.scene({ id: 'thursday',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l9 = w('l9', 0);
    Q.bg(ctx, X, '#000');
    const dim = 0.55 + 0.35 * at(t, l9 - 0.2, l9 + 0.6, 'sineInOut');
    ctx.FX.kenBurns(ctx, t, { s, dur: 14, from: [520, 980, 1.25], to: [600, 940, 1.1], draw: Y => Q.cover(ctx, Y, 'scene-pool', 0, 0, 1080, 1920, { fx: 0.4, filter: 'saturate(.7) brightness(.8)' }) });
    X.fillStyle = `rgba(3,5,10,${dim})`; X.fillRect(0, 0, 1080, 1920);
    // the night before
    const ko = at(t, l9 - 0.3, l9 + 0.2, 'sineIn');
    if (ko < 1) {
      X.save(); X.globalAlpha = 1 - ko;
      Q.rise(ctx, X, t, ['بس…'], [w('l8', 0)], 540, 640, { size: 90, family: 'body', weight: 700, color: P.mut });
      Q.rise(ctx, X, t, ['ليلة', 'الخميس'], [w('l8', 1), w('l8', 2)], 540, 900, { size: 190, accent: [1] });
      Q.rise(ctx, X, t, ['بدر', 'ما', 'كان', 'بروحه'], [w('l8', 3), w('l8', 4), w('l8', 5), w('l8', 6)], 540, 1120, { size: 90, family: 'body', weight: 700 });
      X.restore();
    }
    // four people at the chalet
    if (t > l9 - 0.3) {
      Q.rise(ctx, X, t, ['كان', 'معاه', 'بالشاليه'], [w('l9', 0), w('l9', 1), w('l9', 2)], 540, 420, { size: 78, family: 'body', weight: 700 });
      const k4 = at(t, w('l9', 3) - 0.1, w('l9', 3) + 0.4, 'expoOut');
      ctx.text(X, '4', 720, 640, { family: 'num', weight: 900, size: 200, color: P.acc, dir: 'ltr', alpha: k4 });
      ctx.text(X, 'أشخاص', 450, 620, { family: 'display', weight: 900, size: 100, color: P.ink, alpha: at(t, w('l9', 4) - 0.1, w('l9', 4) + 0.3) });
      for (let i = 0; i < 4; i++) {
        const st = w('l9', 3) + 0.1 + i * 0.12, k = at(t, st, st + 0.5, 'expoOut');
        if (k > 0.01) Q.suspect(ctx, X, 870 - i * 220, 1010 + 140 * (1 - k), 200, 290, NAMES[i], '', { alpha: k, rot: [-3, 2, -2, 3][i], nameSize: 44 });
      }
      Q.rise(ctx, X, t, ['وكل', 'واحد', 'منهم', 'عنده', 'سبب'], [w('l9', 5), w('l9', 6), w('l9', 7), w('l9', 8), w('l9', 9)], 540, 1390, { size: 88, accent: [4] });
    }
  } });
