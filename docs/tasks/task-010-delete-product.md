# TASK-010 — Xoá sản phẩm

Dev: ct · QA: PASS 30/12/2026

## Bối cảnh & yêu cầu
Trang quản trị chỉ có thêm, sửa, ẩn. User muốn xoá hẳn sản phẩm cùng ảnh trong kho.

## Thay đổi theo file
- `src/components/admin/ProductForm.tsx`: nút Xoá, hỏi xác nhận, xoá dòng trước rồi xoá ảnh.
- `src/components/admin/Products.tsx`: bỏ món khỏi danh sách, hiện thông báo.
- `src/styles/admin.css`: `.danger`.

## Gates
- `astro check`: 0 lỗi. Lint: sạch. Test: 29/29 (Dev chạy).
- Dev thử hành vi bằng test tạm (jsdom, Supabase giả): 7/7.
- Chưa kiểm: xoá thật trên Supabase, giao diện nút trên trình duyệt.
