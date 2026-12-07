-- Dhibco: multi-tenant loyalty points for restaurants, cafés and salons (Somalia).
-- Run in Supabase → SQL Editor on a NEW project (separate from the toy store). Safe to run again.
-- Model: one row per business (tenant). Staff log in with Supabase Auth and belong to one business.
-- Customers are identified by phone number (+252, 9 digits) per business. Balances change only via the RPCs below.

create table if not exists public.businesses (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 60),
  kind        text not null default 'cafe' check (kind in ('restaurant', 'cafe', 'salon')),
  city        text check (char_length(city) <= 40),
  mode        text not null default 'stamps' check (mode in ('points', 'stamps')),
  per_dollar  int  not null default 1 check (per_dollar between 1 and 100),
  welcome     int  not null default 0 check (welcome between 0 and 1000),
  plan        text not null default 'trial' check (plan in ('trial', 'basic', 'pro', 'suspended')),
  paid_until  date
);

create table if not exists public.staff (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  role        text not null default 'cashier' check (role in ('owner', 'manager', 'cashier')),
  name        text check (char_length(name) <= 40)
);

create table if not exists public.rewards (
  id          bigint generated always as identity primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 60),
  cost        int  not null check (cost between 1 and 100000),
  active      boolean not null default true
);

create table if not exists public.customers (
  id          bigint generated always as identity primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  phone       text not null check (phone ~ '^[1-9][0-9]{8}$'),   -- without +252
  name        text check (char_length(name) <= 40),
  balance     int  not null default 0 check (balance >= 0),
  visits      int  not null default 0,
  joined_at   timestamptz not null default now(),
  last_visit  timestamptz,
  unique (business_id, phone)
);

create table if not exists public.transactions (
  id          bigint generated always as identity primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  customer_id bigint not null references public.customers (id) on delete cascade,
  staff_id    uuid references auth.users (id),
  kind        text not null check (kind in ('welcome', 'visit', 'purchase', 'reward', 'undo', 'adjust')),
  points      int  not null,
  amount_usd  numeric(10,2) check (amount_usd >= 0 and amount_usd <= 10000),
  reward_id   bigint references public.rewards (id),
  client_ref  text,                                  -- device-made id: a retry after a dropped connection is not counted twice
  created_at  timestamptz not null default now(),
  unique (business_id, client_ref)
);
create index if not exists tx_business_time on public.transactions (business_id, created_at desc);
create index if not exists cust_business_last on public.customers (business_id, last_visit desc);

-- Which business the signed-in staff member works for, and their role.
create or replace function public.my_business() returns uuid language sql stable security definer set search_path = public as
$$ select business_id from public.staff where user_id = auth.uid() $$;
create or replace function public.my_role() returns text language sql stable security definer set search_path = public as
$$ select role from public.staff where user_id = auth.uid() $$;

alter table public.businesses   enable row level security;
alter table public.staff        enable row level security;
alter table public.rewards      enable row level security;
alter table public.customers    enable row level security;
alter table public.transactions enable row level security;

-- Staff read only their own business's data. All writes to balances go through the RPCs.
drop policy if exists "own business" on public.businesses;
create policy "own business" on public.businesses for select to authenticated using (id = public.my_business());
drop policy if exists "owner edits business" on public.businesses;
create policy "owner edits business" on public.businesses for update to authenticated
  using (id = public.my_business() and public.my_role() = 'owner') with check (id = public.my_business());
drop policy if exists "own staff" on public.staff;
create policy "own staff" on public.staff for select to authenticated using (business_id = public.my_business());
drop policy if exists "own rewards" on public.rewards;
create policy "own rewards" on public.rewards for select to authenticated using (business_id = public.my_business());
drop policy if exists "managers edit rewards" on public.rewards;
create policy "managers edit rewards" on public.rewards for all to authenticated
  using (business_id = public.my_business() and public.my_role() in ('owner', 'manager'))
  with check (business_id = public.my_business());
