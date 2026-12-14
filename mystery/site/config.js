// «قيد التحقيق» store settings. Every page reads these.
window.QT = {
  // Supabase project shared with «منو يفوز؟» (the publishable key is meant to be public; never put the secret key here).
  SB_URL: 'https://mxocmwkxnihenqmfhjcc.supabase.co',
  SB_KEY: 'sb_publishable_NgFczrw5qNiMZN_VDpdeQg_0wcG4wxD',
  WHATSAPP: '96555803175',
};
// Call a Supabase function (RPC). Resolves with the JSON result; rejects with Error(message from the database).
window.QT.rpc = function (fn, body, token) {
  var h = { apikey: QT.SB_KEY, 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  return fetch(QT.SB_URL + '/rest/v1/rpc/' + fn, { method: 'POST', headers: h, body: JSON.stringify(body || {}) })
    .then(function (r) { return r.json().catch(function () { return null; }).then(function (j) {
      if (!r.ok) { var e = new Error((j && j.message) || 'error'); e.server = true; throw e; } return j; }); });
};
window.QT.wa = function (text) { return 'https://wa.me/' + QT.WHATSAPP + '?text=' + encodeURIComponent(text); };
