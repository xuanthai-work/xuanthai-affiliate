import type { CategorySlug } from '../data/categories';
import { normalize } from './search';

export const statusLabels = {
  draft: 'Nháp',
  published: 'Đã đăng',
  hidden: 'Đã ẩn',
} as const;

export type Status = keyof typeof statusLabels;

/** Một dòng trong bảng `products`. */
export interface Product {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  images: string[];
  affiliate_url: string | null;
  used_since: string | null;
  pros: string[];
  cons: string[];
  body: string;
  status: Status;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

/** Giá trị các ô nhập, trừ ảnh. `pros` và `cons` mỗi dòng một ý. */
export interface FormValues {
  title: string;
  slug: string;
  category: CategorySlug | '';
  affiliate_url: string;
  used_since: string;
  pros: string;
  cons: string;
  body: string;
}

// Các mẫu này phải khớp với ràng buộc trong supabase/migrations/0001_products.sql.
export const slugPattern = /^[a-z0-9-]+$/;
export const affiliateUrlPattern = /^https:\/\/(s\.)?shopee\.vn\//;
export const usedSincePattern = /^\d{4}-(0[1-9]|1[0-2])$/;

export function slugify(title: string): string {
  return normalize(title)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function toFormValues(product: Product | null): FormValues {
  return {
    title: product?.title ?? '',
    slug: product?.slug ?? '',
    category: product?.category ?? '',
    affiliate_url: product?.affiliate_url ?? '',
    used_since: product?.used_since ?? '',
    pros: product?.pros.join('\n') ?? '',
    cons: product?.cons.join('\n') ?? '',
    body: product?.body ?? '',
  };
}

/** Các lỗi phải sửa trước khi lưu với trạng thái `status`. Rỗng là lưu được. */
export function findProblems(values: FormValues, imageCount: number, status: Status): string[] {
  const problems: string[] = [];
  const url = values.affiliate_url.trim();
  const usedSince = values.used_since.trim();

  if (!values.title.trim()) problems.push('Thiếu tên');
  if (!values.slug) problems.push('Thiếu slug');
  else if (!slugPattern.test(values.slug)) problems.push('Slug chỉ gồm a-z, 0-9 và dấu -');
  if (!values.category) problems.push('Thiếu danh mục');
  if (url && !affiliateUrlPattern.test(url)) {
    problems.push('Link phải bắt đầu bằng https://shopee.vn/ hoặc https://s.shopee.vn/');
  }
  if (usedSince && !usedSincePattern.test(usedSince)) {
    problems.push('Dùng từ phải có dạng YYYY-MM, ví dụ 2025-03');
  }

  if (status === 'published') {
    if (imageCount === 0) problems.push('Thiếu ảnh');
    if (!url) problems.push('Thiếu link affiliate');
    if (!usedSince) problems.push('Thiếu dùng từ');
    if (splitLines(values.pros).length === 0) problems.push('Thiếu điểm được');
    if (splitLines(values.cons).length === 0) problems.push('Thiếu điểm chưa được');
  }
  return problems;
}

/** Dữ liệu ghi vào bảng `products`. `published_at` chỉ đặt ở lần đăng đầu. */
export function toRow(
  values: FormValues,
  images: string[],
  status: Status,
  publishedAt: string | null,
) {
  return {
    title: values.title.trim(),
    slug: values.slug,
    category: values.category,
    images,
    affiliate_url: values.affiliate_url.trim() || null,
    used_since: values.used_since.trim() || null,
    pros: splitLines(values.pros),
    cons: splitLines(values.cons),
    body: values.body.trim(),
    status,
    published_at: publishedAt ?? (status === 'published' ? new Date().toISOString() : null),
  };
}
