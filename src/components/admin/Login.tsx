import type { SupabaseClient } from '@supabase/supabase-js';
import { useState, type SyntheticEvent } from 'react';

interface Props {
  db: SupabaseClient;
  /** Lỗi từ bước kiểm tra quyền sau khi đăng nhập. */
  error: string;
  onSignedIn: () => Promise<void>;
}

export default function Login({ db, error, onSignedIn }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: SyntheticEvent) {
    event.preventDefault();
    setBusy(true);
    setLoginError('');
    const { error } = await db.auth.signInWithPassword({ email, password });
    if (!error) await onSignedIn();
    else if (error.code === 'invalid_credentials') {
      setLoginError('Email hoặc mật khẩu không đúng');
    } else setLoginError(`Không đăng nhập được: ${error.message}`);
    setBusy(false);
  }

  const message = loginError || error;
  return (
    <main className="login">
      <h1>Đăng nhập quản trị</h1>
      <form onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label>
          Mật khẩu
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {message && !busy && (
          <p className="error" role="alert">
            {message}
          </p>
        )}
        <button className="primary" disabled={busy}>
          {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
        </button>
      </form>
    </main>
  );
}
