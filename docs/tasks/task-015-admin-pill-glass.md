# TASK-015: Viên thuốc điều hướng kính sáng

- Ngày: 31/12/2026
- Kết quả: **PASS** (QA lần 2)
- Dev: Claude Code (`ct`)

## Bối cảnh & yêu cầu

Viên thuốc của TASK-013 chỉ thu gọn khi cuộn (danh sách ít món thì không bao giờ thu) và trông thô. User chọn bản mẫu "kính sáng": thu gọn mặc định, bung khi rê chuột hoặc chạm, cao 44px.

## Thay đổi

- `src/components/admin/AdminNav.tsx`: bỏ logic theo cuộn; bung khi rê chuột, chạm hoặc focus bàn phím; thu khi rời, chạm ra ngoài, `Escape` hoặc chọn mục; bề ngang đo theo nội dung.
- `src/styles/admin.css`: nền kính mờ, vệt sáng, bóng nổi; lò xo lúc bung, thu không nảy; màn dưới 360px thu khoảng cách.

## Kết quả

- `astro check` 0 lỗi, lint sạch, test 29/29 (Dev chạy).
- QA bằng Chromium với Supabase giả lập, 320/360/1366px: thu/bung bằng chuột, chạm, bàn phím; hỏi lại khi form dở; khoá nút khi đang lưu; không tràn ngang.
- QA lần 1 FAIL: chọn mục xong viên thuốc bung lại do lò xo lúc thu nảy quá đà (lỗi từ spec); 320px cắt mục cuối.
- Chưa kiểm: Safari, iPhone thật, Firefox, Supabase thật.
