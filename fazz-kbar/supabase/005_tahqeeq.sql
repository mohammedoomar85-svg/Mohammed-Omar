-- «قيد التحقيق» on this store: the site now sells the murder-mystery cases only.
-- Run after 001–004 in Supabase → SQL Editor. Safe to run again.
-- What it does:
--   1. hides the old games and bundles (their rows stay, so old orders and codes still read fine)
--   2. adds the case 107 products; printed editions also give a code for the digital edition
--   3. keys for the encrypted case files, and fzk_case_open() that hands them to a valid code
--   4. admin tools: the owner's code (opens every case on many devices) and codes for friends
--   5. delivery: 1 KD, free from 7.900 KD

-- 1) Old games and bundles off the store ---------------------------------------------------------
update public.fzk_products set active = false where id not like '107-%';
update public.fzk_bundles set active = false;

-- 2) Case products ---------------------------------------------------------------------------------
-- opens: the case a code from this product opens. Digital and printed editions both get a code.
alter table public.fzk_products add column if not exists opens text;
alter table public.fzk_codes add column if not exists label text;  -- 'owner', or a note like «ربع الديوانية»

insert into public.fzk_products (id, kind, name_ar, price_kwd, old_price_kwd, active, stock, sort, opens) values
  ('107-digital',  'digital',  'القضية 107 · النسخة الرقمية', 3.900, null,   true, null, 1, '107'),
  ('107-envelope', 'physical', 'القضية 107 · ملف القضية',    5.900, null,   true, null, 2, '107'),
  ('107-gift',     'physical', 'القضية 107 · نسخة هدية',     7.900, null,   true, null, 3, '107'),
  ('107-diwaniya', 'physical', 'القضية 107 · ليلة الديوانية', 19.900, 23.600, true, null, 4, '107')
on conflict (id) do update set name_ar = excluded.name_ar, opens = excluded.opens;  -- prices you set stay

-- 3) Keys for the encrypted case files (pages, photos, videos). Only fzk_case_open reads them. ----
create table if not exists public.fzk_case_keys (
  case_id text not null,
  part    text not null check (part in ('e1', 'e2', 'sol')),
  key_b64 text not null,
  primary key (case_id, part)
);
alter table public.fzk_case_keys enable row level security;  -- no policies: nobody reads it directly
-- The keys themselves are in mystery/out/case-keys.sql (made by the build, not in git). Run that file too.

-- Paid order → one code per copy of every product that opens a case (or is a digital game).
create or replace function public.fzk_on_paid()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_it record;
begin
  if new.status in ('paid', 'shipped', 'done') and old.status in ('new', 'cancelled') then
    new.paid_at := coalesce(new.paid_at, now());
    if exists (select 1 from public.fzk_codes where order_id = new.id) then
      update public.fzk_codes set revoked = false where order_id = new.id;
    else
      for v_it in select i.product_id, i.qty, p.opens from public.fzk_order_items i
                  join public.fzk_products p on p.id = i.product_id
                  where i.order_id = new.id and (i.kind = 'digital' or p.opens is not null) loop
        for i in 1..v_it.qty loop
          insert into public.fzk_codes (code, product_id, order_id, max_devices)
          values (public.fzk_new_code(), v_it.product_id, new.id, case when v_it.opens is not null then 4 else 3 end);
        end loop;
      end loop;
    end if;
  end if;
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    update public.fzk_codes set revoked = true where order_id = new.id;
  end if;
  return new;
end;
$$;

