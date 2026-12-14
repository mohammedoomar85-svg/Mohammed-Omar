-- «قيد التحقيق» store: case editions, orders, case codes, and the keys that unlock the digital case.
-- Lives in the same Supabase project as «منو يفوز؟» (every table starts with qt_), and uses the same
-- admins (fzk_admins / fzk_is_admin from fazz-kbar/supabase/001_store.sql).
-- Safe to run again: it only creates what is missing and replaces the functions.

create extension if not exists pgcrypto;

-- 1) Products: one row per edition of a case. The price here is the real one (orders never trust the page).
create table if not exists public.qt_products (
  id            text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  case_id       text not null,                 -- '107', and later '108', '109'…
  kind          text not null check (kind in ('digital', 'physical')),
  name_ar       text not null,
  price_kwd     numeric(7,3) not null check (price_kwd >= 0),
  old_price_kwd numeric(7,3),
  gives_code    boolean not null default false, -- the buyer gets a code to open the case on the site
  active        boolean not null default true,
  sort          int not null default 100,
  updated_at    timestamptz not null default now()
);
alter table public.qt_products enable row level security;
drop policy if exists "anyone reads active qt products" on public.qt_products;
create policy "anyone reads active qt products" on public.qt_products for select to anon, authenticated using (active);
drop policy if exists "admins all qt products" on public.qt_products;
create policy "admins all qt products" on public.qt_products for all to authenticated using (public.fzk_is_admin()) with check (public.fzk_is_admin());

-- 2) Orders
create sequence if not exists public.qt_order_no start 1071;
create table if not exists public.qt_orders (
  id          bigint generated always as identity primary key,
  number      text not null unique default ('QT-' || nextval('public.qt_order_no')),
  token       uuid not null unique default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  phone       text not null check (phone ~ '^[569][0-9]{7}$'),
  area        text,
  address     text,
  notes       text check (notes is null or char_length(notes) <= 400),
  pay_method  text not null check (pay_method in ('knet', 'cash')),
  status      text not null default 'new' check (status in ('new', 'paid', 'shipped', 'done', 'cancelled')),
  has_physical boolean not null default false,
  subtotal    numeric(8,3) not null,
  delivery    numeric(8,3) not null default 0,
  total       numeric(8,3) not null,
  paid_at     timestamptz,
  admin_notes text
);
alter table public.qt_orders enable row level security;
create table if not exists public.qt_order_items (
  order_id   bigint not null references public.qt_orders (id) on delete cascade,
  product_id text   not null references public.qt_products (id),
  name_ar    text   not null,
  kind       text   not null,
  case_id    text   not null,
  gives_code boolean not null default false,
  qty        int    not null check (qty between 1 and 10),
  unit_price numeric(7,3) not null,
  primary key (order_id, product_id)
);
alter table public.qt_order_items enable row level security;

-- 3) Case codes: QT-XXXX-XXXX, one per case per order (or made by hand in the dashboard).
create table if not exists public.qt_codes (
  code          text primary key,
  case_id       text not null,
  order_id      bigint references public.qt_orders (id) on delete set null,
  label         text,                              -- who it was made for (hand-made codes)
  created_at    timestamptz not null default now(),
  first_used_at timestamptz,
  last_used_at  timestamptz,
  uses          int not null default 0,
  max_devices   int not null default 4,
  devices       text[] not null default '{}',
  revoked       boolean not null default false
);
alter table public.qt_codes enable row level security;

-- 4) Keys for the encrypted case files (one per part: e1 = envelope 1, e2 = envelope 2, sol = solution).
--    Nobody reads this table directly: qt_open hands the keys to a valid code only.
create table if not exists public.qt_case_keys (
  case_id text not null,
  part    text not null check (part in ('e1', 'e2', 'sol')),
  key_b64 text not null,
  primary key (case_id, part)
);
alter table public.qt_case_keys enable row level security;

-- Admin policies
drop policy if exists "admins read qt orders" on public.qt_orders;
create policy "admins read qt orders" on public.qt_orders for select to authenticated using (public.fzk_is_admin());
drop policy if exists "admins update qt orders" on public.qt_orders;
create policy "admins update qt orders" on public.qt_orders for update to authenticated using (public.fzk_is_admin()) with check (public.fzk_is_admin());
drop policy if exists "admins read qt items" on public.qt_order_items;
create policy "admins read qt items" on public.qt_order_items for select to authenticated using (public.fzk_is_admin());
drop policy if exists "admins read qt codes" on public.qt_codes;
create policy "admins read qt codes" on public.qt_codes for select to authenticated using (public.fzk_is_admin());
drop policy if exists "admins update qt codes" on public.qt_codes;
create policy "admins update qt codes" on public.qt_codes for update to authenticated using (public.fzk_is_admin()) with check (public.fzk_is_admin());

