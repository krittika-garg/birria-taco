import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import Scooch from '../Scooch';
import screens from '../screens.json';
import { Bindings, type Slots } from '../Slot';
import { AccountSearch, ManualPlace } from './Places';
import { Diet } from './Profile';
import { boardPath } from './routes';

export default function LiveBoard() {
  const id = useParams().page!;
  const { search, hash } = useLocation();
  const { session, logOut } = useAuth();
  const name = session!.username;
  const pathname = boardPath(id);
  if (pathname !== '/' + id) return <Navigate to={{ pathname, search, hash }} replace />;
  if (!Object.hasOwn(screens, id)) return <Navigate to="/feed" replace />;

  // Only these controls can access the account. Board fixtures always use the preview client.
  const slots: Slots = {
    name, handle: '@' + name, logout: 'Sign out of @' + name + '?',
    diet: <Diet />,
    search: <AccountSearch lists={id === 'ListsSearch'} />,
    nearby: <div className="cr-list">
      <Link className="cr-row-item" to="/nearby">Nearby notes</Link>
      <Link className="cr-row-item" to="/browse">Browse by neighborhood or add manually</Link>
    </div>,
    taste: <Link aria-label="Edit preferences" to="/me/taste">Edit</Link>,
    manual: <ManualPlace />,
  };
  return <Bindings.Provider value={slots}><Scooch live={id} signOut={logOut} /></Bindings.Provider>;
}
