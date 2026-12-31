# TASK-014: Form sản phẩm 2 cột

- Ngày: 31/12/2026
- Kết quả: **PASS**
- Dev: ct

## Bối cảnh & yêu cầu

Task 2/2 của việc làm lại trang quản trị. Form thêm/sửa chia 2 cột trên máy tính, điện thoại giữ 1 cột.

## Thay đổi

- `ProductForm.tsx`: 3 khối thẻ (tên và slug; danh mục và ảnh; link và mô tả), nhãn trạng thái cạnh tiêu đề.
- `admin.css`: lưới 2 cột từ 900px, thẻ, nút dồn phải trên màn rộng, ảnh tối thiểu 120px.

## Kiểm tra

- `astro check`, lint, test (29/29): Dev chạy, pass.
- Build và Chromium (Playwright) trên bản sao, Supabase giả lập, 360, 899, 900, 1366px: bố cục đúng, không tràn ngang, nhãn đúng 3 trạng thái, đổi thứ tự và xoá ảnh, hỏi khi bỏ form dở, Tab không bị che.
- Chưa kiểm: Safari/iPhone, điện thoại thật, lưu và tải ảnh trên Supabase thật.