drop policy if exists "own customers" on public.customers;
create policy "own customers" on public.customers for select to authenticated using (business_id = public.my_business());
drop policy if exists "own transactions" on public.transactions;
create policy "own transactions" on public.transactions for select to authenticated using (business_id = public.my_business());

-- Plan/billing fields are set by us (service role), never by the shop.
revoke update on public.businesses from authenticated;
grant update (name, city, mode, per_dollar, welcome) on public.businesses to authenticated;

-- Find or register a customer. Returns the customer row.
create or replace function public.upsert_customer(p_phone text, p_name text default null)
returns public.customers language plpgsql security definer set search_path = public as $$
declare b uuid := public.my_business(); c public.customers; w int;
begin
  if b is null then raise exception 'not staff'; end if;
  select * into c from public.customers where business_id = b and phone = p_phone;
  if found then return c; end if;
  insert into public.customers (business_id, phone, name) values (b, p_phone, nullif(trim(p_name), '')) returning * into c;
  select welcome into w from public.businesses where id = b;
  if w > 0 then
    insert into public.transactions (business_id, customer_id, staff_id, kind, points) values (b, c.id, auth.uid(), 'welcome', w);
    update public.customers set balance = balance + w where id = c.id returning * into c;
  end if;
  return c;
end $$;

-- Record a visit (stamps) or purchase (points per dollar). Idempotent on p_ref.
create or replace function public.earn(p_customer bigint, p_amount numeric default null, p_ref text default null)
returns public.customers language plpgsql security definer set search_path = public as $$
declare b uuid := public.my_business(); biz public.businesses; c public.customers; pts int; k text;
begin
  select * into biz from public.businesses where id = b;
  if biz.id is null or biz.plan = 'suspended' then raise exception 'inactive'; end if;
  if p_ref is not null and exists (select 1 from public.transactions where business_id = b and client_ref = p_ref) then
    select * into c from public.customers where id = p_customer and business_id = b; return c;
  end if;
  if biz.mode = 'stamps' then pts := 1; k := 'visit';
  else
    if p_amount is null or p_amount <= 0 then raise exception 'amount required'; end if;
    pts := floor(p_amount * biz.per_dollar); k := 'purchase';
  end if;
  -- Anti-abuse: at most one stamp per customer every 2 hours.
  if biz.mode = 'stamps' and exists (select 1 from public.transactions where customer_id = p_customer and kind = 'visit'
      and created_at > now() - interval '2 hours') then raise exception 'too soon'; end if;
  insert into public.transactions (business_id, customer_id, staff_id, kind, points, amount_usd, client_ref)
    select b, id, auth.uid(), k, pts, p_amount, p_ref from public.customers where id = p_customer and business_id = b;
  if not found then raise exception 'no customer'; end if;
  update public.customers set balance = balance + pts, visits = visits + 1, last_visit = now()
    where id = p_customer and business_id = b returning * into c;
  return c;
end $$;

-- Give a reward. Only owners/managers, or cashiers if you allow it in the app with a manager PIN.
create or replace function public.redeem(p_customer bigint, p_reward bigint, p_ref text default null)
returns public.customers language plpgsql security definer set search_path = public as $$
declare b uuid := public.my_business(); r public.rewards; c public.customers;
begin
  if p_ref is not null and exists (select 1 from public.transactions where business_id = b and client_ref = p_ref) then
    select * into c from public.customers where id = p_customer and business_id = b; return c;
  end if;
  select * into r from public.rewards where id = p_reward and business_id = b and active;
  if r.id is null then raise exception 'no reward'; end if;
  update public.customers set balance = balance - r.cost where id = p_customer and business_id = b and balance >= r.cost returning * into c;
  if c.id is null then raise exception 'not enough points'; end if;
  insert into public.transactions (business_id, customer_id, staff_id, kind, points, reward_id, client_ref)
    values (b, p_customer, auth.uid(), 'reward', -r.cost, r.id, p_ref);
  return c;
end $$;

