import * as Q from './lib.js';
MOTION.scene({ id: 'party',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, w = (l, i) => Q.ws(ctx, l, i), s = ctx.scene.start, l4 = w('l4', 0), l5 = w('l5', 0), l6 = w('l6', 0);
    Q.bg(ctx, X, '#000');
    // the house full of guests: the rooftop lights, warm
    const dark = at(t, l6 - 0.1, w('l6', 3) + 0.2, 'sineInOut');
    ctx.FX.kenBurns(ctx, t, { s, dur: 12, from: [540, 900, 1.25], to: [540, 980, 1.08], draw: Y => Q.cover(ctx, Y, 'roof', 0, 0, 1080, 1920, { fx: 0.5, fy: 0.2, filter: `brightness(${0.55 - 0.35 * dark}) saturate(${1 - 0.8 * dark})` }) });
    X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(0, 0, 1080, 1920);
    const a1 = 1 - at(t, l4 - 0.3, l4, 'sineIn');
    if (a1 > 0) { X.save(); X.globalAlpha = a1;
      Q.rise(ctx, X, t, ['بيت', 'مليان'], [w('l3', 0), w('l3', 1)], 540, 860, { size: 130 });
      Q.rise(ctx, X, t, ['ضيوف'], [w('l3', 2)], 540, 1060, { size: 170, accent: [0] }); X.restore(); }
    // the fiancé
    const fk = at(t, l4 - 0.1, l4 + 0.6, 'expoOut') * (1 - at(t, l6 - 0.3, l6, 'sineIn'));
    if (fk > 0.01) {
      Q.print(ctx, X, 'faisal', 540, 820 + 160 * (1 - fk), 700, 640, { rot: -2.5, alpha: fk, zoom: 1.3 + 0.02 * (t - l4), fx: 0.5, fy: 0.3, cap: 'العريس', tag: 'CASE 362' });
      X.save(); X.globalAlpha = fk;
      Q.rise(ctx, X, t, ['والليلة', 'ليلة'], [w('l4', 0), w('l4', 1)], 540, 1330, { size: 80, family: 'body', weight: 700, color: P.mut });
      Q.rise(ctx, X, t, ['خطوبة'], [w('l4', 2)], 540, 1490, { size: 150, accent: [0] });
      if (t > l5 - 0.1) Q.rise(ctx, X, t, ['والكل', 'فرحان'], [w('l5', 0), w('l5', 1)], 540, 1650, { size: 84, family: 'body', weight: 700 });
      X.restore();
    }
    if (t > l6 - 0.1) {
      Q.rise(ctx, X, t, ['إلا', 'إن', 'الفرحة'], [w('l6', 0), w('l6', 1), w('l6', 2)], 540, 860, { size: 110 });
      Q.rise(ctx, X, t, ['ما', 'كملت'], [w('l6', 3), w('l6', 4)], 540, 1070, { size: 170, color: '#e8483c' });
    }
  } });
