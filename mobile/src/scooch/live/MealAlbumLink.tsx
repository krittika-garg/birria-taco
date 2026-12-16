import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { PostPhoto } from './DevicePostCard';
import { getPosts } from './postStore';
import { Load } from './Load';

// View meal and View recap can point at each other. Reopen the screen
// already in history instead of trapping Back between two copies.
export function MealLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const back = state?.returnBack && state?.from === to;
  return <Link to={to} className={className} data-return={back || undefined}
    state={{ from: pathname, returnBack: true, tab: state?.tab ?? (pathname.startsWith('/album/') ? 'feed' : 'groups') }}
    onClick={e => {
      if (!back || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      navigate(-1);
    }}>{children}</Link>;
}

// Once logged, return to this meal's own recap instead of offering to log it twice.
export function MealAlbumLink({ meal, alias, children }: { meal?: string; alias?: string; children?: ReactNode }) {
  const owner = useAuth().session?.username;
  if (!owner || !meal) return children;
  return <Load key={JSON.stringify([owner, meal, alias])} pending="" failure="Couldn’t check for a saved visit."
    read={() => getPosts(owner).then(posts => posts.find(p => p.fromMeal === meal || (!!alias && p.fromMeal === alias)))}>
    {visit => visit ? <MealLink className="meal-memory" to={'/album/' + visit.id}>
      {!!visit.photos.length && <span aria-hidden="true">{visit.photos.slice(0, 3).map((photo, index) =>
        <PostPhoto key={index} photo={photo} alt="" />)}</span>}
      <strong className="btn primary">View recap</strong>
    </MealLink> : children}
  </Load>;
}
