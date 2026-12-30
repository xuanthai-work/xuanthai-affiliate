# TASK-006-PLAYFUL-UI — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Giao diện trẻ trung, nhiều animation; tên site "Shop này uy tín số mấy VN?".

## Thay đổi

`src/components/shop/` (thêm `Gallery`, `Motion`, `Skeleton`), layout, 5 trang khách, `global.css`, `site.ts`, favicon; thêm `motion` và hai font `@fontsource`.

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 32/32; 45 phép thử giao diện với dữ liệu giả. JS trang chủ sau nén 126.6 → 178.2 kB.
- QA: `build` được; dữ liệu giả trên bản build ở 360px: không cuộn ngang, tìm, lọc, quay lại, lỗi tải, hai chấm ảnh, nút mua nằm trong màn hình, giảm chuyển động thì không có animation đang chạy, link giữ nguyên.
- Chưa kiểm: điện thoại thật, Safari, Firefox, độ mượt trên máy yếu.

## Người làm

Dev `ct`. QA: BA.
