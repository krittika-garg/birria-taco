import { useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { AuthContext } from '../auth/AuthContext';
import { PartScoWmScoScooch } from './Brand';
import './activity.css';

export function FeedHeader({ children }: { children: ReactNode }) {
  return <header className="sc__top activity-head">
    <span className="cr-grow">{PartScoWmScoScooch}</span>{children}
  </header>;
}

type Props = {
  author: string; authorTo?: string; origin?: string; from?: string; avatar?: string; place: ReactNode; to?: string; initial?: string; date: string; detail: string;
  media: ReactNode; options?: ReactNode; children: ReactNode;
};

export function ActivityPost({ author, authorTo, origin = 'feed', from, avatar, place, to, initial, date, detail, media, options, children }: Props) {
  const person = <>
    <span aria-hidden="true" className={'cr-avatar cr-avatar--md' + (avatar ? ' cr-avatar--photo' : '')}>
      {avatar ? <img src={avatar} alt="" /> : initial ?? author.replace(/^@/, '')[0]?.toUpperCase()}
    </span>
    <span className="cr-t-foot"><b>{author}</b> {detail}</span>
  </>;
  const state = { returnBack: true, tab: origin, from: from ?? '/' + origin };
  return <article className="activity-post">
    <div className="post__head">
      {authorTo ? <Link to={authorTo} state={state} className="post-person">{person}</Link> :
        <div className="post-person">{person}</div>}
      <time className="cr-t-foot" dateTime={date}>{new Date(date).toLocaleDateString(undefined,
      { month: 'short', day: 'numeric' })}</time>
      {options}
      {to ? <Link className="cr-t-headline" to={to} state={state}>{place}</Link> :
        <div className="cr-t-headline">{place}</div>}
    </div>
    {authorTo && to && author.startsWith('@') ? <Link tabIndex={-1} aria-hidden="true" className="activity-photo" to={to} state={state}>{media}</Link> :
      <div className="activity-photo">{media}</div>}
    {children}
  </article>;
}

// Retain unfinished writing for this exact thread until log out or reload.
const pending = new WeakMap<object, Map<string, string>>();

export function Comments({ children, startOpen, initial = [], save, thread, subject }: {
  children: ReactNode; startOpen?: boolean; initial?: string[]; save?: (comments: string[]) => Promise<unknown>;
  thread?: string; subject?: string;
}) {
  const session = useContext(AuthContext)?.session;
  const [busy, setBusy] = useState(false);
  const [opened, setOpened] = useState(!!startOpen);
  const [failed, setFailed] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(() => session && thread ? pending.get(session)?.get(thread) ?? '' : '');
  const [comments, setComments] = useState(initial);
  const [edit, setEdit] = useState<{ index: number; text: string }>();
  const [remove, setRemove] = useState<number>();
  const label = 'Comments' + (comments.length ? ' (' + comments.length + ')' : '');
  const text = edit?.text ?? draft;
  useEffect(() => { if (startOpen) sheet.current?.showModal(); }, [startOpen]);
  function write(value: string) {
    setDraft(value);
    if (!session || !thread) return;
    const drafts = pending.get(session) ?? new Map<string, string>();
    if (value) drafts.set(thread, value);
    else drafts.delete(thread);
    pending.set(session, drafts);
  }
  function show() {
    flushSync(() => setOpened(true));
    sheet.current?.showModal();
    sheet.current?.querySelector('input')?.focus();
  }
  async function commit(next: string[]) {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      if (save) await save(next);
      setComments(next);
      if (!edit && remove === undefined) write('');
      setEdit(undefined);
      setRemove(undefined);
      sheet.current?.querySelector('section')?.scrollTo?.(0, 0);
      if (sheet.current?.open) sheet.current.querySelector('input')?.focus();
    } catch { setFailed(true); }
    finally { setBusy(false); }
  }
  return <>
    <button aria-label={subject ? label + ' on ' + subject : save ? label : 'Comments'} aria-haspopup="dialog" onClick={show}>
      <i aria-hidden="true" className="ph ph-chat-circle cr-ico" />
      {save ? label : comments.length || null}
    </button>
    {save && !opened && comments.length > 0 && <button className="last-comment" onClick={show}>
      <span><b>You</b> {comments[0]}</span>
    </button>}
    {opened && <dialog ref={sheet} className="activity-comments" aria-label="Comments" onClose={() => setOpened(false)}
      onKeyDown={e => e.stopPropagation()}
      onClick={e => { if (e.target === e.currentTarget) sheet.current?.close(); }}>
      <div>
        <header className="comment-heading">
          <button aria-label={save ? 'Close comments' : 'Close'} onClick={() => sheet.current?.close()}><i className="ph ph-x cr-ico" /></button>
          <strong className="cr-t-headline">Comments</strong>
          {save && <span className="cr-t-foot">Only you on this device</span>}
        </header>
        <section className="cr-t-sub">
          <div className="comment-context">{children}</div>
          <div aria-live="polite">
            {comments.map((message, i) => <div className="comment-line" key={i}>
              <p><b>You</b> {message}</p>
              {save && !edit && (remove === i ? <>
                <button disabled={busy} onClick={() => commit(comments.filter((_, n) => n !== i))}>Confirm delete</button>
                <button disabled={busy} onClick={() => setRemove(undefined)}>Keep</button>
              </> : <>
                <button disabled={busy} onClick={() => {
                  setRemove(undefined);
                  setEdit({ index: i, text: message });
                  sheet.current?.querySelector('input')?.focus();
                }}>Edit</button>
                <button disabled={busy} onClick={() => setRemove(i)}>Delete</button>
              </>)}
            </div>)}
          </div>
        </section>
        {failed && <p role="alert">Couldn’t save comment. Try again.</p>}
        {edit && <button className="comment-cancel" disabled={busy} onClick={() => setEdit(undefined)}>Cancel edit</button>}
        <form onSubmit={e => {
          e.preventDefault();
          if (!text.trim() || busy || remove !== undefined) return;
          void commit(edit ? comments.map((message, i) => i === edit.index ? text.trim() : message) : [text.trim(), ...comments]);
        }}>
          <input aria-label={edit ? 'Edit comment' : 'Add a comment'} placeholder="Add a comment" maxLength={500}
            readOnly={busy} value={text} onChange={e => edit ? setEdit({ ...edit, text: e.target.value }) : write(e.target.value)} />
          <button aria-label={edit ? 'Save comment' : save ? 'Add' : 'Post comment'} disabled={busy || !text.trim() || remove !== undefined}>
            <i className={'ph-bold cr-ico ' + (edit ? 'ph-check' : 'ph-arrow-up')} />
          </button>
        </form>
        {!save && <small className="cr-t-foot">Preview only. Comments stay on this screen.</small>}
      </div>
    </dialog>}
  </>;
}
