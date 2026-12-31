import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { categories, categorySlugs, type CategorySlug } from '../../data/categories';
import { thumbPath, toJpegs } from '../../lib/image';
import {
  findProblems,
  slugify,
  statusLabels,
  toFormValues,
  toRow,
  type FormValues,
  type Product,
  type Status,
} from '../../lib/product-form';
import FadeImage from '../FadeImage';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { bucket, imageUrl } from './storage';

/** `dirty` là có thay đổi chưa lưu, `busy` là đang lưu, xoá hoặc xử lý ảnh. */
export type FormState = 'clean' | 'dirty' | 'busy';

interface Props {
  db: SupabaseClient;
  /** `null` là thêm mới. */
  product: Product | null;
  onSaved: (product: Product, message: string) => void;
  onDeleted: (id: string, message: string) => void;
  onCancel: () => void;
  onStateChange: (state: FormState) => void;
}

interface FormImage {
  path: string;
  url: string;
  /** Có giá trị khi ảnh mới chọn, chưa có trong bucket. */
  blobs?: { full: Blob; thumb: Blob };
}

/** Mỗi ảnh có hai file trong bucket. */
const withThumbs = (paths: string[]) => paths.flatMap((path) => [path, thumbPath(path)]);

const savedMessages: Record<Status, string> = {
  draft: 'Đã lưu nháp',
  published: 'Đã đăng',
  hidden: 'Đã ẩn',
};

function describeError(error: { code?: string; message: string }): string {
  if (error.code === '23505') return 'Slug đã có';
  if (error.code === '42501') {
    return 'Không có quyền ghi, có thể phiên đăng nhập đã hết. Mở /admin ở tab khác để đăng nhập lại, rồi quay lại đây lưu.';
  }
  return `Không lưu được: ${error.message}`;
}

