import * as Q from './lib.js';
MOTION.scene({ id: 'found',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l8 = w('l8', 0), l9 = w('l9', 0), l10 = w('l10', 0);
    Q.bg(ctx, X, '#000');
    // the study: body first, then pan to the empty stand
    if (t > l8 - 0.4) {
      const pk = at(t, l8 - 0.4, l8 + 0.2, 'sineInOut'), pan = at(t, l10 - 0.3, l10 + 0.9, 'cubicInOut');
      X.save(); X.globalAlpha = pk;
      const z = 1.02 + 0.02 * (t - l8) + 0.2 * pan;
      Q.cover(ctx, X, 'study', 0, 0, 1080, 1920, { fx: 0.72 - 0.54 * pan, zoom: z, fy: 0.9 - 0.4 * pan });
      if (pan < 1) { const k = at(t, l8, l8 + 1.6, 'sineInOut'); Q.torch(X, 470 + 60 * ctx.noise1(t * 0.9, 3), 1150 + 350 * k + 30 * ctx.noise1(t * 0.8, 7), 320 + 520 * k, 0.9 * (1 - pan)); }
      const g = X.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 0, 1080, 700);
      X.restore();
    }
    // window insert
    const wk = at(t, l9 - 0.2, l9 + 0.25, 'expoOut') * (1 - at(t, l10 - 0.3, l10, 'sineIn'));
    if (wk > 0.01) {
      X.save(); X.fillStyle = `rgba(0,0,0,${0.6 * wk})`; X.fillRect(0, 0, 1080, 1920); X.restore();
      Q.print(ctx, X, 'window', 540, 1180 + 120 * (1 - wk), 820, 900, { rot: 3, alpha: wk, fx: 0.3, zoom: 1.05 + 0.03 * (t - l9) });
    }
    // 22:40 on black
    const l7 = w('l7', 0), sk = at(t, s - 0.1, s + 0.4) * (1 - at(t, l7 - 0.3, l7, 'sineIn'));
    if (sk > 0) { X.save(); X.globalAlpha = sk;
      Q.rise(ctx, X, t, ['بس', 'الكشف'], [w('l6', 0), w('l6', 1)], 540, 860, { size: 120 });
      Q.rise(ctx, X, t, ['ما', 'صار'], [w('l6', 2), w('l6', 3)], 540, 1060, { size: 150, color: '#e8483c' }); X.restore(); }
    const ck = at(t, l7 - 0.1, l7 + 0.2) * (1 - at(t, l8 - 0.35, l8, 'sineIn'));
    if (ck > 0) { X.save(); X.globalAlpha = ck;
      Q.rise(ctx, X, t, ['وفي', 'الساعة', 'عشر', 'وأربعين', 'دقيقة'], [w('l7', 0), w('l7', 1), w('l7', 2), w('l7', 4), w('l7', 5)], 540, 760, { size: 74, family: 'body', weight: 700, color: P.mut });
      const kk = at(t, w('l7', 2) - 0.1, w('l7', 2) + 0.5, 'expoOut');
      ctx.text(X, w('l7', 4) - 0.05 < t ? '22:40' : '22:', 540, 1080, { family: 'num', weight: 900, size: 260, color: P.ink, dir: 'ltr', alpha: kk });
      X.restore(); }
    // words
    const a7 = at(t, l8, l8 + 0.2) * (1 - at(t, l9 - 0.3, l9, 'sineIn'));
    if (a7 > 0) { X.save(); X.globalAlpha = a7;
      Q.rise(ctx, X, t, ['لقوا', 'ناصر', 'ميت'], [w('l8', 0), w('l8', 1), w('l8', 2)], 540, 330, { size: 120, accent: [2] });
      Q.rise(ctx, X, t, ['في', 'مكتبه'], [w('l8', 3), w('l8', 4)], 540, 470, { size: 80, family: 'body', weight: 700 }); X.restore(); }
    if (wk > 0.01) { X.save(); X.globalAlpha = Math.min(1, wk * 1.3);
      Q.rise(ctx, X, t, ['الدريشة'], [w('l9', 0)], 540, 330, { size: 120 });
      Q.rise(ctx, X, t, ['مفتوحة'], [w('l9', 1)], 540, 480, { size: 96, accent: [0] }); X.restore(); }
    if (t > l10 - 0.1) {
      Q.rise(ctx, X, t, ['والمخطوطة'], [w('l10', 0)], 540, 330, { size: 110 });
      Q.stamp(ctx, X, t, w('l10', 1), 'مختفية', 540, 560, { size: 130, rot: -7 });
    }
  } });
