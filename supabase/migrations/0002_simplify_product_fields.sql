-- Bỏ "dùng từ", "điểm được", "điểm chưa được" khỏi điều kiện đăng, thêm mô tả. Chạy lại được.
-- Các cột used_since, pros, cons ở lại, app không đọc và không ghi nữa.
begin;

alter table public.products drop constraint if exists products_published_complete;
-- not valid: dòng đã đăng trước đó mà mô tả trống không làm migration hỏng; mọi lần ghi sau vẫn bị kiểm.
alter table public.products add constraint products_published_complete check (
  status <> 'published'
  or (
    cardinality(images) > 0
    and affiliate_url is not null
    and body ~ '\S'
    and published_at is not null
  )
) not valid;

commit;
