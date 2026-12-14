import * as Q from './lib.js';
MOTION.scene({ id: 'hints',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l20', i), s = ctx.scene.start;
    Q.bg(ctx, X, '#0b0e14');
    Q.rise(ctx, X, t, ['كروت', 'التلميحات'], [w(0), w(1)], 540, 420, { size: 130, accent: [1] });
    for (let i = 0; i < 6; i++) {
      const k = at(t, s + 0.05 * i, s + 0.45 + 0.05 * i, 'expoOut'), fl = at(t, w(2) + i * 0.32, w(2) + i * 0.32 + 0.3, 'cubicInOut');
      const col = i % 3, row = Math.floor(i / 3), cx = 820 - col * 280, cy = 760 + row * 380 + 80 * (1 - k);
      X.save(); X.globalAlpha = k; X.translate(cx, cy); X.rotate((i % 2 ? 2 : -2) * Math.PI / 180);
      const sx = Math.abs(Math.cos(Math.PI * fl)); X.scale(Math.max(0.02, sx), 1);
      const back = fl > 0.5;
      X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 30; X.shadowOffsetY = 14;
      X.fillStyle = back ? '#f7f4ec' : P.navy; X.fillRect(-115, -160, 230, 320); X.shadowColor = 'transparent';
      if (!back) { X.strokeStyle = P.acc; X.lineWidth = 3; X.strokeRect(-102, -147, 204, 294);
        ctx.text(X, 'تلميح', 0, -30, { family: 'body', weight: 700, size: 40, color: '#fff' });
        ctx.text(X, String(i + 1), 0, 100, { family: 'num', weight: 900, size: 130, color: P.acc, dir: 'ltr' }); }
      else { X.fillStyle = '#c9c3b4'; for (let j = 0; j < 5; j++) X.fillRect(-85, -100 + j * 44, j % 2 ? 120 : 170, 12);
        ctx.text(X, String(i + 1), 0, 130, { family: 'num', weight: 900, size: 50, color: P.clay, dir: 'ltr' }); }
      X.restore();
    }
    Q.rise(ctx, X, t, ['نفتحها', 'بالترتيب'], [w(2), w(3)], 540, 1600 - 130, { size: 88, family: 'body', weight: 700, accent: [1] });
  } });
