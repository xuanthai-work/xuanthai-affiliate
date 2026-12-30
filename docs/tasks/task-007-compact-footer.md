# TASK-007-COMPACT-FOOTER — PASS (30/12/2026)

## Bối cảnh & yêu cầu

Chân trang thấp hơn, giữ kiểu nền đậm.

## Thay đổi

`src/styles/global.css`: giảm đệm và cỡ chữ footer; thêm `overflow: clip` cho `.reel` (sửa lỗi TASK-006: lúc quay số trang dài thêm khoảng 230px).

## Kết quả kiểm

- Dev: `astro check` 0 lỗi, `lint` sạch, `test` 32/32.
- QA: bản build, footer 105px ở 1850px và 125px ở 360px, không còn khoảng thừa bên dưới kể cả lúc đang quay số, không cuộn ngang.
- QA, ghi chú 2 của Dev: khi không nối được Supabase, `postgrest-js` thử lại 3 lần (gọi 4 lần), sau 7.7 giây mới hiện "Không tải được sản phẩm". Giữ nguyên, vì tự thử lại giúp khách mạng yếu.

## Người làm

Dev `ct`. QA: BA.
