# TASK-018: Sản phẩm mở trong khung nổi

- Ngày: 31/12/2026
- Kết quả: **PASS**
- Dev: Claude Code (`ct`)

## Bối cảnh & yêu cầu

Bấm sản phẩm thì sang trang khác và không có đường quay về rõ ràng. User muốn khung nổi trên nền mờ.

## Thay đổi

- `src/components/shop/ProductModal.tsx` (mới): `<dialog>` chứa chi tiết sản phẩm.
- `ProductList.tsx`: bấm thẻ thì mở khung và đổi URL; Back đóng khung.
- `ProductPage.tsx`: `Detail` nhận `slug`; trang đầy đủ có link "Tất cả sản phẩm".
- `CatCursor.astro`: canvas mèo vào top layer để nằm trên khung.
- `global.css`, `AGENTS.md`.

## Kết quả

- `astro check` 0 lỗi, lint sạch, test 29/29 (Dev chạy).
- QA bằng Chromium, Supabase giả: đóng bằng X, Esc, nền, Back đều giữ danh mục, chữ tìm, chỗ cuộn, focus; Forward mở lại; 360px không tràn; mở trực tiếp vẫn là trang đầy đủ; mèo ở `/admin` không chặn bấm.
- Lỗi nhỏ từ spec, sửa trong TASK-019: bôi đen chữ rồi thả chuột ngoài nền thì khung đóng.
- Chưa kiểm: Supabase thật, iPhone, Safari, Firefox.
