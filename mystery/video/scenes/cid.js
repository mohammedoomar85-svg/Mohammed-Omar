import * as Q from './lib.js';
const QS = ['منو؟', 'شلون؟', 'ليش؟'];
MOTION.scene({ id: 'cid',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l15 = w('l15', 0);
    Q.bg(ctx, X, '#0b0e14');
    // the file folder slides in, then lifts to the top
    const fin = at(t, w('l14', 0) - 0.3, w('l14', 0) + 0.4, 'expoOut'), up = at(t, l15 - 0.5, l15 + 0.1, 'expoInOut');
    const fy = 860 - 560 * up + 500 * (1 - fin), fs = 1 - 0.45 * up;
    X.save(); X.translate(540, fy); X.scale(fs, fs); X.rotate(-1.5 * Math.PI / 180);
    X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 60; X.shadowOffsetY = 26;
    X.fillStyle = '#d8b878'; X.beginPath(); X.roundRect(-420, -330, 300, 80, 16); X.fill();
    X.fillStyle = '#e2c486'; X.fillRect(-420, -280, 840, 560); X.shadowColor = 'transparent';
    X.fillStyle = P.navy; X.fillRect(-420, -280, 840, 110);
    ctx.text(X, 'المباحث الجنائية', 0, -207, { family: 'display', weight: 900, size: 60, color: '#fff' });
    ctx.text(X, 'القضية 107 · «ليلة الخيران»', 0, -60, { family: 'body', weight: 700, size: 52, color: '#3a2c14' });
    ctx.text(X, 'CID-107', 0, 30, { family: 'num', weight: 800, size: 40, color: '#6b5428', dir: 'ltr' });
    X.restore();
    if (up < 0.5) Q.stamp(ctx, X, t, w('l14', 2), 'سرّي', 540 + 230 * fs, fy + 170 * fs, { size: 90, rot: -12, alpha: 1 - 2 * up });
    if (up < 1) { X.save(); X.globalAlpha = 1 - up;
      Q.rise(ctx, X, t, ['سلّمتنا', 'الملف'], [w('l14', 2), w('l14', 3)], 540, 1320, { size: 96, family: 'body', weight: 700 });
      Q.chip(ctx, X, 'وعندنا 3 أسئلة', 540, 1460, at(t, w('l14', 4) - 0.1, w('l14', 4) + 0.4, 'expoOut'), { size: 50 }); X.restore(); }
    // three questions
    [0, 2, 4].forEach((wi, i) => {
      const st = w('l15', wi), k = at(t, st - 0.1, st + 0.3, 'expoOut'); if (k < 0.01) return;
      const y = 780 + i * 250;
      X.save(); X.translate(540, y); X.scale(1.4 - 0.4 * k, 1.4 - 0.4 * k); X.globalAlpha = Math.min(1, k * 1.6);
      X.fillStyle = i === 0 ? P.clay : 'rgba(255,255,255,.06)'; X.beginPath(); X.roundRect(-380, -100, 760, 200, 20); X.fill();
      ctx.text(X, String(i + 1), 300, 40, { family: 'num', weight: 900, size: 110, color: i === 0 ? '#fff' : P.acc, dir: 'ltr' });
      ctx.text(X, QS[i], -40, 48, { family: 'display', weight: 900, size: 150, color: '#fff' });
      X.restore();
    });
  } });
