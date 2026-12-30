# TASK-001-ASTRO-SKELETON — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Dựng khung site Astro tĩnh theo `affiliate-brief-v2.md`, chạy với dữ liệu mẫu, chưa deploy.

## Thay đổi

| File | Nội dung |
| :-- | :-- |
| `package.json`, `pnpm-lock.yaml` | Astro 7, TypeScript 6.0 (các công cụ chưa hỗ trợ 7), Node >= 22.23.4 |
| `astro.config.mjs`, `tsconfig.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore` | Cấu hình |
| `src/content.config.ts` | Schema sản phẩm; `published_at` dùng `z.date()` vì `z.coerce.date()` biến giá trị trống thành 01/01/1970 |
| `src/content/products/`, `src/assets/products/` | 3 sản phẩm mẫu |
| `src/data/` | 20 danh mục, thông tin site |
| `src/lib/search.ts`, `search.test.ts` | Tìm không dấu |
| `src/lib/products.ts` | Ngoài danh sách spec, BA chấp nhận: hàm lấy và sắp xếp sản phẩm dùng chung cho 3 trang |
| `src/layouts/`, `src/components/`, `src/pages/`, `src/styles/` | Giao diện |
| `public/favicon.svg`, `README.md` | Favicon, hướng dẫn |

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 5/5. Nội dung sai (`http`, host lạ, thiếu `cons`, `published_at` trống) làm `astro sync` báo lỗi.
- QA: `build` ra 9 trang. Chrome headless rộng 360px: không cuộn ngang, ảnh tải đủ, tìm không dấu đúng, nút đúng `href`/`target`/`rel`, đường dẫn sai ra trang 404 (server thử tạm), tắt JavaScript vẫn đủ 3 sản phẩm, không lỗi JavaScript.
- QA: ảnh JPG có EXIF GPS sau build thành WebP, không còn EXIF.

## Người làm

Code: BA ghi phần lớn (nhầm vai), Dev `ct` rà, sửa và hoàn tất. QA: BA, nên phần BA viết chỉ có Dev rà lại, không có người thứ ba.
