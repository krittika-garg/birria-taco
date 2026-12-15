import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PartScoWmScoScooch } from './Brand';
import './activity.css';

export function FeedHeader({ children }: { children: ReactNode }) {
  return <header className="sc__top activity-head">
    <span className="cr-grow">{PartScoWmScoScooch}</span>{children}
  </header>;
}

type Props = {
  author: string; avatar?: string; place: ReactNode; to?: string; initial?: string; date: string; detail: string;
  media: ReactNode; children: ReactNode;
};

export function ActivityPost({ author, avatar, place, to, initial, date, detail, media, children }: Props) {
  const heading = <>
    <span aria-hidden="true" className={'cr-avatar cr-avatar--md' + (avatar ? ' cr-avatar--photo' : '')}>
      {avatar ? <img src={avatar} alt="" /> : initial ?? author.replace(/^@/, '')[0]?.toUpperCase()}
    </span>
    <div className="cr-grow">
      <div className="cr-t-headline">{place}</div>
      <div className="cr-t-foot"><b>{author}</b> {detail}</div>
    </div>
    <time className="cr-t-foot" dateTime={date}>{new Date(date).toLocaleDateString(undefined,
      { month: 'short', day: 'numeric' })}</time>
  </>;
  return <article className="activity-post">
    {to ? <Link className="post__head" to={to} state={{ returnBack: true, tab: 'feed' }}>{heading}</Link> :
      <div className="post__head">{heading}</div>}
    <div className="activity-photo">{media}</div>
    {children}
  </article>;
}

export function Comments({ children, startOpen, initial = [], save }: {
  children: ReactNode; startOpen?: boolean; initial?: string[]; save?: (comments: string[]) => Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(!!startOpen);
  const [failed, setFailed] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState('');
  const [comments, setComments] = useState(initial);
  const label = 'Comments' + (comments.length ? ' (' + comments.length + ')' : '');
  useEffect(() => { if (startOpen) sheet.current?.showModal(); }, [startOpen]);
  return <>
    <button aria-label={save ? label : 'Comments'} aria-haspopup="dialog" onClick={() => {
      setOpened(true);
      sheet.current?.showModal();
      sheet.current?.querySelector('input')?.focus();
    }}>
      <i aria-hidden="true" className="ph ph-chat-circle cr-ico" />
      {save ? label : comments.length || null}
    </button>
    <dialog ref={sheet} className="activity-comments" aria-label="Comments" onClose={() => setOpened(false)}
      onKeyDown={e => e.stopPropagation()}
      onClick={e => { if (e.target === e.currentTarget) sheet.current?.close(); }}>
      <div>
        <header className="comment-heading">
          <button aria-label={save ? 'Close comments' : 'Close'} onClick={() => sheet.current?.close()}><i className="ph ph-x cr-ico" /></button>
          <strong className="cr-t-headline">Comments</strong>
          {save && <span className="cr-t-foot">On this device</span>}
        </header>
        <section className="cr-t-sub">
          {opened && <div className="comment-context">{children}</div>}
          <div aria-live="polite">
            {comments.map((text, i) => <p key={i}><b>You</b> {text}</p>)}
          </div>
        </section>
        {failed && <p role="alert">Couldn’t save comment. Try again.</p>}
        <form onSubmit={async e => {
          e.preventDefault();
          if (!draft.trim() || busy) return;
          const next = [draft.trim(), ...comments];
          setBusy(true);
          setFailed(false);
          try {
            if (save) await save(next);
          } catch {
            setFailed(true);
            return;
          } finally { setBusy(false); }
          setComments(next);
          setDraft('');
          sheet.current?.querySelector('section')?.scrollTo(0, 0);
          if (sheet.current?.open) sheet.current.querySelector('input')?.focus();
        }}>
          <input aria-label="Add a comment" placeholder="Add a comment" maxLength={500}
            readOnly={busy} value={draft} onChange={e => setDraft(e.target.value)} />
          <button aria-label={save ? 'Add' : 'Post comment'} disabled={busy || !draft.trim()}><i className="ph-bold ph-arrow-up cr-ico" /></button>
        </form>
        {!save && <small className="cr-t-foot">Preview only. Comments stay on this screen.</small>}
      </div>
    </dialog>
  </>;
}
