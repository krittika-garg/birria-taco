import { Photo } from './Photo';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFeed, getPrediction, getSimilarity } from '../../api/endpoints';
import { ActivityPost, FeedHeader } from '../ActivityPost';
import { PlanMeal } from '../../screens/Groups';
import { PartSvg } from '../Brand';
import { MyVisits } from './DevicePostCard';
import { placeActions } from './placeActions';
import { Load } from './Load';

export function Prediction({ id }: { id: string }) {
  return <Load read={() => getPrediction(id)}>{({ score, method }) =>
    score !== null && <span className="cr-t-sub">
      {method === 'ranked' ? 'Your score' : 'Predicted score'} {score.toFixed(1)}/10
    </span>}
  </Load>;
}

type FeedEvent = Awaited<ReturnType<typeof getFeed>>[number];

const reactions = { liked: 'would go back', fine: 'would try somewhere else', disliked: 'would skip it' };

function Ranking({ event: { restaurantId, user, bucket, rankedAt } }: { event: FeedEvent }) {
  const [open, setOpen] = useState<boolean>();
  const [visible, show] = useState(typeof IntersectionObserver === 'undefined');
  const row = useRef<HTMLDivElement>(null);
  // /feed omits public names. Resolve only approaching rows, never private restaurant records.
  useEffect(() => {
    if (visible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) show(true);
    }, { rootMargin: '180px' });
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, [visible]);
  return <div ref={row} className="activity-entry">
    {visible && <Load read={() => getPrediction(restaurantId)}>{({ name, score, method }) =>
      <ActivityPost author={'@' + user} place={name} to={'/search?q=' + encodeURIComponent(name)}
        date={rankedAt} detail={reactions[bucket]}
        media={<Photo id={restaurantId} food />}>
        <div className="post-tools"><button className="activity-match" aria-expanded={!!open} onClick={() => setOpen(!open)}>
          Taste match <i aria-hidden="true" className="ph ph-caret-down" />
        </button>
        <Link to={placeActions(name).plan} state={{ returnBack: true }} aria-label={'Plan a meal at ' + name}><i className="ph ph-calendar-plus" /></Link>
        </div>
        {open !== undefined && <div hidden={!open} className="activity-detail cr-t-sub">
          {score !== null && <b>{method === 'ranked' ? 'Your score' : 'Predicted score'} {score.toFixed(1)}/10</b>}
          <Load read={() => getSimilarity(user)}>{match =>
            <span>{match.method === 'none' ? 'Not enough shared tastes yet.' :
              `${match.overlap} shared ${match.overlap === 1 ? 'place' : 'places'}`}</span>}
          </Load>
        </div>}
      </ActivityPost>}
    </Load>}
  </div>;
}

export function Feed() {
  return <main className="sc__scroll activity-feed">
    <FeedHeader>
      <Link to="/post" state={{ returnBack: true }} aria-label="Log a visit"><i className="ph ph-pencil-simple cr-ico" /></Link>
      <PlanMeal className="activity-plan" />
    </FeedHeader>
    <MyVisits />
    <section className="activity-following">
      <div className="activity-bar"><h1 className="cr-t-title2">Following</h1>
        <Link to="/friends" aria-label="Find friends"><i className="ph ph-user-plus cr-ico" aria-hidden="true" /></Link>
      </div>
      <Load read={getFeed}>{events => events.length ? events.map(event => <Ranking key={event.user + ':' + event.restaurantId} event={event} />) : <div className="activity-empty">
      <span className="pc-seat">{PartSvg}</span>
      <h1 className="cr-t-title2">No rankings yet</h1>
      <p className="cr-t-sub">Follow friends to see where they eat.</p>
      <Link className="cr-btn cr-press cr-btn--primary" to="/friends">Find friends</Link>
    </div>}</Load>
    </section>
  </main>;
}