-- Open a case with a code: checks the code and the device, then returns the keys {e1, e2, sol}.
create or replace function public.fzk_case_open(p_code text, p_case text, p_device text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_code text := upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g'));
  v_row public.fzk_codes;
  v_opens text;
  v_keys jsonb;
begin
  if char_length(coalesce(p_device, '')) not between 8 and 64 then raise exception 'bad device'; end if;
  select * into v_row from public.fzk_codes where code = v_code for update;
  if not found or v_row.revoked then raise exception 'invalid code'; end if;
  select opens into v_opens from public.fzk_products where id = v_row.product_id;
  if v_row.label = 'owner' then v_opens := p_case; end if;           -- the owner's code opens every case
  if v_opens is distinct from p_case then raise exception 'code is for another case'; end if;
  if not (p_device = any(v_row.devices)) then
    if coalesce(array_length(v_row.devices, 1), 0) >= v_row.max_devices then raise exception 'too many devices'; end if;
    update public.fzk_codes set devices = devices || p_device where code = v_code;
  end if;
  update public.fzk_codes set uses = uses + 1, last_used_at = now(),
         first_used_at = coalesce(first_used_at, now()) where code = v_code;
  select jsonb_object_agg(part, key_b64) into v_keys from public.fzk_case_keys where case_id = p_case;
  if v_keys is null then raise exception 'case not ready'; end if;
  return v_keys;
end;
$$;
revoke all on function public.fzk_case_open(text, text, text) from public;
grant execute on function public.fzk_case_open(text, text, text) to anon, authenticated;

-- 4) Admin tools -------------------------------------------------------------------------------------
-- The owner's code: made once, opens every case on up to 100 devices. Shown in /admin/ → القضايا.
create or replace function public.fzk_owner_code()
returns text language plpgsql security definer set search_path = public as $$
declare v_code text;
begin
  if not public.fzk_is_admin() then raise exception 'admins only'; end if;
  select code into v_code from public.fzk_codes where label = 'owner' and not revoked order by created_at limit 1;
  if v_code is null then
    v_code := public.fzk_new_code();
    insert into public.fzk_codes (code, product_id, max_devices, label) values (v_code, '107-digital', 100, 'owner');
  end if;
  return v_code;
end;
$$;
revoke all on function public.fzk_owner_code() from public, anon;
grant execute on function public.fzk_owner_code() to authenticated;

-- A free code for friends or a giveaway: opens the product's case on p_devices devices.
create or replace function public.fzk_make_code(p_product text, p_label text, p_devices int default 4)
returns text language plpgsql security definer set search_path = public as $$
declare v_code text;
begin
  if not public.fzk_is_admin() then raise exception 'admins only'; end if;
  if not exists (select 1 from public.fzk_products where id = p_product) then raise exception 'no such product'; end if;
  v_code := public.fzk_new_code();
  insert into public.fzk_codes (code, product_id, max_devices, label)
  values (v_code, p_product, greatest(1, least(50, coalesce(p_devices, 4))), nullif(trim(p_label), ''));
  return v_code;
end;
$$;
revoke all on function public.fzk_make_code(text, text, int) from public, anon;
grant execute on function public.fzk_make_code(text, text, int) to authenticated;

