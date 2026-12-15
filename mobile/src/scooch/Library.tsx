import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import type { DiscoveryApi } from '../api/scooch/contracts';
import { useSession } from './session';

export function SavedRows() {
  const { added } = useSession();
  return added.map(({ place }) => (
    <a className="cr-row-item" data-go="Place" href="/scooch/Place" key={place.venueId}>
      {place.photoUrl && <img src={place.photoUrl} alt="" width="48" height="48" />}
      <span className="cr-col"><b>{place.name}</b><small>{place.cuisine}</small></span>
    </a>
  ));
}

type Results = Awaited<ReturnType<DiscoveryApi['search']>>;

export function SearchInput() {
  const { recent } = useSession();
  return <Query key={recent} initial={recent} />;
}

function Query({ initial }: { initial: string }) {
  const { api } = useSession();
  const lists = useLocation().pathname.endsWith('/ListsSearch');
  const [query, setQuery] = useState(initial);
  const [results, setResults] = useState<Results>();
  const [error, setError] = useState(false);
  const [input, setInput] = useState<HTMLInputElement | null>(null);
  const parent = input?.closest('.sc');
  useEffect(() => {
    if (!query.trim()) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const matches = await api.search(query);
        if (lists) {
          const library = await api.library();
          matches.places = matches.places.filter(p => library.some(r => r.place.venueId === p.venueId));
        }
        if (active) setResults(matches);
      } catch { if (active) setError(true); }
    }, 120);
    return () => { active = false; clearTimeout(timer); };
  }, [query, api, lists]);
  const label = lists ? 'Search your lists' : 'Places, people, lists';
  const rows = results && [
    ...results.places.map(p => ['Place', p.name]),
    ...lists ? [] : results.people.map(p => ['FriendProfile', p.name]),
    ...results.lists.map(l => ['ListDetail', l.title]),
  ];
  return <>
    <input ref={setInput} className="cr-grow query" type="search" aria-label={label}
      placeholder={label} value={query} onChange={e => {
        setQuery(e.target.value);
        setResults(undefined);
        setError(false);
      }} />
    {parent && query.trim() && createPortal(
      <div className={lists ? 'matches in-lists' : 'matches'} aria-live="polite">
        {error ? 'Search unavailable' : !rows ? 'Searching…' : !rows.length ? 'No matches' :
          rows.map(([to, name]) => <a key={to + name} className="cr-row-item"
            href={'/scooch/' + to} data-go={to}>{name}</a>)}
      </div>, parent)}
  </>;
}
