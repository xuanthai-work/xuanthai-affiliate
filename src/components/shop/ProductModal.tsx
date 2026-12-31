import type { SupabaseClient } from '@supabase/supabase-js';
import { useLayoutEffect, useRef } from 'react';
import { Detail, Icon } from './ProductPage';

interface Props {
  db: SupabaseClient;
  slug: string;
  /** Gọi đúng một lần khi khách đóng khung. */
  onClose: () => void;
}

/** Đổi món phải đổi `key`: khung chỉ mở một lần khi được gắn vào trang. */
export default function ProductModal({ db, slug, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // Nhấn và thả đều ở nền mới tính là bấm nền, để bôi đen chữ lỡ tay ra ngoài không đóng khung.
  const pressedBackdrop = useRef(false);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const title = document.title;
    dialog.showModal();
    window.dispatchEvent(new Event('cat:raise'));
    // Đóng bằng Esc, nút X hay bấm nền đều đi qua đây, và chỉ lùi lịch sử một lần.
    dialog.addEventListener('close', onClose);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.close();
      document.title = title;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label="Chi tiết sản phẩm"
      // Nền mờ thuộc về dialog, còn nội dung nằm trong modal-body.
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onPointerUp={(event) => {
        // Nhấn ở nền rồi thả trong khung thì click vẫn báo target là dialog.
        if (event.target !== event.currentTarget) pressedBackdrop.current = false;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      <div className="modal-body">
        <button
          type="button"
          className="modal-close"
          aria-label="Đóng"
          onClick={() => ref.current?.close()}
        >
          <Icon path="M6 6l12 12M18 6 6 18" />
        </button>
        <Detail db={db} slug={slug} />
      </div>
    </dialog>
  );
}
