import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState, type MouseEvent } from 'react';
import { categories } from '../../data/categories';
import { thumbPath } from '../../lib/image';
import {
  fetchProducts,
  filterProducts,
  publicSupabase,
  usedCategories,
  type ListedProduct,
} from '../../lib/public-products';
import { imageUrl } from '../admin/storage';
import { LoadError, Loading, MissingEnv } from './Messages';
import { useLoad } from './useLoad';

export default function ProductList() {
  return publicSupabase ? <List db={publicSupabase} /> : <MissingEnv />;
}

const categoryInUrl = () => new URLSearchParams(location.search).get('danh-muc') ?? '';

function List({ db }: { db: SupabaseClient }) {
  const { state, retry } = useLoad(() => fetchProducts(db));
  const [category, setCategory] = useState(categoryInUrl);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const sync = () => setCategory(categoryInUrl());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  if (state.status === 'loading') return <Loading />;
  if (state.status === 'error') return <LoadError onRetry={retry} />;

  const products = state.data;
  if (products.length === 0) return <p>Chưa có sản phẩm</p>;

  function choose(event: MouseEvent<HTMLAnchorElement>) {
    // Để trình duyệt tự xử lý khi khách muốn mở tab mới.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const { href } = event.currentTarget;
    if (href !== location.href) history.pushState(null, '', href);
    setCategory(categoryInUrl());
  }

  const shown = filterProducts(products, category, query);
  return (
    <>
      <nav className="chips" aria-label="Danh mục">
        <a href="/" aria-current={category === '' ? 'true' : undefined} onClick={choose}>
          Tất cả
        </a>
        {usedCategories(products).map((slug) => (
          <a
            key={slug}
            href={`/?danh-muc=${slug}`}
            aria-current={category === slug ? 'true' : undefined}
            onClick={choose}
          >
            {categories[slug]}
          </a>
        ))}
      </nav>
      <input
        type="search"
        placeholder="Tìm sản phẩm"
        aria-label="Tìm sản phẩm"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul className="grid">
        {shown.map((product) => (
          <Card key={product.slug} db={db} product={product} />
        ))}
      </ul>
      <p role="status">{shown.length === 0 && 'Không tìm thấy sản phẩm'}</p>
    </>
  );
}

function Card({ db, product }: { db: SupabaseClient; product: ListedProduct }) {
  const { slug, title, category, images } = product;
  // Ảnh tải lên trước khi có bản nhỏ thì dùng bản lớn.
  const [hasThumb, setHasThumb] = useState(true);
  const path = hasThumb ? thumbPath(images[0]) : images[0];

  return (
    <li className="card">
      <a href={`/san-pham/?m=${slug}`}>
        <img src={imageUrl(db, path)} alt="" loading="lazy" onError={() => setHasThumb(false)} />
        <span className="card-title">{title}</span>
        <span className="muted">{categories[category]}</span>
      </a>
    </li>
  );
}
