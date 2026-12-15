import { useEffect, useRef, useState } from 'react';
import { Link, useHref } from 'react-router-dom';
import { createGroup, listGroups, type Group } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { msLeft, timeLeft } from './groupTime';
import { MealCard, PlanMeal, invitePreview, plans, type Plan } from './GroupPlan';
import './Groups.css';
export { PlanMeal } from './GroupPlan';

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

  if (live) {
    const user = session!.username;
    const local = plans(user);
    const groupIds = new Set(load.state === 'ready' ? load.groups.map(g => g.id) : []);
    const past = local.filter(p => !groupIds.has(p.id)).sort((a, b) => a.when.localeCompare(b.when));
    const empty = load.state === 'ready' && !load.groups.length && !past.length;
    return <main className="sc__scroll meal-plans">
      <header className="sc__top">
        <h1 className="cr-t-large">Meals</h1>
        {empty && <section className="meal-start">
          <img alt="Shared plates at dinner" src="/scooch/friends-overhead.jpg" />
          <h2>Who’s coming to dinner?</h2>
        </section>}
        <PlanMeal />
      </header>
      {load.state === 'loading' && <p role="status">Loading meals…</p>}
      {load.state === 'error' && <><p role="alert">{load.message}</p><button className="cr-btn" onClick={retry}>Retry</button></>}
      {load.state === 'ready' && load.groups.map(group =>
        <MealCard key={group.id} group={group} user={user} plan={local.find(p => p.id === group.id)} />)}
      {load.state !== 'loading' && past.length > 0 && <>
        <h2 className="cr-t-title2">On this device</h2>
        {past.map(plan => <MealCard key={plan.id} plan={plan} user={user} />)}
      </>}
    </main>;
  }

  return (
    <main className="screen">
      <h1 className="display">Groups</h1>
      <p className="muted">Decide where to eat together. Groups close on their own after a while.</p>

      {created ? (
        <Invite group={created} />
      ) : (
        <StartGroup onCreated={group => {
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

function StartGroup({ onCreated }: { onCreated: (group: Group) => void }) {
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  async function start() {
    setCreating(true);
    setError('');
    try {
      onCreated(await createGroup());
    } catch (err) {
      setError(messageOf(err, 'Could not start a group'));
    } finally {
      setCreating(false);
    }
  }
  return <>
    <button type="button" className="btn primary" onClick={start} disabled={creating}>
      {creating ? 'Starting…' : 'Start a group'}
    </button>
    {error && <p role="alert" className="error">{error}</p>}
  </>;
}

/** The new group's invite link, with a copy button that also works without the clipboard API. */
export function Invite({ group, compact, plan }: { group: Group; compact?: boolean; plan?: Plan }) {
  const link = `${window.location.origin}${useHref('/join/' + group.inviteToken)}${plan ? invitePreview(plan) : ''}`;
  const input = useRef<HTMLInputElement>(null);
  const [copy, setCopy] = useState<'idle' | 'copied' | 'manual'>('idle');

  useEffect(() => {
    if (!compact && copy === 'manual') {
      input.current?.focus();
      input.current?.select();
    }
  }, [copy, compact]);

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
      await navigator.share({ title: plan?.title ?? 'Join my meal', url: link });
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) await copyLink();
    }
  }

  return (
    <section className={compact ? 'meal-invite' : 'invite stack'} aria-label="Invite">
      {compact ? <button type="button" className="btn" onClick={share}>
        <i className="ph ph-export" aria-hidden="true" />{typeof navigator.share === 'function' ? 'Invite friends' : 'Copy invite link'}
      </button> : <strong>Your group is open. Send this link to everyone coming:</strong>}
      {compact && copy === 'manual' && <a className="meal-back" href={link}>Hold to copy invitation</a>}
      <label className="field" hidden={compact}>
        Invite link
        <input ref={input} readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
      </label>
      {!compact && <div className="row start">
        <button type="button" className="btn small" onClick={copyLink}>Copy</button>
        <Link className="btn small primary" to={`/groups/${group.id}`}>Open group</Link>
      </div>}
      {copy === 'copied' && <p role="status" className="muted small">Copied</p>}
      {!compact && copy === 'manual' && <p role="status" className="muted small">Press and hold to copy</p>}
    </section>
  );
}
