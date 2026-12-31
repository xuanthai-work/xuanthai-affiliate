import type { SupabaseClient } from '@supabase/supabase-js';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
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
import FadeImage from '../FadeImage';
import { LoadError, MissingEnv } from './Messages';
import { easeOut, Motion } from './Motion';
import ProductModal from './ProductModal';
import { ListSkeleton } from './Skeleton';
import { useLoad } from './useLoad';

export default function ProductList() {
  if (!publicSupabase) return <MissingEnv />;
  return (
    <Motion>
      <List db={publicSupabase} />
    </Motion>
  );
}

const categoryInUrl = () => new URLSearchParams(location.search).get('danh-muc') ?? '';

/** Để trình duyệt tự xử lý khi khách muốn mở tab mới. */
const opensElsewhere = (event: MouseEvent) =>
  event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;

function List({ db }: { db: SupabaseClient }) {
  const { state, retry } = useLoad(() => fetchProducts(db));
  const [category, setCategory] = useState(categoryInUrl);
  const [query, setQuery] = useState('');
  // Slug đang mở trong khung nổi.
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    function sync() {
      if (location.pathname === '/san-pham/') {
        // Không đụng danh mục, nếu không danh sách phía sau mất bộ lọc.
        setOpen(new URLSearchParams(location.search).get('m'));
      } else {
        setOpen(null);
        setCategory(categoryInUrl());
      }
    }
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  if (state.status === 'loading') return <ListSkeleton />;
  if (state.status === 'error') return <LoadError onRetry={retry} />;

  const products = state.data;
  if (products.length === 0) return <p className="message">Chưa có sản phẩm</p>;

  const shown = filterProducts(products, category, query);
  return (
    <>
      <CategoryNav
        products={products}
        current={category}
        onChoose={() => setCategory(categoryInUrl())}
      />
      <input
        className="search"
        type="search"
        placeholder="Tìm sản phẩm"
        aria-label="Tìm sản phẩm"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul className="grid">
        <AnimatePresence mode="popLayout">
          {shown.map((product, index) => (
            <m.li
              key={product.slug}
              className="card"
              layout="position"
              initial={{ opacity: 0, y: 32 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: easeOut, delay: Math.min(index, 6) * 0.06 },
              }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              transition={{ duration: 0.4, ease: easeOut }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.96 }}
            >
              <CardLink db={db} product={product} onOpen={setOpen} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="message" role="status">
        {shown.length === 0 && 'Không tìm thấy sản phẩm'}
      </p>
      {open && <ProductModal key={open} db={db} slug={open} onClose={() => history.back()} />}
    </>
  );
}

interface CategoryNavProps {
  products: ListedProduct[];
  current: string;
  /** Gọi sau khi URL đã đổi. */
  onChoose: () => void;
}

function CategoryNav({ products, current, onChoose }: CategoryNavProps) {
  const nav = useRef<HTMLElement>(null);

  // Trên điện thoại thanh này cuộn ngang, đưa mục đang chọn vào tầm nhìn.
  useEffect(() => {
    const active = nav.current?.querySelector<HTMLElement>('[aria-current]');
    if (!nav.current || !active) return;
    nav.current.scrollTo({
      left: active.offsetLeft - (nav.current.clientWidth - active.offsetWidth) / 2,
    });
  }, [current]);

  function choose(event: MouseEvent<HTMLAnchorElement>) {
    if (opensElsewhere(event)) return;
    event.preventDefault();
    const { href } = event.currentTarget;
    if (href !== location.href) history.pushState(null, '', href);
    onChoose();
  }

  const items = [
    { slug: '', name: 'Tất cả' },
    ...usedCategories(products).map((slug) => ({ slug, name: categories[slug] })),
  ];

  return (
    <m.nav ref={nav} layoutScroll className="chips" aria-label="Danh mục">
      {items.map(({ slug, name }) => (
        <a
          key={slug}
          href={slug ? `/?danh-muc=${slug}` : '/'}
          aria-current={current === slug ? 'true' : undefined}
          onClick={choose}
        >
          {current === slug && (
            <m.span
              className="chip-active"
              layoutId="chip-active"
              transition={{ duration: 0.35, ease: easeOut }}
            />
          )}
          <span className="chip-name">{name}</span>
        </a>
      ))}
    </m.nav>
  );
}

interface CardLinkProps {
  db: SupabaseClient;
  product: ListedProduct;
  onOpen: (slug: string) => void;
}

function CardLink({ db, product, onOpen }: CardLinkProps) {
  const { slug, title, category, images } = product;
  // Ảnh tải lên trước khi có bản nhỏ thì dùng bản lớn.
  const [hasThumb, setHasThumb] = useState(true);
  const path = hasThumb ? thumbPath(images[0]) : images[0];

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (opensElsewhere(event)) return;
    event.preventDefault();
    history.pushState(null, '', event.currentTarget.href);
    onOpen(slug);
  }

  return (
    <a href={`/san-pham/?m=${slug}`} onClick={open}>
      <span className="card-photo">
        <FadeImage
          src={imageUrl(db, path)}
          alt=""
          loading="lazy"
          onError={() => setHasThumb(false)}
        />
      </span>
      <span className="card-title">{title}</span>
      <span className="muted">{categories[category]}</span>
    </a>
  );
}
