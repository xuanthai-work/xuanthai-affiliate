-- Kiểm phân quyền. Chạy trong SQL Editor sau migration.
-- Đạt: hiện dòng "RLS check: đạt". Sai: báo lỗi "RLS check: <điều kiện>".
-- Mọi dữ liệu thử nằm trong transaction và bị huỷ ở cuối.
begin;

insert into auth.users (id) values
  ('00000000-0000-4000-8000-00000000000a'),
  ('00000000-0000-4000-8000-00000000000b');
insert into public.admin_users (user_id) values ('00000000-0000-4000-8000-00000000000a');

insert into public.products
  (slug, title, category, images, affiliate_url, used_since, pros, cons, status, published_at)
values
  ('rls-check-published', 'Thử', 'suc-khoe', '{a.webp}', 'https://shopee.vn/', '2025-01', '{a}', '{b}', 'published', now()),
  ('rls-check-hidden', 'Thử', 'suc-khoe', '{a.webp}', 'https://shopee.vn/', '2025-01', '{a}', '{b}', 'hidden', now());
insert into public.products (slug, title, category) values ('rls-check-draft', 'Thử', 'suc-khoe');

-- Khách -----------------------------------------------------------------------

select set_config('request.jwt.claims', '{"role":"anon"}', true);
set local role anon;

do $$
begin
  if not exists (select 1 from public.products where slug = 'rls-check-published') then
    raise exception 'RLS check: khách phải thấy sản phẩm published';
  end if;
  if exists (select 1 from public.products where status <> 'published') then
    raise exception 'RLS check: khách không được thấy sản phẩm draft hoặc hidden';
  end if;

  begin
    insert into public.products (slug, title, category) values ('rls-check-anon', 'Thử', 'suc-khoe');
    raise exception 'RLS check: khách không được thêm sản phẩm';
  exception when insufficient_privilege then null;
  end;

  begin
    update public.products set title = 'Sửa' where slug = 'rls-check-published';
    if found then
      raise exception 'RLS check: khách không được sửa sản phẩm';
    end if;
  exception when insufficient_privilege then null;
  end;

  begin
    delete from public.products where slug = 'rls-check-published';
    if found then
      raise exception 'RLS check: khách không được xoá sản phẩm';
    end if;
  exception when insufficient_privilege then null;
  end;

  begin
    perform 1 from public.admin_users;
    raise exception 'RLS check: khách không được đọc admin_users';
  exception when insufficient_privilege then null;
  end;
end;
$$;

-- User đã đăng nhập, không phải admin -----------------------------------------

select set_config(
  'request.jwt.claims',
  '{"role":"authenticated","sub":"00000000-0000-4000-8000-00000000000b"}',
  true
);
set local role authenticated;

do $$
begin
  if not exists (select 1 from public.products where slug = 'rls-check-published') then
    raise exception 'RLS check: user thường phải thấy sản phẩm published';
  end if;
  if exists (select 1 from public.products where status <> 'published') then
    raise exception 'RLS check: user thường không được thấy sản phẩm draft hoặc hidden';
  end if;

  begin
    insert into public.products (slug, title, category) values ('rls-check-user', 'Thử', 'suc-khoe');
    raise exception 'RLS check: user thường không được thêm sản phẩm';
  exception when insufficient_privilege then null;
  end;

  begin
    update public.products set title = 'Sửa' where slug = 'rls-check-published';
    if found then
      raise exception 'RLS check: user thường không được sửa sản phẩm';
    end if;
  exception when insufficient_privilege then null;
  end;

  begin
    delete from public.products where slug = 'rls-check-published';
    if found then
      raise exception 'RLS check: user thường không được xoá sản phẩm';
    end if;
  exception when insufficient_privilege then null;
  end;

  begin
    perform 1 from public.admin_users;
    raise exception 'RLS check: user thường không được đọc admin_users';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into public.admin_users (user_id) values ('00000000-0000-4000-8000-00000000000b');
    raise exception 'RLS check: user thường không được tự thêm mình vào admin_users';
  exception when insufficient_privilege then null;
  end;
end;
$$;

-- Admin -----------------------------------------------------------------------

select set_config(
  'request.jwt.claims',
  '{"role":"authenticated","sub":"00000000-0000-4000-8000-00000000000a"}',
  true
);

do $$
begin
  if (select count(*) from public.products where slug like 'rls-check-%') <> 3 then
    raise exception 'RLS check: admin phải thấy sản phẩm ở mọi trạng thái';
  end if;

  begin
    insert into public.products (slug, title, category) values ('rls-check-admin', 'Thử', 'suc-khoe');
  exception when insufficient_privilege then
    raise exception 'RLS check: admin phải thêm được sản phẩm';
  end;

  update public.products set title = 'Sửa' where slug = 'rls-check-admin';
  if not found then
    raise exception 'RLS check: admin phải sửa được sản phẩm';
  end if;

  delete from public.products where slug = 'rls-check-admin';
  if not found then
    raise exception 'RLS check: admin phải xoá được sản phẩm';
  end if;

  begin
    update public.products set cons = '{}' where slug = 'rls-check-published';
    raise exception 'RLS check: sản phẩm published thiếu cons phải bị từ chối';
  exception when check_violation then null;
  end;

  begin
    update public.products set affiliate_url = 'https://shopee.vn.example.com/' where slug = 'rls-check-draft';
    raise exception 'RLS check: affiliate_url host lạ phải bị từ chối';
  exception when check_violation then null;
  end;
end;
$$;

rollback;

select 'RLS check: đạt' as ket_qua;
