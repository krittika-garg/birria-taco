import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { follow, getFollowers, getFollowing, getNoteCount, listRestaurants, unfollow } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { CookieMark } from '../components/Cookie';
import { ErrorNote } from '../components/Feedback';
import { MeBadges } from '../components/MeBadges';
import { Screen } from '../components/Screen';
import { spring, t } from '../motion';
import { QuizCard } from '../components/QuizCard';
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
    <Screen title={name} hero={
      <header className="profile">
        <motion.span className="avatar big" aria-hidden="true" initial={{ scale: 0.7 }} animate={{ scale: 1 }} transition={spring.bouncy}>{name[0]?.toUpperCase()}</motion.span>
        <h1 className="display">{name}</h1>
      </header>
    }>

      <div className="stats four">
        <Stat value={places} label="places" />
        <Stat value={followers?.length} label="followers" />
        <Stat value={following?.length} label="following" />
        <Stat value={notes} label="notes" />
      </div>
      {error && <ErrorNote message={error} />}

      <Link className="wrapped-link" to="/wrapped">
        <span>See my Palate Wrapped</span>
        <span className="wrapped-cookies" aria-hidden="true"><CookieMark size={92} bites={1} /><CookieMark size={124} mood="liked" /></span>
      </Link>

      <QuizCard />

      {following && <Friends following={following} onChange={setFollowing} />}

      <MeBadges username={name} />

      <section aria-labelledby="account-title">
        <h2 id="account-title" className="title">Account</h2>
        <div className="group-list">
          <Link to="/me/taste">Taste & diet</Link>
          <a href="/scooch/live">Open Scooch</a>
          <button onClick={logOut}>Log out</button>
          <button onClick={everywhere}>Log out on every device</button>
        </div>
      </section>
    </Screen>
  );
}

export function Friends({ following, onChange, live }: { live?: boolean; following: string[]; onChange: (names: string[]) => void }) {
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
    const username = live ? name.trim().replace(/^@/, '') : name.trim();
    if (!username) return;
    if (following.includes(username)) return setName('');
    if (await run(() => follow(username), [...following, username].sort())) setName('');
  }

  return (
    <section className={live ? 'stack' : undefined} aria-labelledby="friends-title">
      <h2 id="friends-title" className={live ? 'sr-only' : 'title'}>Friends</h2>
      <form className={live ? 'cr-search' : 'follow'} onSubmit={add}>
        {live && <i className="ph ph-magnifying-glass cr-ico" aria-hidden="true" />}
        <label className={live ? 'cr-row cr-grow' : undefined}>
          <span className="sr-only">Username to follow</span>
          <input className={live ? 'query cr-grow' : undefined} value={name} onChange={(e) => setName(e.target.value)}
            placeholder={live ? 'Name or @username' : 'Follow a username'}
            autoCapitalize="none" autoComplete="off" required />
        </label>
        {live ? name.trim() && <button className="btn small" disabled={busy}>Follow</button>
          : <button className="btn small dark" disabled={busy}>Follow</button>}
      </form>
      {error && (live ? <p role="alert" className="error">{error}</p> : <ErrorNote message={error} />)}
      {following.length === 0 ? (
        !live && <p className="muted">You're not following anyone yet.</p>
      ) : live ? (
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
      ) : (
        <ul className="rows">
          <AnimatePresence initial={false}>
            {following.map((friend) => (
              <motion.li key={friend} layout className="place" transition={spring.snappy}
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: t.exit() }}>
                <span className="avatar" aria-hidden="true">{friend[0]?.toUpperCase()}</span>
                <span className="headline grow">@{friend}</span>
                <button className="btn small" disabled={busy} aria-label={`Unfollow ${friend}`}
                  onClick={() => run(() => unfollow(friend), following.filter((f) => f !== friend))}>
                  Unfollow
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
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
