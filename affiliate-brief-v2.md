# Affiliate site — brief v2 (30/12/2026)

Thay cho phạm vi Phase 0–2 của `affiliate-project-init.html`. File cũ giữ lại để tham khảo khi có Open API.

## Đã chốt

- Đa ngách: những món chủ site đã dùng và thấy ổn.
- Khách đến từ nhiều kênh, vào website, rồi bấm link sang Shopee. Khách không cần đăng nhập.
- Chủ site đăng nhập `/admin` để quản lý sản phẩm (chốt lại 30/12/2026).
- Trang bio (`xuanthai-tiktok`): tạm hoãn gộp (30/12/2026). Trang chủ là danh sách sản phẩm.
- Tên site: "Shop này uy tín số mấy VN?". Phong cách trẻ trung, nhiều animation.
- Tài khoản chưa có quyền Open API: sản phẩm nhập tay hoặc từ file Excel của chủ site.
- Chi phí hạ tầng 0 đồng.

## Phạm vi bản đầu

| Trang | Nội dung |
| --- | --- |
| Trang chủ | Sản phẩm mới đăng, lọc theo danh mục, tìm kiếm trên danh sách |
| Sản phẩm (`/san-pham/<slug>`) | Ảnh tự chụp, đã dùng bao lâu, điểm được, điểm chưa được, hợp với ai, nút "Xem giá trên Shopee" |
| Danh mục (`/danh-muc/<slug>`) | Chỉ hiện danh mục đã có sản phẩm |
| Giới thiệu, Chính sách riêng tư | Công bố affiliate, thông tin liên hệ |

Admin: đăng nhập, thêm/sửa/ẩn sản phẩm, tải ảnh, nhập Excel. Bấm "Đăng" xong, khách tải lại trang là thấy.

Không làm: tự lấy dữ liệu từ Shopee, job đồng bộ, hiển thị giá, Lazada/TikTok Shop.

Thứ tự làm: database và phân quyền → admin → trang khách đọc từ database → deploy → thiết kế giao diện → nhập Excel.

## Kỹ thuật

- Astro build tĩnh; trang khách và admin viết bằng React, đọc Supabase từ trình duyệt.
- Supabase Free: Postgres, Auth, Storage cho ảnh. Phân quyền bằng RLS.
- Host: Cloudflare Workers Static Assets, gói Free.
- Đo lượt xem và nguồn truy cập: Cloudflare Web Analytics.

## Thêm một sản phẩm

Vào `/admin`, nhập tên, danh mục, ảnh tự chụp, nhận xét, link Custom Link, rồi bấm "Đăng".

## Quy định phải giữ

- Giữ nguyên link Shopee cấp, không rút gọn, không tự chuyển hướng.
- Không lấy ảnh, mô tả từ Shopee. Không dùng logo hay tên Shopee làm thương hiệu.
- Ghi rõ site nhận hoa hồng.
- Đăng ký website và các kênh với chương trình Affiliate, chờ chấp thuận trước khi chạy thật.

## Để sau

- Biết kênh nào ra đơn: tạo riêng link cho từng kênh. Bản đầu chỉ biết sản phẩm nào ra đơn, và kênh nào đưa khách vào site.
- Đồng bộ tự động: khi có Open API.

## Còn thiếu

- 5–10 sản phẩm đầu tiên, kèm ảnh, nhận xét và link.