revoke all on function public.upsert_customer(text, text), public.earn(bigint, numeric, text), public.redeem(bigint, bigint, text) from public, anon;
grant execute on function public.upsert_customer(text, text), public.earn(bigint, numeric, text), public.redeem(bigint, bigint, text) to authenticated;

-- Public balance check for a customer's own card page (/c/<business>?phone=...): returns only the number, nothing else.
create or replace function public.check_balance(p_business uuid, p_phone text)
returns int language sql stable security definer set search_path = public as
$$ select balance from public.customers where business_id = p_business and phone = p_phone $$;
grant execute on function public.check_balance(uuid, text) to anon, authenticated;

-- ───────────── Customer card, phone wallets and SMS (added 2026-12-07) ─────────────
-- Every customer gets a random card code (shown under the barcode, used in the card link and as the Wallet pass serial).
create or replace function public.new_card_code() returns text language sql volatile as $$
  -- gen_random_uuid() is built in and uses a secure random source.
  select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + (get_byte(u, i) % 32), 1), '')
  from (select uuid_send(gen_random_uuid()) as u) r, unnest(array[0, 1, 2, 3, 4, 5, 10, 11]) i $$;  -- skips the fixed version bytes
alter table public.customers add column if not exists card_code text unique default public.new_card_code();
update public.customers set card_code = public.new_card_code() where card_code is null;
alter table public.customers alter column card_code set not null;
-- How we reach the customer after each visit: sms works on every phone, including basic ones.
alter table public.customers add column if not exists notify text not null default 'sms' check (notify in ('sms', 'whatsapp', 'none'));
-- Changes whenever the balance changes: Apple Wallet asks "what changed since…".
alter table public.customers add column if not exists updated_at timestamptz not null default now();
create or replace function public.touch_customer() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists customers_touch on public.customers;
create trigger customers_touch before update on public.customers for each row execute function public.touch_customer();

-- Apple Wallet devices that saved a card (filled by the wallet function, read only with the service key).
create table if not exists public.wallet_devices (
  device_id   text not null,
  push_token  text not null,
  card_code   text not null references public.customers (card_code) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (device_id, card_code)
);
alter table public.wallet_devices enable row level security;   -- no policies: only the server (service role) touches it

-- SMS sent, for cost tracking per business.
create table if not exists public.sms_log (
  id          bigint generated always as identity primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  customer_id bigint references public.customers (id) on delete set null,
  body        text not null,
  status      text not null,
  created_at  timestamptz not null default now()
);
alter table public.sms_log enable row level security;
drop policy if exists "own sms" on public.sms_log;
create policy "own sms" on public.sms_log for select to authenticated using (business_id = public.my_business());

