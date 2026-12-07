-- Dhibco Super Admin: you (the platform owner) see every business, record subscription payments, invite owners.
-- Run after schema.sql. Safe to run again. Every admin action goes through a function that checks is_platform_admin().

create table if not exists public.platform_admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.platform_admins enable row level security;

create or replace function public.is_platform_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.platform_admins where user_id = auth.uid()) $$;
drop policy if exists "admins see admins" on public.platform_admins;
create policy "admins see admins" on public.platform_admins for select to authenticated using (public.is_platform_admin());

-- The very first person to sign in to the admin page becomes admin; after that, only an admin can add another.
create or replace function public.claim_first_admin() returns boolean language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  perform pg_advisory_xact_lock(424242);
  if exists (select 1 from public.platform_admins) then return public.is_platform_admin(); end if;
  insert into public.platform_admins (user_id) values (auth.uid());
  return true;
end $$;

-- Business details only the platform sets.
alter table public.businesses add column if not exists owner_name  text check (char_length(owner_name) <= 60);
alter table public.businesses add column if not exists owner_phone text check (owner_phone ~ '^[1-9][0-9]{8}$');
alter table public.businesses add column if not exists price_usd   numeric(8,2) not null default 10 check (price_usd >= 0);
alter table public.businesses add column if not exists notes       text check (char_length(notes) <= 500);

create table if not exists public.payments (
  id          bigint generated always as identity primary key,
  business_id uuid not null references public.businesses (id) on delete cascade,
  amount_usd  numeric(10,2) not null check (amount_usd > 0),
  method      text not null check (method in ('evc', 'zaad', 'edahab', 'sahal', 'cash', 'bank', 'other')),
  reference   text check (char_length(reference) <= 60),
  months      int not null check (months between 1 and 24),
  paid_at     timestamptz not null default now(),
  recorded_by uuid references auth.users (id) default auth.uid()
);
alter table public.payments enable row level security;
drop policy if exists "admins read payments" on public.payments;
create policy "admins read payments" on public.payments for select to authenticated using (public.is_platform_admin());
drop policy if exists "owners read own payments" on public.payments;
create policy "owners read own payments" on public.payments for select to authenticated using (business_id = public.my_business() and public.my_role() = 'owner');

-- Owner/staff invitations by email: when that person signs up (or already has an account) they join the business.
create table if not exists public.staff_invites (
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  business_id uuid not null references public.businesses (id) on delete cascade,
  role        text not null default 'owner' check (role in ('owner', 'manager', 'cashier')),
  created_at  timestamptz not null default now(),
  primary key (email, business_id)
);
alter table public.staff_invites enable row level security;
drop policy if exists "admins read invites" on public.staff_invites;
create policy "admins read invites" on public.staff_invites for select to authenticated using (public.is_platform_admin());

create or replace function public.join_invited_business() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.staff (user_id, business_id, role)
    select new.id, i.business_id, i.role from public.staff_invites i where lower(i.email) = lower(new.email)
    order by i.created_at limit 1
  on conflict (user_id) do nothing;
  delete from public.staff_invites where lower(email) = lower(new.email);
  return new;
end $$;
drop trigger if exists on_auth_user_join_business on auth.users;
create trigger on_auth_user_join_business after insert on auth.users for each row execute function public.join_invited_business();

-- ───────────── Admin functions ─────────────
create or replace function public.admin_check() returns void language plpgsql stable security definer set search_path = public as $$
begin if not public.is_platform_admin() then raise exception 'not platform admin' using errcode = '42501'; end if; end $$;

-- One row per business with its health numbers.
create or replace function public.admin_overview()
returns table (id uuid, name text, kind text, city text, plan text, paid_until date, price_usd numeric, owner_name text, owner_phone text,
               notes text, created_at timestamptz, customers bigint, visits_30 bigint, visits_prev_30 bigint, rewards_30 bigint,
               last_activity timestamptz, sms_30 bigint, staff bigint, paid_total numeric, invites text[])
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.admin_check();
  return query
  select b.id, b.name, b.kind, b.city, b.plan, b.paid_until, b.price_usd, b.owner_name, b.owner_phone, b.notes, b.created_at,
    (select count(*) from customers c where c.business_id = b.id),
    (select count(*) from transactions t where t.business_id = b.id and t.kind in ('visit', 'purchase') and t.created_at > now() - interval '30 days'),
    (select count(*) from transactions t where t.business_id = b.id and t.kind in ('visit', 'purchase') and t.created_at <= now() - interval '30 days' and t.created_at > now() - interval '60 days'),
    (select count(*) from transactions t where t.business_id = b.id and t.kind = 'reward' and t.created_at > now() - interval '30 days'),
    (select max(t.created_at) from transactions t where t.business_id = b.id),
    (select count(*) from sms_log s where s.business_id = b.id and s.created_at > now() - interval '30 days'),
    (select count(*) from staff s where s.business_id = b.id),
    (select coalesce(sum(p.amount_usd), 0) from payments p where p.business_id = b.id),
    (select coalesce(array_agg(i.email order by i.created_at), '{}') from staff_invites i where i.business_id = b.id)
  from businesses b order by b.created_at desc;
