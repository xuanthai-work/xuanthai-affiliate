import { missingEnv } from '../../lib/public-products';

export function MissingEnv() {
  return <p className="message">Thiếu biến môi trường: {missingEnv.join(', ')}.</p>;
}

export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="message" role="alert">
      <p>Không tải được sản phẩm</p>
      <button type="button" className="button" onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
