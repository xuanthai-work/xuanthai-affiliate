import { getCollection } from 'astro:content';

/** Mới đăng đứng trước. */
export async function getProducts() {
  const products = await getCollection('products');
  return products.sort((a, b) => b.data.published_at.getTime() - a.data.published_at.getTime());
}
