-- «قيد التحقيق»: case 108 «المخطوطة الأخيرة». Run after 005_tahqeeq.sql.
-- Not on sale yet (active = false): it opens with the owner's code and with free codes from /admin/.
-- Set active = true and add it to site/catalog.js when the photos are in and it is ready to sell.
insert into public.fzk_products (id, kind, name_ar, price_kwd, old_price_kwd, active, stock, sort, opens) values
  ('108-case', 'physical', 'القضية 108 · «المخطوطة الأخيرة»', 6.900, null, false, null, 2, '108')
on conflict (id) do update set name_ar = excluded.name_ar, opens = excluded.opens;
-- Keys: run mystery/out/case-keys.sql written by «node mystery/build108.mjs».
