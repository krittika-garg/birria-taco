import { useRef, useState } from 'react';
import { dismissPanel } from './useNavigationMotion';

type Details = { name: string; bio: string; photo: string };
const empty: Details = { name: '', bio: '', photo: '' };

export function readDetails(username: string): Details {
  try {
    const { name, bio, photo } = JSON.parse(localStorage.getItem('scooch.profile.' + username) ?? '{}');
    return {
      name: typeof name === 'string' ? name.slice(0, 40) : '',
      bio: typeof bio === 'string' ? bio.slice(0, 100) : '',
      photo: typeof photo === 'string' && photo.startsWith('data:image/jpeg;base64,') ? photo : '',
    };
  } catch { return empty; }
}

export function Portrait({ name, photo }: { name: string; photo: string }) {
  return <span className="avatar" aria-hidden="true">
    {photo ? <img src={photo} alt="" /> : Array.from(name.trim())[0]?.toUpperCase()}
  </span>;
}

// Re-encode only the visible square. Do not retain the original image or its metadata.
async function thumbnail(file: File) {
  const image = new Image();
  image.src = URL.createObjectURL(file);
  try {
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const edge = Math.min(image.width, image.height);
    canvas.getContext('2d')!.drawImage(image, (image.width - edge) / 2, (image.height - edge) / 2, edge, edge, 0, 0, 256, 256);
    return canvas.toDataURL('image/jpeg', .86);
  } finally { URL.revokeObjectURL(image.src); }
}

export function EditProfile({ username, details, onSave }: {
  username: string; details: Details; onSave: (details: Details) => void;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  const confirm = useRef<HTMLDialogElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [draft, set] = useState(details);
  const [error, fail] = useState('');
  const [busy, pending] = useState(false);
  const close = () => dismissPanel(panel.current);
  const dirty = draft.name.trim() !== details.name || draft.bio.trim() !== details.bio || draft.photo !== details.photo;
  const cancel = () => dirty ? confirm.current?.showModal() : close();
  const changed = (current: Details) => current.name !== details.name || current.bio !== details.bio || current.photo !== details.photo;
  const open = () => {
    const latest = readDetails(username);
    if (changed(latest)) onSave(latest);
    set(latest);
    fail('');
    panel.current?.showModal();
  };
  async function choose(file: File) {
    fail('');
    pending(true);
    try {
      const photo = await thumbnail(file);
      set(current => ({ ...current, photo }));
    } catch { fail('Couldn’t open that photo. Try a different one.'); }
    finally { pending(false); }
  }
  function save() {
    const next = { ...draft, name: draft.name.trim(), bio: draft.bio.trim() };
    try {
      if (changed(readDetails(username))) {
        fail('This profile changed in another tab. Close and reopen to review it.');
        return;
      }
      const key = 'scooch.profile.' + username;
      if (next.name || next.bio || next.photo) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      onSave(next);
      close();
    } catch { fail('Couldn’t save on this device. Check your browser storage and try again.'); }
  }
  return <>
    <button className="btn edit-profile" aria-haspopup="dialog" onClick={open}>Edit profile</button>
    <dialog className="venue-panel profile-editor" ref={panel} aria-labelledby="edit-title" closedby="any"
      onClick={e => {
        if (!busy && e.target === e.currentTarget && e.clientY < e.currentTarget.getBoundingClientRect().top) cancel();
      }}
      onCancel={e => { e.preventDefault(); if (!busy) cancel(); }}>
      <form onSubmit={e => { e.preventDefault(); if (!busy && dirty) save(); }}>
        <header>
          <button type="button" onClick={cancel} disabled={busy}>Cancel</button>
          <h2 id="edit-title">Edit profile</h2>
          <button disabled={busy || !dirty}>Save</button>
          {error && <p role="alert" className="error">{error}</p>}
        </header>
        <Portrait name={draft.name || username} photo={draft.photo} />
        <input hidden type="file" ref={picker} accept="image/jpeg,image/png,image/webp" onChange={e => {
          const file = e.target.files?.[0];
          if (file) void choose(file);
          e.target.value = '';
        }} />
        <div className="profile-photo-buttons">
          <button type="button" disabled={busy} onClick={() => picker.current?.click()}>
            {busy ? 'Loading…' : draft.photo ? 'Change photo' : 'Add photo'}
          </button>
          {draft.photo && <button type="button" disabled={busy} onClick={() => set({ ...draft, photo: '' })}>Remove photo</button>}
        </div>
        <label className="field">Display name
          <input autoComplete="nickname" maxLength={40} placeholder={username} value={draft.name} onChange={e => set({ ...draft, name: e.target.value })} />
        </label>
        <label className="field">Bio
          <textarea rows={2} maxLength={100} value={draft.bio} onChange={e => set({ ...draft, bio: e.target.value })} />
        </label>
        <p className="muted">Saved on this device only. Friends see @{username}.</p>
      </form>
    </dialog>
    <dialog ref={confirm} className="venue-panel" aria-labelledby="discard-profile"
      onCancel={e => { e.preventDefault(); dismissPanel(e.currentTarget); }}>
      <h2 id="discard-profile">Discard profile changes?</h2>
      <div className="cr-col">
        <button className="cr-btn" onClick={() => dismissPanel(confirm.current)}>Keep editing</button>
        <button className="cr-btn cr-btn--danger" onClick={() => { confirm.current?.close(); close(); }}>Discard</button>
      </div>
    </dialog>
  </>;
}
