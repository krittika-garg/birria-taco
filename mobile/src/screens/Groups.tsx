import { useEffect, useRef, useState } from 'react';
import { Link, useHref, useNavigate } from 'react-router-dom';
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
export function Groups({ live }: { live?: boolean }) {
  const { session } = useAuth();
  const [load, setLoad] = useState<Load>({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [created, setCreated] = useState<Group | null>(null);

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

  if (live) return (
    <main className="sc__scroll meal-plans">
      <header className="sc__top">
        <h1 className="cr-t-large">Meals</h1>
        {load.state === 'ready' && load.groups.length > 0 && <PlanMeal />}
      </header>
      {load.state === 'loading' && <p role="status">Loading meals…</p>}
      {load.state === 'error' && <><p role="alert">{load.message}</p><button className="cr-btn" onClick={retry}>Retry</button></>}
      {load.state === 'ready' && (load.groups.length === 0 ?
        <section className="meal-start">
          <img alt="" src="/scooch/friends-overhead.jpg" />
          <h2>Where should we eat?</h2>
          <p>Invite friends and vote on a place from your lists.</p>
          <PlanMeal />
        </section>
        : load.groups.map(g => {
          const others = g.members.filter(m => m !== session?.username);
          return <Link className="meal-row" key={g.id} to={'/groups/' + g.id}>
            <span className="cr-pile" aria-hidden="true">
              {g.members.slice(0, 2).map(m => <span key={m} className="cr-avatar cr-avatar--md">{m[0].toUpperCase()}</span>)}
            </span>
            <span className="cr-col cr-grow">
              <strong className="cr-ellipsis">{others.length ? 'With ' + others.join(', ') : 'Your meal'}</strong>
              <span className="muted">{g.host === session?.username ? 'Hosting' : 'Hosted by ' + g.host} · Ends in {timeLeft(msLeft(g.expiresAt, load.now))}</span>
            </span>
            <i className="ph-bold ph-caret-right" aria-hidden="true" />
          </Link>;
        }))}
    </main>
  );

  return (
    <main className="screen">
      <h1 className="display">Groups</h1>
      <p className="muted">Decide where to eat together. Groups close on their own after a while.</p>

      {created ? (
        <Invite group={created} />
      ) : (
        <PlanMeal onCreated={group => {
          setCreated(group);
          setLoad(l => l.state === 'ready' ? { ...l, groups: [group, ...l.groups.filter(g => g.id !== group.id)] } : l);
        }} />
      )}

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

/** Create only on an explicit tap. The new room owns invitations and voting. */
export function PlanMeal({ onCreated, className }: { onCreated?: (group: Group) => void; className?: string }) {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  async function start() {
    setCreating(true);
    setError('');
    try {
      const group = await createGroup();
      if (onCreated) onCreated(group);
      else navigate('/groups/' + group.id);
    } catch (err) {
      setError(messageOf(err, 'Could not start a group'));
    } finally {
      setCreating(false);
    }
  }
  return <>
    <button type="button" data-account="" className={className ?? (onCreated ? 'btn primary' : 'cr-btn cr-btn--primary')} onClick={start} disabled={creating}>
      {!onCreated && <i className="ph-bold ph-plus" aria-hidden="true" />}
      {creating ? 'Starting…' : onCreated ? 'Start a group' : 'Plan a meal'}
    </button>
    {error && <p role="alert" className="error">{error}</p>}
  </>;
}

/** The new group's invite link, with a copy button that also works without the clipboard API. */
export function Invite({ group, compact }: { group: Group; compact?: boolean }) {
  const link = `${window.location.origin}${useHref('/join/' + group.inviteToken)}`;
  const input = useRef<HTMLInputElement>(null);
  const [copy, setCopy] = useState<'idle' | 'copied' | 'manual'>('idle');

  useEffect(() => {
    if (copy === 'manual') {
      input.current?.focus();
      input.current?.select();
    }
  }, [copy]);

  async function copyLink() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('No clipboard');
      await navigator.clipboard.writeText(link);
      setCopy('copied');
    } catch {
      // Plain http (LAN testing) has no clipboard API: select it for a manual copy.
      setCopy('manual');
    }
  }

  async function share() {
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ title: 'Join my meal', url: link });
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) await copyLink();
    }
  }

  return (
    <section className={compact ? 'meal-invite' : 'invite stack'} aria-label="Invite">
      {compact ? <button type="button" className="btn" onClick={share}>
        <i className="ph ph-export" aria-hidden="true" />{typeof navigator.share === 'function' ? 'Invite friends' : 'Copy invite link'}
      </button> : <strong>Your group is open. Send this link to everyone coming:</strong>}
      <label className="field" hidden={compact && copy !== 'manual'}>
        Invite link
        <input ref={input} readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
      </label>
      {!compact && <div className="row start">
        <button type="button" className="btn small" onClick={copyLink}>Copy</button>
        <Link className="btn small primary" to={`/groups/${group.id}`}>Open group</Link>
      </div>}
      {copy === 'copied' && <p role="status" className="muted small">Copied</p>}
      {copy === 'manual' && <p role="status" className="muted small">Press and hold to copy</p>}
    </section>
  );
}