-- 5) Code maker (no look-alike characters)
create or replace function public.qt_new_code()
returns text language plpgsql set search_path = public as $$
declare v_chars text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; v_code text;
begin
  loop
    v_code := 'QT-';
    for i in 1..8 loop
      if i = 5 then v_code := v_code || '-'; end if;
      v_code := v_code || substr(v_chars, 1 + floor(random() * length(v_chars))::int, 1);
    end loop;
    exit when not exists (select 1 from public.qt_codes where code = v_code);
  end loop;
  return v_code;
end; $$;
revoke all on function public.qt_new_code() from public, anon, authenticated;

-- 6) Place an order. p: {name, phone, area, address, notes, pay_method, items:[{id, qty}]}
--    Delivery 1 KD for physical orders, free when an edition says so (gift) — kept simple: physical = 1 KD.
create or replace function public.qt_place_order(p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_item jsonb; v_prod public.qt_products; v_qty int; v_sub numeric(8,3) := 0; v_phys boolean := false;
        v_del numeric(8,3) := 0; v_order public.qt_orders; v_ids text[] := '{}';
begin
  if jsonb_typeof(p->'items') <> 'array' or jsonb_array_length(p->'items') = 0 then raise exception 'empty cart'; end if;
  if jsonb_array_length(p->'items') > 12 then raise exception 'too many items'; end if;
  for v_item in select * from jsonb_array_elements(p->'items') loop
    select * into v_prod from public.qt_products where id = v_item->>'id' and active;
    if not found then raise exception 'product not available: %', v_item->>'id'; end if;
    if v_prod.id = any(v_ids) then raise exception 'duplicate item'; end if;
    v_ids := v_ids || v_prod.id;
    v_qty := greatest(1, least(10, coalesce((v_item->>'qty')::int, 1)));
    if v_prod.kind = 'physical' then v_phys := true; end if;
    v_sub := v_sub + v_prod.price_kwd * v_qty;
  end loop;
  if v_phys then
    if coalesce(trim(p->>'area'), '') = '' or coalesce(trim(p->>'address'), '') = '' then raise exception 'address required'; end if;
    v_del := case when exists (select 1 from jsonb_array_elements(p->'items') i where i->>'id' like '%-gift') then 0 else 1 end;
  elsif p->>'pay_method' = 'cash' then
    raise exception 'cash only for delivered orders';
  end if;
  insert into public.qt_orders (name, phone, area, address, notes, pay_method, has_physical, subtotal, delivery, total)
  values (trim(p->>'name'), regexp_replace(coalesce(p->>'phone', ''), '\D', '', 'g'), nullif(trim(p->>'area'), ''),
          nullif(trim(p->>'address'), ''), nullif(trim(p->>'notes'), ''), p->>'pay_method', v_phys, v_sub, v_del, v_sub + v_del)
  returning * into v_order;
  for v_item in select * from jsonb_array_elements(p->'items') loop
    select * into v_prod from public.qt_products where id = v_item->>'id';
    v_qty := greatest(1, least(10, coalesce((v_item->>'qty')::int, 1)));
    insert into public.qt_order_items (order_id, product_id, name_ar, kind, case_id, gives_code, qty, unit_price)
    values (v_order.id, v_prod.id, v_prod.name_ar, v_prod.kind, v_prod.case_id, v_prod.gives_code, v_qty, v_prod.price_kwd);
  end loop;
  return jsonb_build_object('number', v_order.number, 'token', v_order.token, 'subtotal', v_order.subtotal,
                            'delivery', v_order.delivery, 'total', v_order.total);
end; $$;
revoke all on function public.qt_place_order(jsonb) from public;
grant execute on function public.qt_place_order(jsonb) to anon, authenticated;

-- 7) Paid → one code per case that an item gives a code for (per copy). Cancelled → codes stop.
create or replace function public.qt_on_paid()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_it public.qt_order_items;
begin
  if new.status in ('paid', 'shipped', 'done') and old.status in ('new', 'cancelled') then
    new.paid_at := coalesce(new.paid_at, now());
    if exists (select 1 from public.qt_codes where order_id = new.id) then
      update public.qt_codes set revoked = false where order_id = new.id;
    else
      for v_it in select * from public.qt_order_items where order_id = new.id and gives_code loop
        for i in 1..v_it.qty loop
          insert into public.qt_codes (code, case_id, order_id) values (public.qt_new_code(), v_it.case_id, new.id);
        end loop;
      end loop;
    end if;
  end if;
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    update public.qt_codes set revoked = true where order_id = new.id;
  end if;
  return new;
