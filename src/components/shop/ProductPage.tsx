import type { SupabaseClient } from '@supabase/supabase-js';
import * as m from 'motion/react-m';
import { useEffect, type ReactNode } from 'react';
import { categories } from '../../data/categories';
import { site } from '../../data/site';
import { fetchProduct, publicSupabase } from '../../lib/public-products';
import { imageUrl } from '../admin/storage';
import Gallery from './Gallery';
import { LoadError, MissingEnv } from './Messages';
import { easeOut, Motion } from './Motion';
import { DetailSkeleton } from './Skeleton';
import { useLoad } from './useLoad';

export default function ProductPage() {
  if (!publicSupabase) return <MissingEnv />;
  return (
    <Motion>
      <Detail db={publicSupabase} />
    </Motion>
  );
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

  if (state.status === 'loading') return <DetailSkeleton />;
  if (state.status === 'error') return <LoadError onRetry={retry} />;
  if (!product) {
    return (
      <div className="message">
        <h1>Không tìm thấy sản phẩm</h1>
        <p>
          <a className="button" href="/">
            Về trang chủ
          </a>
        </p>
      </div>
    );
  }

  const { title, category, images, affiliate_url, used_since, pros, cons, body } = product;
  return (
    <article className="product">
      <Reveal className="product-photos">
        <Gallery title={title} urls={images.map((path) => imageUrl(db, path))} />
      </Reveal>
      <div className="product-info">
        <Reveal>
          <p>
            <a href={`/?danh-muc=${category}`}>{categories[category]}</a>
          </p>
          <h1>{title}</h1>
          {used_since && (
            <p className="used-since">Đã dùng từ {used_since.split('-').reverse().join('/')}</p>
          )}
        </Reveal>
        <Reveal className="points good">
          <h2>Điểm được</h2>
          <Points lines={pros} icon="M5 13l4.5 4.5L19 7" />
        </Reveal>
        <Reveal className="points bad">
          <h2>Điểm chưa được</h2>
          <Points lines={cons} icon="M6 12h12" />
        </Reveal>
        {body && (
          <Reveal>
            <h2>Hợp với ai và nhận xét</h2>
            <p className="body">{body}</p>
          </Reveal>
        )}
        {affiliate_url && (
          <div className="buy">
            <a
              className="button"
              href={affiliate_url}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
            >
              Xem giá trên Shopee
              <Icon path="M5 12h14M13 6l6 6-6 6" />
            </a>
            <small>Liên kết tiếp thị: mình có thể nhận hoa hồng.</small>
          </div>
        )}
      </div>
    </article>
  );
}

/** Trượt vào khi cuộn tới, chỉ một lần. */
function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -48px 0px' }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      {children}
    </m.div>
  );
}

function Points({ lines, icon }: { lines: string[]; icon: string }) {
  return (
    <ul>
      {lines.map((line, index) => (
        <li key={index}>
          <Icon path={icon} />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
