# TASK-019: Khung chờ vệt sáng

- Ngày: 31/12/2026
- Kết quả: **PASS**
- Dev: Claude Code (`ct`)

## Bối cảnh & yêu cầu

Admin chỉ có chữ "Đang tải…", ảnh bật ra đột ngột. User duyệt khung chờ cho cả hai phía, một kiểu vệt sáng lướt, ảnh hiện dần. Kèm sửa lỗi modal đóng khi bôi đen chữ.

## Thay đổi

- `src/components/FadeImage.tsx` (mới): ảnh có trạng thái chờ rồi hiện dần.
- `src/components/admin/Skeleton.tsx` (mới): khung chờ cả trang và danh sách.
- `Admin.tsx`, `Products.tsx`, `ProductForm.tsx`, `admin.astro`: dùng khung chờ và `FadeImage`.
- `ProductList.tsx`, `Gallery.tsx`: dùng `FadeImage`. `ProductModal.tsx`: chỉ đóng khi nhấn và thả đều ở nền.
- `global.css`, `admin.css`: hiệu ứng `shimmer`, `fade-in`.

## Kết quả

- `astro check` 0 lỗi, lint sạch, test 29/29 (Dev chạy).
- QA bằng Chromium trên bản build, Supabase giả làm chậm: khung chờ admin, sản phẩm, ảnh đều hiện rồi biến mất; không còn phiên thì ra màn đăng nhập; tắt JavaScript có lời báo; giảm chuyển động thì đứng yên.
- Hạn chế (từ spec): khung chờ cả trang không giữ chỗ cho hàng lọc, danh sách dịch xuống khi trang thật hiện ra (khoảng 100px máy tính, 275px ở 360px).
- Chưa kiểm: Supabase thật, Safari, Firefox.
