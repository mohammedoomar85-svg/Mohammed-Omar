// Store orders for Fizz & Play, and the staff orders page.
// Public: place   (the shop sends each order here as it opens WhatsApp)
// Staff:  list · set   (body.password checked against push_config.admin_hash, the same password as the notifications page)
// Prices, names, product type and box size come from the site's /shop/order-info.json, never from the browser.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const db = createClient(SB_URL, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

const ORIGINS = ["https://fizwalaab.com", "https://www.fizwalaab.com", "https://mohammed-omar.mohammedoomar85.workers.dev", "http://localhost:8765"];
const INFO_URLS = ["https://fizwalaab.com/shop/order-info.json", "https://mohammed-omar.mohammedoomar85.workers.dev/shop/order-info.json"];
const FREE_DELIVERY = 20, DELIVERY = 2;

function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

type Info = Record<string, [number, string, string, string]>;
let info: Info | null = null, infoAt = 0;
async function orderInfo(): Promise<Info> {
  if (info && Date.now() - infoAt < 10 * 60e3) return info;
  for (const u of INFO_URLS) {
    try {
      const r = await fetch(u + "?t=" + Date.now());
      if (r.ok) { info = await r.json(); infoAt = Date.now(); return info!; }
    } catch { /* try the next one */ }
  }
  if (info) return info;
  throw new Error("catalog unavailable");
}

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, "0")).join("");
async function isAdmin(b: Record<string, any>) {
  const got = typeof b.password === "string" ? b.password.slice(0, 200) : "";
  let ok = false;
  if (got) {
    const { data } = await db.from("push_config").select("admin_hash").eq("id", 1).maybeSingle();
    const [salt, want] = String((data && data.admin_hash) || "").split(":");
    if (salt && want) {
      const h = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + got)));
      let diff = h.length ^ want.length; for (let i = 0; i < Math.min(h.length, want.length); i++) diff |= h.charCodeAt(i) ^ want.charCodeAt(i);
      ok = diff === 0;
    }
    const env = Deno.env.get("PUSH_ADMIN_PASSWORD") || "";
    if (!ok && env.length >= 8 && env === got) ok = true;
  }
  if (!ok) await new Promise((r) => setTimeout(r, 800));
  return ok;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const r3 = (n: number) => Math.round(n * 1000) / 1000;

Deno.serve(async (req) => {
  const h = cors(req);
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...h, "Content-Type": "application/json" } });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b: Record<string, any> = {};
  try { b = await req.json(); } catch { return json({ error: "bad json" }, 400); }

  try {
    switch (b.action) {
      case "place": {
        const o = b.order || {};
        const phone = str(o.phone, 12).replace(/\D/g, "");
        const name = str(o.name, 60);
        if (!/^[569]\d{7}$/.test(phone) || name.length < 2) return json({ error: "bad customer" }, 400);
        if (!Array.isArray(o.items) || !o.items.length || o.items.length > 60) return json({ error: "bad items" }, 400);
        const cat = await orderInfo();
        const items = [];
        let sub = 0;
        for (const it of o.items) {
          const p = cat[String(it && it.id)];
          const q = Math.floor(Number(it && it.q));
          if (!p || !(q >= 1 && q <= 50)) return json({ error: "bad item" }, 400);
          items.push({ id: String(it.id), q, price: p[0], ar: p[1], type: p[2], size: p[3] });
          sub += p[0] * q;
        }
        sub = r3(sub);
        const delivery = sub >= FREE_DELIVERY ? 0 : DELIVERY;
        let no = /^FZ-[A-Z0-9]{3,10}$/.test(String(o.no)) ? String(o.no) : "FZ-" + Date.now().toString(36).slice(-6).toUpperCase();
        const row = {
          no, lang: o.lang === "en" ? "en" : "ar", name, phone,
          gov: str(o.gov, 40), area: str(o.area, 60), block: str(o.block, 20), street: str(o.street, 60), avenue: str(o.avenue, 30),
          house: str(o.house, 30), flat: str(o.flat, 40), map: str(o.map, 300), notes: str(o.notes, 300),
          pay: o.pay === "whatsapp" ? "whatsapp" : "cash",
          items, sub, delivery, total: r3(sub + delivery),
        };
        for (let i = 0; i < 4; i++) {
          const { error } = await db.from("shop_orders").insert(row);
          if (!error) return json({ ok: true, no: row.no, total: row.total });
          if (error.code !== "23505") throw error;
          row.no = no + "-" + (i + 2); // same number twice: add a suffix
        }
        return json({ error: "could not save" }, 500);
      }

      case "list": {
        if (!(await isAdmin(b))) return json({ error: "not admin" }, 401);
        const { data, error } = await db.from("shop_orders").select("*").order("created_at", { ascending: false }).limit(300);
        if (error) throw error;
        return json({ orders: data });
      }

      case "set": {
        if (!(await isAdmin(b))) return json({ error: "not admin" }, 401);
        const patch: Record<string, unknown> = {};
        if (["new", "out", "done", "cancelled"].includes(b.status)) patch.status = b.status;
        if (typeof b.paid === "boolean") patch.paid = b.paid;
        if (!Object.keys(patch).length) return json({ error: "nothing to change" }, 400);
        const { error } = await db.from("shop_orders").update(patch).eq("no", str(b.no, 30));
        if (error) throw error;
        return json({ ok: true });
      }

      default:
        return json({ error: "unknown action" }, 400);
    }
  } catch (e) {
    console.error(e);
    return json({ error: "server error" }, 500);
  }
});
