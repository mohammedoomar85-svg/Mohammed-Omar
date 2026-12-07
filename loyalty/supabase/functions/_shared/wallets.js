// "Save to Google Wallet" and "Add to Samsung Wallet" links. jose is passed in (npm:jose in Deno, 'jose' in Node).
// card = { code, name, balance, business: { id, name, mode }, rewards: [{ name, cost }] }

const goalOf = (card) => { const rs = [...card.rewards].sort((a, b) => a.cost - b.cost);
  const next = rs.find((r) => r.cost > card.balance); return { next, goal: next ? next.cost : (rs[rs.length - 1] || { cost: 10 }).cost } };

// ── Google Wallet ── needs: issuer id (Google Pay & Wallet Console) and a service account JSON key with Wallet access.
export function googleObject(card, cfg) {
  const { next, goal } = goalOf(card);
  return {
    id: `${cfg.issuerId}.${card.code}`,
    classId: `${cfg.issuerId}.biz_${String(card.business.id).replace(/-/g, '')}`,
    state: 'ACTIVE',
    accountId: card.code,
    accountName: card.name || card.code,
    loyaltyPoints: { label: card.business.mode === 'stamps' ? 'Shaambad' : 'Dhibco', balance: { string: `${card.balance}/${goal}` } },
    secondaryLoyaltyPoints: next ? { label: 'Xigta', balance: { string: `${next.cost - card.balance} → ${next.name}` } } : undefined,
    barcode: { type: 'QR_CODE', value: 'DHIBCO:' + card.code, alternateText: card.code },
    hexBackgroundColor: '#0b1f17',
  };
}
export function googleClass(card, cfg) {
  return {
    id: `${cfg.issuerId}.biz_${String(card.business.id).replace(/-/g, '')}`,
    issuerName: card.business.name,
    programName: card.business.name,
    programLogo: { sourceUri: { uri: cfg.logoUrl } },   // must be a public https PNG
    hexBackgroundColor: '#0b1f17',
    reviewStatus: 'UNDER_REVIEW',
  };
}
export async function googleSaveUrl(card, cfg, jose) {
  const key = await jose.importPKCS8(cfg.serviceAccount.private_key, 'RS256');
  const jwt = await new jose.SignJWT({ typ: 'savetowallet', origins: cfg.origins || [], payload: { loyaltyClasses: [googleClass(card, cfg)], loyaltyObjects: [googleObject(card, cfg)] } })
    .setProtectedHeader({ alg: 'RS256' }).setIssuer(cfg.serviceAccount.client_email).setAudience('google').setIssuedAt().sign(key);
  return 'https://pay.google.com/gp/v/save/' + jwt;
}
// After a visit: update the saved Google card in place (no link needed).
export async function googleUpdate(card, cfg, jose) {
  const key = await jose.importPKCS8(cfg.serviceAccount.private_key, 'RS256');
  const assertion = await new jose.SignJWT({ scope: 'https://www.googleapis.com/auth/wallet_object.issuer' }).setProtectedHeader({ alg: 'RS256' })
    .setIssuer(cfg.serviceAccount.client_email).setAudience('https://oauth2.googleapis.com/token').setIssuedAt().setExpirationTime('5m').sign(key);
  const tok = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) })).json();
  const obj = googleObject(card, cfg);
  const r = await fetch(`https://walletobjects.googleapis.com/walletobjects/v1/loyaltyObject/${encodeURIComponent(obj.id)}`, {
    method: 'PATCH', headers: { authorization: 'Bearer ' + tok.access_token, 'content-type': 'application/json' },
    body: JSON.stringify({ loyaltyPoints: obj.loyaltyPoints, secondaryLoyaltyPoints: obj.secondaryLoyaltyPoints }) });
  return r.status; // 404 = the customer never saved it
}

// ── Samsung Wallet ── needs: Samsung Wallet Partners account, a "Loyalty" card template (its Card ID),
// your partner id, the certificate id they give you, your private key, and Samsung's public certificate.
// The card data is encrypted for Samsung (JWE) and then signed by you (JWS), as their "Add to Wallet" link expects.
// ⚠ Field names follow Samsung's Wallet Cards loyalty spec as we understood it: check them against the
//   partner portal's template and test page before going live.
export function samsungCardData(card) {
  const { next, goal } = goalOf(card), now = Date.now();
  return { card: { type: 'loyalty', subType: 'others', data: [{ refId: card.code, createdAt: now, updatedAt: now, language: 'en',
    attributes: {
      title: card.business.name, providerName: card.business.name,
      merchantName: card.business.name, amount: `${card.balance}/${goal}`, balance: `${card.balance}/${goal}`,
      'user.name': card.name || '', 'barcode.value': 'DHIBCO:' + card.code, 'barcode.serialType': 'QRCODE', 'barcode.ptFormat': 'QRCODESERIAL',
      'barcode.ptSubFormat': 'QR_CODE', bgColor: '#0b1f17', fontColor: 'light', noticeDesc: next ? `${next.cost - card.balance} → ${next.name}` : '',
    } }] } };
}
export async function samsungAddUrl(card, cfg, jose) {
  const samsungKey = await jose.importX509(cfg.samsungCert, cfg.jweAlg || 'RSA1_5');
  const jwe = await new jose.CompactEncrypt(new TextEncoder().encode(JSON.stringify(samsungCardData(card))))
    .setProtectedHeader({ alg: cfg.jweAlg || 'RSA1_5', enc: 'A128GCM' }).encrypt(samsungKey);
  const myKey = await jose.importPKCS8(cfg.privateKey, 'RS256');
  const cdata = await new jose.CompactSign(new TextEncoder().encode(jwe))
    .setProtectedHeader({ alg: 'RS256', cty: 'CARD', ver: 2, partnerId: cfg.partnerId, certificateId: cfg.certificateId, utc: Date.now() }).sign(myKey);
  return `https://a.swallet.link/atw/v1/${cfg.cardId}#Clip?cdata=${cdata}`;
}
