import * as Q from './lib.js';
const C = [['ghadeer', 'غدير علي'], ['farah', 'فرح مطر'], ['noof', 'نوف محمد'], ['mariam', 'مريم يعقوب'], ['shaima', 'شيماء جليل']];
const POS = [[820, 820], [540, 820], [260, 820], [680, 1250], [400, 1250]];
MOTION.scene({ id: 'five',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l10 = w('l10', 0), l11 = w('l11', 0);
    Q.bg(ctx, X, '#000');
    ctx.FX.kenBurns(ctx, t, { s, dur: 9, from: [540, 960, 1.2], to: [560, 940, 1.08], draw: Y => Q.cover(ctx, Y, 'wall', 0, 0, 1080, 1920, { fx: 0.4, filter: 'saturate(.5) brightness(.55) blur(2px)' }) });
    X.fillStyle = 'rgba(3,5,10,.7)'; X.fillRect(0, 0, 1080, 1920);
    // "everyone says she died in her sleep": the victim's photo
    const lk = at(t, s - 0.1, s + 0.6, 'expoOut') * (1 - at(t, l10 - 0.3, l10, 'sineIn'));
    if (lk > 0.01) {
      Q.print(ctx, X, 'lama', 540, 900 + 140 * (1 - lk), 560, 640, { rot: -2, alpha: lk, zoom: 1.3, fx: 0.5, fy: 0.3, cap: 'لمى خطيب', tag: 'CASE 903' });
      X.save(); X.globalAlpha = lk;
      Q.rise(ctx, X, t, ['والكل', 'يقول'], [w('l9', 0), w('l9', 1)], 540, 300, { size: 100, family: 'body', weight: 700 });
      Q.rise(ctx, X, t, ['ماتت', 'وهي', 'نايمة'], [w('l9', 3), w('l9', 4), w('l9', 5)], 540, 1600, { size: 130, accent: [2] });
      X.restore();
    }
    // the five who were with her
    const dim = at(t, w('l11', 2) - 0.2, w('l11', 2) + 0.3);
    for (let i = 0; i < 5; i++) {
      const st = w('l10', 1) + i * 0.15, k = at(t, st, st + 0.55, 'expoOut'); if (k < 0.01) continue;
      Q.pcard(ctx, X, POS[i][0], POS[i][1] + 140 * (1 - k), 250, 360, C[i][0], C[i][1], '', { alpha: k, rot: [2, -1.5, 1.5, -2, 1][i], nameSize: 38, dim: 0.55 * dim });
    }
    if (t > l10 - 0.2) {
      const a = 1 - at(t, l11 - 0.3, l11, 'sineIn');
      if (a > 0) { X.save(); X.globalAlpha = a;
        Q.rise(ctx, X, t, ['بس', 'الخمسة'], [w('l10', 0), w('l10', 1)], 540, 330, { size: 130, accent: [1] });
        Q.rise(ctx, X, t, ['اللي', 'معاها'], [w('l10', 2), w('l10', 3)], 540, 480, { size: 90, family: 'body', weight: 700 }); X.restore(); }
    }
    if (t > l11 - 0.2) {
      Q.rise(ctx, X, t, ['ما', 'قالوا'], [w('l11', 0), w('l11', 1)], 540, 360, { size: 130 });
      Q.rise(ctx, X, t, ['الحقيقة'], [w('l11', 2)], 540, 1620, { size: 170, color: '#e8483c' });
      Q.rise(ctx, X, t, ['الكاملة'], [w('l11', 3)], 540, 1765, { size: 90, family: 'body', weight: 700 });
    }
  } });
