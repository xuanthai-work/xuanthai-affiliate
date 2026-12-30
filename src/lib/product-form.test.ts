import { describe, expect, it } from 'vitest';
import migration from '../../supabase/migrations/0001_products.sql?raw';
import {
  affiliateUrlPattern,
  findProblems,
  slugify,
  slugPattern,
  splitLines,
  toFormValues,
  toRow,
  usedSincePattern,
  type FormValues,
} from './product-form';

const draft: FormValues = {
  ...toFormValues(null),
  title: 'Đèn bàn',
  slug: 'den-ban',
  category: 'nha-cua-doi-song',
};
const complete: FormValues = {
  ...draft,
  affiliate_url: 'https://s.shopee.vn/abc',
  used_since: '2025-03',
  pros: 'Sáng',
  cons: 'Dây ngắn',
};

describe('slugify', () => {
  it('bỏ dấu và gộp ký tự lạ thành một dấu gạch', () => {
    expect(slugify('Đèn bàn & kẹp cạnh, 2 màu')).toBe('den-ban-kep-canh-2-mau');
  });

  it('không để dấu gạch ở đầu và cuối', () => {
    expect(slugify('  (Mới) Balo! ')).toBe('moi-balo');
  });
});

it('splitLines bỏ dòng trống và khoảng trắng thừa', () => {
  expect(splitLines('  Nhẹ \r\n\n   \nBền')).toEqual(['Nhẹ', 'Bền']);
});

describe('findProblems', () => {
  it('nháp chỉ cần tên, slug và danh mục', () => {
    expect(findProblems(draft, 0, 'draft')).toEqual([]);
    expect(findProblems(toFormValues(null), 0, 'draft')).toEqual([
      'Thiếu tên',
      'Thiếu slug',
      'Thiếu danh mục',
    ]);
  });

  it('đăng thì liệt kê đúng những mục còn thiếu', () => {
    expect(findProblems(draft, 0, 'published')).toEqual([
      'Thiếu ảnh',
      'Thiếu link affiliate',
      'Thiếu dùng từ',
      'Thiếu điểm được',
      'Thiếu điểm chưa được',
    ]);
    expect(findProblems({ ...complete, cons: ' \n ' }, 1, 'published')).toEqual([
      'Thiếu điểm chưa được',
    ]);
    expect(findProblems(complete, 1, 'published')).toEqual([]);
  });

  it.each([
    'http://shopee.vn/a',
    'https://shopee.vn.example.com/a',
    'https://example.com/https://shopee.vn/',
    'https://shopee.vn',
  ])('từ chối link %s kể cả khi lưu nháp', (affiliate_url) => {
    expect(findProblems({ ...draft, affiliate_url }, 0, 'draft')).toHaveLength(1);
  });

  it('từ chối tháng không có thật', () => {
    expect(findProblems({ ...draft, used_since: '2025-13' }, 0, 'draft')).toHaveLength(1);
  });
});

describe('toRow', () => {
  it('ô trống thành null', () => {
    expect(toRow(draft, [], 'draft', null)).toMatchObject({
      affiliate_url: null,
      used_since: null,
      pros: [],
      published_at: null,
    });
  });

  it('đặt published_at ở lần đăng đầu và giữ nguyên về sau', () => {
    const first = '2026-01-02T03:04:05+00:00';
    expect(toRow(complete, ['a.jpg'], 'published', null).published_at).not.toBeNull();
    expect(toRow(complete, ['a.jpg'], 'published', first).published_at).toBe(first);
    expect(toRow(complete, ['a.jpg'], 'hidden', first).published_at).toBe(first);
  });
});

it.each([
  ['slug', slugPattern],
  ['affiliate_url', affiliateUrlPattern],
  ['used_since', usedSincePattern],
])('mẫu kiểm %s khớp với migration', (column, pattern) => {
  const inSql = migration.match(new RegExp(`check \\(${column} ~ '([^']+)'\\)`))?.[1] ?? '';
  expect(pattern.source).toBe(new RegExp(inSql).source);
});
