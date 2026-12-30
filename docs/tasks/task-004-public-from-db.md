# TASK-004-PUBLIC-FROM-DB — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Trang khách hiện sản phẩm từ Supabase; đăng xong khách tải lại trang là thấy, không build lại.

## Thay đổi

| File | Nội dung |
| :-- | :-- |
| `src/lib/public-products.ts` và test | Client khách, chỉ lấy `published`, lọc |
| `src/components/shop/`, `src/pages/index.astro`, `src/pages/san-pham/index.astro` | Danh sách và trang sản phẩm bằng React |
| `src/lib/image.ts`, `ProductForm.tsx` và test | Thêm bản ảnh nhỏ, cache 1 năm |
| `src/styles/global.css`, `README.md` | Kiểu dáng, hướng dẫn |
| Đã xoá | Markdown mẫu, ảnh mẫu, trang `[slug]`, component Astro cũ |

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 32/32.
- QA: đọc code; `build` được cả khi có và không có `.env`; bản build đọc Supabase thật (chưa có món nào đăng).
- QA: bản build với dữ liệu giả chặn trong Chrome, rộng 360px: danh sách, ảnh nhỏ và dùng ảnh lớn khi thiếu, tìm không dấu, lọc và nút quay lại, trang sản phẩm, `href`/`target`/`rel`, `body` không chạy HTML, lỗi tải và thử lại.
- **Chưa kiểm với dữ liệu thật:** tải ảnh nhỏ lên Storage thật, hiển thị một món thật. User bận, chưa thử.

## Người làm

Dev `ct`. QA: BA.
