# TASK-013: Thanh điều hướng viên thuốc và trang danh sách quản trị

- Ngày: 31/12/2026
- Kết quả: **PASS** (QA lần 2)
- Dev: ct

## Bối cảnh & yêu cầu

`/admin` sơ sài, User muốn giống trang quản lý: thanh điều hướng ngang, lơ lửng kiểu viên thuốc, tự thu nhỏ. Task 1/2; form 2 cột làm sau.

## Thay đổi

- `AdminNav.tsx` (mới): viên thuốc, thu gọn khi cuộn xuống; bung khi cuộn lên, rê vào logo, focus, bấm logo.
- `Products.tsx`: ô đếm theo trạng thái, lọc danh mục, dạng bảng (thẻ trên điện thoại), hỏi lại khi bỏ form dở, `key` cho form.
- `ProductForm.tsx`: báo trạng thái `clean | dirty | busy`.
- `admin.css`: kiểu cho viên thuốc, ô đếm, bảng. Đổi class `status hidden` thành `status-*` (sửa lỗi từ TASK-012: nhãn "Đã ẩn" bị utility `.hidden` của Tailwind che).

## QA lần 1: FAIL

Rê chuột tới "Thêm sản phẩm" lúc thu gọn thì viên thuốc bung, con trỏ rơi vào "Xem trang web" (lỗi của spec). Đã sửa: chỉ logo mới bung khi rê vào.

## Kiểm tra

- `astro check`, lint, test (29/29): Dev chạy, pass.
- Build và Chromium (Playwright) trên bản sao, Supabase giả lập, 360px và 1366px: thu gọn/bung, không tràn ngang, ô đếm và 3 bộ lọc, form trống khi "Thêm", hỏi xác nhận, khoá nút khi lưu/xoá, Tab không bị che, mở select không xê dịch.
- Chưa kiểm: Safari/iPhone, điện thoại thật, Supabase thật, popup select chồng lên viên thuốc.
