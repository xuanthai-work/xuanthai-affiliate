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

## Deploy lên Cloudflare

Cloudflare tự build và deploy mỗi khi push lên `main`. Làm một lần trên [dash.cloudflare.com](https://dash.cloudflare.com):

1. Vào Workers & Pages → Create application → GitHub, cho phép Cloudflare đọc repo này rồi chọn repo.
2. Điền cấu hình:

   | Ô | Giá trị |
   | :-- | :-- |
   | Tên Worker | `xuanthai-affiliate` (phải trùng `name` trong `wrangler.jsonc`, khác là build lỗi) |
   | Git branch | `main` |
   | Build command | `pnpm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Root directory | để trống |

3. Ở **Build variables and secrets**, thêm hai biến, lấy giá trị từ `.env` trên máy:
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_PUBLISHABLE_KEY`

   Đây là biến lúc build. Đừng điền vào Settings → Variables and Secrets: đó là biến runtime, bước build không đọc được. Không thêm secret key.

4. Bấm Save and Deploy. Xong thì mở địa chỉ `*.workers.dev` mà Cloudflare hiện ra.

Trang báo "Thiếu biến môi trường" nghĩa là bước 3 chưa đúng. Sửa ở Settings → Build của Worker rồi chạy build lại, vì giá trị được ghi thẳng vào file lúc build.

Phiên bản Node lấy từ `.node-version`, pnpm từ `packageManager` trong `package.json`, `wrangler` từ `pnpm-lock.yaml`. Header và cache nằm ở `public/_headers`.
