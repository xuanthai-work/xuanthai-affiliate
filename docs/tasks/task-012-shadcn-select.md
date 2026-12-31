# TASK-012: Ô select dùng shadcn/ui

- Ngày: 31/12/2026
- Kết quả: **PASS** (QA lần 2)
- Dev: ct

## Bối cảnh & yêu cầu

Đổi 2 ô `<select>` ở `/admin` sang shadcn/ui. User chọn cài shadcn/ui đầy đủ (Tailwind v4 + Radix). Phần còn lại của trang quản trị và trang khách giữ nguyên.

## Thay đổi

- `package.json`, `pnpm-lock.yaml`: thêm `tailwindcss`, `@tailwindcss/vite`, `radix-ui`, `lucide-react`, `cn`, `shadcn`, `tw-animate-css`.
- `astro.config.mjs`: plugin Tailwind. `tsconfig.json`: alias `@/*`.
- `components.json`, `src/lib/utils.ts`, `src/components/ui/select.tsx`: do CLI shadcn 4.24.1 sinh.
- `src/styles/admin.css`: import Tailwind, biến màu của shadcn, CSS cũ vào `@layer base`, bù phần preflight xoá; đổi `--accent`/`--muted` cũ thành `--brand`/`--ink-muted`.
- `ProductForm.tsx`, `Products.tsx`: dùng Select của shadcn; "Tất cả" dùng giá trị `all`.
- `AGENTS.md`: ghi Tailwind/shadcn chỉ dùng cho `/admin`.

## QA lần 1: FAIL

Chế độ tối làm ô select nền xám do thiếu `@custom-variant dark` (lỗi của spec). Đã sửa ở lần 2.

## Kiểm tra

- `astro check`, lint, test (29/29): Dev chạy, pass.
- Build và Chromium (Playwright) trên bản sao, Supabase giả lập, 360px và desktop: chọn danh mục và lọc đúng (chuột, phím; chạm với danh mục); ô khoá khi đang lưu; chế độ tối nền trắng; hành vi TASK-011 giữ nguyên; CSS trang khách không có Tailwind.
- Chưa kiểm: Safari, Firefox, điện thoại thật, Supabase thật.
