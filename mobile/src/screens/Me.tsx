import { Link } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';
import { badges, profileStats } from '../mock';

export function Me() {
  const { session, logOut } = useAuth();
  const name = session?.username ?? 'you';
  const baked = badges.filter((b) => b.earned).length;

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
        <div className="stat"><strong>{profileStats.places}</strong><span>places</span></div>
        <div className="stat"><strong>{profileStats.groupMeals}</strong><span>group meals</span></div>
        <div className="stat"><strong>{profileStats.notesLeft}</strong><span>notes left</span></div>
      </div>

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
    </main>
  );
}
