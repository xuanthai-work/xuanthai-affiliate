# Affiliate site — brief v2 (30/12/2026)

Thay cho phạm vi Phase 0–2 của `affiliate-project-init.html`. File cũ giữ lại để tham khảo khi có Open API.

## Đã chốt

- Đa ngách: những món chủ site đã dùng và thấy ổn.
- Khách đến từ nhiều kênh, vào website, rồi bấm link sang Shopee.
- Tài khoản chưa có quyền Open API (AppID, API key trống).
- Chi phí hạ tầng 0 đồng.

## Phạm vi bản đầu

| Trang | Nội dung |
| --- | --- |
| Trang chủ | Sản phẩm mới đăng, lọc theo danh mục, tìm kiếm trên danh sách |
| Sản phẩm (`/san-pham/<slug>`) | Ảnh tự chụp, đã dùng bao lâu, điểm được, điểm chưa được, hợp với ai, nút "Xem giá trên Shopee" |
| Danh mục (`/danh-muc/<slug>`) | Chỉ hiện danh mục đã có sản phẩm |
| Giới thiệu, Chính sách riêng tư | Công bố affiliate, thông tin liên hệ |

Không làm: database, đăng nhập, trang admin, job đồng bộ, hiển thị giá, Lazada/TikTok Shop.

## Kỹ thuật

- Astro, xuất tĩnh. Mỗi sản phẩm là một file Markdown, có kiểm tra trường bắt buộc khi build.
- Deploy: Cloudflare Workers Static Assets, gói Free.
- Đo lượt xem và nguồn truy cập: Cloudflare Web Analytics.

Trường của một sản phẩm: `title`, `slug`, `category`, `images`, `affiliate_url`, `used_since`, `pros`, `cons`, `published_at`.

## Thêm một sản phẩm

1. Chụp ảnh, viết vài dòng nhận xét thật.
2. Tạo link bằng Custom Link, đặt Sub_id1 = `web`, Sub_id2 = tên sản phẩm (chỉ chữ và số).
3. Thêm một file, build, deploy.

## Quy định phải giữ

- Giữ nguyên link Shopee cấp, không rút gọn, không tự chuyển hướng.
- Không lấy ảnh, mô tả từ Shopee. Không dùng logo hay tên Shopee làm thương hiệu.
- Ghi rõ site nhận hoa hồng.
- Đăng ký website và các kênh với chương trình Affiliate, chờ chấp thuận trước khi chạy thật.

## Để sau

- Biết kênh nào ra đơn: tạo riêng link cho từng kênh. Bản đầu chỉ biết sản phẩm nào ra đơn, và kênh nào đưa khách vào site.
- Admin, Supabase, đồng bộ: khi có Open API, hoặc khi sửa file bằng tay đã thành gánh nặng.

## Còn thiếu

- Tên site.
- 5–10 sản phẩm đầu tiên, kèm ảnh, nhận xét và link.
