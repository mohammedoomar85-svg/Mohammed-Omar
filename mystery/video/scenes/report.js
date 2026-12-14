import * as Q from './lib.js';
MOTION.scene({ id: 'report',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i);
    const l6 = w('l6', 0), l7 = w('l7', 0);
    Q.bg(ctx, X, '#0b0e14');
    // ── the police report with the stamp
    const po = at(t, l6 - 0.2, l6 + 0.35, 'expoIn');
    if (po < 1) {
      const hit = w('l5', 5);
      ctx.FX.shake(ctx, t, { s: hit + 0.12, mag: 22, draw: Y => {
        Y.save(); Y.translate(540, 900 - 1300 * po); Y.rotate(-2.5 * Math.PI / 180);
        const pin = at(t, ctx.scene.start - 0.2, ctx.scene.start + 0.4, 'expoOut'); Y.translate(0, 200 * (1 - pin));
        Y.shadowColor = 'rgba(0,0,0,.6)'; Y.shadowBlur = 50; Y.shadowOffsetY = 20; Y.fillStyle = P.paper; Y.fillRect(-390, -540, 780, 1080); Y.shadowColor = 'transparent';
        Y.fillStyle = P.navy; Y.fillRect(-390, -540, 780, 120);
        ctx.text(Y, 'تقرير الشرطة', 0, -462, { family: 'display', weight: 900, size: 56, color: '#fff' });
        ctx.text(Y, 'مخفر الوفرة', 330, -330, { family: 'body', weight: 700, size: 36, color: '#333', align: 'right' });
        ctx.text(Y, '14/11/2025', -330, -330, { family: 'num', weight: 700, size: 34, color: '#333', align: 'left', dir: 'ltr' });
        Y.fillStyle = '#cfc8b8'; for (let i = 0; i < 9; i++) Y.fillRect(-330, -260 + i * 62, i % 3 === 2 ? 420 : 660, 16);
        ctx.text(Y, 'سبب الوفاة:', 330, 380, { family: 'body', weight: 700, size: 44, color: '#222', align: 'right' });
        Y.restore();
        Q.stamp(ctx, Y, t, hit, 'غرق عرضي', 540, 1130 - 1300 * po, { size: 120, rot: -9 });
      } });
      Q.rise(ctx, X, t, ['الشرطة', 'كتبت…'], [w('l5', 0), w('l5', 1)], 540, 260, { size: 84, family: 'body', weight: 700, out: l6 });
    }
    // ── 72 hours countdown
    const ko = at(t, l7 - 0.3, l7 + 0.2, 'sineIn');
    const kin = at(t, l6 - 0.1, l6 + 0.5, 'expoOut') * (1 - ko);
    if (kin > 0.01) {
      X.save(); X.globalAlpha = kin;
      Q.rise(ctx, X, t, ['والملف', 'يتسكّر', 'خلال'], [w('l6', 0), w('l6', 2), w('l6', 3)], 540, 520, { size: 80, family: 'body', weight: 700 });
      const s72 = w('l6', 4), ring = at(t, s72, s72 + 1.8, 'cubicInOut');
      X.lineWidth = 26; X.strokeStyle = 'rgba(255,255,255,.08)'; X.beginPath(); X.arc(540, 930, 270, 0, Math.PI * 2); X.stroke();
      X.strokeStyle = P.clay; X.lineCap = 'round'; X.beginPath(); X.arc(540, 930, 270, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - 0.15 * ring)); X.stroke();
      const kn = at(t, s72 - 0.1, s72 + 0.5, 'expoOut'); if (kn > 0.01) { const v = Math.round(72 * ctx.E.cubicOut(Q.cl((t - s72 + 0.1) / 0.9))); X.save(); X.translate(540, 1010); X.scale(0.8 + 0.2 * kn, 0.8 + 0.2 * kn); ctx.text(X, String(v), 0, 0, { family: 'num', weight: 900, size: 240, color: '#fff', dir: 'ltr', alpha: kn }); X.restore(); }
      ctx.text(X, 'ساعة', 540, 1300, { family: 'display', weight: 900, size: 90, color: P.ink, alpha: at(t, w('l6', 5) - 0.1, w('l6', 5) + 0.3) });
      X.restore();
    }
    // ── unless...
    if (t > l7 - 0.2) {
      Q.rise(ctx, X, t, ['إلا', 'إذا', 'أحد', 'طلّع'], [w('l7', 0), w('l7', 1), w('l7', 2), w('l7', 3)], 540, 820, { size: 110, family: 'display' });
      const hit = w('l7', 4);
      ctx.FX.snapZoom(ctx, t, { s: hit, to: 1.12, focus: [540, 1060], draw: Y => Q.rise(ctx, Y, t, ['شي', 'جديد'], [hit, w('l7', 5)], 540, 1080, { size: 170, accent: [0, 1], maxWidth: 900 }) });
    }
  } });