export default function ProductForm({
  db,
  product,
  onSaved,
  onDeleted,
  onCancel,
  onStateChange,
}: Props) {
  const [values, setValues] = useState<FormValues>(() => toFormValues(product));
  const [autoSlug, setAutoSlug] = useState(product === null);
  const [images, setImages] = useState<FormImage[]>(
    () => product?.images.map((path) => ({ path, url: imageUrl(db, path) })) ?? [],
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState('');
  // Mọi file ảnh của form này đang nằm trong bucket, để dọn những file không dùng nữa.
  const stored = useRef(new Set(withThumbs(product?.images ?? [])));

  const initial = toFormValues(product);
  const dirty =
    (Object.keys(initial) as (keyof FormValues)[]).some((name) => values[name] !== initial[name]) ||
    images.map((image) => image.path).join() !== (product?.images ?? []).join();
  const state = busy ? 'busy' : dirty ? 'dirty' : 'clean';
  useEffect(() => onStateChange(state), [state, onStateChange]);

  function set<K extends keyof FormValues>(name: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function changeTitle(title: string) {
    setValues((current) => ({
      ...current,
      title,
      slug: autoSlug ? slugify(title) : current.slug,
    }));
  }

  function changeSlug(slug: string) {
    // Xoá trắng slug khi thêm mới thì quay lại tự sinh từ tên.
    setAutoSlug(product === null && slug === '');
    set('slug', slug);
  }

  async function addImages(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    event.target.value = '';
    setBusy('Đang xử lý ảnh…');
    const problems: string[] = [];
    // Lần lượt từng ảnh để điện thoại không hết bộ nhớ.
    for (const file of files) {
      try {
        const blobs = await toJpegs(file);
        const image = {
          path: `${crypto.randomUUID()}.jpg`,
          url: URL.createObjectURL(blobs.full),
          blobs,
        };
        setImages((current) => [...current, image]);
      } catch (error) {
        problems.push((error as Error).message);
      }
    }
    setErrors(problems);
    setBusy('');
  }

  async function save(status: Status) {
    const problems = findProblems(values, images.length, status);
    setErrors(problems);
    if (problems.length > 0) return;

    setBusy('Đang lưu…');
    try {
      const uploads = images.flatMap(({ path, blobs }): [string, Blob][] =>
        blobs
          ? [
              [path, blobs.full],
              [thumbPath(path), blobs.thumb],
            ]
          : [],
      );
      for (const [path, blob] of uploads) {
        // Lần lưu trước có thể đã tải file này lên rồi mới lỗi.
        if (stored.current.has(path)) continue;
        const { error } = await bucket(db).upload(path, blob, {
          contentType: 'image/jpeg',
          // Tên file là uuid, nội dung không bao giờ đổi.
          cacheControl: '31536000',
        });
        if (error) {
          setErrors([`Không tải được ảnh lên: ${error.message}`]);
          return;
        }
        stored.current.add(path);
      }

      const paths = images.map((image) => image.path);
      const row = toRow(values, paths, status, product?.published_at ?? null);
      const table = db.from('products');
      const { data, error } = await (
        product ? table.update(row).eq('id', product.id) : table.insert(row)
      )
        .select()
        .single();
      if (error) {
        setErrors([describeError(error)]);
        return;
      }

      const used = withThumbs(paths);
      const unused = [...stored.current].filter((path) => !used.includes(path));
      const removal = unused.length > 0 ? await bucket(db).remove(unused) : null;
      onSaved(
        data as Product,
        savedMessages[status] + (removal?.error ? ', nhưng chưa xoá được ảnh cũ trong kho' : ''),
      );
    } catch (error) {
      setErrors([`Không lưu được: ${(error as Error).message}`]);
    } finally {
      setBusy('');
    }
  }

  async function remove({ id, title }: Product) {
    if (!window.confirm(`Xoá hẳn "${title}" cùng toàn bộ ảnh? Không lấy lại được.`)) return;

    setErrors([]);
    setBusy('Đang xoá…');
    try {
      // Xoá dòng trước: lỗi giữa chừng thì chỉ thừa file, không có sản phẩm đang đăng mà mất ảnh.
      const { data, error } = await db.from('products').delete().eq('id', id).select('id');
      if (error) {
        setErrors([`Không xoá được: ${error.message}`]);
        return;
      }
      // Không còn quyền thì RLS không báo lỗi mà xoá 0 dòng.
      if (data.length === 0) {
        setErrors([
          'Không xoá được sản phẩm, có thể phiên đăng nhập đã hết hoặc sản phẩm đã bị xoá.',
        ]);
        return;
      }

      const paths = [...stored.current];
      const removal = paths.length > 0 ? await bucket(db).remove(paths) : null;
      onDeleted(id, removal?.error ? 'Đã xoá, nhưng chưa xoá được ảnh trong kho' : 'Đã xoá');
    } catch (error) {
      setErrors([`Không xoá được: ${(error as Error).message}`]);
    } finally {
      setBusy('');
    }
  }

  return (
    <main className="wide">
      <div className="form-title">
        <h1>{product ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h1>
        {product && (
          <span className={`status status-${product.status}`}>{statusLabels[product.status]}</span>
        )}
      </div>
      {product?.status === 'published' && <p>Bấm "Đăng" để lưu thay đổi và vẫn đăng.</p>}
      <form onSubmit={(event) => event.preventDefault()}>
        <fieldset disabled={busy !== ''}>
          <div className="form-grid">
            <div className="card card-name">
              <label>
                Tên
                <input value={values.title} onChange={(event) => changeTitle(event.target.value)} />
              </label>
              <label>
                Slug
                <input
                  value={values.slug}
                  autoCapitalize="none"
                  spellCheck={false}
                  onChange={(event) => changeSlug(event.target.value)}
                />
              </label>
            </div>
            <div className="card card-side">
              <div className="field">
                <label htmlFor="category">Danh mục</label>
                <Select
                  value={values.category}
                  disabled={busy !== ''}
                  onValueChange={(value) => {
                    // <select> ẩn của Radix có thể bắn '' khi đồng bộ trong form.
                    if (value) set('category', value as CategorySlug);
                  }}
                >
                  <SelectTrigger
                    id="category"
                    className="w-full rounded-[8px] bg-white px-3 text-base font-normal data-[size=default]:h-11"
                  >
                    <SelectValue placeholder="Chọn danh mục" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectGroup>
                      {categorySlugs.map((slug) => (
                        <SelectItem key={slug} className="min-h-11 text-base" value={slug}>
                          {categories[slug]}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <label>
                Ảnh (chọn được nhiều ảnh)
                <input type="file" accept="image/*" multiple onChange={addImages} />
              </label>
              {images.length > 0 && (
                <ul className="images">
                  {images.map((image, index) => (
                    <li key={image.path}>
                      <FadeImage src={image.url} alt={`Ảnh ${index + 1}`} />
                      {index === 0 ? (
                        <span className="first">Ảnh đầu</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setImages([image, ...images.filter((item) => item !== image)])
                          }
                        >
                          Đưa lên đầu
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setImages(images.filter((item) => item !== image))}
                      >
                        Xoá ảnh
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="card card-body">
              <label>
                Link affiliate
                <input
                  type="url"
                  inputMode="url"
                  placeholder="https://s.shopee.vn/..."
                  value={values.affiliate_url}
                  onChange={(event) => set('affiliate_url', event.target.value)}
                />
              </label>
              <label>
                Mô tả
                <textarea
                  rows={8}
                  value={values.body}
                  onChange={(event) => set('body', event.target.value)}
                />
              </label>
            </div>
          </div>
          <div className="form-footer">
            {errors.length > 0 && (
              <ul className="error" role="alert">
                {errors.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            )}
            <p role="status">{busy}</p>
            <div className="actions">
              <button type="button" className="primary" onClick={() => void save('published')}>
                Đăng
              </button>
              <button type="button" onClick={() => void save('draft')}>
                Lưu nháp
              </button>
              {product?.status === 'published' && (
                <button type="button" onClick={() => void save('hidden')}>
                  Ẩn
                </button>
              )}
              <button type="button" onClick={onCancel}>
                Huỷ
              </button>
              {product && (
                <button type="button" className="danger" onClick={() => void remove(product)}>
                  Xoá
                </button>
              )}
            </div>
          </div>
        </fieldset>
      </form>
    </main>
  );
}
