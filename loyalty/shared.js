// Shared by the cashier (index.html) and the customer card (card.html). Data lives in Supabase (see supabase/ and config.js).
window.Dhibco = (() => {
  // Wallet passes: set window.DHIBCO_API to the deployed functions URL, e.g. 'https://xxxx.supabase.co/functions/v1'.
  const API = window.DHIBCO_API || '';
  const C = window.DHIBCO_SUPABASE;
  const sb = C && window.supabase ? window.supabase.createClient(C.url, C.key) : null;
  const fmtPh = (d) => '+252 ' + d.slice(0, 2) + ' ' + d.slice(2, 5) + ' ' + d.slice(5);
  // Somali mobile number without +252: 9 digits, no leading 0.
  const normPhone = (v) => { let d = String(v).replace(/\D/g, ''); if (d.startsWith('252')) d = d.slice(3); if (d.startsWith('0')) d = d.slice(1); return d };
  const validPhone = (d) => /^[1-9]\d{8}$/.test(d);
  const sorted = (rw) => [...rw].sort((a, b) => a.cost - b.cost);
  const nextReward = (rw, p) => sorted(rw).find((r) => r.cost > p) || null;
  const pageUrl = (page, hash) => { const u = new URL(page, location.href); u.search = ''; u.hash = hash; return u.href };
  const cardUrl = (code) => pageUrl('card.html', code);
  const visitUrl = (code) => pageUrl('card.html', 'v-' + code);
  // Short SMS that reads well on a basic phone with no internet: plain ASCII stays one 160-character message.
  const smsText = (biz, c, rw) => {
    const r = nextReward(rw, c.balance), goal = r ? r.cost : (sorted(rw).pop() || { cost: 10 }).cost;
    const n = Math.min(goal, 10), on = Math.round(Math.min(c.balance, goal) / goal * n);
    const bar = '[' + '#'.repeat(on) + '-'.repeat(n - on) + ']';
    const tail = r ? `${r.cost - c.balance} kale: ${r.name}` : 'Abaalmarin ayaad heli kartaa!';
    return `${biz}: ${bar} ${c.balance}/${goal}. ${tail}. Kaarka: ${cardUrl(c.card_code)}`;
  };
  // Which wallet this phone uses. Samsung phones say "SM-" or "Samsung" in their browser name.
  const device = () => { const u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'apple';
    if (/SM-|Samsung/i.test(u)) return 'samsung'; if (/Android/.test(u)) return 'google'; return 'desktop' };
  // QR as SVG with round dots (needs qrcode.js on the page).
  const qrSvg = (text, fg = '#fff') => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let p = '';
    const fin = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x) && !fin(x, y)) p += `<rect x="${x + .1}" y="${y + .1}" width=".8" height=".8" rx=".4"/>`;
    const eye = (x, y) => `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" rx="1.6" fill="none" stroke="${fg}" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".8"/>`;
    return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" fill="${fg}" role="img" aria-label="QR">${p}${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</svg>` };
  return { API, sb, fmtPh, normPhone, validPhone, sorted, nextReward, cardUrl, visitUrl, smsText, device, qrSvg };
})();
