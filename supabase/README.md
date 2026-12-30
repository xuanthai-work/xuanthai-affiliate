# Supabase

Database, đăng nhập và kho ảnh cho `/admin`. Làm lần lượt, một lần cho mỗi project.

1. **Tạo project** tại [supabase.com/dashboard](https://supabase.com/dashboard), chọn gói Free. Giữ mật khẩu database cho riêng mình.
2. **Tắt đăng ký công khai**: Authentication → Sign In / Providers → tắt "Allow new users to sign up" → Save.
3. **Tạo tài khoản của mình**: Authentication → Users → Add user → Create new user, bật "Auto Confirm User". Tạo xong, chép UID của tài khoản.
4. **Chạy migration**: mở SQL Editor, dán toàn bộ `migrations/0001_products.sql`, bấm Run. File này chạy lại được, không mất dữ liệu.
5. **Cấp quyền admin** cho tài khoản vừa tạo, thay `UID_CUA_BAN` bằng UID ở bước 3:

   ```sql
   insert into public.admin_users (user_id)
   values ('UID_CUA_BAN')
   on conflict do nothing;
   ```

6. **Kiểm phân quyền**: dán toàn bộ `tests/rls_check.sql` vào SQL Editor, bấm Run.
   - Đạt thì hiện `RLS check: đạt`. File tự huỷ dữ liệu thử.
   - Lỗi thì thông báo ghi rõ điều kiện sai. Gửi lại thông báo đó, chưa nhập sản phẩm vội. Nếu các lệnh sau báo "current transaction is aborted", chạy `rollback;`.

## Khoá

Chép `.env.example` ở gốc repo thành `.env`, rồi điền Project URL và publishable key của project. `.env` không được commit.

Không đưa secret key, `service_role` key hay mật khẩu database vào repo, `.env` hay trang web: các khoá này bỏ qua mọi phân quyền.

## Đổi schema sau này

Thêm file mới `migrations/0002_....sql`, không sửa file đã chạy.
