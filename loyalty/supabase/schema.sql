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
