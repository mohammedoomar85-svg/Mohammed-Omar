import * as Q from './lib.js';
const EV = ['هاتف الضحية', 'كوب الكرك', 'نعال الضحية', 'المنشفة'];
MOTION.scene({ id: 'env2',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l18', i), s = ctx.scene.start;
    Q.bg(ctx, X, '#0b0e14');
    const open = at(t, w(13) + 0.5, w(13) + 1.6, 'cubicInOut');
    const ek = at(t, s - 0.2, s + 0.4, 'expoOut');
    Q.envelope(ctx, X, 540, 520, 520, 360, 2, { alpha: ek, seal: at(t, s, s + 0.4, 'backOut') * (1 - open), open, rot: 2 });
    Q.rise(ctx, X, t, ['ما', 'ينفتح', 'إلا', 'لما'], [w(2), w(3), w(4), w(5)], 540, 870, { size: 66, family: 'body', weight: 700, color: P.mut });
    Q.rise(ctx, X, t, ['كلنا', 'نتفق'], [w(6), w(7)], 540, 1010, { size: 120, accent: [1] });
    // the four choices — just options, none picked
    EV.forEach((e, i) => {
      const st = w(9) - 0.1 + i * 0.1, k = at(t, st, st + 0.4, 'expoOut'); if (k < 0.01) return;
      const cx = i % 2 ? 300 : 780, cy = 1150 + Math.floor(i / 2) * 130;
      X.save(); X.globalAlpha = k; X.translate(cx, cy + 30 * (1 - k));
      X.fillStyle = 'rgba(255,255,255,.07)'; X.strokeStyle = 'rgba(242,194,0,.5)'; X.lineWidth = 3; X.beginPath(); X.roundRect(-210, -50, 420, 100, 16); X.fill(); X.stroke();
      ctx.text(X, e, 0, 16, { family: 'body', weight: 700, size: 44, color: P.ink });
      X.restore();
    });
    ctx.text(X, 'دليل واحد بس', 540, 1310 + 130, { family: 'display', weight: 900, size: 64, color: P.acc, alpha: at(t, w(10) - 0.1, w(10) + 0.3) });
    // → the lab
    const lk = at(t, w(13) - 0.1, w(13) + 0.4, 'expoOut');
    if (lk > 0.01) { Q.chip(ctx, X, '← للمختبر', 540, 760, lk, { size: 52, bg: P.clay, color: '#fff' }); }
  } });
