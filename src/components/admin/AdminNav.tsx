import { ExternalLink, LogOut, Plus } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent } from 'react';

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
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLButtonElement>(null);

  // CSS không chuyển động được tới bề ngang tự động nên phải đo ra số.
  useLayoutEffect(() => {
    function fit() {
      const width = open ? row.current!.scrollWidth : logo.current!.offsetWidth;
      nav.current!.style.width = `${width}px`;
    }
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [open, current]);

  function close() {
    // Mục đang focus sắp bị ẩn, trả focus về logo để không mất chỗ khi dùng bàn phím.
    if (nav.current?.contains(document.activeElement)) logo.current?.focus({ preventScroll: true });
    // Phải đứng sau focus(), vì focus vào logo làm viên thuốc bung.
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close();
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function handleBlur({ currentTarget, relatedTarget }: FocusEvent) {
    // Safari không focus nút khi bấm chuột nên không có relatedTarget: còn rê chuột ở trên thì
    // chưa thu, kẻo mất cú bấm.
    const inside = relatedTarget
      ? currentTarget.contains(relatedTarget)
      : currentTarget.matches(':hover');
    if (!inside) setOpen(false);
  }

  function choose(action: () => void) {
    close();
    action();
  }

  return (
    <nav
      ref={nav}
      className={open ? 'pill open' : 'pill'}
      aria-label="Quản trị"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') close();
      }}
      onFocus={(event) => {
        // Bấm chuột hay chạm cũng focus vào nút, chỉ tính bàn phím.
        if (event.target.matches(':focus-visible')) setOpen(true);
      }}
      onBlur={handleBlur}
    >
      <div ref={row} className="pill-row">
        <button
          ref={logo}
          type="button"
          className="pill-logo"
          aria-label="Mở menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <img src="/favicon.svg" alt="" />
          <span className="pill-current">{currentNames[current]}</span>
        </button>
        <button
          type="button"
          className="pill-item"
          aria-current={current === 'list' ? 'page' : undefined}
          disabled={locked}
          onClick={() => choose(onList)}
        >
          Sản phẩm
        </button>
        <button
          type="button"
          className="pill-item pill-new"
          disabled={locked}
          onClick={() => choose(onNew)}
        >
          <Plus aria-hidden="true" />
          <span>
            Thêm<span className="pill-wide"> sản phẩm</span>
          </span>
        </button>
        <a
          className="pill-item"
          href="/"
          target="_blank"
          rel="noopener"
          aria-label="Xem trang web"
          onClick={close}
        >
          <ExternalLink aria-hidden="true" />
          <span className="pill-wide">Xem trang web</span>
        </a>
        <button
          type="button"
          className="pill-item"
          aria-label="Đăng xuất"
          disabled={locked}
          onClick={() => choose(onSignOut)}
        >
          <LogOut aria-hidden="true" />
          <span className="pill-wide">Đăng xuất</span>
        </button>
      </div>
    </nav>
  );
}
