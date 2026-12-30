# Affiliate

Site build tĩnh (Astro, dữ liệu trên Supabase) giới thiệu những món đã dùng, có nút sang Shopee bằng link affiliate. Phạm vi: `affiliate-brief-v2.md`.

## Chạy trên máy

Cần có `.env`, xem mục dưới. Thiếu thì trang vẫn mở nhưng báo tên biến còn thiếu.

```
pnpm install
pnpm run dev
```

Kiểm tra: `pnpm exec astro check`, `pnpm run lint`, `pnpm run test`, `pnpm run build`.

## Thêm và sửa sản phẩm (`/admin`)

1. Làm theo `supabase/README.md` để có database và tài khoản admin.
2. Chép `.env.example` thành `.env`, điền `PUBLIC_SUPABASE_URL` và `PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Không điền secret key.
3. Chạy `pnpm run dev`, mở `http://localhost:4321/admin/` và đăng nhập.

Ở đây thêm, sửa, đăng, ẩn sản phẩm và tải ảnh. Ảnh được vẽ lại thành JPEG trên trình duyệt trước khi tải lên, nên không còn vị trí chụp.

Mỗi ảnh có hai bản trong kho: bản lớn (cạnh dài tối đa 1600px) và bản nhỏ `-thumb` (600px) cho danh sách.

Trang khách đọc sản phẩm từ Supabase khi mở trang. Đăng hoặc ẩn xong, khách tải lại trang là thấy, không cần build lại.
