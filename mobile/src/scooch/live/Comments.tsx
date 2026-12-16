import { CopyText } from './CopyText';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { flushSync } from 'react-dom';
import { applyComment, messages, StaleComment, type Change, type Draft, type Message, type SavedMessage } from './discussion';
import { useCommentSheet } from './useCommentSheet';
import { CommentFace, Conversation, type Action } from './CommentLine';
import { getFollowing } from '../../api/endpoints';
import { Load } from './Load';
import './comments.css';

type Props = {
  portraits?: Record<string, string>; postAuthor?: string;
  children: ReactNode; owner?: string; subject?: string; initial?: SavedMessage[]; draft?: Draft;
  save?: (change: Change) => Promise<SavedMessage[]>; write?: (draft?: Draft) => void;
  onOpen?: () => void; startOpen?: boolean; target?: string; onDismiss?: () => void; plan?: ReactNode; privateVisit?: boolean;
};

export function LiveComments({ thread, ...props }: Props & { thread: string }) {
  const { state, pathname, search } = useLocation();
  const navigate = useNavigate();
  // Native dialogs do not consume browser Back on iOS. Retain only the thread
  // identity in history so returning from planning restores the same discussion.
  const here = state?.thread === thread && state.owner === props.owner;
  return <Comments {...props} startOpen={!!state?.comments || here} target={state?.commentId}
    onOpen={() => navigate({ pathname, search }, { state: { ...state, thread, owner: props.owner }, preventScrollReset: true })}
    onDismiss={() => {
      props.onDismiss?.();
      if (here || (state?.comments && state.returnBack)) navigate(-1);
    }} />;
}

// The catalogue uses the same controls in memory, without reading a signed-in account.
export function Comments(props: Props) {
  const { startOpen, initial, save, subject, onDismiss } = props;
  const [mode, show] = useState<'tap' | 'key' | null>(null);
  const open = props.onOpen ? (startOpen ? mode ?? 'key' : null) : mode;
  function launch(e: { detail: number }) {
    props.onOpen?.();
    show(e.detail ? 'tap' : 'key');
  }
  const [rows, update] = useState(() => messages(initial ?? []));
  const [draft, setDraft] = useState<Draft>(props.draft ?? { text: '' });
  const [blocked, setBlocked] = useState(false);
  const resume = draft.text || draft.edit;
  const opener = useRef<HTMLButtonElement>(null);
  const label = 'Comments' + (rows.length ? ' (' + rows.length + ')' : '');
  function write(next: Draft) {
    setDraft(next);
    try {
      props.write?.(next.text || next.edit || next.reply ? next : undefined);
      setBlocked(false);
    } catch { setBlocked(true); }
  }
  return <>
    <button ref={opener} aria-label={subject ? label + ' on ' + subject : save ? label : 'Comments'}
      aria-haspopup="dialog" onClick={launch}>
      <i aria-hidden="true" className="ph ph-chat-circle cr-ico" />
      {save ? label : rows.length || null}
    </button>
    {save && !open && (resume || rows.length > 0) && <button className="last-comment" onClick={launch}>
      {resume ? <span className="continue-draft">Continue draft</span> : <span><b>{rows[0].author || 'You'}</b> {rows[0].text}</span>}
    </button>}
    {open && <Sheet {...props} tapped={open === 'tap'} draft={draft} write={write} rows={rows} update={update} blocked={blocked}
      close={() => { if (open === 'key') opener.current?.focus({ preventScroll: true });
        else opener.current?.blur();
        show(null); onDismiss?.(); }} />}
  </>;
}

type SheetProps = Omit<Props, 'write' | 'draft'> & {
  tapped: boolean; rows: Message[]; update: (rows: Message[]) => void; close: () => void; blocked: boolean;
  draft: Draft; write: (draft: Draft) => void;
};

