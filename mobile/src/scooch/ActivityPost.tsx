import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PartScoWmScoScooch } from './Brand';
import './activity.css';
import './live/inlinePost.css';

export function FeedHeader({ children }: { children: ReactNode }) {
  return <header className="sc__top activity-head">
    <span className="cr-grow">{PartScoWmScoScooch}</span>{children}
  </header>;
}

type Props = {
  caption?: ReactNode; status?: string; author: string; dish?: string; authorTo?: string; origin?: string; from?: string; avatar?: string; place: ReactNode; to?: string; initial?: string; date: string; detail: string;
  food?: ReactNode; media: ReactNode; options?: ReactNode; children: ReactNode;
};

export function ActivityPost({ caption, status, dish, author, authorTo, origin = 'feed', from, avatar, place, to, initial, date, detail, media, options, food, children }: Props) {
  const when = new Date(date);
  const stamp = <time className="cr-t-foot" dateTime={date}>{when.toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: when.getFullYear() === new Date().getFullYear() ? undefined : 'numeric',
  })}</time>;
  const person = <>
    <span aria-hidden="true" className={'cr-avatar cr-avatar--md' + (avatar ? ' cr-avatar--photo' : '')}>
      {avatar ? <img src={avatar} alt="" /> : initial ?? author.replace(/^@/, '')[0]?.toUpperCase()}
    </span>
    <span className="cr-t-foot">
      <b>{author}</b>{' '}{food && (status ? <span role="status">{status}</span> : stamp)}
      {detail && <span className="post-verdict"> {detail}</span>}
    </span>
  </>;
  const state = { dish, returnBack: true, tab: origin, from: from ?? '/' + origin };
  return <article className={food ? 'activity-post food-post' : 'activity-post'}>
    <div className="post__head">
      {authorTo ? <Link to={authorTo} state={state} className="post-person">{person}</Link> :
        <div className="post-person">{person}</div>}
      {!food && stamp}
      {options}
      {food ? null : to ? <Link className="cr-t-headline" to={to} state={state}>{place}</Link> :
        <div className="cr-t-headline">{place}</div>}
    </div>
    {food && caption}
    {food ? food : authorTo && to && author.startsWith('@') ? <Link tabIndex={-1} aria-hidden="true" className="activity-photo" to={to} state={state}>{media}</Link> :
      <div className="activity-photo">{media}</div>}
    {children}
  </article>;
}
