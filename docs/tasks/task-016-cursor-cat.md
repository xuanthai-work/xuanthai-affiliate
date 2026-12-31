# TASK-016: Mèo chạy theo con trỏ chuột

- Ngày: 31/12/2026
- Kết quả: **PASS**
- Dev: Claude Code (`ct`)

## Bối cảnh & yêu cầu

User muốn mèo đen của Cat cursor chạy theo chuột ở trang khách và `/admin`, mũi tên giữ nguyên, chỉ trên máy có chuột.

Engine là của Bitan (catcursor.space). User xác nhận ngày 31/12/2026 là Bitan đã đồng ý cho dùng trên site này. Bản không nén lấy từ `thanhphu3495-hub/cat-Desktop-pet` (commit `6c99783`); file `LICENSE` MIT của repo đó không được chép vì người đăng không sở hữu mã.

## Thay đổi

- `public/meo/{pose,rig,clips,controller}.js`: engine chép nguyên.
- `src/components/CatCursor.astro`: tải engine khi có chuột thật, vẽ mèo trên canvas không chặn bấm.
- `src/layouts/BaseLayout.astro`, `src/pages/admin.astro`: gắn component.
- `eslint.config.js`, `.prettierignore`: bỏ qua `public/meo/`.
- `AGENTS.md`: ghi quyết định.

## Kết quả

- `astro check` 0 lỗi (8 hint trong engine), lint sạch, test 29/29 (Dev chạy).
- QA bằng Chromium trên bản sao cùng mã, Supabase giả lập, trang chủ và màn đăng nhập `/admin`: mèo theo chuột, ngủ khi để yên, không chặn bấm hay chuột phải; cảm ứng và giảm chuyển động không tải gì.
- Chưa kiểm: Safari, Firefox, mức tốn pin trên máy thật.
