import { useEffect, useState, type ReactNode } from 'react';

type Result<T> = { value: T } | { error: string };

// Key by the resource being viewed. Re-rendering children must not repeat a request.
export function Load<T>({ read, children, pending = 'Loading…', failure, fallback }: {
  pending?: ReactNode; failure?: string; fallback?: ReactNode; read: () => Promise<T>; children: (value: T) => ReactNode;
}) {
  const [request] = useState(() => read);
  const [attempt, retry] = useState(0);
  const [result, set] = useState<Result<T>>();
  useEffect(() => {
    let active = true;
    request().then(value => active && set({ value }))
      .catch(err => active && set({ error: err instanceof Error ? err.message : 'Could not load.' }));
    return () => { active = false; };
  }, [request, attempt]);

  if (!result) return typeof pending === 'string' ? <p role="status">{pending}</p> : pending;
  if ('error' in result) return <>
    <p role="alert" className="error">{failure ?? result.error}</p>
    <button data-account="" className="cr-btn" onClick={() => { set(undefined); retry(attempt + 1); }}>Retry</button>
    {fallback}
  </>;
  return children(result.value);
}
