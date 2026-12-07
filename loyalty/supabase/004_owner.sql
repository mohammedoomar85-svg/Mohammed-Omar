-- Dhibco: the business owner's dashboard (owner.html). Run after 003_harden.sql. Safe to run again.
-- Owners and managers see only their own business (row level security + my_business()).

-- An undo row points at the row it reverses; unique, so nothing can be undone twice.
alter table public.transactions add column if not exists reverses bigint unique references public.transactions (id);

-- Owners and managers may fix a customer's name and how we reach them; nothing else on that row.
revoke update on public.customers from authenticated;
grant update (name, notify) on public.customers to authenticated;
drop policy if exists "managers edit customers" on public.customers;
create policy "managers edit customers" on public.customers for update to authenticated
  using (business_id = public.my_business() and public.my_role() in ('owner', 'manager'))
  with check (business_id = public.my_business());

create or replace function public.owner_check(p_roles text[] default array['owner', 'manager']) returns uuid
language plpgsql stable security definer set search_path = public as $$
declare b uuid := public.my_business();
begin
  if b is null or not (public.my_role() = any (p_roles)) then raise exception 'not allowed' using errcode = '42501'; end if;
  return b;
end $$;

-- Everything the dashboard's first screen needs, in one call.
create or replace function public.owner_overview() returns json
language plpgsql stable security definer set search_path = public as $$
declare b uuid := public.owner_check();
begin
  return (select json_build_object(
    'business', (select json_build_object('id', x.id, 'name', x.name, 'kind', x.kind, 'city', x.city, 'mode', x.mode, 'per_dollar', x.per_dollar,
                 'welcome', x.welcome, 'plan', x.plan, 'paid_until', x.paid_until, 'price_usd', x.price_usd) from businesses x where x.id = b),
    'role', public.my_role(),
    'customers', (select count(*) from customers where business_id = b),
    'new_30', (select count(*) from customers where business_id = b and joined_at > now() - interval '30 days'),
    'returning', (select count(*) from customers where business_id = b and visits >= 2),
    'lapsed', (select count(*) from customers where business_id = b and last_visit < now() - interval '30 days'),
    'visits_today', (select count(*) from transactions t where business_id = b and kind in ('visit', 'purchase') and created_at >= date_trunc('day', now())
                     and not exists (select 1 from transactions u where u.reverses = t.id)),
    'visits_30', (select count(*) from transactions t where business_id = b and kind in ('visit', 'purchase') and created_at > now() - interval '30 days'
                  and not exists (select 1 from transactions u where u.reverses = t.id)),
    'visits_prev_30', (select count(*) from transactions t where business_id = b and kind in ('visit', 'purchase')
                  and created_at <= now() - interval '30 days' and created_at > now() - interval '60 days' and not exists (select 1 from transactions u where u.reverses = t.id)),
    'self_scan_30', (select count(*) from transactions where business_id = b and self_scan and created_at > now() - interval '30 days'),
    'rewards_30', (select count(*) from transactions t where business_id = b and kind = 'reward' and created_at > now() - interval '30 days'
                   and not exists (select 1 from transactions u where u.reverses = t.id)),
    'sales_30', (select coalesce(sum(amount_usd), 0) from transactions t where business_id = b and created_at > now() - interval '30 days'
                 and kind in ('visit', 'purchase') and not exists (select 1 from transactions u where u.reverses = t.id)),
    'sms_30', (select count(*) from sms_log where business_id = b and created_at > now() - interval '30 days')));
end $$;

create or replace function public.owner_daily(p_days int default 30)
returns table (day date, visits bigint, new_customers bigint, rewards bigint)
language plpgsql stable security definer set search_path = public as $$
declare b uuid := public.owner_check();
begin
  return query
  select d::date,
    (select count(*) from transactions t where t.business_id = b and t.kind in ('visit', 'purchase') and t.created_at >= d and t.created_at < d + interval '1 day'
       and not exists (select 1 from transactions u where u.reverses = t.id)),
    (select count(*) from customers c where c.business_id = b and c.joined_at >= d and c.joined_at < d + interval '1 day'),
    (select count(*) from transactions t where t.business_id = b and t.kind = 'reward' and t.created_at >= d and t.created_at < d + interval '1 day'
       and not exists (select 1 from transactions u where u.reverses = t.id))
  from generate_series(current_date - (least(greatest(p_days, 7), 90) - 1), current_date, interval '1 day') d;
end $$;

-- Latest activity with who did it, so the owner can check the cashiers.
create or replace function public.owner_activity(p_limit int default 50)
returns table (id bigint, created_at timestamptz, kind text, points int, amount_usd numeric, self_scan boolean, customer_name text, customer_phone text,
               staff_name text, reward text, undone boolean, reverses bigint)
