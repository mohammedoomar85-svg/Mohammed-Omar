-- Dhibco: the cashier screen (index.html) on the real database. Run after 004_owner.sql. Safe to run again.

-- One undo for everyone. Owners and managers: any entry from the last 7 days. Cashiers: only their own, from the last 15 minutes.
create or replace function public.undo_tx(p_business uuid, p_tx bigint, p_max interval, p_only uuid) returns json
language plpgsql security definer set search_path = public as $$
declare t transactions; c customers;
begin
  select * into t from transactions where id = p_tx and business_id = p_business for update;
  if t.id is null or t.kind not in ('visit', 'purchase', 'reward', 'welcome') then raise exception 'cannot undo'; end if;
  if p_only is not null and t.staff_id is distinct from p_only then raise exception 'not your entry' using errcode = '42501'; end if;
  if t.created_at < now() - p_max then raise exception 'too old to undo'; end if;
  if exists (select 1 from transactions where reverses = t.id) then raise exception 'already undone'; end if;
  update customers set balance = balance - t.points, visits = visits - case when t.kind in ('visit', 'purchase') then 1 else 0 end
    where id = t.customer_id and balance - t.points >= 0 returning * into c;
  if c.id is null then raise exception 'customer already spent these points'; end if;
  insert into transactions (business_id, customer_id, staff_id, kind, points, reverses) values (p_business, t.customer_id, auth.uid(), 'undo', -t.points, t.id);
  return json_build_object('balance', c.balance);
end $$;
revoke all on function public.undo_tx(uuid, bigint, interval, uuid) from public, anon, authenticated;

create or replace function public.owner_undo(p_tx bigint) returns json
language sql security definer set search_path = public as $$ select public.undo_tx(public.owner_check(), p_tx, interval '7 days', null) $$;

create or replace function public.staff_undo(p_tx bigint) returns json
language plpgsql security definer set search_path = public as $$
declare b uuid := public.my_business(); r text := public.my_role();
begin
  if b is null then raise exception 'not staff' using errcode = '42501'; end if;
  if r in ('owner', 'manager') then return public.undo_tx(b, p_tx, interval '7 days', null); end if;
  return public.undo_tx(b, p_tx, interval '15 minutes', auth.uid());
end $$;
revoke all on function public.owner_undo(bigint), public.staff_undo(bigint) from public, anon;
grant execute on function public.owner_undo(bigint), public.staff_undo(bigint) to authenticated;

-- The customer's card page: add the last 3 digits of the phone (the code alone is the key, so never the whole number),
-- reward names in the history, and leave out entries that were undone.
create or replace function public.get_card(p_code text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'code', c.card_code, 'name', c.name, 'balance', c.balance, 'visits', c.visits, 'phone_last', right(c.phone, 3),
    'business', json_build_object('name', b.name, 'kind', b.kind, 'mode', b.mode),
    'rewards', coalesce((select json_agg(json_build_object('name', r.name, 'cost', r.cost) order by r.cost)
                         from public.rewards r where r.business_id = b.id and r.active), '[]'::json),
    'history', coalesce((select json_agg(x) from (select t.kind, t.points, t.created_at, r.name as reward from public.transactions t
                         left join public.rewards r on r.id = t.reward_id
                         where t.customer_id = c.id and t.kind <> 'undo' and not exists (select 1 from public.transactions u where u.reverses = t.id)
                         order by t.created_at desc limit 6) x), '[]'::json))
  from public.customers c join public.businesses b on b.id = c.business_id
  where c.card_code = upper(p_code) and b.plan <> 'suspended' $$;
grant execute on function public.get_card(text) to anon, authenticated;
