# Affiliate

Site tĩnh (Astro) giới thiệu những món đã dùng, có nút sang Shopee bằng link affiliate. Phạm vi: `affiliate-brief-v2.md`.

## Chạy trên máy

```
pnpm install
pnpm run dev
```

Kiểm tra: `pnpm exec astro check`, `pnpm run lint`, `pnpm run test`, `pnpm run build`.

## Thêm một sản phẩm

1. Đặt ảnh tự chụp vào `src/assets/products/<slug>/`.
2. Tạo `src/content/products/<slug>.md`:

```md
---
title: Tên món
slug: ten-mon # chỉ a-z, 0-9, dấu gạch ngang
category: may-tinh-laptop # xem src/data/categories.ts
images:
  - ../../assets/products/ten-mon/1.jpg
affiliate_url: https://s.shopee.vn/xxxxx
used_since: 2025-03
pros:
  - Một điểm được
cons:
  - Một điểm chưa được
published_at: 2026-12-30
---

## Hợp với ai

Vài dòng.
```

Trước khi phát hành, xoá các sản phẩm `sample: true` và ảnh của chúng.