function Sheet({ tapped, rows, subject, owner = 'You', postAuthor, portraits, children, close, update, blocked, privateVisit, save, draft, write, plan, target }: SheetProps) {
  const { ref, full, grip, dismiss } = useCommentSheet();
  const input = useRef<HTMLTextAreaElement>(null);
  const backdrop = useRef(false);
  const scroll = useRef<HTMLElement>(null);
  const [busy, wait] = useState(false);
  const [hint, notify] = useState(target && !rows.some(row => row.id === target) ? 'Comment unavailable' : '');
  const [undo, remember] = useState<Message>();
  const [error, fail] = useState('');
  const [focus, highlight] = useState(target);
  const [menu, choose] = useState<{ row: Message; mode: 'more' | 'delete' | 'share' | 'copy' }>();
  const selected = menu?.row;
  const text = draft.edit?.text ?? draft.text;
  const mention = /(?:^|\s)@([a-z0-9_.-]*)$/i.exec(text)?.[1];
  const reply = rows.find(m => m.id === draft.reply);
  const active = selected?.id ?? draft.edit?.id ?? reply?.id ?? focus;
  const heading = rows.length ? subject : undefined;
  const stale = 'Comment changed elsewhere. Reload to see the latest.';
  function focusEditor() { input.current?.focus({ preventScroll: true }); }
  function reveal(id: string) {
    const match = Array.from(scroll.current?.querySelectorAll<HTMLElement>('[data-id]') ?? []).find(el => el.dataset.id === id);
    match?.scrollIntoView?.({ block: 'nearest' });
  }
  useLayoutEffect(() => {
    if (active) reveal(active);
    if (text && (!target || hint)) focusEditor();
    // Only on first open. The reader can scroll without the composer stealing focus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLayoutEffect(() => {
    const field = input.current;
    if (!field) return;
    const top = field.scrollTop;
    field.removeAttribute('data-multi');
    field.style.height = '0';
    if (field.scrollHeight > 45) field.setAttribute('data-multi', '');
    field.style.height = field.scrollHeight + 'px';
    field.scrollTop = field.selectionStart === text.length ? field.scrollHeight : top;
  }, [text, menu]);
  function change(value: string) {
    fail('');
    notify('');
    write(draft.edit ? { ...draft, edit: { ...draft.edit, text: value } } : { ...draft, text: value });
  }
  function act(row: Message, action: Action) {
    fail('');
    notify('');
    if (action === 'mark') return void commit({ type: 'mark', row });
    if (action === 'more') {
      input.current?.blur();
      choose({ row, mode: 'more' });
      return;
    }
    flushSync(() => {
      choose(undefined);
      write(action === 'edit' ? { ...draft, edit: { id: row.id, text: row.text, before: row.text } } :
        { ...draft, reply: row.id });
    });
    focusEditor();
    input.current?.setSelectionRange(input.current.value.length, input.current.value.length);
    reveal(row.id);
  }
  async function commit(change: Change) {
    if (busy) return;
    wait(true);
    fail('');
    try {
      const next = save ? messages(await save(change)) : applyComment(rows, change);
      const { type, row } = change;
      update(next);
      if (type === 'add') write({ text: '' });
      if (type === 'edit') write({ ...draft, edit: undefined });
      if (type === 'delete' && draft.reply === row.id) write({ ...draft, reply: undefined });
      remember(type === 'delete' ? row : undefined);
      choose(undefined);
      notify(type === 'delete' ? 'Comment deleted' : type === 'restore' ? 'Restored' : '');
      if (type !== 'mark') highlight(type === 'delete' ? undefined : row.id);
      if (type === 'edit' || type === 'add') focusEditor();
      if (type !== 'mark' && type !== 'delete') requestAnimationFrame(() => reveal(row.id));
    } catch (e) {
      if (e instanceof StaleComment && draft.edit) write(draft);
      fail(e instanceof StaleComment ? stale : 'Couldn’t save. Check storage and retry.');
    } finally { wait(false); }
  }
  function submit() {
    const body = text.trim();
    if (!body || busy) return;
    if (draft.edit) {
      const row = rows.find(m => m.id === draft.edit!.id);
      if (!row || row.text !== draft.edit.before) return fail(stale);
      return void commit({ type: 'edit', row, text: body });
    }
    if (draft.reply && !reply) return fail(stale);
    void commit({ type: 'add', row: { text: body, id: crypto.getRandomValues(new Uint32Array(3)).join('-'), at: Date.now(), parent: reply?.id } });
  }
  async function copy(row: Message) {
    try {
      await navigator.clipboard.writeText(row.text);
      notify('Copied');
      choose(undefined);
    } catch { choose({ row, mode: 'copy' }); }
  }
  function cancel() {
    if (!menu) return dismiss();
    fail('');
    flushSync(() => choose(undefined));
    const line = Array.from(scroll.current?.querySelectorAll<HTMLElement>('[data-id]') ?? [])
      .find(el => el.dataset.id === menu.row.id);
    line?.querySelector<HTMLButtonElement>('[aria-label="Comment options"]')?.focus({ preventScroll: true });
  }
  return <dialog ref={ref} className="discussion" data-full={!menu && full} aria-label="Comments"
    data-tapped={tapped || !!target || undefined}
    onKeyDown={e => { e.stopPropagation(); delete e.currentTarget.dataset.tapped; }} onClose={close}
    onCancel={e => { e.preventDefault(); cancel(); }}
    onPointerDown={e => { backdrop.current = e.target === e.currentTarget; }}
    onClick={e => {
      // A long press can replace the thread with its options before touchend.
      if (backdrop.current && e.target === e.currentTarget) cancel();
    }}>
    <div className="thread-body">
      <header>
        {menu ? <>
          <button aria-label="Back to comments" onClick={cancel}><i className="ph ph-caret-left" /></button>
          <strong>Comment options</strong>
        </> : <><button type="button" aria-label={save ? 'Close comments' : 'Close'} onClick={dismiss}><i className="ph ph-x" /></button>
        <button className="thread-grip" aria-expanded={full} aria-label={full ? 'Collapse comments' : 'Expand comments'} {...grip}>
          {heading && <b>{heading}</b>}
          <span>{heading ? rows.length + (rows.length === 1 ? ' comment' : ' comments') : 'Comments'}</span>
        </button>
        </>}
      </header>
      <section ref={scroll} tabIndex={0} aria-label="Thread" hidden={!!menu} aria-live="polite">
        {!postAuthor && <div className="thread-context">{children}</div>}
        {!rows.length && postAuthor && <div className="thread-empty">
          <b>{subject}</b>
          <span>No comments yet</span>
        </div>}
        <Conversation rows={rows} active={active} owner={owner} portraits={portraits}
          postAuthor={postAuthor} act={act} disabled={busy || !!draft.edit || !!menu} />
      </section>
      {error || blocked ? <p className="thread-feedback" role="alert">{error || 'Draft not saved. Check device storage.'}</p> :
        hint && <div className="thread-feedback" role="status">{hint}
          {undo && <button disabled={busy} onClick={() => commit({ type: 'restore', row: undo })}>Undo</button>}
        </div>}
      {menu && selected ? <div className="thread-options" data-mode={menu.mode}>
        {menu.mode === 'copy' ? <CopyText label="Copy this comment" text={selected.text} /> :
          <blockquote>{selected.text}</blockquote>}
        {menu.mode === 'more' ? <>
          <button onClick={() => act(selected, 'reply')}><i className="ph ph-arrow-bend-up-left" aria-hidden="true" />Reply</button>
          <button onClick={() => copy(selected)}><i className="ph ph-copy" aria-hidden="true" />Copy</button>
          {!privateVisit && save && <button onClick={() => choose({ row: selected, mode: 'share' })}><i className="ph ph-export" aria-hidden="true" />Share</button>}
          {plan && <div className="comment-plan"><i className="ph ph-calendar-plus" />{plan}</div>}
          {!selected.author && <button className="thread-delete" onClick={() => choose({ row: selected, mode: 'delete' })}><i className="ph ph-trash" aria-hidden="true" />Delete</button>}
        </> : menu.mode === 'delete' ?
          <button disabled={busy} className="thread-delete" onClick={() => commit({ type: 'delete', row: selected })}>Confirm delete</button> :
          menu.mode === 'share' ? <>
            <p>Share only this comment</p>
            <button onClick={() => copy(selected)}>Copy text</button>
            {!!navigator.share && <button onClick={async () => {
              try { await navigator.share({ text: selected.text }); choose(undefined); }
              catch (e) { if ((e as Error).name !== 'AbortError') fail('Couldn’t share. Copy the text instead.'); }
            }}>Share text</button>}
          </> : <p>Select and copy the text above.</p>}
        {menu.mode === 'delete' && <button disabled={busy} onClick={cancel}>Keep</button>}
      </div> : <footer>
        {save && mention !== undefined && <Load pending={<div className="comment-mentions" />} read={async () => {
          try { return await getFollowing(owner); } catch { return []; }
        }}>{people => {
          const results = people?.filter(name => name.toLowerCase().startsWith(mention.toLowerCase())).slice(0, 5);
          return <div className="comment-mentions">{!results?.length && <span>No matching friends</span>}{results?.map(name => {
            const next = text.slice(0, text.length - mention.length) + name + ' ';
            return <button key={name} disabled={next.length > 500} onMouseDown={e => e.preventDefault()}
              onClick={() => { change(next); focusEditor(); }}><CommentFace name={name} portraits={portraits} />@{name}</button>;
          })}</div>;
        }}</Load>}
        {save && mention === undefined && !draft.edit && <div className="quick-comment" role="group" aria-label="Add emoji">
          {['❤️','🙌','🔥','😋','😍','😂'].map(emoji => <button key={emoji} disabled={busy || text.length + emoji.length > 500}
            onMouseDown={e => e.preventDefault()} onClick={() => {
              const field = input.current!;
              field.setRangeText(emoji, field.selectionStart, field.selectionEnd, 'end');
              change(field.value);
              focusEditor();
            }}>{emoji}</button>)}
        </div>}
        <div className="writer">
          {save && <div className="writer-face">
            <CommentFace name={owner} portraits={portraits} />
            <i className="ph-fill ph-lock-simple" role="img" aria-label="Comments stay on this device" title="Comments stay on this device" />
          </div>}
          <div className="writer-box">
            {(draft.edit || draft.reply) && <div className="thread-target">
              <span>{draft.edit ? 'Editing comment' : reply ? <>Replying to <b>{reply.author ? '@' + reply.author : 'yourself'}</b></> : 'Removed comment'}</span>
              <button type="button" aria-label={draft.edit ? 'Cancel edit' : 'Cancel reply'}
                onClick={() => { write(draft.edit ? { ...draft, edit: undefined } : { text: draft.text }); fail(''); focusEditor(); }}>
                <i className="ph ph-x" />
              </button>
            </div>}
            <form aria-busy={busy} onClick={e => { if (e.target === e.currentTarget) focusEditor(); }} onSubmit={e => { e.preventDefault(); submit(); }}>
              <textarea ref={input} rows={1} maxLength={500} readOnly={busy} aria-label={draft.edit ? 'Edit comment' : 'Add a comment'}
                value={text} placeholder={draft.reply ? 'Add a reply' : 'Add a comment'} onChange={e => change(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.nativeEvent.isComposing && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault(); submit();
                  }
                }} />
              {text.length > 449 && <output>{500 - text.length}</output>}
              {save && !text && !draft.edit && <button type="button" aria-label="Mention a friend"
                onMouseDown={e => e.preventDefault()} onClick={() => { change('@'); focusEditor(); }}>@</button>}
              <button hidden={!!save && !text && !draft.edit} aria-label={draft.edit ? 'Save comment' : save ? 'Add' : 'Post comment'} disabled={busy || !text.trim()}>
                <i className={'ph-bold ' + (draft.edit ? 'ph-check' : 'ph-arrow-up')} />
              </button>
            </form>
          </div>
        </div>
      </footer>}
    </div>
  </dialog>;
}
