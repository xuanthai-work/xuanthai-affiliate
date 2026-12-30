import { describe, expect, it } from 'vitest';
import { matches, normalize } from './search';

describe('normalize', () => {
  it('bỏ dấu, đổi đ thành d, viết thường', () => {
    expect(normalize('Đèn Bàn Học')).toBe('den ban hoc');
  });

  it('xử lý cả chữ gõ dạng tổ hợp dấu', () => {
    expect(normalize('Đèn'.normalize('NFD'))).toBe('den');
  });
});

describe('matches', () => {
  it('gõ không dấu vẫn khớp tên có dấu', () => {
    expect(matches('Đèn bàn học', 'den ban')).toBe(true);
  });

  it('cần đủ mọi từ, không cần đúng thứ tự', () => {
    expect(matches('Đèn bàn học', 'hoc den')).toBe(true);
    expect(matches('Đèn bàn học', 'den ngu')).toBe(false);
  });

  it('query rỗng khớp tất cả', () => {
    expect(matches('Đèn bàn học', '   ')).toBe(true);
  });
});
