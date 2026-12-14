import * as Q from './lib.js';
MOTION.scene({ id: 'police',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (i) => Q.ws(ctx, 'l10', i), s = ctx.scene.start, hit = w(4);
    Q.bg(ctx, X, '#0b0e14');
    ctx.FX.shake(ctx, t, { s: hit + 0.12, mag: 16, draw: Y => {
      Y.save(); Y.translate(540, 1100); Y.scale(0.88, 0.88); Y.rotate(-2.5 * Math.PI / 180);
      const pin = at(t, s - 0.2, s + 0.5, 'expoOut'); Y.translate(0, 260 * (1 - pin));
      Y.shadowColor = 'rgba(0,0,0,.6)'; Y.shadowBlur = 50; Y.shadowOffsetY = 20; Y.fillStyle = P.paper; Y.fillRect(-390, -540, 780, 1080); Y.shadowColor = 'transparent';
      Y.fillStyle = P.navy; Y.fillRect(-390, -540, 780, 120);
      ctx.text(Y, 'تقرير الشرطة', 0, -462, { family: 'display', weight: 900, size: 56, color: '#fff' });
      Y.fillStyle = '#cfc8b8'; for (let i = 0; i < 9; i++) Y.fillRect(-330, -340 + i * 62, i % 3 === 2 ? 420 : 660, 16);
      Y.restore();
      Q.stamp(ctx, Y, t, hit, 'حرامي؟', 540, 1340, { size: 130, rot: -9 });
    } });
    Q.rise(ctx, X, t, ['والشرطة', 'تقول…'], [w(0), w(1)], 540, 250, { size: 84, family: 'body', weight: 700 });
    Q.rise(ctx, X, t, ['حرامي', 'دخل', 'البيت'], [w(4), w(5), w(6)], 540, 390, { size: 96, accent: [0] });
    Q.rise(ctx, X, t, ['وقتله'], [w(7)], 540, 1820, { size: 110, color: '#e8483c' });
  } });
