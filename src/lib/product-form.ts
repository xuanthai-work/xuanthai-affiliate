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
  body: string;
  status: Status;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

/** Giá trị các ô nhập, trừ ảnh. */
export interface FormValues {
  title: string;
  slug: string;
  category: CategorySlug | '';
  affiliate_url: string;
  body: string;
}

// Các mẫu này phải khớp với ràng buộc trong supabase/migrations/0001_products.sql.
export const slugPattern = /^[a-z0-9-]+$/;
export const affiliateUrlPattern = /^https:\/\/(s\.)?shopee\.vn\//;

export function slugify(title: string): string {
  return normalize(title)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function toFormValues(product: Product | null): FormValues {
  return {
    title: product?.title ?? '',
    slug: product?.slug ?? '',
    category: product?.category ?? '',
    affiliate_url: product?.affiliate_url ?? '',
    body: product?.body ?? '',
  };
}

/** Các lỗi phải sửa trước khi lưu với trạng thái `status`. Rỗng là lưu được. */
export function findProblems(values: FormValues, imageCount: number, status: Status): string[] {
  const problems: string[] = [];
  const url = values.affiliate_url.trim();

  if (!values.title.trim()) problems.push('Thiếu tên');
  if (!values.slug) problems.push('Thiếu slug');
  else if (!slugPattern.test(values.slug)) problems.push('Slug chỉ gồm a-z, 0-9 và dấu -');
  if (!values.category) problems.push('Thiếu danh mục');
  if (url && !affiliateUrlPattern.test(url)) {
    problems.push('Link phải bắt đầu bằng https://shopee.vn/ hoặc https://s.shopee.vn/');
  }

  if (status === 'published') {
    if (imageCount === 0) problems.push('Thiếu ảnh');
    if (!url) problems.push('Thiếu link affiliate');
    if (!values.body.trim()) problems.push('Thiếu mô tả');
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
    body: values.body.trim(),
    status,
    published_at: publishedAt ?? (status === 'published' ? new Date().toISOString() : null),
  };
}
