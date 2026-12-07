// Supabase Edge Function "wallet": phone wallet cards for Dhibco customers.
//   GET  /wallet/apple/:code      → signed .pkpass (iPhone opens it in Apple Wallet)
//   GET  /wallet/google/:code     → redirect to "Save to Google Wallet"
//   GET  /wallet/samsung/:code    → redirect to "Add to Samsung Wallet"
//   POST /wallet/changed/:code    → after a visit: push the new card to saved Apple passes and update Google (called by the database webhook)
//   Apple's pass web service (Wallet calls these itself):
//   POST|DELETE /wallet/v1/devices/:device/registrations/:passType/:serial
//   GET  /wallet/v1/devices/:device/registrations/:passType
//   GET  /wallet/v1/passes/:passType/:serial
//   POST /wallet/v1/log
// Deploy: supabase functions deploy wallet --no-verify-jwt   (Wallet and customers call it without a login)
// Secrets: see ../../README-wallet.md
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import forge from 'npm:node-forge@1.3.1';
import { zipSync, zlibSync } from 'npm:fflate@0.8.2';
import * as jose from 'npm:jose@5.9.6';
import { buildPkpass } from '../_shared/pkpass.js';
import { googleSaveUrl, googleUpdate, samsungAddUrl } from '../_shared/wallets.js';

const env = (k: string) => Deno.env.get(k) ?? '';
const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));
const BASE = env('PUBLIC_FUNCTIONS_URL') + '/wallet';          // e.g. https://xxxx.supabase.co/functions/v1
const CARD_PAGE = env('CARD_PAGE_URL');                        // e.g. https://dhibco.app/card.html#
const PASS_TYPE = env('APPLE_PASS_TYPE_ID');                   // e.g. pass.app.dhibco.card

// Per-card secret Wallet sends back to us. Derived, so nothing extra is stored.
async function authToken(code: string) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(env('PASS_AUTH_SECRET')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(code)));
  return Array.from(sig.slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('');
}
const tokens = new Map<string, string>();
const cfgApple = () => ({ passTypeId: PASS_TYPE, teamId: env('APPLE_TEAM_ID'), webServiceURL: BASE,
  authToken: (c: string) => tokens.get(c)!, cardUrl: (c: string) => CARD_PAGE + c });

async function loadCard(code: string) {
  const { data: c } = await db.from('customers').select('id, card_code, name, balance, updated_at, business_id').eq('card_code', code.toUpperCase()).maybeSingle();
  if (!c) return null;
  const { data: b } = await db.from('businesses').select('id, name, kind, mode, plan').eq('id', c.business_id).single();
  if (!b || b.plan === 'suspended') return null;
  const { data: rewards } = await db.from('rewards').select('name, cost').eq('business_id', b.id).eq('active', true);
  return { code: c.card_code, name: c.name, balance: c.balance, updated: c.updated_at, business: b, rewards: rewards ?? [] };
}
async function pkpass(card: any) {
  tokens.set(card.code, await authToken(card.code));
  const bytes = buildPkpass(card, cfgApple(), { cert: env('APPLE_PASS_CERT_PEM'), key: env('APPLE_PASS_KEY_PEM'), keyPassword: env('APPLE_PASS_KEY_PASSWORD'), wwdr: env('APPLE_WWDR_PEM') }, { forge, zipSync, zlibSync });
  return new Response(bytes, { headers: { 'content-type': 'application/vnd.apple.pkpass', 'content-disposition': `attachment; filename="${card.code}.pkpass"`,
    'last-modified': new Date(card.updated).toUTCString() } });
}
const googleCfg = () => ({ issuerId: env('GOOGLE_WALLET_ISSUER_ID'), serviceAccount: JSON.parse(env('GOOGLE_WALLET_SA_JSON') || '{}'), logoUrl: env('LOGO_URL') });
const samsungCfg = () => ({ cardId: env('SAMSUNG_CARD_ID'), partnerId: env('SAMSUNG_PARTNER_ID'), certificateId: env('SAMSUNG_CERTIFICATE_ID'),
  privateKey: env('SAMSUNG_PRIVATE_KEY_PEM'), samsungCert: env('SAMSUNG_PUBLIC_CERT_PEM') });
const notReady = (what: string) => new Response(`${what} is not set up yet.`, { status: 503 });

