# TASK-002-SUPABASE-SCHEMA — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Database, phân quyền và kho ảnh cho `/admin`, bằng SQL. Chưa có UI.

## Thay đổi

| File | Nội dung |
| :-- | :-- |
| `supabase/migrations/0001_products.sql` | `admin_users`, `is_admin()`, `products` kèm ràng buộc và RLS, bucket `product-images` |
| `supabase/tests/rls_check.sql` | Kiểm phân quyền, tự rollback |
| `supabase/README.md`, `.env.example` | Hướng dẫn và tên biến |
| `src/lib/categories-sql.test.ts` | So danh mục trong SQL với `categories.ts` |

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 6/6. Trên PGlite: migration chạy hai lần được, `rls_check.sql` đạt và bắt được 8 chỗ cố ý phá.
- QA: đọc toàn bộ SQL, đối chiếu spec và `AGENTS.md`.
- **Chưa kiểm trên project Supabase thật:** `rls_check.sql`, giới hạn 5 MB và loại file của Storage.

## Người làm

Dev `ct`. QA: BA.
