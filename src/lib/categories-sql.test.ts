import { expect, it } from 'vitest';
import migration from '../../supabase/migrations/0001_products.sql?raw';
import { categorySlugs } from '../data/categories';

it('danh mục trong migration khớp với src/data/categories.ts', () => {
  const list = migration.match(/category in \(([^)]*)\)/)?.[1] ?? '';
  const sqlSlugs = [...list.matchAll(/'([^']+)'/g)].map((match) => match[1]);
  expect(sqlSlugs.sort()).toEqual([...categorySlugs].sort());
});
