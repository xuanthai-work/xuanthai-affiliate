# TASK-011: Ghim thanh nút, ô Mô tả tự giãn

- Ngày: 31/12/2026
- Kết quả: **PASS**
- Dev: ct

## Bối cảnh & yêu cầu

Ở màn thêm/sửa sản phẩm, các nút thao tác nằm cuối form nên hay bị khuất; ô "Mô tả" cao cố định. Yêu cầu: ghim thanh nút, ô "Mô tả" tự cao theo số dòng.

## Thay đổi

- `src/components/admin/ProductForm.tsx`: bọc danh sách lỗi, trạng thái và các nút vào `.form-footer`.
- `src/styles/admin.css`: `.form-footer` ghim đáy màn hình; `scroll-padding-bottom` để ô đang focus không chui dưới thanh; textarea dùng `field-sizing: content` (tối thiểu 4 dòng); nút hẹp hơn để 5 nút vừa 2 hàng ở 360px.

## Kiểm tra

- `astro check`, lint, test (29/29): Dev chạy, pass.
- QA bằng Chromium (Playwright) ở 360x640 và 1366x650, Supabase giả lập: thanh nút ghim ở mọi vị trí cuộn; 5 nút 2 hàng ở 360px; lỗi và "Đang lưu…" hiện trong thanh; ô mô tả giãn, co, xuống dòng đúng; gõ 40 dòng, dán, mũi tên xuống, Tab không bị thanh che.
- Chưa kiểm: Safari, Firefox, điện thoại thật (bàn phím ảo).