language plpgsql stable security definer set search_path = public as $$
declare b uuid := public.owner_check();
begin
  return query
  select t.id, t.created_at, t.kind, t.points, t.amount_usd, t.self_scan, c.name, c.phone,
    coalesce(s.name, split_part(u.email, '@', 1)), r.name,
    exists (select 1 from transactions x where x.reverses = t.id), t.reverses
  from transactions t join customers c on c.id = t.customer_id
  left join staff s on s.user_id = t.staff_id left join auth.users u on u.id = t.staff_id
  left join rewards r on r.id = t.reward_id
  where t.business_id = b order by t.created_at desc limit least(greatest(p_limit, 1), 200);
end $$;

-- Reverse a mistaken stamp, purchase or reward (within 7 days). Writes an 'undo' row; the original stays for the record.
create or replace function public.owner_undo(p_tx bigint) returns json
language plpgsql security definer set search_path = public as $$
declare b uuid := public.owner_check(); t transactions; c customers;
begin
  select * into t from transactions where id = p_tx and business_id = b for update;
  if t.id is null or t.kind not in ('visit', 'purchase', 'reward', 'welcome') then raise exception 'cannot undo'; end if;
  if t.created_at < now() - interval '7 days' then raise exception 'too old to undo'; end if;
  if exists (select 1 from transactions where reverses = t.id) then raise exception 'already undone'; end if;
  update customers set balance = balance - t.points, visits = visits - case when t.kind in ('visit', 'purchase') then 1 else 0 end
    where id = t.customer_id and balance - t.points >= 0 returning * into c;
  if c.id is null then raise exception 'customer already spent these points'; end if;
  insert into transactions (business_id, customer_id, staff_id, kind, points, reverses) values (b, t.customer_id, auth.uid(), 'undo', -t.points, t.id);
  return json_build_object('balance', c.balance);
end $$;

-- Staff with their email and how much they did this month.
create or replace function public.owner_staff()
returns table (user_id uuid, email text, name text, role text, actions_30 bigint, last_action timestamptz, is_me boolean)
language plpgsql stable security definer set search_path = public as $$
declare b uuid := public.owner_check();
begin
  return query
  select s.user_id, u.email::text, s.name, s.role,
    (select count(*) from transactions t where t.staff_id = s.user_id and t.business_id = b and t.created_at > now() - interval '30 days'),
    (select max(t.created_at) from transactions t where t.staff_id = s.user_id and t.business_id = b), s.user_id = auth.uid()
  from staff s join auth.users u on u.id = s.user_id where s.business_id = b
  order by case s.role when 'owner' then 0 when 'manager' then 1 else 2 end, s.name;
end $$;

create or replace function public.owner_invites() returns table (email text, role text, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare b uuid := public.owner_check();
begin
  return query select i.email, i.role, i.created_at from staff_invites i where i.business_id = b order by i.created_at desc;
end $$;

-- Owners add managers and cashiers; managers add cashiers. Someone who already works elsewhere is not moved.
create or replace function public.owner_invite(p_email text, p_role text, p_name text default null) returns text
language plpgsql security definer set search_path = public as $$
declare b uuid := public.owner_check(); u uuid; e text := lower(trim(p_email));
begin
  if p_role not in ('manager', 'cashier') then raise exception 'role must be manager or cashier'; end if;
  if p_role = 'manager' and public.my_role() <> 'owner' then raise exception 'only the owner adds managers' using errcode = '42501'; end if;
  select id into u from auth.users where lower(email) = e;
  if u is not null then
    if exists (select 1 from staff where user_id = u and business_id <> b) then raise exception 'this person works at another business'; end if;
    insert into staff (user_id, business_id, role, name) values (u, b, p_role, nullif(trim(p_name), ''))
      on conflict (user_id) do update set role = excluded.role, name = coalesce(excluded.name, staff.name)
      where staff.role <> 'owner';
    return 'joined';
  end if;
  insert into staff_invites (email, business_id, role) values (e, b, p_role)
    on conflict (email, business_id) do update set role = excluded.role;
  return 'invited';
end $$;

create or replace function public.owner_cancel_invite(p_email text) returns void
language plpgsql security definer set search_path = public as $$
declare b uuid := public.owner_check();
begin delete from staff_invites where business_id = b and email = lower(trim(p_email)); end $$;

create or replace function public.owner_update_staff(p_user uuid, p_name text, p_role text) returns void
language plpgsql security definer set search_path = public as $$
declare b uuid := public.owner_check(array['owner']);
begin
  if p_role not in ('manager', 'cashier') then raise exception 'role must be manager or cashier'; end if;
  update staff set name = nullif(trim(p_name), ''), role = p_role where user_id = p_user and business_id = b and role <> 'owner';
end $$;

create or replace function public.owner_remove_staff(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare b uuid := public.owner_check(array['owner']);
begin
  delete from staff where user_id = p_user and business_id = b and role <> 'owner' and user_id <> auth.uid();
end $$;

do $$ declare f text; begin
  foreach f in array array['owner_check(text[])', 'owner_overview()', 'owner_daily(int)', 'owner_activity(int)', 'owner_undo(bigint)',
    'owner_staff()', 'owner_invites()', 'owner_invite(text, text, text)', 'owner_cancel_invite(text)', 'owner_update_staff(uuid, text, text)',
    'owner_remove_staff(uuid)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
