// Web push for the Fizz & Play web app.
// Public:  key (VAPID public key) · subscribe · unsubscribe
// Admin:   stats · send   (body.password checked against push_config.admin_hash)
// The VAPID key pair is made here on first use and kept in push_config (no public access).
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const db = createClient(SB_URL, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

const ORIGINS = ["https://fizwalaab.com", "https://www.fizwalaab.com", "https://mohammed-omar.mohammedoomar85.workers.dev", "http://localhost:8765"];
const PUSH_HOST = /^(fcm\.googleapis\.com|android\.googleapis\.com|updates\.push\.services\.mozilla\.com|push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9.-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;

function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

async function keys() {
  let { data } = await db.from("push_config").select("public_key, private_key").eq("id", 1).maybeSingle();
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    await db.from("push_config").upsert({ id: 1, public_key: k.publicKey, private_key: k.privateKey }, { onConflict: "id", ignoreDuplicates: true });
    ({ data } = await db.from("push_config").select("public_key, private_key").eq("id", 1).single());
  }
  return data!;
}

// The send page's password: push_config.admin_hash = "salt:sha256(salt + password)".
// (A PUSH_ADMIN_PASSWORD secret, if ever set in the dashboard, also works.)
const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join("");
async function isAdmin(b: Record<string, any>) {
  const got = typeof b.password === "string" ? b.password.slice(0, 200) : "";
  const enc = new TextEncoder();
  let ok = false;
  if (got) {
    const { data } = await db.from("push_config").select("admin_hash").eq("id", 1).maybeSingle();
    const [salt, want] = String((data && data.admin_hash) || "").split(":");
    if (salt && want) {
      const h = hex(await crypto.subtle.digest("SHA-256", enc.encode(salt + got)));
      let diff = h.length ^ want.length; for (let i = 0; i < Math.min(h.length, want.length); i++) diff |= h.charCodeAt(i) ^ want.charCodeAt(i);
      ok = diff === 0;
    }
    const env = Deno.env.get("PUSH_ADMIN_PASSWORD") || "";
    if (!ok && env.length >= 8 && env === got) ok = true;
  }
  if (!ok) await new Promise((r) => setTimeout(r, 800)); // slow down guessing
  return ok;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

Deno.serve(async (req) => {
  const h = cors(req);
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b: Record<string, any> = {};
  try { b = await req.json(); } catch { return json({ error: "bad json" }, 400); }

  try {
    switch (b.action) {
      case "key":
        return json({ publicKey: (await keys()).public_key });

      case "subscribe": {
        const s = b.sub || {};
        let host = "";
        try { const u = new URL(s.endpoint); if (u.protocol === "https:") host = u.hostname; } catch { /* bad url */ }
        if (!PUSH_HOST.test(host) || !s.keys || typeof s.keys.p256dh !== "string" || typeof s.keys.auth !== "string" || s.endpoint.length > 1000)
          return json({ error: "bad subscription" }, 400);
        const { error } = await db.from("push_subs").upsert({
          endpoint: s.endpoint, p256dh: str(s.keys.p256dh, 200), auth: str(s.keys.auth, 100),
          lang: b.lang === "en" ? "en" : "ar", seen_at: new Date().toISOString(),
        }, { onConflict: "endpoint" });
        if (error) throw error;
        return json({ ok: true });
      }

      case "unsubscribe": {
        if (typeof b.endpoint === "string") await db.from("push_subs").delete().eq("endpoint", b.endpoint);
        return json({ ok: true });
      }

      case "stats": {
        if (!(await isAdmin(b))) return json({ error: "not admin" }, 401);
        const { count } = await db.from("push_subs").select("endpoint", { count: "exact", head: true });
        const { data: log } = await db.from("push_log").select("created_at, title, body, url, sent, failed").order("created_at", { ascending: false }).limit(10);
        return json({ count: count || 0, log: log || [] });
      }

      case "send": {
        if (!(await isAdmin(b))) return json({ error: "not admin" }, 401);
        const title = str(b.title, 80), body = str(b.body, 240);
        let url = str(b.url, 200) || "/";
        if (!url.startsWith("/") || url.startsWith("//")) url = "/";
        if (!title) return json({ error: "title required" }, 400);
        const k = await keys();
        const opts = { vapidDetails: { subject: "https://fizwalaab.com", publicKey: k.public_key, privateKey: k.private_key }, TTL: 60 * 60 * 24, urgency: "normal" as const };
        const payload = JSON.stringify({ title, body, url });
        let sent = 0, failed = 0, removed = 0, from = 0;
        for (;;) {
          const { data: subs } = await db.from("push_subs").select("endpoint, p256dh, auth").order("endpoint").range(from, from + 99);
          if (!subs || !subs.length) break;
          const res = await Promise.allSettled(subs.map((s) => webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, opts)));
          const gone: string[] = [];
          res.forEach((r, i) => {
            if (r.status === "fulfilled") sent++;
            else {
              failed++;
              const code = (r.reason && r.reason.statusCode) || 0;
              if (code === 404 || code === 410) gone.push(subs[i].endpoint);
            }
          });
          if (gone.length) { await db.from("push_subs").delete().in("endpoint", gone); removed += gone.length; }
          if (subs.length < 100) break;
          from += 100 - gone.length;
        }
        await db.from("push_log").insert({ title, body, url, sent, failed });
        return json({ ok: true, sent, failed, removed });
      }
    }
    return json({ error: "unknown action" }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: "server" }, 500);
  }
});
