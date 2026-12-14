import * as Q from './lib.js';
MOTION.scene({ id: 'report',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 's3', i), s = ctx.scene.start, hit = w(4);
    Q.bg(ctx, X, '#0b0e14');
    ctx.FX.shake(ctx, t, { s: hit + 0.12, mag: 18, draw: Y => {
      Y.save(); Y.translate(540, 1060); Y.scale(0.88, 0.88); Y.rotate(-2.5 * Math.PI / 180);
      const pin = at(t, s - 0.2, s + 0.5, 'expoOut'); Y.translate(0, 260 * (1 - pin));
      Y.shadowColor = 'rgba(0,0,0,.6)'; Y.shadowBlur = 50; Y.shadowOffsetY = 20; Y.fillStyle = P.paper; Y.fillRect(-390, -540, 780, 1080); Y.shadowColor = 'transparent';
      Y.fillStyle = P.navy; Y.fillRect(-390, -540, 780, 120);
      ctx.text(Y, 'تقرير الشرطة', 0, -462, { family: 'display', weight: 900, size: 56, color: '#fff' });
      ctx.text(Y, '14/11/2025', 0, -330, { family: 'num', weight: 700, size: 34, color: '#333', dir: 'ltr' });
      Y.fillStyle = '#cfc8b8'; for (let i = 0; i < 9; i++) Y.fillRect(-330, -260 + i * 62, i % 3 === 2 ? 420 : 660, 16);
      ctx.text(Y, 'سبب الوفاة:', 330, 380, { family: 'body', weight: 700, size: 44, color: '#222', align: 'right' });
      Y.restore();
      Q.stamp(ctx, Y, t, hit, 'غرق عرضي', 540, 1250, { size: 120, rot: -9 });
    } });
    Q.rise(ctx, X, t, ['الشرطة', 'اعتقدت…'], [w(0) + 0.1, w(1)], 540, 250, { size: 84, family: 'body', weight: 700 });
    Q.rise(ctx, X, t, ['مجرد', 'غرق'], [w(3), w(4)], 540, 380, { size: 96, accent: [1] });
  } });