-- 5) Orders: same as 003, with the case delivery price --------------------------------------------
create or replace function public.fzk_place_order(p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_item jsonb;
  v_prod public.fzk_products;
  v_bund public.fzk_bundles;
  v_qty int;
  v_sub numeric(8,3) := 0;
  v_phys boolean := false;
  v_del numeric(8,3) := 0;
  v_order public.fzk_orders;
  v_ids text[] := '{}';
  v_game text;
  v_n int;
  v_share numeric(7,3);
  v_lines jsonb := '[]'::jsonb;   -- {id, name, kind, qty, price, bundle}
  v_line jsonb;
begin
  if jsonb_typeof(p->'items') <> 'array' or jsonb_array_length(p->'items') = 0 then
    raise exception 'empty cart';
  end if;
  if jsonb_array_length(p->'items') > 30 then raise exception 'too many items'; end if;

  for v_item in select * from jsonb_array_elements(p->'items') loop
    if v_item ? 'bundle' then
      select * into v_bund from public.fzk_bundles where id = v_item->>'bundle' and active;
      if not found then raise exception 'bundle not available'; end if;
      if jsonb_typeof(v_item->'games') <> 'array' or jsonb_array_length(v_item->'games') <> v_bund.pick then
        raise exception 'pick % games', v_bund.pick;
      end if;
      v_share := round(v_bund.price_kwd / v_bund.pick, 3);
      v_n := 0;
      for v_game in select jsonb_array_elements_text(v_item->'games') loop
        v_n := v_n + 1;
        select * into v_prod from public.fzk_products where id = v_game and active and kind = 'digital';
        if not found then raise exception 'product not available: %', v_game; end if;
        if v_prod.id = any(v_ids) then raise exception 'duplicate item'; end if;
        v_ids := v_ids || v_prod.id;
        v_lines := v_lines || jsonb_build_object('id', v_prod.id, 'name', v_prod.name_ar, 'kind', 'digital', 'qty', 1,
          -- the last game takes the rounding difference so the bundle adds up exactly
          'price', case when v_n = v_bund.pick then v_bund.price_kwd - v_share * (v_bund.pick - 1) else v_share end,
          'bundle', v_bund.id);
      end loop;
      v_sub := v_sub + v_bund.price_kwd;
    else
      select * into v_prod from public.fzk_products where id = v_item->>'id' and active;
      if not found then raise exception 'product not available: %', v_item->>'id'; end if;
      if v_prod.id = any(v_ids) then raise exception 'duplicate item'; end if;
      v_ids := v_ids || v_prod.id;
      v_qty := greatest(1, least(20, coalesce((v_item->>'qty')::int, 1)));
      if v_prod.kind = 'physical' then
        v_phys := true;
        if v_prod.stock is not null and v_prod.stock < v_qty then
          raise exception 'out of stock: %', v_prod.name_ar;
        end if;
      end if;
      v_lines := v_lines || jsonb_build_object('id', v_prod.id, 'name', v_prod.name_ar, 'kind', v_prod.kind,
        'qty', v_qty, 'price', v_prod.price_kwd, 'bundle', null);
      v_sub := v_sub + v_prod.price_kwd * v_qty;
    end if;
  end loop;

  if v_phys then
    if coalesce(trim(p->>'area'), '') = '' or coalesce(trim(p->>'address'), '') = '' then
      raise exception 'address required';
    end if;
    v_del := case when v_sub >= 7.9 then 0 else 1 end;  -- printed cases: 1 KD, free from 7.900
  elsif p->>'pay_method' = 'cash' then
    raise exception 'cash only for delivered orders';
  end if;

  insert into public.fzk_orders (name, phone, governorate, area, address, notes, pay_method,
                                 has_physical, subtotal, delivery, total)
  values (trim(p->>'name'), regexp_replace(coalesce(p->>'phone', ''), '\D', '', 'g'),
          nullif(trim(p->>'governorate'), ''), nullif(trim(p->>'area'), ''),
          nullif(trim(p->>'address'), ''), nullif(trim(p->>'notes'), ''), p->>'pay_method',
          v_phys, v_sub, v_del, v_sub + v_del)
  returning * into v_order;

  for v_line in select * from jsonb_array_elements(v_lines) loop
    insert into public.fzk_order_items (order_id, product_id, name_ar, kind, qty, unit_price, bundle_id)
    values (v_order.id, v_line->>'id', v_line->>'name', v_line->>'kind', (v_line->>'qty')::int,
            (v_line->>'price')::numeric, v_line->>'bundle');
    if v_line->>'kind' = 'physical' then
      update public.fzk_products set stock = stock - (v_line->>'qty')::int
       where id = v_line->>'id' and stock is not null;
    end if;
  end loop;

  return jsonb_build_object('number', v_order.number, 'token', v_order.token,
    'subtotal', v_order.subtotal, 'delivery', v_order.delivery, 'total', v_order.total);
end;
$$;
revoke all on function public.fzk_place_order(jsonb) from public;
grant execute on function public.fzk_place_order(jsonb) to anon, authenticated;

-- The old test code opened a game that is gone.
update public.fzk_codes set revoked = true where code = 'FK-TEST-2026';
