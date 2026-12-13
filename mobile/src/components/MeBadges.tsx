import { useEffect, useState } from 'react';
import { getBadges, type Badge } from '../api/endpoints';
import './MeBadges.css';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "2026-03-14" -> "Mar 14, 2026", read as a calendar date so it never shifts a day. */
function formatDay(day: string) {
  const [y, m, d] = day.split('-').map(Number);
  return dateFormat.format(new Date(Date.UTC(y, m - 1, d)));
}

const percent = (n: number) => `${Math.round(n * 100)}%`;

function progressText({ progress, target }: Badge) {
  return Number.isInteger(target)
    ? `${progress} / ${target}`
    : `${percent(progress)} / ${percent(target)} match`;
}

export function MeBadges({ username }: { username: string }) {
  const [badges, setBadges] = useState<Badge[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getBadges(username)
      .then((list) => active && setBadges(list))
      .catch((err) => active && setError(err instanceof Error ? err.message : 'Could not load badges'));
    return () => {
      active = false;
    };
  }, [username]);

  const earned = badges?.filter((b) => b.earned).length ?? 0;

  return (
    <section className="jar" aria-labelledby="badges-title">
      <div className="row">
        <h2 id="badges-title" className="display small">Badges</h2>
        {badges && <span className="small">{earned} of {badges.length} earned</span>}
      </div>
      {error ? (
        <p role="alert" className="error">{error}</p>
      ) : !badges ? (
        <p className="small">Loading badges…</p>
      ) : (
        <>
          {earned === 0 && <p className="small">No badges yet. Rank your first place to start.</p>}
          <ul className="badges">
            {badges.map((b) => (
              <li key={b.id} className={b.earned ? 'badge-tile' : 'badge-tile locked'}>
                <span className="badge-icon" aria-hidden="true">{b.label[0]?.toUpperCase()}</span>
                <span className="badge-label">{b.label}</span>
                {b.earned ? (
                  <span className="badge-meta">{b.earnedAt ? `Earned ${formatDay(b.earnedAt)}` : 'Earned'}</span>
                ) : (
                  <>
                    <progress value={b.progress} max={b.target} aria-label={`${b.label} progress`} />
                    <span className="badge-meta">{progressText(b)}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
