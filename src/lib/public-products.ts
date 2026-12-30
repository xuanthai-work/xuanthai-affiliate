import { createClient } from '@supabase/supabase-js';
import { categorySlugs, type CategorySlug } from '../data/categories';
import type { Product } from './product-form';
import { matches } from './search';

export type ListedProduct = Pick<Product, 'slug' | 'title' | 'category' | 'images'>;
export type ProductDetail = ListedProduct &
  Pick<Product, 'affiliate_url' | 'used_since' | 'pros' | 'cons' | 'body'>;

// Không import từ supabase.ts: file đó tạo client có giữ phiên của admin.
const url = import.meta.env.PUBLIC_SUPABASE_URL;
const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const missingEnv = [
  !url && 'PUBLIC_SUPABASE_URL',
  !key && 'PUBLIC_SUPABASE_PUBLISHABLE_KEY',
].filter((name) => name !== false);

/** Luôn là khách, kể cả khi trình duyệt đang đăng nhập admin. `null` khi thiếu biến môi trường. */
export const publicSupabase =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      })
    : null;

type Client = NonNullable<typeof publicSupabase>;

export async function fetchProducts(db: Client): Promise<ListedProduct[]> {
  const { data } = await db
    .from('products')
    .select('slug, title, category, images')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .throwOnError();
  return data as ListedProduct[];
}

/** `null` khi slug không có hoặc sản phẩm chưa đăng, đã ẩn. */
export async function fetchProduct(db: Client, slug: string): Promise<ProductDetail | null> {
  const { data } = await db
    .from('products')
    .select('slug, title, category, images, affiliate_url, used_since, pros, cons, body')
    .eq('status', 'published')
    .eq('slug', slug)
    .maybeSingle()
    .throwOnError();
  return data as ProductDetail | null;
}

/** Danh mục đang có sản phẩm, theo thứ tự trong `categories.ts`. */
export function usedCategories(products: Pick<Product, 'category'>[]): CategorySlug[] {
  return categorySlugs.filter((slug) => products.some((product) => product.category === slug));
}

/** `category` là giá trị trên URL, rỗng là mọi danh mục. */
export function filterProducts<T extends Pick<Product, 'title' | 'category'>>(
  products: T[],
  category: string,
  query: string,
): T[] {
  return products.filter(
    (product) => (!category || product.category === category) && matches(product.title, query),
  );
}