-- What the public card page shows. Knowing the 8-character code (from the customer's own link) is the key.
create or replace function public.get_card(p_code text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'code', c.card_code, 'name', c.name, 'balance', c.balance, 'visits', c.visits,
    'business', json_build_object('name', b.name, 'kind', b.kind, 'mode', b.mode),
    'rewards', coalesce((select json_agg(json_build_object('name', r.name, 'cost', r.cost) order by r.cost)
                         from public.rewards r where r.business_id = b.id and r.active), '[]'::json),
    'history', coalesce((select json_agg(x) from (select kind, points, created_at from public.transactions t
                         where t.customer_id = c.id order by created_at desc limit 6) x), '[]'::json))
  from public.customers c join public.businesses b on b.id = c.business_id
  where c.card_code = upper(p_code) and b.plan <> 'suspended' $$;
grant execute on function public.get_card(text) to anon, authenticated;
-- The old phone-based lookup let anyone guess numbers; the card code replaces it.
drop function if exists public.check_balance(uuid, text);

-- ───────────── Self-scan: customer scans the QR on the cashier screen (added 2026-12-07) ─────────────
-- The cashier screen asks for a one-time code every minute; the QR opens card.html#v-<code> on the customer's phone.
create table if not exists public.visit_codes (
  code        text primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  staff_id    uuid references auth.users (id),
  amount_usd  numeric(10,2) check (amount_usd > 0 and amount_usd <= 10000),
  expires_at  timestamptz not null default now() + interval '3 minutes',
  used_by     bigint references public.customers (id),
  used_at     timestamptz
);
alter table public.visit_codes enable row level security;
drop policy if exists "own visit codes" on public.visit_codes;
create policy "own visit codes" on public.visit_codes for select to authenticated using (business_id = public.my_business());
alter table public.transactions drop constraint if exists transactions_kind_check;
alter table public.transactions add constraint transactions_kind_check check (kind in ('welcome', 'visit', 'purchase', 'reward', 'undo', 'adjust'));
alter table public.transactions add column if not exists self_scan boolean not null default false;

create or replace function public.new_visit_code(p_amount numeric default null)
returns text language plpgsql security definer set search_path = public as $$
declare b uuid := public.my_business(); m text; c text;
begin
  if b is null then raise exception 'not staff'; end if;
  select mode into m from public.businesses where id = b and plan <> 'suspended';
  if m is null then raise exception 'inactive'; end if;
  if m = 'points' and (p_amount is null or p_amount <= 0) then raise exception 'amount required'; end if;
  delete from public.visit_codes where business_id = b and expires_at < now() - interval '1 day';
  c := public.new_card_code() || substr(public.new_card_code(), 1, 2);   -- 10 characters
  insert into public.visit_codes (code, business_id, staff_id, amount_usd) values (c, b, auth.uid(), p_amount);
  return c;
end $$;

-- Called from the customer's phone without a login. Give the card code they already have, or their phone number the first time.
create or replace function public.claim_visit(p_code text, p_card text default null, p_phone text default null, p_name text default null)
returns json language plpgsql security definer set search_path = public as $$
declare v public.visit_codes; biz public.businesses; c public.customers; pts int;
begin
  select * into v from public.visit_codes where code = upper(p_code) for update;   -- locks it: two phones can't both use it
  if v.code is null or v.expires_at < now() then return json_build_object('error', 'expired'); end if;
  if v.used_by is not null then return json_build_object('error', 'used'); end if;
  select * into biz from public.businesses where id = v.business_id;
  if p_card is not null then select * into c from public.customers where business_id = v.business_id and card_code = upper(p_card); end if;
  if c.id is null and p_phone ~ '^[1-9][0-9]{8}$' then
    select * into c from public.customers where business_id = v.business_id and phone = p_phone;
    if c.id is null then
      insert into public.customers (business_id, phone, name) values (v.business_id, p_phone, nullif(trim(p_name), '')) returning * into c;
      if biz.welcome > 0 then
        insert into public.transactions (business_id, customer_id, kind, points) values (biz.id, c.id, 'welcome', biz.welcome);
        update public.customers set balance = balance + biz.welcome where id = c.id returning * into c;
      end if;
    end if;
  end if;
  if c.id is null then return json_build_object('error', 'phone'); end if;
  if biz.mode = 'stamps' and exists (select 1 from public.transactions where customer_id = c.id and kind = 'visit' and created_at > now() - interval '2 hours') then
    return json_build_object('error', 'soon');
  end if;
  pts := case when biz.mode = 'stamps' then 1 else floor(v.amount_usd * biz.per_dollar) end;
  insert into public.transactions (business_id, customer_id, staff_id, kind, points, amount_usd, client_ref, self_scan)
    values (biz.id, c.id, v.staff_id, case when biz.mode = 'stamps' then 'visit' else 'purchase' end, pts, v.amount_usd, 'scan:' || v.code, true);
  update public.customers set balance = balance + pts, visits = visits + 1, last_visit = now() where id = c.id returning * into c;
  update public.visit_codes set used_by = c.id, used_at = now() where code = v.code;
  return json_build_object('ok', true, 'points', pts, 'card', c.card_code, 'balance', c.balance);
end $$;
revoke all on function public.new_visit_code(numeric) from public, anon;
grant execute on function public.new_visit_code(numeric) to authenticated;
grant execute on function public.claim_visit(text, text, text, text) to anon, authenticated;
