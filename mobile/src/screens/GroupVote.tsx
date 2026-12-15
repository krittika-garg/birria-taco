import { useEffect, useRef, useState } from 'react';
import { ApiError } from '../api/client';
import { addRestaurant, getVotes, listRestaurants, vote, type Group, type Restaurant, type Venue, type Votes } from '../api/endpoints';
import { useAuth } from '../auth/useAuth';
import { Link } from 'react-router-dom';

function kept(key: string) {
  try {
    const ids = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    return Array.isArray(ids) ? ids.filter((v): v is string => typeof v === 'string' && /^[\w-]{1,80}$/.test(v)) : [];
  } catch { return []; }
}

// A private comparison is temporary. Only an explicit vote changes the real
// tally. The API requires a saved restaurant ID, never a public venue ID.
export function useGroupPicks(group: Group | null, votes: Votes | null, onVotes: (votes: Votes) => void) {
  const user = useAuth().session?.username;
  const id = group?.id;
  const key = 'scooch.shortlist.' + user + '.' + id;
  // The tally can identify a host's save instead of the row we submitted.
  // Only match our original row while the live representative still agrees.
  const receiptKey = 'scooch.voteRow.' + user + '.' + id;
  const [ack, remember] = useState<{ key: string; pair: string[] }>();
  const receipt = ack?.key === receiptKey ? ack.pair : kept(receiptKey);
  const selectedRow = votes?.myVote && votes.myVote === receipt[0] ? receipt[1] : undefined;
  const [saved, setSaved] = useState<Restaurant[]>();
  const [retry, reload] = useState(0);
  const [failed, fail] = useState(false);
  const [selection, select] = useState<{ key: string; ids: string[] }>();
  const ids = selection?.key === key ? selection.ids : kept(key);
  const [pending, wait] = useState('');
  const [error, warn] = useState<{ target: string; message: string }>();
  const [change, changed] = useState<{ from: string; to: string; target: string }>();
  const active = useRef(false);
  useEffect(() => {
    if (!id) return;
    let live = true;
    listRestaurants()?.then(rows => { if (live) { setSaved(rows); fail(false); } })
      .catch(() => { if (live) fail(true); });
    return () => { live = false; };
  }, [id, retry]);

  function toggle(venue: Venue) {
    const next = ids.includes(venue.id) ? ids.filter(v => v !== venue.id) : [...ids, venue.id];
    try {
      if (next.length) sessionStorage.setItem(key, JSON.stringify(next));
      else sessionStorage.removeItem(key);
      select({ key, ids: next });
      warn(undefined);
    } catch { warn({ target: venue.id, message: 'Can’t keep a shortlist in this tab.' }); }
  }

  async function cast(choice: string | Venue, undo = false) {
    if (active.current || !id || !votes || votes.decision) return;
    const target = undo && change ? change.target : typeof choice === 'string' ? choice : choice.id;
    active.current = true;
    wait(target);
    warn(undefined);
    let added = false;
    let sent = false;
    try {
      let row = typeof choice === 'string' ? choice : saved?.find(r => r.venue_id === choice.id)?._id;
      // A diner may have switched devices, or the host may have decided
      // while we were looking at a menu. Check before creating a new save.
      if (undo || !row) {
        const latest = await getVotes(id);
        if (latest.decision || latest.myVote !== votes.myVote) {
          onVotes(latest);
          if (!latest.decision) warn({ target, message: 'Your vote changed. Review it before voting again.' });
          return;
        }
      }
      if (!row && typeof choice !== 'string') {
        const recent = await listRestaurants();
        const match = recent.find(r => r.venue_id === choice.id);
        const place = match ?? await addRestaurant({ name: choice.name, city: 'New York', venueId: choice.id, status: 'want_to_try' });
        added = !match;
        setSaved(match ? recent : [place, ...recent]);
        row = place._id;
      }
      if (!row) return;
      const accepted = await vote(id, row);
      sent = true;
      const result = await getVotes(id);
      const pair = result.myVote && accepted?.restaurantId === row ? [result.myVote, row] : [];
      remember({ key: receiptKey, pair });
      try { sessionStorage.setItem(receiptKey, JSON.stringify(pair)); } catch { /* in memory only */ }
      onVotes(result);
      const switched = votes.myVote !== result.myVote || (selectedRow && selectedRow !== row);
      changed(!undo && votes.myVote && result.myVote && switched ?
        { from: selectedRow ?? votes.myVote, to: result.myVote, target } : undefined);
      return true;
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) reload(n => n + 1);
      const latest = await getVotes(id).catch(() => null);
      if (latest) onVotes(latest);
      if (!latest?.decision) warn({ target, message: sent ? 'Vote sent. Check the tally before trying again.' :
        added ? 'Saved to Lists. Couldn’t confirm the vote.' :
          err instanceof ApiError ? err.message : 'Couldn’t confirm your vote. Try again.' });
    } finally {
      wait('');
      active.current = false;
    }
  }

  const undo = change && votes?.myVote === change.to ? change : undefined;
  return { ids, selectedRow, toggle, saved, failed, retry: () => reload(n => n + 1), votes, cast, busy: !!pending, pending, error, undo };
}

type Picks = ReturnType<typeof useGroupPicks>;

export function UndoVote({ picks }: { picks: Picks }) {
  const from = picks.undo?.from;
  return from ? <button className="meal-undo" disabled={picks.busy} onClick={() => picks.cast(from, true)}>
    <i className="ph ph-arrow-u-up-left" />Undo vote change
  </button> : null;
}

export function VenueVote({ picks, venue }: { picks: Picks; venue: Venue }) {
  const { votes, ids, saved, pending, busy, error, failed } = picks;
  if (!votes || votes.decision) return null;
  const selected = ids.includes(venue.id);
  const memberSave = saved?.find(row => row.venue_id === venue.id);
  const mine = !!memberSave && picks.selectedRow === memberSave._id;
  const grouped = mine && (picks.selectedRow !== votes.myVote ||
    saved?.some(r => r._id !== picks.selectedRow && r.name === venue.name));
  return <div className="meal-vote-tools" role="group" aria-label={'Choices for ' + venue.name} aria-description={venue.address}>
    <button aria-pressed={selected} onClick={() => picks.toggle(venue)} title="Compare privately for this meal">
      <i className={selected ? 'ph-fill ph-stack' : 'ph ph-stack'} />{selected ? 'Shortlisted' : 'Shortlist'}
    </button>
    {failed ? <button onClick={picks.retry}>Retry Lists</button> :
      <button disabled={busy || !saved || mine} aria-pressed={mine} onClick={() => picks.cast(venue)}>
        {mine && <i className="ph-bold ph-check" />}{pending === venue.id ? 'Voting…' : mine ? 'Your vote' :
          !saved ? 'Checking…' : !memberSave ? 'Save & vote' : votes.myVote ? 'Switch vote' : 'Vote'}
      </button>}
    {grouped && <small>Votes group places by name and area. Confirm the street before heading out.</small>}
    {picks.undo?.target === venue.id && <UndoVote picks={picks} />}
    {error?.target === venue.id && <small role="alert">{error.message}</small>}
  </div>;
}

export function Shortlist({ picks, to, state }: { picks: Picks; to: string; state: object }) {
  if (!picks.ids.length) return null;
  return <Link className="meal-shortlist" to={to} state={state} aria-label={'Review my shortlist, ' + picks.ids.length + (picks.ids.length === 1 ? ' place' : ' places')}>
    <i className="ph ph-stack" aria-hidden="true" />{picks.ids.length}
  </Link>;
}
