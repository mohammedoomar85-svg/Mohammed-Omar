// Shared by the cashier (index.html) and the customer card (card.html).
// Demo mode keeps everything in this browser's localStorage. In production these come from Supabase (see supabase/).
window.Dhibco = (() => {
  const KEY = 'dhibco.v1';
  // Production: set to your deployed Supabase functions URL, e.g. 'https://xxxx.supabase.co/functions/v1'.
  const API = window.DHIBCO_API || '';
  const fresh = () => ({ cfg: { name: 'Kafee Xamar', type: 'cafe', mode: 'stamps', perDollar: 1, welcome: 0, pin: '1234', rewards: [{ n: 'Shaah/Kafee bilaash', c: 10 }] }, cust: {}, tx: [] });
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null } catch (e) { return null } };
  const store = (db) => { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch (e) {} };
  // Card code printed under the barcode. Demo: derived from the phone. Production: a random token per customer (customers.card_code).
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const cardCode = (phone) => { let h = 2166136261; for (const ch of 'dhibco:' + phone) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
    let s = ''; for (let i = 0; i < 8; i++) { s += ABC[h % 32]; h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0 } return s };
  const byCode = (db, code) => Object.keys(db.cust).find((p) => cardCode(p) === String(code).toUpperCase()) || null;
  const fmtPh = (d) => '+252 ' + d.slice(0, 2) + ' ' + d.slice(2, 5) + ' ' + d.slice(5);
  const sorted = (db) => [...db.cfg.rewards].sort((a, b) => a.c - b.c);
  const nextReward = (db, p) => sorted(db).find((r) => r.c > p) || null;
  const cardUrl = (phone) => { const u = new URL('card.html', location.href); u.hash = cardCode(phone); return u.href };
  // Short SMS that reads well on a basic phone with no internet: plain ASCII stays one 160-character message.
  const smsText = (db, phone) => {
    const c = db.cust[phone], r = nextReward(db, c.pts), goal = r ? r.c : (sorted(db).pop() || { c: 10 }).c;
    const n = Math.min(goal, 10), on = Math.round(Math.min(c.pts, goal) / goal * n);
    const bar = '[' + '#'.repeat(on) + '-'.repeat(n - on) + ']';
    const tail = r ? `${r.c - c.pts} kale: ${r.n}` : 'Abaalmarin ayaad heli kartaa!';
    return `${db.cfg.name}: ${bar} ${c.pts}/${goal}. ${tail}. Kaarka: ${cardUrl(phone)}`;
  };
  function seed() {
    const db = fresh();
    const names = ['Xamdi Cali', 'Faadumo Maxamed', 'Cabdi Nuur', 'Hodan Yuusuf', 'Axmed Warsame', 'Sahra Ismaaciil', 'Mukhtaar Xasan', 'Ifraax Cumar', 'Bashiir Aadan', 'Nasra Faarax', 'Yaasiin Jaamac', 'Ubax Cabdullaahi'];
    db.cfg.rewards = [{ n: 'Shaah/Kafee bilaash', c: 10 }, { n: 'Keeg bilaash', c: 15 }];
    names.forEach((n, i) => {
      const ph = String([61, 61, 61, 77, 68, 61, 90, 77, 61, 65, 61, 77][i]) + String(1000000 + ((i + 3) * 7919 * 131) % 9000000).slice(0, 7);
      db.cust[ph] = { name: n, pts: 0, visits: 0, joined: Date.now() - 60 * 864e5, last: 0 };
      const v = [7, 9, 3, 11, 2, 6, 12, 1, 4, 8, 5, 7][i], gap = i % 5 === 2 ? 45 : 0;
      for (let j = 0; j < v; j++) { const ts = Date.now() - gap * 864e5 - ((v - j) * (40 / v)) * 864e5 + i * 3600e3; db.cust[ph].pts++; db.cust[ph].visits++; db.cust[ph].last = ts;
        db.tx.push({ id: ts + i, ph, k: 'visit', p: 1, ts, amt: +(1.5 + ((i * j) % 5) * 0.75).toFixed(2) }) }
      if (i > 0 && db.cust[ph].pts >= 10) { db.cust[ph].pts -= 10; db.tx.push({ id: Date.now() + i, ph, k: 'reward', p: -10, r: 'Shaah/Kafee bilaash', ts: db.cust[ph].last }) }
    });
    db.tx.sort((a, b) => a.ts - b.ts); store(db); return db;
  }
  // Which wallet this phone uses. Samsung phones say "SM-" or "Samsung" in their browser name.
  const device = () => { const u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'apple';
    if (/SM-|Samsung/i.test(u)) return 'samsung'; if (/Android/.test(u)) return 'google'; return 'desktop' };
  // Self-scan: the cashier screen shows a one-time QR; the customer scans it with the phone camera and gets the stamp.
  // Demo keeps codes in this browser; production uses new_visit_code() / claim_visit() in the database.
  const VALID_MS = 3 * 60e3, GAP_MS = 2 * 3600e3;
  const newVisit = (db, amt) => { db.visits = (db.visits || []).filter((v) => v.exp > Date.now());
    let tok = ''; const r = crypto.getRandomValues(new Uint8Array(10)); for (const x of r) tok += ABC[x % 32];
    db.visits.push({ tok, amt: amt > 0 ? amt : null, exp: Date.now() + VALID_MS }); store(db); return tok };
  const visitUrl = (tok) => { const u = new URL('card.html', location.href); u.hash = 'v-' + tok; return u.href };
  // Returns { ok, phone, pts } or { err: 'expired' | 'used' | 'soon' | 'amount' }.
  function claim(db, tok, phone, name) {
    const v = (db.visits || []).find((x) => x.tok === tok);
    if (!v || v.exp < Date.now()) return { err: 'expired' }; if (v.used) return { err: 'used' };
    if (db.cfg.mode === 'points' && !v.amt) return { err: 'amount' };
    let c = db.cust[phone];
    if (!c) { c = db.cust[phone] = { name: (name || '').slice(0, 40), pts: 0, visits: 0, joined: Date.now(), last: 0 };
      if (+db.cfg.welcome > 0) { c.pts += +db.cfg.welcome; db.tx.push({ id: Date.now(), ph: phone, k: 'welcome', p: +db.cfg.welcome, ts: Date.now() }) } }
    if (db.cfg.mode === 'stamps' && c.last && Date.now() - c.last < GAP_MS && db.tx.some((x) => x.ph === phone && x.k === 'visit' && Date.now() - x.ts < GAP_MS)) return { err: 'soon' };
    const pts = db.cfg.mode === 'stamps' ? 1 : Math.floor(v.amt * db.cfg.perDollar);
    c.pts += pts; c.visits++; c.last = Date.now(); v.used = phone;
    db.tx.push({ id: Date.now() + 1, ph: phone, k: db.cfg.mode === 'stamps' ? 'visit' : 'purchase', p: pts, ts: Date.now(), self: 1, ...(v.amt ? { amt: v.amt } : {}) });
    store(db); return { ok: true, phone, pts };
  }
  // QR as SVG with round dots (needs qrcode.js on the page).
  const qrSvg = (text, fg = '#fff') => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let p = '';
    const fin = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x) && !fin(x, y)) p += `<rect x="${x + .1}" y="${y + .1}" width=".8" height=".8" rx=".4"/>`;
    const eye = (x, y) => `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" rx="1.6" fill="none" stroke="${fg}" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".8"/>`;
    return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" fill="${fg}" role="img" aria-label="QR">${p}${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}</svg>` };
  return { newVisit, visitUrl, claim, qrSvg, VALID_MS, KEY, API, fresh, load, store, seed, cardCode, byCode, fmtPh, sorted, nextReward, cardUrl, smsText, device };
})();
