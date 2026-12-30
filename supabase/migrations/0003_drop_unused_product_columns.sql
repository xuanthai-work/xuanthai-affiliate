-- Xoá ba cột không còn dùng. Chạy lại được.
begin;
alter table public.products
  drop column if exists used_since,
  drop column if exists pros,
  drop column if exists cons;
commit;
