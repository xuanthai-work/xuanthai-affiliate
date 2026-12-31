import { ExternalLink, LogOut, Plus } from 'lucide-react';
import { useEffect, useState, type FocusEvent } from 'react';

interface Props {
  current: 'list' | 'new' | 'edit';
  /** Đang lưu/xoá/xử lý ảnh: khoá các nút rời màn. */
  locked: boolean;
  onList: () => void;
  onNew: () => void;
  onSignOut: () => void;
}

const currentNames = { list: 'Sản phẩm', new: 'Thêm mới', edit: 'Đang sửa' };

export default function AdminNav({ current, locked, onList, onNew, onSignOut }: Props) {
  const [scrolledDown, setScrolledDown] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const open = !scrolledDown || hovered || focused || tapped;

  useEffect(() => {
    let last = window.scrollY;
    function onScroll() {
      // iPhone cho cuộn lố hai đầu trang rồi nảy lại, không tính đoạn lố đó.
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, end));
      if (y > 80 && Math.abs(y - last) < 8) return;
      const down = y > 80 && y > last;
      last = y;
      setScrolledDown(down);
      if (down) setTapped(false);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleBlur(event: FocusEvent) {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  }

  return (
    <nav
      className={open ? 'pill' : 'pill collapsed'}
      aria-label="Quản trị"
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        // Bấm chuột hay chạm cũng focus vào nút, chỉ tính bàn phím.
        if (event.target.matches(':focus-visible')) setFocused(true);
      }}
      onBlur={handleBlur}
    >
      <button
        type="button"
        aria-label="Mở menu"
        aria-expanded={open}
        // Chỉ logo mới bung khi rê vào: bung lúc nhắm nút "Thêm" thì nút dịch đi, bấm trượt.
        onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
        onClick={() => setTapped(true)}
      >
        <img src="/favicon.svg" alt="" />
        <span className="pill-current">{currentNames[current]}</span>
      </button>
      <button
        type="button"
        className="pill-fold"
        aria-current={current === 'list' ? 'page' : undefined}
        disabled={locked}
        onClick={onList}
      >
        Sản phẩm
      </button>
      <button type="button" className="pill-new" disabled={locked} onClick={onNew}>
        <Plus aria-hidden="true" />
        <span>
          Thêm<span className="pill-wide"> sản phẩm</span>
        </span>
      </button>
      <a className="pill-fold" href="/" target="_blank" rel="noopener" aria-label="Xem trang web">
        <ExternalLink aria-hidden="true" />
        <span className="pill-wide">Xem trang web</span>
      </a>
      <button
        type="button"
        className="pill-fold"
        aria-label="Đăng xuất"
        disabled={locked}
        onClick={onSignOut}
      >
        <LogOut aria-hidden="true" />
        <span className="pill-wide">Đăng xuất</span>
      </button>
    </nav>
  );
}
