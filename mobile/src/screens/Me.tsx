import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { follow, getFollowers, getFollowing, listRestaurants, unfollow } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { badges } from '../mock';

export function Me() {
  const { session, logOut, logOutEverywhere } = useAuth();
  const name = session?.username ?? 'you';
  const baked = badges.filter((b) => b.earned).length;
  const [places, setPlaces] = useState<number | null>(null);
  const [followers, setFollowers] = useState<string[] | null>(null);
  const [following, setFollowing] = useState<string[] | null>(null);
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

      <div className="stats">
        <Stat value={places} label="places" />
        <Stat value={followers?.length} label="followers" />
        <Stat value={following?.length} label="following" />
      </div>
      {error && <p role="alert" className="error">{error}</p>}

      {following && <Friends following={following} onChange={setFollowing} />}

      <section className="jar" aria-labelledby="jar-title">
        <div className="row">
          <h2 id="jar-title" className="display small">Cookie jar</h2>
          <span className="small">{baked} of {badges.length} baked</span>
        </div>
        <ul className="badges">
          {badges.map((b) => (
            <li key={b.label} className={b.earned ? 'badge' : 'badge locked'}>
              <span className="badge-cookie" />
              <span>{b.label}</span>
              {!b.earned && <span className="sr-only">(not earned yet)</span>}
            </li>
          ))}
        </ul>
      </section>

      <Link className="btn primary" to="/wrapped">See my Palate Wrapped</Link>
      <button className="btn link" onClick={logOut}>Log out</button>
      <button className="btn link" onClick={everywhere}>Log out on every device</button>
    </main>
  );
}

function Friends({ following, onChange }: { following: string[]; onChange: (names: string[]) => void }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<unknown>, next: string[]) {
    setBusy(true);
    setError('');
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
    const username = name.trim();
    if (following.includes(username)) return setName('');
    if (await run(() => follow(username), [...following, username].sort())) setName('');
  }

  return (
    <section className="stack" aria-labelledby="friends-title">
      <h2 id="friends-title" className="display small">Friends</h2>
      <form className="row" onSubmit={add}>
        <label className="field grow">
          <span className="sr-only">Username to follow</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Follow a username"
            autoCapitalize="none" autoComplete="off" required />
        </label>
        <button className="btn small" disabled={busy}>Follow</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      {following.length === 0 ? (
        <p className="muted small">You're not following anyone yet.</p>
      ) : (
        <ul className="cards">
          {following.map((friend) => (
            <li key={friend} className="card row">
              <span className="card-title">@{friend}</span>
              <button className="btn small" disabled={busy} aria-label={`Unfollow ${friend}`}
                onClick={() => run(() => unfollow(friend), following.filter((f) => f !== friend))}>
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
