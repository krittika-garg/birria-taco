import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { addRestaurant, listRestaurants, type Restaurant } from '../../api/endpoints';
import { Membership } from './Collections';
import './keepPlace.css';

// A post bookmark is private to this device. This separate, explicit action
// saves a verified public branch to the account, never a friend's saved ID.
export function KeepPlace({ name, venue, dish, existing }: { name: string; venue: string; dish?: string; existing?: Restaurant }) {
  const [result, set] = useState<Restaurant>();
  const row = result ?? existing;
  const [busy, wait] = useState(false);
  const [error, fail] = useState(false);
  const { search } = useLocation();
  async function save() {
    wait(true);
    fail(false);
    try {
      const mine = (await listRestaurants()).find(r => r.venue_id === venue);
      set(mine ?? await addRestaurant({ name, venueId: venue, city: 'New York', status: 'want_to_try' }));
    } catch { fail(true); }
    finally { wait(false); }
  }
  return <div className="keep-place">
    {row ? <>
      <Link to={'/saved/' + encodeURIComponent(row._id)} state={{ tab: 'me', returnBack: true, from: '/feed' + search, dish }}>
        <i className="ph ph-check" />{row.status === 'want_to_try' ? 'In Want to try' : 'In your lists'}
      </Link>
      <Membership place={row} />
    </> : <>
      {error && <span role="alert">Couldn’t save this place.</span>}
      <button disabled={busy} onClick={save}>
        <i className="ph ph-plus" />{error ? 'Retry' : busy ? 'Checking your lists…' : 'Add to Want to try'}
      </button>
    </>}
  </div>;
}
