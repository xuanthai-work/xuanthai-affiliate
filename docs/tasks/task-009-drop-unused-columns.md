# TASK-009 — Xoá cột sản phẩm không dùng

Dev: ct · QA: PASS 30/12/2026

## Bối cảnh & yêu cầu
Sau TASK-008, ba cột `used_since`, `pros`, `cons` không còn dùng. User xác nhận DB chưa có dữ liệu sản phẩm và yêu cầu xoá.

## Thay đổi theo file
- `supabase/migrations/0003_drop_unused_product_columns.sql`: `drop column if exists` ba cột.

## Gates
- Test: 29/29 (Dev chạy).
- SQL trên PGlite (Dev): 0001 → 0003 hai vòng không lỗi, `rls_check` đạt.
- Chưa kiểm: Supabase thật.
