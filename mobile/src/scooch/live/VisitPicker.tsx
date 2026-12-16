import { useEffect, useId, useRef, useState } from 'react';
import { useAuth } from '../../auth/useAuth';
import { activityPortraits, preview } from './activityPortraits';
import { getVenueMenu } from '../../api/endpoints';
import { Photo } from './Photo';
import { dismissPanel } from './useNavigationMotion';

type Props = {
  title: 'Dishes' | 'Companions'; options?: string[]; current: string[];
  save: (next: string[]) => void; venue?: string;
};

export function VisitPicker(props: Props) {
  const { title, current, venue } = props;
  const description = useId();
  const people = title === 'Companions';
  const [open, show] = useState(false);
  const [menu, setMenu] = useState<string[]>([]);
  useEffect(() => {
    if (!venue) return;
    let live = true;
    getVenueMenu(venue).then(menu => {
      if (live && menu) setMenu(menu.items.map(item => item.name));
    }).catch(() => {});
    return () => { live = false; };
  }, [venue]);
  const session = useAuth().session!;
  const [photos, setPhotos] = useState(() => activityPortraits.get(session));
  useEffect(() => {
    if (people && !photos) preview(session).then(demo => setPhotos(demo?.portraits));
  }, [session, people, photos]);
  function avatar(name: string) {
    const key = name.replace(/^@/, '');
    const src = name.startsWith('@') && photos?.[key];
    return <span key={name} aria-hidden="true" className={'cr-avatar' + (src ? ' cr-avatar--photo' : '')}>
      {src ? <img src={src} alt="" /> : key[0]?.toUpperCase()}
    </span>;
  }
  return <>
    <button type="button" aria-label={'Choose ' + title.toLowerCase()} aria-describedby={description}
      aria-haspopup="dialog" onClick={() => show(true)}>
      <i className={'ph ' + (people ? 'ph-users' : 'ph-fork-knife')} />
      {people ? 'With' : title}
      {people && <span className="cr-pile">{current.slice(0, 3).map(avatar)}</span>}
      <span id={description} className="visit-value">
        {people && current.length > 1 ? current.length + ' people' : current[0] ?? (people ? 'Add people' : 'Add dishes')}
      </span>
      {!people && current.length > 1 && <span className="visit-count">+{current.length - 1}</span>}
      <i className="ph ph-caret-right" />
    </button>
    {open && <PickerSheet {...props} options={props.options ?? menu} avatar={avatar} close={() => show(false)} />}
  </>;
}

function PickerSheet({ title, options = [], current, save, close, avatar, venue }: Props & {
  close: () => void; avatar: (name: string) => React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, search] = useState('');
  const [selected, choose] = useState(current);
  const people = title === 'Companions';
  const value = query.trim();
  const added = selected.filter(item => !options.includes(item)).reverse();
  const choices = [...new Set([...added, ...options, ...current])];
  const matches = choices.filter(item => item.toLowerCase().includes(value.toLowerCase()));
  const exact = matches.find(item => item.toLowerCase() === value.toLowerCase());
  const custom = people ? value.split(',').map(name => name.trim()).filter(Boolean) : [value];
  const next = [...new Set([...selected, ...(exact ? [exact] : custom)])];
  const canAdd = !!value && next.length > selected.length && (!people || next.join(', ').length <= 180);
  useEffect(() => { ref.current?.showModal(); }, []);
  function cancel() { dismissPanel(ref.current); }
  function add() {
    if (!canAdd) return;
    choose(next);
    search('');
    requestAnimationFrame(() => {
      const item = next[next.length - 1];
      const buttons = ref.current?.querySelectorAll<HTMLButtonElement>('[aria-pressed]') ?? [];
      Array.from(buttons).find(button => button.getAttribute('aria-label') === item)?.scrollIntoView?.({ block: 'nearest' });
    });
  }
  return <dialog ref={ref} className="venue-panel note-panel visit-picker" aria-label={title}
    onKeyDown={e => e.stopPropagation()} onClose={close}
    onCancel={e => { e.preventDefault(); cancel(); }}
    onClick={e => { if (e.target === e.currentTarget) cancel(); }}>
    <header>
      <button type="button" aria-label={'Cancel ' + title.toLowerCase()} onClick={cancel}><i className="ph ph-x" /></button>
      <h2 tabIndex={-1} autoFocus>{people ? 'Who was there?' : 'Your dishes'}</h2>
      <button type="button" onClick={() => { save(selected); cancel(); }}>Done</button>
    </header>
    <form onSubmit={e => { e.preventDefault(); add(); }}>
      <i className="ph ph-magnifying-glass" aria-hidden="true" />
      <input type="search" aria-label={people ? 'With whom' : 'Dish name'} enterKeyHint="done"
        autoComplete="off" maxLength={people ? 180 : 100} placeholder={people ? 'Find or add a name' : 'Find or add a dish'}
        value={query} onChange={e => search(e.target.value)} />
    </form>
    <div className="visit-options" style={{ height: Math.max(1, Math.min(6, choices.length)) * 57 }}>
      {people && next.join(', ').length > 180 && <p role="alert">Names can total up to 180 characters.</p>}
      {matches.map(item => {
        const checked = selected.includes(item);
        const updated = checked ? selected.filter(name => name !== item) : [...selected, item];
        return <button type="button" key={item} aria-pressed={checked} aria-label={item}
          onClick={() => { choose(updated); search(''); }} disabled={people && updated.join(', ').length > 180}>
          {people ? avatar(item) : <Photo id={venue} dish={item} size={40} link={false} />}
          {item}<i aria-hidden="true" className={checked ? 'ph-fill ph-check-circle' : 'visit-ring'} />
        </button>;
      })}
      {canAdd && !exact && <button type="button" className="visit-add" aria-label="Add" onClick={add}>
        <i aria-hidden="true" className="ph ph-plus" />Add “{value}”
      </button>}
    </div>
  </dialog>;
}
