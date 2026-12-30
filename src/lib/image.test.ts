import { expect, it } from 'vitest';
import { fitSize, thumbPath } from './image';

it.each([
  ['ảnh ngang', 4000, 3000, 1600, 1200],
  ['ảnh dọc', 3000, 4000, 1200, 1600],
  ['đúng giới hạn', 1600, 900, 1600, 900],
  ['ảnh nhỏ không bị phóng to', 640, 480, 640, 480],
  ['ảnh rất dẹt vẫn còn ít nhất 1px', 10000, 2, 1600, 1],
])('fitSize: %s', (_name, width, height, expectedWidth, expectedHeight) => {
  expect(fitSize(width, height)).toEqual({ width: expectedWidth, height: expectedHeight });
});

it('fitSize nhận giới hạn riêng cho bản nhỏ', () => {
  expect(fitSize(4000, 3000, 600)).toEqual({ width: 600, height: 450 });
});

it('thumbPath chỉ đổi phần đuôi', () => {
  expect(thumbPath('0b1c.jpg')).toBe('0b1c-thumb.jpg');
});
