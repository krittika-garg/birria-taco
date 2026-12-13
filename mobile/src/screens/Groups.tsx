import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createGroup, listGroups, type Group } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { msLeft, timeLeft } from './groupTime';
import './Groups.css';

type Load =
  | { state: 'loading' }
  | { state: 'error'; message: string }
  | { state: 'ready'; groups: Group[]; now: number };

const messageOf = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

/** Your active groups, and a way to start one and share its invite link. */
export function Groups() {
  const { session } = useAuth();
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [created, setCreated] = useState<Group | null>(null);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');

  useEffect(() => {
    let live = true;
    listGroups()
      .then((groups) => live && setLoad({ state: 'ready', groups, now: Date.now() }))
      .catch((err: unknown) => live && setLoad({ state: 'error', message: messageOf(err, 'Could not load your groups') }));
    return () => {
      live = false;
    };
  }, [attempt]);

  function retry() {
    setLoad({ state: 'loading' });
    setAttempt((n) => n + 1);
  }

  async function start() {
    setCreating(true);
    setCreateError('');
    try {
      const group = await createGroup();
      setCreated(group);
      setLoad((l) => (l.state === 'ready' ? { ...l, groups: [group, ...l.groups.filter((g) => g.id !== group.id)] } : l));
    } catch (err) {
      setCreateError(messageOf(err, 'Could not start a group'));
    } finally {
      setCreating(false);
    }
  }

  return (
    <main className="screen">
      <h1 className="display">Groups</h1>
      <p className="muted">Decide where to eat together. Groups close on their own after a while.</p>

      {created ? (
        <Invite group={created} />
      ) : (
        <button type="button" className="btn primary" onClick={start} disabled={creating}>
          {creating ? 'Starting…' : 'Start a group'}
        </button>
      )}
      {createError && <p role="alert" className="error">{createError}</p>}

      {load.state === 'loading' && <p className="muted">Loading your groups…</p>}

      {load.state === 'error' && (
        <div className="stack">
          <p role="alert" className="error">{load.message}</p>
          <button type="button" className="btn small" onClick={retry}>Retry</button>
        </div>
      )}

      {load.state === 'ready' &&
        (load.groups.length === 0 ? (
          <div className="empty">
            <p className="muted">No active groups. Start one and share the link.</p>
          </div>
        ) : (
          <>
            <h2 className="display small">Active groups</h2>
            <ul className="cards">
              {load.groups.map((g) => (
                <li key={g.id}>
                  <Link className="card full group-link" to={`/groups/${g.id}`}>
                    <span className="card-title">
                      {g.host === session?.username ? 'Your group' : `Hosted by ${g.host}`}
                    </span>
                    <span className="muted small">
                      {g.members.length} {g.members.length === 1 ? 'member' : 'members'} · ends in{' '}
                      {timeLeft(msLeft(g.expiresAt, load.now))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ))}
    </main>
  );
}

/** The new group's invite link, with a copy button that also works without the clipboard API. */
function Invite({ group }: { group: Group }) {
  const link = `${window.location.origin}/join/${group.inviteToken}`;
  const input = useRef<HTMLInputElement>(null);
  const [copy, setCopy] = useState<'idle' | 'copied' | 'manual'>('idle');

  async function copyLink() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('No clipboard');
      await navigator.clipboard.writeText(link);
      setCopy('copied');
    } catch {
      // Plain http (LAN testing) has no clipboard API: select it for a manual copy.
      input.current?.focus();
      input.current?.select();
      setCopy('manual');
    }
  }

  return (
    <section className="invite stack" aria-label="Invite">
      <strong>Your group is open. Send this link to everyone coming:</strong>
      <label className="field">
        Invite link
        <input ref={input} readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
      </label>
      <div className="row start">
        <button type="button" className="btn small" onClick={copyLink}>Copy</button>
        <Link className="btn small primary" to={`/groups/${group.id}`}>Open group</Link>
      </div>
      {copy === 'copied' && <p role="status" className="muted small">Copied</p>}
      {copy === 'manual' && <p role="status" className="muted small">Press and hold to copy</p>}
    </section>
  );
}
