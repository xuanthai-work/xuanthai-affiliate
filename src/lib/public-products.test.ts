import { describe, expect, it } from 'vitest';
import type { CategorySlug } from '../data/categories';
import { filterProducts, usedCategories } from './public-products';

const make = (title: string, category: CategorySlug) => ({ title, category });
const lamp = make('Đèn bàn', 'nha-cua-doi-song');
const keyboard = make('Bàn phím', 'may-tinh-laptop');
const mouse = make('Chuột', 'may-tinh-laptop');
const all = [lamp, keyboard, mouse];

describe('filterProducts', () => {
  it('không chọn gì thì trả đủ, giữ thứ tự', () => {
    expect(filterProducts(all, '', '')).toEqual(all);
  });

  it('lọc theo danh mục và tên cùng lúc', () => {
    expect(filterProducts(all, '', 'ban')).toEqual([lamp, keyboard]);
    expect(filterProducts(all, 'may-tinh-laptop', 'ban')).toEqual([keyboard]);
  });

  it('danh mục lạ trên URL thì không có gì', () => {
    expect(filterProducts(all, 'khong-co', '')).toEqual([]);
  });
});

it('usedCategories chỉ gồm danh mục có sản phẩm, không trùng, theo thứ tự danh mục', () => {
  expect(usedCategories(all)).toEqual(['may-tinh-laptop', 'nha-cua-doi-song']);
  expect(usedCategories([])).toEqual([]);
});
