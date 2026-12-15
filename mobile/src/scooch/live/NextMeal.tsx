import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { books } from '../../screens/GroupLogistics';
import { Cover, mealTitle, plans, useBranch } from '../../screens/GroupPlan';
import type { DevicePost } from './postStore';

const hour = 3_600_000;

// A saved invitation is evidence of a plan, never of attendance or a booking.
export function nextMeal(user: string, posts: Pick<DevicePost, 'fromMeal'>[], now: number) {
  const replies = books(user);
  return plans(user).flatMap(plan => {
    const time = Date.parse(plan.when);
    const delta = (time - now) / hour;
    const reply = replies[plan.id]?.[user];
    const changed = reply && reply.schedule !== (plan.schedule ?? 0);
    const place = plan.winner || (plan.fixed && plan.pin.name);
    if (plan.cancelled || !Number.isFinite(time) || delta < -24 ||
        (!changed && reply?.choice === 'Can’t go') || posts.some(p => p.fromMeal === plan.id || (plan.localId && p.fromMeal === plan.localId)) ||
        (!place && delta < 0)) return [];
    // Prefer a nearby start, then the next scheduled meal. Only revisit
    // a past dinner when there is no meal in the next 12 hours.
    const arrival = delta > -3 && delta <= 1;
    const recent = delta <= -3;
    const priority = arrival ? (changed || plan.moved ? 0 : 1)
      : recent ? 3 : delta <= 12 ? 2 : 4;
    return [{ plan, time, delta, place, changed, arrival, recent, priority }];
  }).sort((a, b) => a.priority - b.priority || Math.abs(a.delta) - Math.abs(b.delta))[0];
}

function day(time: number, now: number) {
  const start = new Date(now);
  const date = new Date(time);
  if (date.toDateString() === start.toDateString()) return 'Today';
  start.setDate(start.getDate() + 1);
  if (date.toDateString() === start.toDateString()) return 'Tomorrow';
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function NextMeal({ owner, posts = [] }: { owner: string; posts?: DevicePost[] }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  const next = nextMeal(owner, posts, now);
  const pin = next?.plan.winner ? next.plan.winningPin : next?.plan.pin;
  const address = useBranch(next?.arrival && next.place && pin?.name === next.place ? pin : undefined);
  if (!next) return null;
  const { plan, time, changed, place, arrival, recent } = next;
  const title = mealTitle(plan);
  const heading = arrival && place ? place : title;
  const detail = heading === place ? title : place;
  const action = changed ? 'Review changes' : recent ? 'Revisit meal' : !place ? 'View plan' :
    arrival ? 'Arrival details' : 'Meal details';
  return <Link className="next-meal cr-press" to={'/groups/' + encodeURIComponent(plan.id)}
    state={{ from: '/feed', returnBack: true, tab: 'feed' }}>
    <span className="meal-cover"><Cover priority index={plan.cover} venue={plan.winner || !plan.cover ? pin?.venue : undefined} /></span>
    <span className="next-details">
      <time dateTime={plan.when}>{day(time, now)} · {new Date(time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</time>
      <strong>{plan.moved && heading === place && 'Moved to '}{heading}</strong>
      {address ? <span>{address}</span> : detail && detail !== heading &&
        <span>{plan.moved && detail === place && 'Moved to '}{detail}</span>}
      <b>{action} <i className="ph-bold ph-caret-right" aria-hidden="true" /></b>
    </span>
  </Link>;
}
