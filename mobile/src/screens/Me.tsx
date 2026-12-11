import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFollowers, getFollowing, listRestaurants } from '../api/endpoints';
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

function Stat({ value, label }: { value: number | null | undefined; label: string }) {
  return (
    <div className="stat">
      <strong>{value ?? '–'}</strong>
      <span>{label}</span>
    </div>
  );
}
