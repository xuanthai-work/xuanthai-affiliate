## Architecture decisions

Phạm vi sản phẩm nằm trong `affiliate-brief-v2.md`. `affiliate-project-init.html` là brief cũ, chỉ tham khảo khi có Open API.

- Site build tĩnh, không có server. Trang khách và `/admin` là React trong Astro, đọc Supabase từ trình duyệt: đăng sản phẩm không cần build lại. Trang khách chỉ tải khi mở; khách tải lại trang thì thấy món mới (không polling, không Realtime).
- Trang khách chỉ lấy sản phẩm `published` (lọc tường minh), dùng ảnh nhỏ ở danh sách để tiết kiệm băng thông Supabase Free.
- Supabase là database, đăng nhập và kho ảnh. Phân quyền bằng RLS; ẩn route không phải bảo mật. Repo public: chỉ publishable key được có mặt ở client, không commit service role key.
- Chỉ người có trong bảng `admin_users` được ghi; khách chỉ đọc sản phẩm `published`. Tắt đăng ký công khai.
- Schema thay đổi qua file SQL đánh số trong `supabase/migrations/`, chạy lại được. Supabase nối GitHub: khi bật "Deploy to production", push lên `main` chạy migration vào database thật, nên chỉ push sau QA và khi User đồng ý.
- Ảnh được mã hoá lại ở trình duyệt trước khi tải lên để bỏ EXIF (toạ độ GPS).
- `affiliate_url` giữ nguyên như Shopee cấp: không rút gọn, không bọc link trung gian, không tự chuyển hướng (điều khoản Affiliate).
- Ảnh và mô tả là của chủ site, không lấy từ Shopee; không hiển thị giá; không dùng logo hay tên Shopee làm thương hiệu (điều khoản Affiliate).
- Trang có link affiliate phải ghi rõ site nhận hoa hồng; link ra ngoài dùng `rel="sponsored nofollow noopener noreferrer"`.
- Chỉ Shopee, không thêm sàn đối thủ (Lazada, TikTok Shop).
- Chi phí hạ tầng 0 đồng. Host: Cloudflare Workers Static Assets gói Free (cho dùng thương mại), chỉ phục vụ file tĩnh, chưa có mã Worker.
- Giao diện tiếng Việt, ưu tiên mobile.
- Tailwind v4 + shadcn/ui (Radix) chỉ dùng cho /admin, khai báo trong src/styles/admin.css; trang khách giữ CSS thuần. CSS viết tay của admin nằm trong @layer base để utility đè được.
- Mèo chạy theo chuột (`src/components/CatCursor.astro`) dùng engine của Bitan (catcursor.space) theo sự đồng ý riêng cho site này, nằm trong `public/meo/`: không sửa tay, không gắn giấy phép mở, chỉ tải khi có chuột thật.
- Ở trang danh sách, bấm một sản phẩm thì mở trong `<dialog>` và đổi URL sang `/san-pham/?m=slug`; URL đó mở trực tiếp vẫn là trang đầy đủ.
