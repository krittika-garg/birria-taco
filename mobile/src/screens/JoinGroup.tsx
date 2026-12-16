import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import { joinGroup, type Group } from '../api/endpoints';
import './Groups.css';

type Join =
  | { state: 'joining' }
  | { state: 'joined'; id: string }
  | { state: 'expired' }
  | { state: 'error'; message: string };

/** /join/:token — join through an invite link, then open the group. */
export function JoinGroup() {
  const { token = '' } = useParams();
  const [join, setJoin] = useState<Join>({ state: 'joining' });
  const [attempt, setAttempt] = useState(0);
  // One request per token and attempt: StrictMode's second effect run reuses it.
  const pending = useRef<{ key: string; promise: Promise<Group> } | null>(null);

  useEffect(() => {
    let live = true;
    const key = `${token}#${attempt}`;
    if (pending.current?.key !== key) pending.current = { key, promise: joinGroup(token) };
    pending.current.promise
      .then((group) => live && setJoin({ state: 'joined', id: group.id }))
      .catch((err: unknown) => {
        if (!live) return;
        if (err instanceof ApiError && err.status === 404) setJoin({ state: 'expired' });
        else setJoin({ state: 'error', message: err instanceof Error && err.message ? err.message : 'Could not join the group' });
      });
    return () => {
      live = false;
    };
  }, [token, attempt]);

  if (join.state === 'joined') return <Navigate to={`/groups/${join.id}`} replace />;

  return (
    <main className="screen">
      <h1 className="display">Join a group</h1>
      {join.state === 'joining' && <p className="muted">Joining…</p>}
      {join.state === 'expired' && (
        <div className="empty">
          <p className="muted">This invite has expired</p>
          <Link className="btn" to="/groups">See your groups</Link>
        </div>
      )}
      {join.state === 'error' && (
        <div className="stack">
          <p role="alert" className="error">{join.message}</p>
          <button
            type="button"
            className="btn small"
            onClick={() => {
              setJoin({ state: 'joining' });
              setAttempt((n) => n + 1);
            }}
          >
            Retry
          </button>
        </div>
      )}
    </main>
  );
}