end; $$;
drop trigger if exists qt_orders_paid on public.qt_orders;
create trigger qt_orders_paid before update of status on public.qt_orders for each row execute function public.qt_on_paid();

-- 8) The customer's order page
create or replace function public.qt_order_status(p_token uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('number', o.number, 'status', o.status, 'created_at', o.created_at, 'pay_method', o.pay_method,
    'name', o.name, 'has_physical', o.has_physical, 'subtotal', o.subtotal, 'delivery', o.delivery, 'total', o.total,
    'items', (select coalesce(jsonb_agg(jsonb_build_object('id', i.product_id, 'name', i.name_ar, 'kind', i.kind, 'qty', i.qty, 'price', i.unit_price)), '[]'::jsonb)
              from public.qt_order_items i where i.order_id = o.id),
    'codes', (select coalesce(jsonb_agg(jsonb_build_object('code', c.code, 'case', c.case_id) order by c.created_at), '[]'::jsonb)
              from public.qt_codes c where c.order_id = o.id and not c.revoked))
  from public.qt_orders o where o.token = p_token;
$$;
revoke all on function public.qt_order_status(uuid) from public;
grant execute on function public.qt_order_status(uuid) to anon, authenticated;

-- 9) Open a case with a code: returns the case's file keys. A code works on up to max_devices devices.
create or replace function public.qt_open(p_code text, p_case text, p_device text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_code text := upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g')); v_row public.qt_codes;
begin
  if char_length(coalesce(p_device, '')) not between 8 and 64 then raise exception 'bad device'; end if;
  select * into v_row from public.qt_codes where code = v_code for update;
  if not found or v_row.revoked then raise exception 'invalid code'; end if;
  if v_row.case_id <> p_case then raise exception 'code is for another case'; end if;
  if not (p_device = any(v_row.devices)) then
    if coalesce(array_length(v_row.devices, 1), 0) >= v_row.max_devices then raise exception 'too many devices'; end if;
    update public.qt_codes set devices = devices || p_device where code = v_code;
  end if;
  update public.qt_codes set uses = uses + 1, last_used_at = now(), first_used_at = coalesce(first_used_at, now()) where code = v_code;
  return (select jsonb_object_agg(part, key_b64) from public.qt_case_keys where case_id = p_case);
end; $$;
revoke all on function public.qt_open(text, text, text) from public;
grant execute on function public.qt_open(text, text, text) to anon, authenticated;

-- 10) Dashboard: make a code by hand (for a printed copy, a gift, a friend). Admins only.
create or replace function public.qt_make_code(p_case text, p_label text, p_devices int default 4)
returns text language plpgsql security definer set search_path = public as $$
declare v text;
begin
  if not public.fzk_is_admin() then raise exception 'not allowed'; end if;
  v := public.qt_new_code();
  insert into public.qt_codes (code, case_id, label, max_devices) values (v, p_case, nullif(trim(p_label), ''), greatest(1, least(50, coalesce(p_devices, 4))));
  return v;
end; $$;
revoke all on function public.qt_make_code(text, text, int) from public, anon;
grant execute on function public.qt_make_code(text, text, int) to authenticated;

-- 11) Case 107 editions. Prices follow PRICING.md; change them any time in the dashboard.
insert into public.qt_products (id, case_id, kind, name_ar, price_kwd, old_price_kwd, gives_code, sort) values
  ('107-digital',  '107', 'digital',  'النسخة الرقمية — ليلة الخيران', 3.900, null, true, 1),
  ('107-envelope', '107', 'physical', 'ملف القضية — ليلة الخيران',    5.900, null, true, 2),
  ('107-gift',     '107', 'physical', 'نسخة هدية — ليلة الخيران',     7.900, null, true, 3),
  ('107-diwaniya', '107', 'physical', 'ليلة الديوانية (٤ ملفات)',      19.900, 23.600, true, 4)
on conflict (id) do update set name_ar = excluded.name_ar, case_id = excluded.case_id, kind = excluded.kind;
