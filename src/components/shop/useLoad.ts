import { useEffect, useState } from 'react';

type State<T> = { status: 'loading' } | { status: 'error' } | { status: 'done'; data: T };

/** Tải một lần khi mở trang. `retry` để tải lại sau khi lỗi. */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<State<T>>({ status: 'loading' });

  function retry() {
    setState({ status: 'loading' });
    load().then(
      (data) => setState({ status: 'done', data }),
      () => setState({ status: 'error' }),
    );
  }

  useEffect(retry, []);

  return { state, retry };
}