end $$;

-- Visits per day across all businesses, for the chart.
create or replace function public.admin_daily(p_days int default 30)
returns table (day date, visits bigint, new_customers bigint) language plpgsql stable security definer set search_path = public as $$
begin
  perform public.admin_check();
  return query
  select d::date,
    (select count(*) from transactions t where t.kind in ('visit', 'purchase') and t.created_at >= d and t.created_at < d + interval '1 day'),
    (select count(*) from customers c where c.joined_at >= d and c.joined_at < d + interval '1 day')
  from generate_series(current_date - (least(greatest(p_days, 7), 120) - 1), current_date, interval '1 day') d;
end $$;

-- Create (p_id null) or edit a business. New businesses start on a 30-day trial.
create or replace function public.admin_save_business(p_id uuid, p_name text, p_kind text, p_city text, p_owner_name text,
  p_owner_phone text, p_price numeric, p_notes text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v uuid;
begin
  perform public.admin_check();
  if p_id is null then
    insert into businesses (name, kind, city, owner_name, owner_phone, price_usd, notes, plan, paid_until)
    values (trim(p_name), p_kind, nullif(trim(p_city), ''), nullif(trim(p_owner_name), ''), nullif(p_owner_phone, ''), coalesce(p_price, 10), nullif(trim(p_notes), ''),
            'trial', current_date + 30)
    returning id into v;
    insert into rewards (business_id, name, cost) values (v, case p_kind when 'salon' then 'Timo-jaris bilaash' when 'restaurant' then 'Cunto bilaash' else 'Shaah/Kafee bilaash' end, 10);
  else
    update businesses set name = trim(p_name), kind = p_kind, city = nullif(trim(p_city), ''), owner_name = nullif(trim(p_owner_name), ''),
      owner_phone = nullif(p_owner_phone, ''), price_usd = coalesce(p_price, price_usd), notes = nullif(trim(p_notes), '')
    where id = p_id returning id into v;
    if v is null then raise exception 'no business'; end if;
  end if;
  return v;
end $$;

create or replace function public.admin_set_plan(p_business uuid, p_plan text) returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.admin_check();
  update businesses set plan = p_plan where id = p_business;
end $$;

-- A payment extends the subscription from today or from the current end date, whichever is later.
create or replace function public.admin_record_payment(p_business uuid, p_amount numeric, p_method text, p_reference text, p_months int)
returns date language plpgsql security definer set search_path = public as $$
declare d date;
begin
  perform public.admin_check();
  insert into payments (business_id, amount_usd, method, reference, months) values (p_business, p_amount, p_method, nullif(trim(p_reference), ''), p_months);
  update businesses set paid_until = greatest(coalesce(paid_until, current_date), current_date) + (p_months || ' months')::interval,
    plan = case when plan in ('trial', 'suspended') then 'basic' else plan end
  where id = p_business returning paid_until into d;
  return d;
end $$;

create or replace function public.admin_payments(p_business uuid default null)
returns table (id bigint, business_id uuid, business text, amount_usd numeric, method text, reference text, months int, paid_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.admin_check();
  return query select p.id, p.business_id, b.name, p.amount_usd, p.method, p.reference, p.months, p.paid_at
    from payments p join businesses b on b.id = p.business_id
    where p_business is null or p.business_id = p_business order by p.paid_at desc limit 200;
end $$;

-- Invite the owner (or staff) by email. If they already have an account they join right away.
create or replace function public.admin_invite(p_business uuid, p_email text, p_role text default 'owner')
returns text language plpgsql security definer set search_path = public as $$
declare u uuid;
begin
  perform public.admin_check();
  select id into u from auth.users where lower(email) = lower(trim(p_email));
  if u is not null then
    insert into staff (user_id, business_id, role) values (u, p_business, p_role)
      on conflict (user_id) do update set business_id = excluded.business_id, role = excluded.role;
    return 'joined';
  end if;
  insert into staff_invites (email, business_id, role) values (lower(trim(p_email)), p_business, p_role)
    on conflict (email, business_id) do update set role = excluded.role;
  return 'invited';
end $$;

create or replace function public.admin_cancel_invite(p_business uuid, p_email text) returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.admin_check();
  delete from staff_invites where business_id = p_business and email = lower(trim(p_email));
end $$;

-- Only signed-in users may call these, and each one checks for platform admin itself.
do $$ declare f text; begin
  foreach f in array array['claim_first_admin()', 'admin_check()', 'admin_overview()', 'admin_daily(int)',
    'admin_save_business(uuid, text, text, text, text, text, numeric, text)', 'admin_set_plan(uuid, text)',
    'admin_record_payment(uuid, numeric, text, text, int)', 'admin_payments(uuid)', 'admin_invite(uuid, text, text)',
    'admin_cancel_invite(uuid, text)', 'join_invited_business()'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    if f <> 'join_invited_business()' then execute format('grant execute on function public.%s to authenticated', f); end if;
  end loop;
end $$;
