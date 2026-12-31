import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { missingEnv, supabase } from '../../lib/supabase';
import Login from './Login';
import Products from './Products';
import { PageSkeleton } from './Skeleton';

export default function Admin() {
  if (!supabase) {
    return (
      <main>
        <h1>Chưa cấu hình Supabase</h1>
        <p>Thiếu biến môi trường: {missingEnv.join(', ')}.</p>
        <p>Điền vào file .env ở gốc dự án rồi chạy lại.</p>
      </main>
    );
  }
  return <Gate db={supabase} />;
}

/** Trả về lời báo lỗi, hoặc `''` nếu tài khoản đang đăng nhập là admin. */
async function checkAdmin(db: SupabaseClient): Promise<string> {
  const { data, error } = await db.rpc('is_admin');
  if (error) return `Không kiểm tra được quyền: ${error.message}`;
  if (data === true) return '';
  await db.auth.signOut({ scope: 'local' });
  return 'Tài khoản này không có quyền quản trị';
}

function Gate({ db }: { db: SupabaseClient }) {
  const [view, setView] = useState<'loading' | 'login' | 'products'>('loading');
  const [error, setError] = useState('');

  async function enter() {
    const problem = await checkAdmin(db);
    setError(problem);
    setView(problem ? 'login' : 'products');
  }

  useEffect(() => {
    void db.auth.getSession().then(({ data }) => (data.session ? enter() : setView('login')));
    // Chỉ chạy một lần khi mở trang.
  }, []);

  async function signOut() {
    await db.auth.signOut({ scope: 'local' });
    setView('login');
  }

  if (view === 'loading') return <PageSkeleton />;
  if (view === 'login') return <Login db={db} error={error} onSignedIn={enter} />;
  return <Products db={db} onSignOut={signOut} />;
}
