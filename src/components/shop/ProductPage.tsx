import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect } from 'react';
import { categories } from '../../data/categories';
import { site } from '../../data/site';
import { fetchProduct, publicSupabase } from '../../lib/public-products';
import { imageUrl } from '../admin/storage';
import { LoadError, Loading, MissingEnv } from './Messages';
import { useLoad } from './useLoad';

export default function ProductPage() {
  return publicSupabase ? <Detail db={publicSupabase} /> : <MissingEnv />;
}

function Detail({ db }: { db: SupabaseClient }) {
  const { state, retry } = useLoad(async () => {
    const slug = new URLSearchParams(location.search).get('m');
    return slug ? fetchProduct(db, slug) : null;
  });
  const product = state.status === 'done' ? state.data : null;

  useEffect(() => {
    if (state.status !== 'done') return;
    document.title = `${product?.title ?? 'Không tìm thấy sản phẩm'} | ${site.name}`;
  }, [state.status, product]);

  if (state.status === 'loading') return <Loading />;
  if (state.status === 'error') return <LoadError onRetry={retry} />;
  if (!product) {
    return (
      <>
        <h1>Không tìm thấy sản phẩm</h1>
        <p>
          <a href="/">Về trang chủ</a>
        </p>
      </>
    );
  }

  const { title, category, images, affiliate_url, used_since, pros, cons, body } = product;
  return (
    <article>
      <p>
        <a href={`/?danh-muc=${category}`}>{categories[category]}</a>
      </p>
      <h1>{title}</h1>
      {used_since && (
        <p className="muted">Đã dùng từ {used_since.split('-').reverse().join('/')}</p>
      )}
      {images.map((path, index) => (
        <img
          key={path}
          className="photo"
          src={imageUrl(db, path)}
          alt={images.length > 1 ? `${title}, ảnh ${index + 1}` : title}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
      {affiliate_url && (
        <p className="buy">
          <a
            className="button"
            href={affiliate_url}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
          >
            Xem giá trên Shopee
          </a>
          <small className="muted">Liên kết tiếp thị: mình có thể nhận hoa hồng.</small>
        </p>
      )}
      <h2>Điểm được</h2>
      <ul>
        {pros.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
      <h2>Điểm chưa được</h2>
      <ul>
        {cons.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
      {body && (
        <>
          <h2>Hợp với ai và nhận xét</h2>
          <p className="body">{body}</p>
        </>
      )}
    </article>
  );
}
