import * as Q from './lib.js';
MOTION.scene({ id: 'end',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l21', i), s = ctx.scene.start;
    Q.bg(ctx, X, '#050608');
    const go = w(1), up = at(t, w(2) - 0.2, w(2) + 0.5, 'expoInOut');
    // stopwatch starts on «المؤقت»
    const el = Math.max(0, t - go), mm = Math.floor(el / 60), ss = Math.floor(el % 60), cs = Math.floor((el * 100) % 100);
    const ty = 860 - 520 * up, sc = 1 - 0.55 * up;
    X.save(); X.translate(540, ty); X.scale(sc, sc);
    X.lineWidth = 18; X.strokeStyle = 'rgba(255,255,255,.08)'; X.beginPath(); X.arc(0, 0, 330, 0, Math.PI * 2); X.stroke();
    X.strokeStyle = P.acc; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 330, -Math.PI / 2, -Math.PI / 2 + (el % 60) / 60 * Math.PI * 2 + 0.001); X.stroke();
    const p = (n) => String(n).padStart(2, '0');
    ctx.text(X, `${p(mm)}:${p(ss)}`, 0, 50, { family: 'num', weight: 900, size: 190, color: '#fff', dir: 'ltr' });
    ctx.text(X, p(cs), 0, 150, { family: 'num', weight: 700, size: 60, color: P.mut, dir: 'ltr' });
    X.restore();
    Q.rise(ctx, X, t, ['شغّلوا', 'المؤقت'], [w(0), w(1)], 540, 340, { size: 110, out: w(2) - 0.1 });
    // title card
    const k = at(t, w(2) - 0.1, w(2) + 0.6, 'expoOut');
    if (k > 0.01) {
      X.save(); X.globalAlpha = k; X.translate(0, 60 * (1 - k));
      Q.tape(ctx, X, 760, -5, at(t, w(2), w(2) + 0.6, 'expoOut'), { h: 70, text: 'قيد التحقيق — القضية 107' });
      ctx.text(X, 'وابدوا', 540, 980, { family: 'display', weight: 900, size: 170, color: P.acc });
      ctx.text(X, 'قيد التحقيق', 540, 1180, { family: 'display', weight: 900, size: 110, color: '#fff' });
      ctx.text(X, 'القضية 107 · «ليلة الخيران»', 540, 1270, { family: 'body', weight: 700, size: 50, color: P.mut });
      X.restore();
    }
    Q.chip(ctx, X, 'ويعطيكم العافية', 540, 1430, at(t, w(3) - 0.1, w(3) + 0.4, 'expoOut'), { size: 54 });
  } });
