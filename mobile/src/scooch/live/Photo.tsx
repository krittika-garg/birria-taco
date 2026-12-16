import { useEffect, useState, type ReactNode } from 'react';
import { api } from '../../api/client';
import type { RankingEvent } from './feedStore';
import focus from '../../../../dev/square-focus.json';

type Props = {
  square?: boolean;
  id?: string | null;
  dish?: string;
  link?: boolean;
  food?: boolean;
  priority?: boolean;
  size?: number;
  children?: ReactNode;
};

type Catalog = {
  venues: Record<string, {
    images: Record<string, [string, string, number?, number?]>;
    caption?: RankingEvent & { text: string };
  }>;
  saved: Record<string, string>;
};

let request: Promise<Catalog | null> | undefined;

// Seed metadata never enters a production request or bundle.
export async function demoCatalog() {
  if (!import.meta.env.DEV || import.meta.env.TEST) return null;
  return request ??= api<Catalog>('/dev/photos').catch(() => null);
}

function DemoPhoto({ id, dish, food, square, size, priority, children, link = true }: Props) {
  const [catalog, set] = useState<Catalog | null>();
  const [failed, fail] = useState('');
  useEffect(() => {
    if (!id) return;
    demoCatalog().then(set);
  }, [id]);
  if (!id || catalog === null) return children;
  if (!catalog) return null;
  const images = catalog.venues[catalog.saved[id] ?? id]?.images;
  if (!images) return null;
  const key = dish ?? (food ? Object.keys(images).sort().find(k => k !== 'cover') : 'cover');
  const photo = key && images[key];
  if (!photo || photo[0] === failed) return null;
  const x = square ? (focus as Record<string, number>)[photo[0]] : undefined;
  const image = <img key={square ? photo[0] : undefined} data-square={square || undefined} src={photo[0]} referrerPolicy="no-referrer" onError={() => fail(photo[0])}
    alt={key === 'cover' ? 'Restaurant' : key} loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : 'auto'}
    onLoad={square || priority ? e => { e.currentTarget.dataset.ready = ''; } : undefined}
    title={new URL(photo[1]).hostname}
    style={size ? { width: size, height: size, objectFit: 'cover', borderRadius: size <= 64 ? 12 : '50%' }
      : x === undefined ? undefined : { objectPosition: x + '% 50%' }} />;
  return dish && link ? <a href={photo[1]} target="_blank" rel="noreferrer" style={{ display: 'flex' }}>{image}</a> : image;
}

export const Photo = import.meta.env.DEV && !import.meta.env.TEST
  ? DemoPhoto : ({ children }: Props) => children;
