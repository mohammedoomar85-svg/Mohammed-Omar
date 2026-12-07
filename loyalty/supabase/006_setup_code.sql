-- Dhibco: the site is public now, so becoming the first platform admin needs a one-time setup code. Run after 005_cashier.sql.
-- The code is made here and read once by the platform owner (select code from public.platform_setup); it is deleted when used.
create table if not exists public.platform_setup (code text primary key);
alter table public.platform_setup enable row level security;   -- no policies: nobody reads it through the API
revoke all on public.platform_setup from anon, authenticated;
insert into public.platform_setup (code)
  select public.new_card_code() || public.new_card_code() where not exists (select 1 from public.platform_setup)
    and not exists (select 1 from public.platform_admins);

drop function if exists public.claim_first_admin();
create or replace function public.claim_first_admin(p_code text default null) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  perform pg_advisory_xact_lock(424242);
  if exists (select 1 from public.platform_admins) then return public.is_platform_admin(); end if;
  if p_code is null or not exists (select 1 from public.platform_setup where code = upper(trim(p_code))) then return false; end if;
  insert into public.platform_admins (user_id) values (auth.uid());
  delete from public.platform_setup where true;   -- Supabase refuses a DELETE with no WHERE
  return true;
end $$;
revoke all on function public.claim_first_admin(text) from public, anon;
grant execute on function public.claim_first_admin(text) to authenticated;
