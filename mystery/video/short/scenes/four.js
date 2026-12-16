import * as Q from './lib.js';
const C = [['نوال', 'الزوجة'], ['خالد', 'الأخو'], ['ريم', 'المديرة المالية'], ['طلال', 'المنافس']];
const POS = [[730, 830], [350, 830], [730, 1240], [350, 1240]];
MOTION.scene({ id: 'four',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, s5 = w('s5', 0), s6 = w('s6', 0);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s, dur: 13, from: [520, 980, 1.25], to: [600, 940, 1.1], draw: Y => Q.cover(ctx, Y, 'scene-pool', 0, 0, 1080, 1920, { fx: 0.4, filter: 'saturate(.7) brightness(.8)' }) });
    X.fillStyle = `rgba(3,5,10,${0.6 + 0.3 * at(t, s5 - 0.4, s5 + 0.3, 'sineInOut')})`; X.fillRect(0, 0, 1080, 1920);
    // the night before
    const ko = at(t, w('s4', 6) - 0.3, w('s4', 6) + 0.1, 'sineIn');
    if (ko < 1) { X.save(); X.globalAlpha = 1 - ko;
      Q.rise(ctx, X, t, ['بس…'], [w('s4', 0)], 540, 720, { size: 90, family: 'body', weight: 700, color: P.mut });
      Q.rise(ctx, X, t, ['ليلة', 'الخميس'], [w('s4', 1), w('s4', 2)], 540, 960, { size: 190, accent: [1] });
      Q.rise(ctx, X, t, ['ما', 'كان', 'بروحه'], [w('s4', 3), w('s4', 4), w('s4', 5)], 540, 1390, { size: 90, family: 'body', weight: 700, accent: [2] }); X.restore(); }
    if (t > w('s4', 6) - 0.3) {
      const top = 1 - at(t, s6 - 0.3, s6 + 0.2, 'sineIn');
      X.save(); X.globalAlpha = top;
      Q.rise(ctx, X, t, ['كان', 'معاه'], [w('s4', 6), w('s4', 7)], 540, 330, { size: 78, family: 'body', weight: 700 });
      const k4 = at(t, w('s4', 8) - 0.1, w('s4', 8) + 0.4, 'expoOut');
      ctx.text(X, '4', 700, 540, { family: 'num', weight: 900, size: 200, color: P.acc, dir: 'ltr', alpha: k4 });
      ctx.text(X, 'أشخاص', 440, 520, { family: 'display', weight: 900, size: 100, color: P.ink, alpha: at(t, w('s4', 9) - 0.1, w('s4', 9) + 0.3) });
      X.restore();
      const roleT = [s5, w('s5', 1), w('s5', 2), w('s5', 4)];
      for (let i = 0; i < 4; i++) {
        const st = w('s4', 8) + 0.1 + i * 0.12, k = at(t, st, st + 0.5, 'expoOut'); if (k < 0.01) continue;
        const rk = at(t, roleT[i] - 0.1, roleT[i] + 0.3, 'expoOut'), act = t >= roleT[i] - 0.1 && (i === 3 || t < roleT[i + 1] - 0.1) && t < s6;
        Q.suspect(ctx, X, POS[i][0], POS[i][1] + 120 * (1 - k), 320, 380, C[i][0], rk > 0.01 ? C[i][1] : '', { alpha: k, rot: [2, -2, -1.5, 2.5][i], nameSize: 58, roleSize: 32, scale: 1 + 0.05 * (act ? 1 : 0), ring: act ? at(t, roleT[i], roleT[i] + 0.3) : 0 });
      }
    }
    if (t > s6 - 0.3) {
      X.fillStyle = `rgba(3,5,10,${(0.5 + 0.42 * at(t, w('s6', 6) - 0.2, w('s6', 6) + 0.2)) * at(t, s6 - 0.2, s6 + 0.3)})`; X.fillRect(0, 0, 1080, 1920);
      Q.rise(ctx, X, t, ['وكل', 'واحد', 'فيهم'], [w('s6', 0), w('s6', 1), w('s6', 2)], 540, 390, { size: 90, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['عنده', 'سبب'], [w('s6', 3), w('s6', 4)], 540, 560, { size: 140, accent: [1] });
      Q.rise(ctx, X, t, ['يقتله'], [w('s6', 6)], 540, 1080, { size: 200, color: '#e8483c' });
    }
  } });
