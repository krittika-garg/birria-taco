import { useLayoutEffect, useRef, useState } from 'react';
import { Photo } from './Photo';
import { dismissPanel } from './useNavigationMotion';
import type { Reaction } from './feedStore';

export function BookmarkFolder({ post, records, save }: {
  post: Reaction; records: Reaction[]; save: (folder?: string) => void;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  const [open, show] = useState(false);
  const [name, set] = useState('');
  const [error, fail] = useState(false);
  useLayoutEffect(() => { if (open) panel.current?.showModal(); }, [open]);
  const folders = new Map<string, Reaction>();
  if (open) for (const row of records) if (row.saved && row.folder && !folders.has(row.folder)) folders.set(row.folder, row);
  function move(folder?: string) {
    try {
      save(folder);
      dismissPanel(panel.current);
    } catch { fail(true); }
  }
  const existing = [...folders.keys()].find(key => key.toLowerCase() === name.trim().toLowerCase());
  return <>
    <button className="bookmark-folder" aria-label={'Organize ' + post.name} aria-haspopup="dialog" onClick={() => {
      show(true); set(''); fail(false);
    }}><i aria-hidden="true" className="ph ph-stack" />{post.folder || 'Organize'}</button>
    <dialog ref={panel} onClose={() => show(false)} className="venue-panel folder-picker" aria-label="Bookmark folders"
      onClick={e => { if (e.target === e.currentTarget) dismissPanel(e.currentTarget); }}>
      {open && <>
      <header tabIndex={-1}>
        <Photo id={post.bookmark?.venue} food dish={post.bookmark?.dish} size={56} link={false} />
        <div><h2>{post.bookmark?.dish || post.name}</h2><small>Bookmark folders</small></div>
      </header>
      {[...folders].map(([folder, cover]) => <button key={folder} aria-pressed={post.folder === folder}
        onClick={() => move(folder)}>
        <Photo id={cover.bookmark?.venue} food dish={cover.bookmark?.dish} size={40} link={false} />
        {folder}{post.folder === folder && <i className="ph ph-check" />}
      </button>)}
      <form onSubmit={e => { e.preventDefault(); if (name.trim()) move(existing ?? name.trim()); }}>
        <input maxLength={50} placeholder="New folder" aria-label="Folder name" value={name} onChange={e => set(e.target.value)} />
        <button disabled={!name.trim()}>{existing ? 'Move' : 'Create'}</button>
      </form>
      {error && <p role="alert">Couldn’t update this bookmark. Try again.</p>}
      {post.folder && <button onClick={() => move()}>Remove from folder</button>}
      <button onClick={() => dismissPanel(panel.current)}>Cancel</button>
      </>}
    </dialog>
  </>;
}
