import type { ReactNode } from 'react';
import { PartScoWmScoScooch } from './Brand';
import './activity.css';

export function FeedHeader({ children }: { children: ReactNode }) {
  return <header className="sc__top activity-head">
    <span className="cr-grow">{PartScoWmScoScooch}</span>{children}
  </header>;
}

type Props = {
  author: string; avatar?: string; place: ReactNode; date: string; detail: string;
  media: ReactNode; children: ReactNode;
};

export function ActivityPost({ author, avatar, place, date, detail, media, children }: Props) {
  return <article className="activity-post">
    <div className="post__head">
      <span aria-hidden="true" className={'cr-avatar cr-avatar--md' + (avatar ? ' cr-avatar--photo' : '')}>
        {avatar ? <img src={avatar} alt="" /> : author.replace(/^@/, '')[0]?.toUpperCase()}
      </span>
      <div className="cr-grow">
        <div className="cr-t-headline">{place}</div>
        <div className="cr-t-foot"><b>{author}</b> · {detail}</div>
      </div>
      <time className="cr-t-foot" dateTime={date}>{new Date(date).toLocaleDateString(undefined,
        { month: 'short', day: 'numeric' })}</time>
    </div>
    <div className="activity-photo">{media}</div>
    {children}
  </article>;
}
