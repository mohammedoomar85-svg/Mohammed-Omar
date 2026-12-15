import * as Q from './lib.js';
const C = [['mohammed', 'محمد ناصر', 'الابن'], ['haya', 'هيا علي', 'أمينة المكتبة'], ['sami', 'سامي محمد', 'المرمّم'], ['waleed', 'وليد عبدالله', 'دار المزادات'], ['jasim', 'جاسم حمود', 'الشريك القديم']];
const POS = [[790, 840], [540, 840], [290, 840], [665, 1250], [415, 1250]];
const ROLE_W = [0, 1, 3, 5, 8];
MOTION.scene({ id: 'five',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l12 = w('l12', 0), l13 = w('l13', 0), why = w('l13', 5);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s, dur: 16, from: [540, 960, 1.2], to: [560, 940, 1.08], draw: Y => Q.cover(ctx, Y, 'study', 0, 0, 1080, 1920, { fx: 0.4, filter: 'saturate(.6) brightness(.7) blur(2px)' }) });
    X.fillStyle = 'rgba(3,5,10,.72)'; X.fillRect(0, 0, 1080, 1920);
    // heading
    const h1 = 1 - at(t, l13 - 0.3, l13, 'sineIn');
    if (h1 > 0) { X.save(); X.globalAlpha = h1;
      Q.rise(ctx, X, t, ['الخمسة'], [w('l11', 0)], 540, 330, { size: 120, accent: [0] });
      Q.rise(ctx, X, t, ['كانوا', 'في', 'البيت', 'ذيك', 'الليلة'], [w('l11', 1), w('l11', 2), w('l11', 3), w('l11', 4), w('l11', 5)], 540, 470, { size: 70, family: 'body', weight: 700, color: P.mut });
      X.restore(); }
    // cards
    const roleT = ROLE_W.map(i => w('l12', i)), dim = at(t, why - 0.2, why + 0.3);
    for (let i = 0; i < 5; i++) {
      const st = w('l11', 1) + i * 0.14, k = at(t, st, st + 0.55, 'expoOut'); if (k < 0.01) continue;
      const rk = at(t, roleT[i] - 0.1, roleT[i] + 0.3, 'expoOut'), act = t >= roleT[i] - 0.1 && (i === 4 || t < roleT[i + 1] - 0.1) && t < l13;
      Q.pcard(ctx, X, POS[i][0], POS[i][1] + 140 * (1 - k), 240, 345, C[i][0], C[i][1], C[i][2], { alpha: k, rot: [2, -1.5, 1.5, -2, 2.5][i], roleA: rk, scale: 1 + (act ? 0.06 : 0), ring: act ? at(t, roleT[i], roleT[i] + 0.3) : 0, dim: 0.65 * dim });
    }
    // liars
    if (t > l13 - 0.2) {
      const a = 1 - at(t, why - 0.3, why, 'sineIn');
      if (a > 0) { X.save(); X.globalAlpha = a;
        Q.rise(ctx, X, t, ['كل', 'واحد', 'فيهم', 'عنده'], [w('l13', 0), w('l13', 1), w('l13', 2), w('l13', 3)], 540, 320, { size: 84, family: 'body', weight: 700 });
        Q.rise(ctx, X, t, ['سر'], [w('l13', 4)], 540, 510, { size: 170, color: P.acc }); X.restore(); }
      if (t > why - 0.2) {
        X.fillStyle = `rgba(3,5,10,${(0.45 + 0.45 * at(t, w('l13', 10) - 0.2, w('l13', 10) + 0.2)) * at(t, why - 0.2, why + 0.3)})`; X.fillRect(0, 0, 1080, 1920);
        Q.rise(ctx, X, t, ['وكل', 'واحد', 'فيهم', 'عنده'], [w('l13', 5), w('l13', 6), w('l13', 7), w('l13', 8)], 540, 330, { size: 84, family: 'body', weight: 700 });
        Q.rise(ctx, X, t, ['سبب'], [w('l13', 9)], 540, 500, { size: 150, accent: [0] });
        Q.rise(ctx, X, t, ['إنه', 'يقتله'], [w('l13', 10), w('l13', 11)], 540, 1080, { size: 190, color: '#e8483c', accent: [] });
      }
    }
  } });
