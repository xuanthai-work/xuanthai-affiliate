# TASK-005-CLOUDFLARE-CONFIG — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Cấu hình để Cloudflare Workers Builds deploy `dist/`. Chưa deploy thật.

## Thay đổi

`wrangler.jsonc`, `.node-version`, `public/_headers`, `README.md`, thêm `wrangler` vào `package.json` và lockfile.

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 32/32; thử header và trang 404 bằng `wrangler dev`.
- QA: `build` chép `_headers` vào `dist/`; `wrangler deploy --dry-run` đọc 22 file, không lỗi.
- Chưa kiểm: build và deploy thật trên Cloudflare.

## Người làm

Dev `ct`. QA: BA.
