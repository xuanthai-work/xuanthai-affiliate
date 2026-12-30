import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categorySlugs } from './data/categories';

const shopeeHosts = ['shopee.vn', 's.shopee.vn'];
const lines = z.array(z.string().min(1)).min(1);

const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      category: z.enum(categorySlugs),
      images: z.array(image()).min(1),
      affiliate_url: z.url().refine((value) => {
        const url = URL.parse(value);
        return url?.protocol === 'https:' && shopeeHosts.includes(url.hostname);
      }, 'Link phải là https của shopee.vn hoặc s.shopee.vn'),
      used_since: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
      pros: lines,
      cons: lines,
      published_at: z.date(),
      sample: z.boolean().default(false),
    }),
});

export const collections = { products };
