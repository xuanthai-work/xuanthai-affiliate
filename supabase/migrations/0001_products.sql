-- Sản phẩm, phân quyền và kho ảnh. Chạy lại được nhiều lần, không mất dữ liệu.
begin;

-- Người được quản trị ---------------------------------------------------------

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from public, anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

-- Supabase cấp sẵn execute cho anon, nên phải thu hồi đích danh.
revoke all on function public.is_admin() from public, anon, authenticated;
grant execute on function public.is_admin() to authenticated;

-- Sản phẩm --------------------------------------------------------------------

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    constraint products_slug_format check (slug ~ '^[a-z0-9-]+$'),
  title text not null
    constraint products_title_not_blank check (title ~ '\S'),
  -- Khớp với src/data/categories.ts, có test so hai danh sách.
  category text not null
    constraint products_category_known check (category in (
      'dien-thoai-phu-kien',
      'may-tinh-laptop',
      'dien-tu-cong-nghe',
      'dien-may-gia-dung',
      'nha-cua-doi-song',
      'thoi-trang-nam',
      'thoi-trang-nu',
      'giay-dep',
      'tui-xach-phu-kien',
      'sac-dep-cham-soc-ca-nhan',
      'suc-khoe',
      'me-be',
      'thuc-pham-do-uong',
      'the-thao-da-ngoai',
      'o-to-xe-may-xe-dap',
      'sach-van-phong-pham',
      'do-choi-so-thich',
      'thu-cung',
      'dung-cu-sua-chua',
      'qua-tang-luu-niem'
    )),
  -- Đường dẫn trong bucket product-images.
  images text[] not null default '{}',
  affiliate_url text
    constraint products_affiliate_url_shopee check (affiliate_url ~ '^https://(s\.)?shopee\.vn/'),
  used_since text
    constraint products_used_since_format check (used_since ~ '^\d{4}-(0[1-9]|1[0-2])$'),
  pros text[] not null default '{}',
  cons text[] not null default '{}',
  body text not null default '',
  status text not null default 'draft'
    constraint products_status_known check (status in ('draft', 'published', 'hidden')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_published_complete check (
    status <> 'published'
    or (
      cardinality(images) > 0
      and cardinality(pros) > 0
      and cardinality(cons) > 0
      and affiliate_url is not null
      and used_since is not null
      and published_at is not null
    )
  )
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_updated_at() from public, anon, authenticated;

create or replace trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated;
grant select on public.products to anon;
grant select, insert, update, delete on public.products to authenticated;

drop policy if exists "Ai cũng đọc được sản phẩm đã đăng" on public.products;
create policy "Ai cũng đọc được sản phẩm đã đăng" on public.products
  for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Admin toàn quyền với sản phẩm" on public.products;
create policy "Admin toàn quyền với sản phẩm" on public.products
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- Kho ảnh ---------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5 * 1024 * 1024,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- `for all` gồm cả select: Storage cần đọc được dòng thì mới sửa, xoá được.
-- Khách xem ảnh qua URL công khai của bucket, không cần policy.
drop policy if exists "Admin quản lý ảnh sản phẩm" on storage.objects;
create policy "Admin quản lý ảnh sản phẩm" on storage.objects
  for all to authenticated
  using (bucket_id = 'product-images' and (select public.is_admin()))
  with check (bucket_id = 'product-images' and (select public.is_admin()));

commit;
