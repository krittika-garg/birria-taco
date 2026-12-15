import { useEffect, useState } from 'react';
import { getVenue, type Restaurant } from '../../api/endpoints';

export function ambiguous(rows: Restaurant[], target: Restaurant) {
  return rows.some(r => r._id !== target._id && r.name.trim().toLowerCase() === target.name.trim().toLowerCase());
}

// Consult the catalog only when the user needs to tell two branches apart.
export function Branch({ place }: { place: Restaurant }) {
  const [address, show] = useState<{ id: string; value: string }>();
  const id = place.venue_id;
  useEffect(() => {
    if (!id) return;
    let active = true;
    getVenue(id).then(v => {
      if (active) show({ id, value: v.address || 'Address unavailable' });
    }).catch(() => { if (active) show({ id, value: 'Address unavailable' }); });
    return () => { active = false; };
  }, [id]);
  if (!id) return <>Added manually in {place.city}</>;
  return <>{address?.id === id ? address.value : 'Checking address…'}</>;
}
