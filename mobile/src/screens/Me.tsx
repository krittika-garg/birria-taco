import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { follow, getFollowers, getFollowing, getNoteCount, listRestaurants, unfollow } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { MeBadges } from '../components/MeBadges';
import './Me.css';

export function Me() {
  const { session, logOut, logOutEverywhere } = useAuth();
  const name = session?.username ?? 'you';
  const [places, setPlaces] = useState<number | null>(null);
  const [followers, setFollowers] = useState<string[] | null>(null);
  const [following, setFollowing] = useState<string[] | null>(null);
  const [notes, setNotes] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([listRestaurants(), getFollowers(name), getFollowing(name)])
      .then(([list, theirs, mine]) => {
        if (!active) return;
        setPlaces(list.length);
        setFollowers(theirs);
        setFollowing(mine);
      })
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not load your profile'));
    return () => {
      active = false;
    };
  }, [name]);

  // Separate so a failed note count never hides the other stats; it just stays "–".
  useEffect(() => {
    let active = true;
    getNoteCount(name)
      .then((count) => active && setNotes(count))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [name]);

  async function everywhere() {
    try {
      await logOutEverywhere();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not log out everywhere');
    }
  }

  return (
    <main className="screen">
      <header className="row start">
        <span className="avatar big">{name[0]?.toUpperCase()}</span>
        <span className="stack tight">
          <h1 className="display">{name}</h1>
          <span className="muted">@{name}</span>
        </span>
      </header>

      <div className="stats four">
        <Stat value={places} label="places" />
        <Stat value={followers?.length} label="followers" />
        <Stat value={following?.length} label="following" />
        <Stat value={notes} label="notes" />
      </div>
      {error && <p role="alert" className="error">{error}</p>}

      {following && <Friends following={following} onChange={setFollowing} />}

      <MeBadges username={name} />

      <Link className="btn" to="/me/taste">Taste & diet</Link>
      <Link className="btn primary" to="/wrapped">See my Palate Wrapped</Link>
      <a className="btn link" href="/scooch/live">Open Scooch</a>
      <button className="btn link" onClick={logOut}>Log out</button>
      <button className="btn link" onClick={everywhere}>Log out on every device</button>
    </main>
  );
}

export function Friends({ following, onChange, live }: { live?: boolean; following: string[]; onChange: (names: string[]) => void }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const [removed, setRemoved] = useState('');
  async function run(action: () => Promise<unknown>, next: string[]) {
    setBusy(true);
    setError('');
    setRemoved('');
    try {
      await action();
      onChange(next);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function add(event: FormEvent) {
    event.preventDefault();
    const username = live ? name.trim().replace(/^@/, '') : name.trim();
    if (!username) return;
    if (following.includes(username)) return setError(`You already follow @${username}.`);
    if (await run(() => follow(username), [...following, username].sort())) setName('');
  }

  return (
    <section className="stack" aria-labelledby="friends-title">
      <h2 id="friends-title" className={live ? 'sr-only' : 'display small'}>Friends</h2>
      <form className={live ? 'cr-search' : 'row'} onSubmit={add}>
        {live && <span aria-hidden="true">@</span>}
        <label className={live ? 'cr-row cr-grow' : 'field grow'}>
          <span className="sr-only">Username to follow</span>
          <input className={live ? 'query cr-grow' : undefined} value={name} onChange={(e) => { setName(live ? e.target.value.replace(/^@/, '') : e.target.value); setError(''); }}
            placeholder={live ? 'Exact username' : 'Follow a username'}
            autoCorrect="off" spellCheck={false} autoCapitalize="none" autoComplete="off" required />
        </label>
        {(!live || name.trim()) && <button className="btn small" disabled={busy}>Follow</button>}
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      {removed && <div className="row" role="status">
        <span>Unfollowed @{removed}</span>
        <button className="btn small" disabled={busy} onClick={() => run(() => follow(removed), [...following, removed].sort())}>Undo</button>
      </div>}
      {following.length === 0 ? (
        <p className="muted small">You're not following anyone yet.</p>
      ) : (
        <ul className="cards">
          {following.map((friend) => (
            <li key={friend} className="card row">
              {live && <span className="avatar" aria-hidden="true">{friend[0]?.toUpperCase()}</span>}
              <span className="card-title">@{friend}</span>
              <button className="btn small" disabled={busy} aria-label={`Unfollow ${friend}`}
                onClick={async () => {
                  const ok = await run(() => unfollow(friend), following.filter((f) => f !== friend));
                  if (ok && live) setRemoved(friend);
                }}>
                Unfollow
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Stat({ value, label }: { value: number | null | undefined; label: string }) {
  return (
    <div className="stat">
      <strong>{value ?? '–'}</strong>
      <span>{label}</span>
    </div>
  );
}
