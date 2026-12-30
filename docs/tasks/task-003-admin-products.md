# TASK-003-ADMIN-PRODUCTS — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Chủ site đăng nhập `/admin` để thêm, sửa, đăng, ẩn sản phẩm và tải ảnh.

## Thay đổi

| File | Nội dung |
| :-- | :-- |
| `package.json`, `pnpm-lock.yaml`, `astro.config.mjs`, `tsconfig.json` | React, supabase-js |
| `src/pages/admin.astro`, `src/components/admin/`, `src/styles/admin.css` | Trang quản trị |
| `src/lib/supabase.ts`, `product-form.ts`, `image.ts` và test | Client, kiểm form, xử lý ảnh |
| `src/env.d.ts`, `README.md` | Khai báo biến, hướng dẫn |

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 26/26. Thử giao diện với Supabase giả, gồm ảnh có GPS thành JPEG không EXIF.
- QA: đọc code; `build` được cả khi có và không có `.env`; `/admin` rộng 360px không cuộn ngang; Supabase thật từ chối tài khoản sai.
- User thử với tài khoản thật và báo ổn.
- QA xác nhận ghi chú 1 của Dev: với sản phẩm đã đăng, "Đăng" lưu và vẫn đăng, "Lưu nháp" đưa về nháp.
- Còn lại: tải ảnh xong mà lưu lỗi rồi bấm "Huỷ" thì ảnh nằm lại trong kho.

## Người làm

Dev `ct`. QA: BA.
