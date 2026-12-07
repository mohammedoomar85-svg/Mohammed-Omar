// Builds a signed Apple Wallet store card (.pkpass) for one customer.
// deps: { forge (node-forge), zipSync, zlibSync (fflate) } so this file runs in Supabase (Deno) and in Node tests alike.
// certs: PEM strings for the Pass Type ID certificate + key (from your Apple Developer account) and Apple's WWDR G4 certificate.
import { stampStrip, markPNG } from './png.js';

const enc = (s) => new TextEncoder().encode(s);
const bin = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return s };
const u8 = (s) => { const o = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) o[i] = s.charCodeAt(i) & 255; return o };

// card = { code, name, balance, business: { name, kind, mode }, rewards: [{ name, cost }] }
export function passJson(card, cfg) {
  const rs = [...card.rewards].sort((a, b) => a.cost - b.cost);
  const next = rs.find((r) => r.cost > card.balance), goal = next ? next.cost : (rs[rs.length - 1] || { cost: 10 }).cost;
  const unit = card.business.mode === 'stamps' ? 'Shaambad' : 'Dhibco';
  const ready = rs.filter((r) => r.cost <= card.balance).pop();
  return {
    formatVersion: 1,
    passTypeIdentifier: cfg.passTypeId,
    teamIdentifier: cfg.teamId,
    serialNumber: card.code,
    organizationName: card.business.name,
    description: `${card.business.name} loyalty card`,
    logoText: card.business.name,
    foregroundColor: 'rgb(238, 247, 241)',
    labelColor: 'rgb(184, 243, 107)',
    backgroundColor: 'rgb(11, 31, 23)',
    // Wallet calls this to fetch the new card after each visit (see ../wallet/index.ts).
    webServiceURL: cfg.webServiceURL,
    authenticationToken: cfg.authToken(card.code),
    sharingProhibited: true,
    barcodes: [{ format: 'PKBarcodeFormatQR', message: 'DHIBCO:' + card.code, messageEncoding: 'iso-8859-1', altText: card.code }],
    storeCard: {
      headerFields: [{ key: 'stamps', label: unit.toUpperCase(), value: `${card.balance}/${goal}`, changeMessage: `${card.business.name}: %@` }],
      secondaryFields: [
        { key: 'name', label: 'MACMIIL', value: card.name || '—' },
        { key: 'next', label: ready ? 'HADIYAD DIYAAR' : 'XIGTA', value: ready ? ready.name : next ? `${next.cost - card.balance} → ${next.name}` : '—', changeMessage: '%@' },
      ],
      backFields: [
        { key: 'rewards', label: 'Abaalmarinno / Rewards', value: rs.map((r) => `${r.cost} – ${r.name}`).join('\n') || '—' },
        { key: 'how', label: 'Sida loo isticmaalo / How it works', value: 'Tus koodhka khasnajiga booqasho kasta. Show this code at every visit.' },
        { key: 'web', label: 'Kaarka / Card', value: cfg.cardUrl(card.code), attributedValue: `<a href="${cfg.cardUrl(card.code)}">${cfg.cardUrl(card.code)}</a>` },
      ],
    },
  };
}

export function buildPkpass(card, cfg, certs, { forge, zipSync, zlibSync }) {
  const rs = [...card.rewards].sort((a, b) => a.cost - b.cost);
  const next = rs.find((r) => r.cost > card.balance), goal = next ? next.cost : (rs[rs.length - 1] || { cost: 10 }).cost;
  const files = {
    'pass.json': enc(JSON.stringify(passJson(card, cfg), null, 1)),
    'icon.png': markPNG(29, zlibSync), 'icon@2x.png': markPNG(58, zlibSync), 'icon@3x.png': markPNG(87, zlibSync),
    'logo.png': markPNG(50, zlibSync, 4), 'logo@2x.png': markPNG(100, zlibSync, 8),
    'strip.png': stampStrip({ filled: card.balance, goal, scale: 1 }, zlibSync),
    'strip@2x.png': stampStrip({ filled: card.balance, goal, scale: 2 }, zlibSync),
    'strip@3x.png': stampStrip({ filled: card.balance, goal, scale: 3 }, zlibSync),
  };
  const manifest = {};
  for (const [n, b] of Object.entries(files)) { const md = forge.md.sha1.create(); md.update(bin(b)); manifest[n] = md.digest().toHex() }
  const manifestStr = JSON.stringify(manifest);
  files['manifest.json'] = enc(manifestStr);

  // Detached PKCS#7 signature of manifest.json, signed by the pass certificate and carrying Apple's WWDR certificate.
  const cert = forge.pki.certificateFromPem(certs.cert), wwdr = forge.pki.certificateFromPem(certs.wwdr);
  let key = null; try { key = forge.pki.decryptRsaPrivateKey(certs.key, certs.keyPassword || '') } catch (e) {}
  key = key || forge.pki.privateKeyFromPem(certs.key);
  const p7 = forge.pkcs7.createSignedData();
  p7.content = forge.util.createBuffer(manifestStr, 'utf8');
  p7.addCertificate(cert); p7.addCertificate(wwdr);
  p7.addSigner({ key, certificate: cert, digestAlgorithm: forge.pki.oids.sha256,
    authenticatedAttributes: [{ type: forge.pki.oids.contentType, value: forge.pki.oids.data }, { type: forge.pki.oids.messageDigest }, { type: forge.pki.oids.signingTime, value: new Date() }] });
  p7.sign({ detached: true });
  files.signature = u8(forge.asn1.toDer(p7.toAsn1()).getBytes());
  return zipSync(files, { level: 6 });
}
