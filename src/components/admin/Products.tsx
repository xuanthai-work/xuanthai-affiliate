import type { SupabaseClient } from '@supabase/supabase-js';
import { Pencil } from 'lucide-react';
import { useEffect, useState } from 'react';
import { categories, type CategorySlug } from '../../data/categories';
import { statusLabels, type Product, type Status } from '../../lib/product-form';
import { matches } from '../../lib/search';
import FadeImage from '../FadeImage';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import AdminNav from './AdminNav';
import ProductForm, { type FormState } from './ProductForm';
import { RowsSkeleton } from './Skeleton';
import { imageUrl } from './storage';

interface Props {
  db: SupabaseClient;
  onSignOut: () => void;
}

interface FilterProps<T extends string> {
  id: string;
  label: string;
  /** `''` là tất cả. */
  value: T | '';
  options: Record<T, string>;
  onChange: (value: T | '') => void;
}

function Filter<T extends string>({ id, label, value, options, onChange }: FilterProps<T>) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Select
        value={value || 'all'}
        onValueChange={(next) => onChange(next === 'all' ? '' : (next as T))}
      >
        <SelectTrigger
          id={id}
          className="w-full rounded-[8px] bg-white px-3 text-base font-normal data-[size=default]:h-11"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            <SelectItem className="min-h-11 text-base" value="all">
              Tất cả
            </SelectItem>
            {Object.entries<string>(options).map(([key, name]) => (
              <SelectItem key={key} className="min-h-11 text-base" value={key}>
                {name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

const counters: [Status | '', string][] = [
  ['', 'Tổng'],
  ['published', statusLabels.published],
  ['draft', statusLabels.draft],
  ['hidden', statusLabels.hidden],
];

export default function Products({ db, onSignOut }: Props) {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<Status | ''>('');
  const [category, setCategory] = useState<CategorySlug | ''>('');
  const [editing, setEditing] = useState<Product | 'new' | null>(null);
  // Đổi key mỗi lần mở form, để "Thêm" khi đang sửa món khác không giữ dữ liệu của món đó.
  const [formKey, setFormKey] = useState(0);
  const [formState, setFormState] = useState<FormState>('clean');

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
    setFormKey((key) => key + 1);
    setFormState('clean');
    window.scrollTo(0, 0);
  }

  function close() {
    setEditing(null);
    setFormState('clean');
  }

  /** Rời màn đang mở bằng thanh điều hướng. */
  function leave(action: () => void) {
    if (formState === 'dirty' && !window.confirm('Bỏ thay đổi chưa lưu?')) return;
    action();
  }

  function showList() {
    setNotice('');
    close();
    window.scrollTo(0, 0);
  }

  function handleSaved(saved: Product, message: string) {
    // Vừa sửa xong nên đứng đầu danh sách.
    setProducts((list) => [saved, ...(list ?? []).filter((item) => item.id !== saved.id)]);
    setNotice(message);
    close();
    window.scrollTo(0, 0);
  }

  function handleDeleted(id: string, message: string) {
    setProducts((list) => (list ?? []).filter((item) => item.id !== id));
    setNotice(message);
    close();
    window.scrollTo(0, 0);
  }

  const nav = (
    <AdminNav
      current={editing === null ? 'list' : editing === 'new' ? 'new' : 'edit'}
      locked={formState === 'busy'}
      onList={() => leave(showList)}
      onNew={() => leave(() => open('new'))}
      onSignOut={() => leave(onSignOut)}
    />
  );

  if (editing) {
    return (
      <>
        {nav}
        <ProductForm
          key={formKey}
          db={db}
          product={editing === 'new' ? null : editing}
          onSaved={handleSaved}
          onDeleted={handleDeleted}
          onCancel={close}
          onStateChange={setFormState}
        />
      </>
    );
  }

  const shown = products?.filter(
    (item) =>
      matches(item.title, query) &&
      (!category || item.category === category) &&
      (!status || item.status === status),
  );

  return (
    <>
      {nav}
      <main className="wide">
        <header className="bar">
          <h1>Sản phẩm</h1>
          <button type="button" className="primary" onClick={() => open('new')}>
            Thêm sản phẩm
          </button>
        </header>
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
        <div className="counters">
          {counters.map(([value, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
            >
              <span>{label}</span>
              <strong>
                {products ? (
                  products.filter((item) => !value || item.status === value).length
                ) : error ? (
                  '–'
                ) : (
                  <span className="bone count-bone" />
                )}
              </strong>
            </button>
          ))}
        </div>
        <div className="filters">
          <label>
            Tìm theo tên
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <Filter
            id="category-filter"
            label="Danh mục"
            value={category}
            options={categories}
            onChange={setCategory}
          />
          <Filter
            id="status-filter"
            label="Trạng thái"
            value={status}
            options={statusLabels}
            onChange={setStatus}
          />
        </div>
        {error && (
          <p className="error" role="alert">
            {error}{' '}
            <button type="button" onClick={() => void load()}>
              Thử lại
            </button>
          </p>
        )}
        {!products && !error && <RowsSkeleton />}
        {shown?.length === 0 && (
          <p>{products?.length ? 'Không tìm thấy sản phẩm' : 'Chưa có sản phẩm nào.'}</p>
        )}
        {shown && shown.length > 0 && (
          <div className="product-box">
            <div className="product-head" aria-hidden="true">
              <span>Ảnh</span>
              <span>Tên</span>
              <span>Danh mục</span>
              <span>Trạng thái</span>
              <span>Cập nhật</span>
            </div>
            <ul className="products">
              {shown.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => open(item)}>
                    {item.images[0] ? (
                      <FadeImage src={imageUrl(db, item.images[0])} alt="" loading="lazy" />
                    ) : (
                      <span className="no-image">Chưa có ảnh</span>
                    )}
                    <span className="product-text">
                      <strong>{item.title}</strong>
                      <span>{categories[item.category]}</span>
                      <span className={`status status-${item.status}`}>
                        {statusLabels[item.status]}
                      </span>
                      <span className="product-date">
                        {new Date(item.updated_at).toLocaleDateString('vi-VN')}
                      </span>
                    </span>
                    <Pencil className="product-edit" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </>
  );
}
