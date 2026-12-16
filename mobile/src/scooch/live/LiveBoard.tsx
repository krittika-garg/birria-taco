import { Link, Navigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { QuizCard } from '../../components/QuizCard';
import { Groups } from '../../screens/Groups';
import Scooch from '../Scooch';
import screens from '../screens.json';
import { Bindings, type Slots } from '../Slot';
import { Feed } from './Feed';
import { AccountSearch, Lists, ManualPlace } from './Places';
import { Diet, People, Settings, Stats } from './Profile';
import { boardId } from './routes';

export default function LiveBoard() {
  const id = boardId(useParams().page!);
  const { session, logOut } = useAuth();
  const name = session!.username;
  if (!Object.hasOwn(screens, id)) return <Navigate to="/feed" replace />;

  // Only these controls can access the account. Board fixtures always use the preview client.
  const slots: Slots = {
    name, handle: '@' + name, logout: 'Sign out of @' + name + '?',
    stats: <Stats />, quiz: <QuizCard />, settings: <Settings />, diet: <Diet />, friends: <People />,
    following: <Feed />, start: <Groups live />,
    search: <AccountSearch lists={id === 'ListsSearch'} />,
    nearby: <div className="cr-list">
      <Link className="cr-row-item" to="/nearby">Nearby notes</Link>
      <Link className="cr-row-item" to="/browse">Browse by neighborhood or add manually</Link>
    </div>,
    taste: <Link aria-label="Edit preferences" to="/me/taste">Edit</Link>,
    manual: <ManualPlace />, library: id === 'Lists' || id === 'ListsWant' ? Lists : undefined,
  };
  return <Bindings.Provider value={slots}><Scooch live={id} signOut={logOut} /></Bindings.Provider>;
}
