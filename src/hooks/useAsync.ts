// Minimal async loader for lazily imported content.
// `deps` must be primitives (they're serialised into a key); `loading` is derived, not stored.
import { useEffect, useState } from 'react';

export interface AsyncState<T> {
  data: T | undefined;
  error: unknown;
  loading: boolean;
}

type Primitive = string | number | boolean | null | undefined;

export function useAsync<T>(fn: () => Promise<T>, deps: Primitive[]): AsyncState<T> {
  const key = JSON.stringify(deps);
  const [state, setState] = useState<{ key: string | null; data?: T; error?: unknown }>({ key: null });

  useEffect(() => {
    let alive = true;
    fn().then(
      (data) => alive && setState({ key, data }),
      (error) => alive && setState({ key, error }),
    );
    return () => {
      alive = false;
    };
    // `fn` is intentionally excluded: callers pass inline closures; `key` captures what matters.
  }, [key]); // oxlint-disable-line react-hooks/exhaustive-deps

  const fresh = state.key === key;
  return { data: fresh ? state.data : undefined, error: fresh ? state.error : undefined, loading: !fresh };
}
