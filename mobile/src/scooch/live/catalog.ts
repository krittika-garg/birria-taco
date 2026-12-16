import { api } from '../../api/client';
import { searchVenues, type Venue } from '../../api/endpoints';

type Rating = { average: number; ratings: number };
export type CatalogVenue = Venue & { rating?: Rating };
type Board = { restaurants: (Rating & { name: string })[] };

const key = (s: string) => s.toLowerCase().trim().replace(/\s+/g, ' ');

// The server aggregates by normalized name and neighborhood, never by branch ID.
export async function readCatalog(q: string, area: string): Promise<CatalogVenue[]> {
  const [rows, ratings] = await Promise.all([
    searchVenues({ q: q || undefined, neighborhood: area || undefined, limit: area ? 50 : undefined }),
    area ? api<Board>('/neighborhoods/' + encodeURIComponent(area) + '/leaderboard?method=avg&limit=50').catch(() => null) : null,
  ]);
  if (!ratings) return rows;
  return rows.map(v => {
    if (v.neighborhood?.code !== area || rows.filter(x => key(v.name) === key(x.name)).length > 1) return v;
    const rating = ratings.restaurants.find(r => key(r.name) === key(v.name));
    return rating?.ratings && Number.isFinite(rating.average) ? { ...v, rating } : v;
  });
}

export function filterCatalog(rows: CatalogVenue[], params: URLSearchParams) {
  const cuisine = params.get('cuisine');
  const min = Number(params.get('min'));
  const result = rows.filter(v => (!cuisine || v.cuisine === cuisine) && (!min || (v.rating?.average ?? -1) >= min));
  const order = params.get('order');
  if (order === 'rating') result.sort((a, b) => (b.rating?.average ?? -1) - (a.rating?.average ?? -1));
  if (order === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}

export async function catalogResults(q: string, area: string, params: URLSearchParams) {
  return filterCatalog(await readCatalog(q, area), params);
}
