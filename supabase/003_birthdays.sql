-- Applied 2026-12-02. Children's birthdays shared by parents (with consent) at checkout or on /birthday/.
create table if not exists public.birthdays (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  parent_name text check (char_length(parent_name) <= 80),
  parent_phone text not null check (parent_phone ~ '^[0-9]{8}$'),
  child_name text not null check (char_length(child_name) between 1 and 40),
  birth_day smallint not null check (birth_day between 1 and 31),
  birth_month smallint not null check (birth_month between 1 and 12),
  birth_year smallint check (birth_year between 2005 and 2035),
  gender text check (gender in ('b', 'g')),
  order_no text check (char_length(order_no) <= 20),
  consent boolean not null check (consent),
  source text not null default 'checkout' check (char_length(source) <= 20)
);
alter table public.birthdays enable row level security;
drop policy if exists "add birthday" on public.birthdays;
create policy "add birthday" on public.birthdays for insert to anon, authenticated with check (consent);
create index if not exists birthdays_month_day on public.birthdays (birth_month, birth_day);
create or replace view public.birthdays_upcoming with (security_invoker = true) as
select *, make_date(extract(year from now())::int + case when (birth_month, birth_day) < (extract(month from now())::int, extract(day from now())::int) then 1 else 0 end,
                     birth_month, least(birth_day, 28 + case when birth_month = 2 then 0 else 2 end)) as next_birthday
from public.birthdays;
revoke all on public.birthdays from anon, authenticated;
grant insert (parent_name, parent_phone, child_name, birth_day, birth_month, birth_year, gender, order_no, consent, source) on public.birthdays to anon, authenticated;
revoke all on public.birthdays_upcoming from anon, authenticated;

-- Birthdays in the next 14 days (run in the Supabase SQL editor):
-- select child_name, parent_name, parent_phone, next_birthday from public.birthdays_upcoming
-- where next_birthday between current_date and current_date + 14 order by next_birthday;
