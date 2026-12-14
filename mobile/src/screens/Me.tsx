import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { follow, getFollowers, getFollowing, listRestaurants, unfollow } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { CookieMark } from '../components/Cookie';
import { ErrorNote } from '../components/Feedback';
import { Icon } from '../components/Icon';
import { Screen } from '../components/Screen';
import { spring, t } from '../motion';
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
    <Screen title={name} hero={
      <header className="profile">
        <motion.span className="avatar big" aria-hidden="true" initial={{ scale: 0.7 }} animate={{ scale: 1 }} transition={spring.bouncy}>{name[0]?.toUpperCase()}</motion.span>
        <h1 className="display">{name}</h1>
      </header>
    }>

      <div className="stats">
        <Stat value={places} label="places" />
        <Stat value={followers?.length} label="followers" />
        <Stat value={following?.length} label="following" />
      </div>
      {error && <ErrorNote message={error} />}

      <Link className="wrapped-link" to="/wrapped">
        <span>See my Palate Wrapped</span>
        <span className="wrapped-cookies" aria-hidden="true"><CookieMark size={92} bites={1} /><CookieMark size={124} mood="liked" /></span>
      </Link>

      {following && <Friends following={following} onChange={setFollowing} />}

      <section className="jar" aria-labelledby="jar-title">
        <div className="row">
          <h2 id="jar-title" className="title">Cookie jar</h2>
          <span className="footnote">{baked} of {badges.length} baked</span>
        </div>
        <ul className="badges">
          {badges.map((b) => (
            <li key={b.label} className={b.earned ? 'badge' : 'badge locked'}>
              <span className="badge-art"><CookieMark size={72} />{!b.earned && <Icon name="lock" size={22} />}</span>
              <span>{b.label}</span>
              {!b.earned && <span className="sr-only">(not earned yet)</span>}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="account-title">
        <h2 id="account-title" className="title">Account</h2>
        <div className="group-list">
          <button onClick={logOut}>Log out</button>
          <button onClick={everywhere}>Log out on every device</button>
        </div>
      </section>
    </Screen>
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
    <section aria-labelledby="friends-title">
      <h2 id="friends-title" className="title">Friends</h2>
      <form className="follow" onSubmit={add}>
        <label>
          <span className="sr-only">Username to follow</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Follow a username"
            autoCapitalize="none" autoComplete="off" required />
        </label>
        <button className="btn small dark" disabled={busy}>Follow</button>
      </form>
      {error && <ErrorNote message={error} />}
      {following.length === 0 ? (
        <p className="muted">You're not following anyone yet.</p>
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
