// Supabase Edge Function "sms": texts a customer their stamps after a visit. Works on every phone, basic ones included.
//   POST /sms  { "customer_id": 123 }   — called by the cashier app with the staff member's login.
// The message stays plain ASCII under 160 characters, so it costs one SMS.
// Provider: set SMS_PROVIDER to "twilio" or "http" (any local gateway, e.g. a Hormuud / Telesom bulk-SMS account
// that accepts a JSON POST). Ask the operator for its API format and adjust sendHttp() if it differs.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';

const env = (k: string) => Deno.env.get(k) ?? '';
const admin = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));

export function smsText(biz: string, c: { balance: number; card_code: string }, rewards: { name: string; cost: number }[], cardPage: string) {
  const rs = [...rewards].sort((a, b) => a.cost - b.cost), next = rs.find((r) => r.cost > c.balance);
  const goal = next ? next.cost : (rs[rs.length - 1] || { cost: 10 }).cost, n = Math.min(goal, 10);
  const on = Math.round(Math.min(c.balance, goal) / goal * n);
  const tail = next ? `${next.cost - c.balance} kale: ${next.name}` : 'Abaalmarin ayaad heli kartaa!';
  const ascii = (s: string) => s.normalize('NFKD').replace(/[^\x20-\x7e]/g, '');
  return ascii(`${biz}: [${'#'.repeat(on)}${'-'.repeat(n - on)}] ${c.balance}/${goal}. ${tail}. ${cardPage}${c.card_code}`).slice(0, 160);
}

async function sendTwilio(to: string, body: string) {
  const sid = env('TWILIO_ACCOUNT_SID');
  const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, { method: 'POST',
    headers: { authorization: 'Basic ' + btoa(sid + ':' + env('TWILIO_AUTH_TOKEN')), 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ To: to, From: env('SMS_FROM'), Body: body }) });
  return r.ok ? 'sent' : 'failed ' + r.status;
}
async function sendHttp(to: string, body: string) {
  const r = await fetch(env('SMS_HTTP_URL'), { method: 'POST', headers: { authorization: 'Bearer ' + env('SMS_HTTP_TOKEN'), 'content-type': 'application/json' },
    body: JSON.stringify({ to, from: env('SMS_FROM'), text: body }) });
  return r.ok ? 'sent' : 'failed ' + r.status;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('', { headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type' } });
  const cors = { 'access-control-allow-origin': '*' };
  // Who is calling: the staff member's own login decides which business they may text for.
  const user = createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'), { global: { headers: { authorization: req.headers.get('authorization') ?? '' } } });
  const { data: biz } = await user.rpc('my_business');
  if (!biz) return new Response('Not staff', { status: 401, headers: cors });
  const { customer_id } = await req.json();
  const { data: c } = await admin.from('customers').select('id, phone, balance, card_code, notify').eq('id', customer_id).eq('business_id', biz).maybeSingle();
  if (!c) return new Response('No customer', { status: 404, headers: cors });
  if (c.notify !== 'sms') return Response.json({ status: 'skipped' }, { headers: cors });
  const { data: b } = await admin.from('businesses').select('name').eq('id', biz).single();
  const { data: rewards } = await admin.from('rewards').select('name, cost').eq('business_id', biz).eq('active', true);
  const body = smsText(b!.name, c, rewards ?? [], env('CARD_PAGE_URL'));
  const status = env('SMS_PROVIDER') === 'twilio' ? await sendTwilio('+252' + c.phone, body) : await sendHttp('+252' + c.phone, body);
  await admin.from('sms_log').insert({ business_id: biz, customer_id: c.id, body, status });
  return Response.json({ status, body }, { headers: cors });
});
