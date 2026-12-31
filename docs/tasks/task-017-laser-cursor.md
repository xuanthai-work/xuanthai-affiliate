# TASK-017: Con trỏ chấm laser, ẩn thanh cuộn

- Ngày: 31/12/2026
- Kết quả: **PASS**
- Dev: Claude Code (`ct`)

## Bối cảnh & yêu cầu

User muốn con trỏ thành chấm laser đỏ và bỏ thanh cuộn của trang, ở cả trang khách và `/admin`.

## Thay đổi

- `src/components/CatCursor.astro`: CSS con trỏ chấm đỏ; chỗ bấm được thêm vòng tròn, ô gõ chữ giữ chữ I, nút khoá là not-allowed; chỉ trên máy dùng chuột.
- `src/styles/global.css`, `src/styles/admin.css`: ẩn thanh cuộn của trang.

## Kết quả

- `astro check` 0 lỗi, lint sạch, test 29/29 (Dev chạy).
- Dev sửa lỗi trong mẫu của spec: textarea nằm trong `label` bị nhận vòng tròn thay vì chữ I.
- QA bằng Chromium, 480px: bốn trang không có thanh cuộn, trang dài vẫn cuộn được, con trỏ đúng theo loại phần tử.
- Chưa kiểm: hình con trỏ nhìn bằng mắt, Safari, Firefox.
