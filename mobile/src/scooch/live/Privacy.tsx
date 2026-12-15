import { useRef, useState } from 'react';
import { Link, useLocation, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { Load } from './Load';
import { getPosts } from './postStore';
import { Heading } from './AccountHeading';
import { clearReactions, readReactions } from './feedStore';
import { useHiddenRankings } from './hiddenRankings';
import { dismissPanel } from './useNavigationMotion';
import './privacy.css';

const failure = 'Couldn’t save on this device. Check browser storage and try again.';

export function RankingOptions({ name, change, hidden = false, profile }: {
  name: string; change: (hide: boolean) => boolean; hidden?: boolean; profile?: boolean;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  const [failed, fail] = useState(false);
  const action = hidden ? 'Show rankings' : 'Hide rankings';
  return <>
    <button aria-haspopup="dialog" className={profile ? 'ranking-visibility' : 'ranking-more'}
      aria-label={profile ? action : 'Ranking options for @' + name}
      onClick={() => { fail(false); panel.current?.showModal(); }}>
      <i aria-hidden="true" className={'ph ph-' + (profile ? hidden ? 'eye' : 'eye-slash' : 'dots-three')} />
      {profile && action}
    </button>
    <dialog className="venue-panel privacy-panel" ref={panel}
      aria-label={action + ' from @' + name}
      closedby="any" onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2>{action} from @{name}?</h2>
      <p>Only your feed on this device changes.</p>
      {failed && <p role="alert">{failure}</p>}
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(panel.current)}>Cancel</button>
        <button className="cr-btn" onClick={() => {
          if (change(!hidden)) panel.current?.close();
          else fail(true);
        }}>{action}</button>
      </div>
    </dialog>
  </>;
}

export function ProfileVisibility({ name }: { name: string }) {
  const { names, change } = useHiddenRankings();
  return <RankingOptions profile name={name} hidden={names?.includes(name)} change={hide => change(name, hide)} />;
}

export function Privacy() {
  const owner = useAuth().session!.username;
  const { names, change } = useHiddenRankings();
  const [error, fail] = useState(false);
  const [shown, setShown] = useState('');
  const [records, setRecords] = useState(() => readReactions(owner));
  const modal = useRef<HTMLDialogElement>(null);
  const [clearError, setClearError] = useState('');
  const [cleared, setCleared] = useState(false);
  const { search } = useLocation();
  const archive = useOutletContext<[unknown, (value: { view: string; text: string }) => void] | null>();
  function clear() {
    try {
      if (!clearReactions(owner, records)) {
        setRecords(readReactions(owner));
        setClearError('Your saved activity changed. Review it before clearing.');
        return;
      }
      archive?.[1]({ view: '', text: '' });
      setRecords([]);
      setCleared(true);
      modal.current?.close();
    } catch { setClearError(failure); }
  }
  if (new URLSearchParams(search).has('visits')) return <main className="screen account-page privacy-page">
    <Heading title="Your visits" fallback="/privacy" />
    <Load read={() => getPosts(owner)} failure="Couldn’t read visits on this device.">{posts =>
      posts.length ? <div className="cr-list">{posts.map(post =>
        <Link key={post.id} className="privacy-visit" to={'/album/' + encodeURIComponent(post.id)}
          state={{ from: '/privacy?visits=1', returnBack: true, tab: 'me' }}>
          <span>{post.name}</span><small>{post.private && 'Private visit on '}{post.date}</small>
        </Link>)}</div> : <p className="muted">No visits saved here.</p>}
    </Load>
  </main>;
  return <main className="screen account-page privacy-page">
    <Heading title="Privacy" />
    <section>
      <h2 className="display small">Hidden rankings</h2>
      {names === null ? <p role="alert">Can’t read the hidden list on this device.</p> :
        names.length === 0 ? !shown && <small>No one hidden</small> :
        <ul>{names.map(name => <li key={name}>
          <span className="avatar" aria-hidden="true">{name[0]?.toUpperCase()}</span>
          <Link to={'/friends?user=' + encodeURIComponent(name)} state={{ from: '/privacy', returnBack: true }}>@{name}</Link>
          <button aria-label={'Show rankings from @' + name} onClick={() => {
            const ok = change(name, false);
            fail(!ok);
            if (ok) setShown(name);
          }}>Show</button>
        </li>)}</ul>}
      {error && <p role="alert">{failure}</p>}
      {shown && !names?.includes(shown) && <small role="status">Rankings from @{shown} are no longer hidden.</small>}
    </section>
    <div className="cr-list">
      <Link className="cr-row-item" to="/friends?tab=following" state={{ from: '/privacy', returnBack: true }}>
        <i aria-hidden="true" className="ph ph-users" />Manage following<i aria-hidden="true" className="ph ph-caret-right" />
      </Link>
      <Link className="cr-row-item" to="/me/taste" state={{ from: '/privacy' }}>
        <i aria-hidden="true" className="ph ph-sliders-horizontal" />Taste &amp; diet<i aria-hidden="true" className="ph ph-caret-right" />
      </Link>
      <Link className="cr-row-item" to="/search?picks=1&manage=1" state={{ returnBack: true, tab: 'me' }}>
        <i aria-hidden="true" className="ph ph-fork-knife" />Manage Picks<i aria-hidden="true" className="ph ph-caret-right" />
      </Link>
    </div>
    <section>
      <h2 className="display small">Ranking activity</h2>
      {records.length ? <button aria-haspopup="dialog" onClick={() => { setClearError(''); modal.current?.showModal(); }}>Clear ranking activity</button>
        : <small role="status">{cleared ? 'Ranking activity cleared.' : 'No ranking activity saved here.'}</small>}
    </section>
    <section>
      <h2 className="display small">Visits and drafts</h2>
      <div className="cr-list">
        <Link className="cr-row-item" to="/privacy?visits=1" state={{ returnBack: true, from: '/privacy' }}>
          <i className="ph ph-camera" />Your visits<i className="ph ph-caret-right" />
        </Link>
        <Link className="cr-row-item" to="/groups"><i className="ph ph-calendar-blank" aria-hidden="true" />Meals and drafts<i className="ph ph-caret-right" aria-hidden="true" /></Link>
      </div>
    </section>
    <dialog className="venue-panel privacy-panel" ref={modal} aria-labelledby="clear-title"
      closedby="any" onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2 id="clear-title">Clear ranking activity for @{owner}?</h2>
      <p>This permanently removes bookmarks, likes, drafts and comments on {records.length} {records.length === 1 ? 'ranking' : 'rankings'} from this device. Your lists and visits stay.</p>
      {clearError && <p role="alert">{clearError}</p>}
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(modal.current)}>Cancel</button>
        <button className="cr-btn cr-btn--danger" disabled={!records.length} onClick={clear}>Clear activity</button>
      </div>
    </dialog>
  </main>;
}

export function HiddenNotice({ name, undo }: { name: string; undo: () => boolean }) {
  const [failed, fail] = useState(false);
  return <div className="ranking-hidden" role="status">
    <span>{failed ? failure : 'Rankings from @' + name + ' hidden here.'}</span>
    <button autoFocus onClick={() => fail(!undo())}>Undo</button>
  </div>;
}