// Apple Push: an empty push tells the iPhone "this pass changed, fetch it again". Uses the same pass certificate.
async function pushApple(code: string) {
  const { data: devs } = await db.from('wallet_devices').select('push_token').eq('card_code', code);
  if (!devs?.length) return 0;
  // @ts-ignore Deno-specific client certificate support
  const client = Deno.createHttpClient({ cert: env('APPLE_PASS_CERT_PEM'), key: env('APPLE_PASS_KEY_PEM') });
  let ok = 0;
  for (const d of devs) {
    const r = await fetch(`https://api.push.apple.com/3/device/${d.push_token}`, { method: 'POST', body: '{}', headers: { 'apns-topic': PASS_TYPE, 'apns-push-type': 'background' }, // @ts-ignore
      client });
    if (r.status === 200) ok++; else if (r.status === 410) await db.from('wallet_devices').delete().eq('push_token', d.push_token);
  }
  return ok;
}

Deno.serve(async (req) => {
  const url = new URL(req.url), p = url.pathname.replace(/^.*?\/wallet/, '').split('/').filter(Boolean);
  try {
    // Customer taps a wallet button
    if (req.method === 'GET' && ['apple', 'google', 'samsung'].includes(p[0]) && p[1]) {
      const card = await loadCard(p[1]); if (!card) return new Response('Card not found', { status: 404 });
      if (p[0] === 'apple') return env('APPLE_PASS_CERT_PEM') ? await pkpass(card) : notReady('Apple Wallet');
      if (p[0] === 'google') return env('GOOGLE_WALLET_SA_JSON') ? Response.redirect(await googleSaveUrl(card, googleCfg(), jose), 302) : notReady('Google Wallet');
      return env('SAMSUNG_CARD_ID') ? Response.redirect(await samsungAddUrl(card, samsungCfg(), jose), 302) : notReady('Samsung Wallet');
    }
    // Database webhook after a visit or reward (Authorization: Bearer <WALLET_HOOK_SECRET>)
    if (req.method === 'POST' && p[0] === 'changed' && p[1]) {
      if (req.headers.get('authorization') !== 'Bearer ' + env('WALLET_HOOK_SECRET')) return new Response('', { status: 401 });
      const card = await loadCard(p[1]); if (!card) return new Response('', { status: 404 });
      const apple = env('APPLE_PASS_CERT_PEM') ? await pushApple(card.code) : 0;
      const google = env('GOOGLE_WALLET_SA_JSON') ? await googleUpdate(card, googleCfg(), jose) : 0;
      return Response.json({ apple, google });
    }
    // Apple pass web service
    if (p[0] === 'v1') {
      if (p[1] === 'log') return new Response('', { status: 200 });
      if (p[1] === 'devices' && p[3] === 'registrations' && p[4] === PASS_TYPE) {
        const device = p[2], serial = p[5];
        if (!serial && req.method === 'GET') {           // which of my passes changed?
          const since = url.searchParams.get('passesUpdatedSince');
          const { data: regs } = await db.from('wallet_devices').select('card_code').eq('device_id', device);
          if (!regs?.length) return new Response('', { status: 204 });
          let q = db.from('customers').select('card_code, updated_at').in('card_code', regs.map((r) => r.card_code));
          if (since) q = q.gt('updated_at', since);
          const { data: rows } = await q;
          if (!rows?.length) return new Response('', { status: 204 });
          const last = rows.map((r) => r.updated_at).sort().pop();
          return Response.json({ serialNumbers: rows.map((r) => r.card_code), lastUpdated: last });
        }
        if (req.headers.get('authorization') !== 'ApplePass ' + await authToken(serial)) return new Response('', { status: 401 });
        if (req.method === 'POST') {
          const { pushToken } = await req.json();
          const { error } = await db.from('wallet_devices').upsert({ device_id: device, card_code: serial, push_token: pushToken });
          return new Response('', { status: error ? 500 : 201 });
        }
        if (req.method === 'DELETE') { await db.from('wallet_devices').delete().match({ device_id: device, card_code: serial }); return new Response('', { status: 200 }) }
      }
      if (p[1] === 'passes' && p[2] === PASS_TYPE && p[3] && req.method === 'GET') {
        if (req.headers.get('authorization') !== 'ApplePass ' + await authToken(p[3])) return new Response('', { status: 401 });
        const card = await loadCard(p[3]); if (!card) return new Response('', { status: 404 });
        const ims = req.headers.get('if-modified-since');
        if (ims && new Date(card.updated).getTime() <= new Date(ims).getTime() + 999) return new Response('', { status: 304 });
        return await pkpass(card);
      }
    }
    return new Response('Not found', { status: 404 });
  } catch (e) {
    console.error(e);
    return new Response('Server error', { status: 500 });
  }
});
