import * as Q from './lib.js';
const C = [['نوال', 'الزوجة', 'l10'], ['خالد', 'الأخو', 'l11'], ['ريم', 'المديرة المالية', 'l12'], ['طلال', 'المنافس بالسوق', 'l13']];
const POS = [[780, 560], [300, 560], [780, 1150], [300, 1150]];
MOTION.scene({ id: 'suspects',
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    Q.bg(ctx, X, '#1a1712');
    // cork-ish board
    X.fillStyle = '#2a241b'; X.fillRect(40, 190, 1000, 1330);
    for (let i = 0; i < 260; i++) { const r = ctx.hash01(i, 1), q = ctx.hash01(i, 2); X.fillStyle = `rgba(0,0,0,${0.15 + 0.2 * ctx.hash01(i, 3)})`; X.fillRect(50 + r * 980, 200 + q * 1310, 3, 3); }
    const starts = C.map(c => Q.ws(ctx, c[2], 0));
    let cur = -1; starts.forEach((st, i) => { if (t >= st - 0.1) cur = i; });
    // red strings between revealed cards
    X.strokeStyle = P.clay; X.lineWidth = 4;
    for (let i = 1; i <= cur; i++) { const a = POS[i - 1], b = POS[i], k = at(t, starts[i] - 0.1, starts[i] + 0.4, 'cubicOut');
      if (k > 0) { X.beginPath(); X.moveTo(a[0], a[1] - 230); X.lineTo(a[0] + (b[0] - a[0]) * k, a[1] - 230 + (b[1] - a[1]) * k); X.stroke(); } }
    C.forEach(([n, role], i) => {
      const k = at(t, starts[i] - 0.15, starts[i] + 0.35, 'expoOut');
      if (k < 0.01) return;
      const act = i === cur ? 1 : 0, sc = (0.92 + 0.08 * k) * (1 + 0.06 * act * at(t, starts[i], starts[i] + 0.3, 'expoOut'));
      Q.suspect(ctx, X, POS[i][0], POS[i][1] + 60 * (1 - k), 400, 540, n, role, { alpha: k * (act ? 1 : 0.55 + 0.45 * (cur < 0 ? 1 : 0)), rot: [2, -2, -1.5, 2.5][i], scale: sc, nameSize: 74, roleSize: 38, ring: act ? at(t, starts[i] + 0.15, starts[i] + 0.45) : 0 });
      // pin
      X.fillStyle = P.clay; X.beginPath(); X.arc(POS[i][0], POS[i][1] - 230 + 60 * (1 - k), 13, 0, Math.PI * 2); X.fill();
    });
  } });
