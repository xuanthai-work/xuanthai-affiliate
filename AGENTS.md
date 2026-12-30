## Architecture decisions

Phạm vi sản phẩm nằm trong `affiliate-brief-v2.md`. `affiliate-project-init.html` là brief cũ, chỉ tham khảo khi có Open API.

- Astro xuất tĩnh, không database, không đăng nhập, không trang admin: tài khoản chưa có quyền Shopee Open API.
- Mỗi sản phẩm là một file Markdown, trường bắt buộc được kiểm khi build: thêm sản phẩm chỉ là thêm một file.
- Trường sản phẩm: `title`, `slug`, `category`, `images`, `affiliate_url`, `used_since`, `pros`, `cons`, `published_at`, và `sample` (tùy chọn, đánh dấu dữ liệu mẫu).
- `affiliate_url` giữ nguyên như Shopee cấp: không rút gọn, không bọc link trung gian, không tự chuyển hướng (điều khoản Affiliate).
- Ảnh và mô tả là của chủ site, không lấy từ Shopee; không hiển thị giá; không dùng logo hay tên Shopee làm thương hiệu (điều khoản Affiliate).
- Trang có link affiliate phải ghi rõ site nhận hoa hồng; link ra ngoài dùng `rel="sponsored nofollow noopener noreferrer"`.
- Chỉ Shopee, không thêm sàn đối thủ (Lazada, TikTok Shop).
- Chi phí hạ tầng 0 đồng: deploy Cloudflare Workers Static Assets gói Free.
- Giao diện tiếng Việt, ưu tiên mobile.
