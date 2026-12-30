## Architecture decisions

Phạm vi sản phẩm nằm trong `affiliate-brief-v2.md`. `affiliate-project-init.html` là brief cũ, chỉ tham khảo khi có Open API.

- Trang khách là Astro xuất tĩnh: vẫn xem được khi Supabase Free tạm dừng. Admin (`/admin`) và phần có hiệu ứng dùng React trong Astro.
- Supabase là database, đăng nhập và kho ảnh. Phân quyền bằng RLS; ẩn route không phải bảo mật. Repo public: chỉ publishable key được có mặt ở client, không commit service role key.
- Chỉ người có trong bảng `admin_users` được ghi; khách chỉ đọc sản phẩm `published`. Tắt đăng ký công khai.
- Schema thay đổi qua file SQL đánh số trong `supabase/migrations/`, chạy lại được, User tự chạy trong SQL Editor.
- Ảnh được mã hoá lại ở trình duyệt trước khi tải lên để bỏ EXIF (toạ độ GPS).
- Cho tới khi trang khách đọc từ database, sản phẩm vẫn là file Markdown trong `src/content/products/` (trường: `title`, `slug`, `category`, `images`, `affiliate_url`, `used_since`, `pros`, `cons`, `published_at`, `sample`).
- `affiliate_url` giữ nguyên như Shopee cấp: không rút gọn, không bọc link trung gian, không tự chuyển hướng (điều khoản Affiliate).
- Ảnh và mô tả là của chủ site, không lấy từ Shopee; không hiển thị giá; không dùng logo hay tên Shopee làm thương hiệu (điều khoản Affiliate).
- Trang có link affiliate phải ghi rõ site nhận hoa hồng; link ra ngoài dùng `rel="sponsored nofollow noopener noreferrer"`.
- Chỉ Shopee, không thêm sàn đối thủ (Lazada, TikTok Shop).
- Chi phí hạ tầng 0 đồng: deploy Cloudflare Workers Static Assets gói Free.
- Giao diện tiếng Việt, ưu tiên mobile.
