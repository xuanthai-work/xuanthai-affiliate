export const categories = {
  'dien-thoai-phu-kien': 'Điện thoại & Phụ kiện',
  'may-tinh-laptop': 'Máy tính & Laptop',
  'dien-tu-cong-nghe': 'Điện tử & Công nghệ',
  'dien-may-gia-dung': 'Điện máy & Gia dụng',
  'nha-cua-doi-song': 'Nhà cửa & Đời sống',
  'thoi-trang-nam': 'Thời trang nam',
  'thoi-trang-nu': 'Thời trang nữ',
  'giay-dep': 'Giày dép',
  'tui-xach-phu-kien': 'Túi xách & Phụ kiện thời trang',
  'sac-dep-cham-soc-ca-nhan': 'Sắc đẹp & Chăm sóc cá nhân',
  'suc-khoe': 'Sức khỏe',
  'me-be': 'Mẹ & Bé',
  'thuc-pham-do-uong': 'Thực phẩm & Đồ uống',
  'the-thao-da-ngoai': 'Thể thao & Dã ngoại',
  'o-to-xe-may-xe-dap': 'Ô tô, Xe máy & Xe đạp',
  'sach-van-phong-pham': 'Sách & Văn phòng phẩm',
  'do-choi-so-thich': 'Đồ chơi & Sở thích',
  'thu-cung': 'Thú cưng',
  'dung-cu-sua-chua': 'Dụng cụ & Sửa chữa',
  'qua-tang-luu-niem': 'Quà tặng & Đồ lưu niệm',
} as const;

export type CategorySlug = keyof typeof categories;

export const categorySlugs = Object.keys(categories) as [CategorySlug, ...CategorySlug[]];
