import { useEffect, useRef, useState } from 'react';
import type { Post } from '../api/scooch/contracts';
import { ActivityPost, FeedHeader } from './ActivityPost';
import { Load } from './live/Load';
import { pulse } from './motion';
import { useSession } from './session';

function Comments({ post, startOpen }: { post: Post; startOpen: boolean }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState('');
  const [comments, setComments] = useState<string[]>([]);
  useEffect(() => { if (startOpen) sheet.current?.showModal(); }, [startOpen]);
  return <>
    <button aria-label="Comments" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}>
      <i aria-hidden="true" className="ph ph-chat-circle cr-ico" />
      {comments.length || null}
    </button>
    <dialog ref={sheet} className="activity-comments" aria-label="Comments"
      onKeyDown={e => e.stopPropagation()}
      onClick={e => { if (e.target === e.currentTarget) sheet.current?.close(); }}>
      <div>
        <header className="cr-sheet__head"><strong className="cr-t-headline">Comments</strong>
          <button aria-label="Close" onClick={() => sheet.current?.close()}><i className="ph ph-x cr-ico" /></button>
        </header>
        <section className="cr-t-sub">
          <b>{post.author.name}</b> at <b>{post.place.name}</b>
          <p>{post.caption}</p>
          <div aria-live="polite">
            {comments.map((text, i) => <p key={i}><b>You</b> {text}</p>)}
          </div>
        </section>
        <form onSubmit={e => {
          e.preventDefault();
          if (!draft.trim()) return;
          setComments([draft.trim(), ...comments]);
          setDraft('');
          sheet.current?.querySelector('section')?.scrollTo(0, 0);
          sheet.current?.querySelector('input')?.focus();
        }}>
          <input aria-label="Add a comment" placeholder="Add a comment" maxLength={500}
            value={draft} onChange={e => setDraft(e.target.value)} />
          <button aria-label="Post comment" disabled={!draft.trim()}><i className="ph-bold ph-arrow-up cr-ico" /></button>
        </form>
        <small className="cr-t-foot">Preview only. Comments stay on this screen.</small>
      </div>
    </dialog>
  </>;
}

function SamplePost({ initial, startOpen }: { initial: Post; startOpen: boolean }) {
  const { api, notify, added } = useSession();
  const [post, setPost] = useState(initial);
  const { author, place, caption, rank, rankedCount, photoUrls, publishedAt, reacted, reactions } = post;
  const saved = added.some(row => row.place.venueId === place.venueId);
  return <ActivityPost author={author.name} avatar={author.avatarUrl ?? undefined}
    place={place.name} detail={rank ? `#${rank} of ${rankedCount}` : 'Visited'} date={publishedAt}
    media={<img src={photoUrls[0] ?? place.photoUrl ?? undefined} alt={place.name} />}>
    <div className="activity-actions">
      <button data-account="" aria-pressed={reacted} aria-label="Mmm, react" onClick={async e => {
        const target = e.currentTarget;
        try {
          setPost(await api.react(post.id, !reacted));
          pulse(target, true);
        } catch { notify('Could not update reaction.'); }
      }}><i aria-hidden="true" className={(reacted ? 'ph-fill' : 'ph') + ' ph-fork-knife cr-ico'} />{reactions}</button>
      <span data-account=""><Comments post={post} startOpen={startOpen} /></span>
      {typeof navigator.share === 'function' && <button data-account="" aria-label="Share" onClick={() => {
        navigator.share({ text: place.name }).catch(error => {
          if (error.name !== 'AbortError') notify('Could not share this place.');
        });
      }}><i className="ph ph-export cr-ico" /></button>}
      <span className="cr-grow" />
      {saved ? <a href="/scooch/ListsWant" data-go="ListsWant" aria-label="Open Want to try">
        <i className="ph-fill ph-bookmark-simple cr-ico" /></a> :
        <button aria-label="Save to Want to try" data-place={place.name}><i className="ph ph-bookmark-simple cr-ico" /></button>}
    </div>
    <p className="cr-t-sub"><b>{author.name}</b> {caption}</p>
  </ActivityPost>;
}

// Social actions are preview-only until the API exposes public post IDs and threads.
export function PreviewFeed({ comments = false, following = false }: { comments?: boolean; following?: boolean }) {
  const { api } = useSession();
  return <div className="sc__scroll activity-feed">
    <FeedHeader>
      <a href="/scooch/Activity" data-go="Activity" aria-label="Activity"><i className="ph ph-heart cr-ico" /></a>
      <a href="/scooch/Plan" data-go="Plan" className="activity-plan">
        <i className="ph-bold ph-plus" aria-hidden="true" />Plan a meal
      </a>
    </FeedHeader>
    <nav className="activity-bar" aria-label="Feed">
      <a href="/scooch/Main" data-go="Main" aria-current={!following ? 'page' : undefined}>For you</a>
      <a href="/scooch/FeedFollowing" data-go="FeedFollowing" aria-current={following ? 'page' : undefined}>Following</a>
    </nav>
    <Load read={() => api.feed(following ? 'following' : 'forYou')}>{({ items }) =>
      items.map((post, i) => <SamplePost key={post.id} initial={post} startOpen={comments && !i} />)}
    </Load>
  </div>;
}
