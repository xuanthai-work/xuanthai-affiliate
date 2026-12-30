# TASK-008 — Rút gọn thông tin sản phẩm

Dev: ct · QA: PASS 30/12/2026

## Bối cảnh & yêu cầu
User bỏ "Dùng từ", "Điểm được", "Điểm chưa được". Một sản phẩm còn: tên, slug, danh mục, ảnh, link, mô tả (bắt buộc khi đăng).

## Thay đổi theo file
- `supabase/migrations/0002_simplify_product_fields.sql`: ràng buộc đăng mới (`not valid`), giữ cột cũ.
- `supabase/tests/rls_check.sql`: theo ràng buộc mới.
- `src/lib/product-form.ts`, `product-form.test.ts`: bỏ ba trường, thêm `Thiếu mô tả`.
- `src/lib/public-products.ts`, `src/components/shop/ProductPage.tsx`, `src/components/admin/ProductForm.tsx`: bỏ ba trường, nhãn "Mô tả".
- `src/styles/global.css`: xoá CSS không còn dùng.
- `src/data/site.ts`, `src/pages/gioi-thieu.astro`: bỏ câu "kèm cả điểm chưa được".
- `affiliate-brief-v2.md`: cập nhật phạm vi (BA).

## Gates
- `astro check`: 0 lỗi. Lint: sạch. Test: 29/29 (Dev chạy).
- SQL chạy thử trên PGlite (Dev): 0001 + 0002 hai lần không lỗi, `rls_check` đạt.
- Chưa kiểm: giao diện trên trình duyệt, migration trên Supabase thật.
