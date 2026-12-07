-- Applied 2026-12-07 after Supabase's security check. Run after 002_platform_admin.sql.
alter function public.new_card_code() set search_path = public;
-- Signed-out visitors don't need to ask "which business am I / am I admin".
revoke all on function public.is_platform_admin(), public.my_business(), public.my_role() from public, anon;
grant execute on function public.is_platform_admin(), public.my_business(), public.my_role() to authenticated;
-- Internal helpers: only the database itself uses these.
revoke all on function public.join_invited_business(), public.touch_customer(), public.new_card_code() from public, anon, authenticated;
