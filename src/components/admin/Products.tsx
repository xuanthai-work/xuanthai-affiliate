import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { categories } from '../../data/categories';
import { statusLabels, type Product, type Status } from '../../lib/product-form';
import { matches } from '../../lib/search';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import ProductForm from './ProductForm';
import { imageUrl } from './storage';

interface Props {
  db: SupabaseClient;
  onSignOut: () => void;
}

export default function Products({ db, onSignOut }: Props) {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<Status | ''>('');
  const [editing, setEditing] = useState<Product | 'new' | null>(null);

  async function load() {
    setError('');
    const { data, error } = await db
      .from('products')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error) setError(`Không tải được danh sách: ${error.message}`);
    else setProducts(data as Product[]);
  }

  useEffect(() => {
    void load();
  }, []);

  function open(target: Product | 'new') {
    setNotice('');
    setEditing(target);
    window.scrollTo(0, 0);
  }

  function handleSaved(saved: Product, message: string) {
    // Vừa sửa xong nên đứng đầu danh sách.
    setProducts((list) => [saved, ...(list ?? []).filter((item) => item.id !== saved.id)]);
    setNotice(message);
    setEditing(null);
    window.scrollTo(0, 0);
  }

  function handleDeleted(id: string, message: string) {
    setProducts((list) => (list ?? []).filter((item) => item.id !== id));
    setNotice(message);
    setEditing(null);
    window.scrollTo(0, 0);
  }

  if (editing) {
    return (
      <ProductForm
        db={db}
        product={editing === 'new' ? null : editing}
        onSaved={handleSaved}
        onDeleted={handleDeleted}
        onCancel={() => setEditing(null)}
      />
    );
  }

  const shown = products?.filter(
    (item) => matches(item.title, query) && (!status || item.status === status),
  );

  return (
    <main>
      <header className="bar">
        <h1>Sản phẩm</h1>
        <button type="button" onClick={onSignOut}>
          Đăng xuất
        </button>
      </header>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      <button type="button" className="primary" onClick={() => open('new')}>
        Thêm sản phẩm
      </button>
      <div className="filters">
        <label>
          Tìm theo tên
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="field">
          <label htmlFor="status-filter">Trạng thái</label>
          <Select
            value={status || 'all'}
            onValueChange={(value) => setStatus(value === 'all' ? '' : (value as Status))}
          >
            <SelectTrigger
              id="status-filter"
              className="w-full rounded-[8px] bg-white px-3 text-base font-normal data-[size=default]:h-11"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectGroup>
                <SelectItem className="min-h-11 text-base" value="all">
                  Tất cả
                </SelectItem>
                {Object.entries(statusLabels).map(([value, label]) => (
                  <SelectItem key={value} className="min-h-11 text-base" value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}{' '}
          <button type="button" onClick={() => void load()}>
            Thử lại
          </button>
        </p>
      )}
      {!products && !error && <p>Đang tải…</p>}
      {shown?.length === 0 && (
        <p>{products?.length ? 'Không tìm thấy sản phẩm' : 'Chưa có sản phẩm nào.'}</p>
      )}
      <ul className="products">
        {shown?.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => open(item)}>
              {item.images[0] ? (
                <img src={imageUrl(db, item.images[0])} alt="" loading="lazy" />
              ) : (
                <span className="no-image">Chưa có ảnh</span>
              )}
              <span className="product-text">
                <strong>{item.title}</strong>
                <span>{categories[item.category]}</span>
                <span className={`status ${item.status}`}>{statusLabels[item.status]}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
