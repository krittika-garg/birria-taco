import { BrowserRouter, Navigate, Outlet, Route, Routes, matchPath, useLocation } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { useAuth } from './auth/useAuth';
import { BottomNav } from './components/BottomNav';
import { GroupDetail } from './screens/GroupDetail';
import { Groups } from './screens/Groups';
import { JoinGroup } from './screens/JoinGroup';
import { List } from './screens/List';
import { Login } from './screens/Login';
import { Me } from './screens/Me';
import { Nearby } from './screens/Nearby';
import { Onboarding } from './screens/Onboarding';
import { Rank } from './screens/Rank';
import { TasteDiet } from './screens/TasteDiet';
import { Wrapped } from './screens/Wrapped';

import { lazy } from 'react';
import { Tabs } from './scooch/live/Tabs';
import { PostComposer } from './scooch/live/PostComposer';
import { Album } from './scooch/live/Album';
import { GroupDiscover } from './scooch/live/GroupDiscover';
import { Tonight } from './scooch/live/Tonight';
import { Activity } from './scooch/live/Activity';
import { Feed } from './scooch/live/Feed';
import { People } from './scooch/live/People';
import { Privacy } from './scooch/live/Privacy';
import { Profile, Settings } from './scooch/live/Profile';
import { MyLists, Place, Search } from './scooch/live/Places';

const LiveBoard = lazy(() => import('./scooch/live/LiveBoard'));

type Mode = { live?: boolean };

function LoggedIn({ live }: Mode) {
  const { session } = useAuth();
  const { pathname, search, hash } = useLocation();
  const inQuiz = matchPath('/onboarding', pathname) !== null;
  // An invitation can be read before sign-in. Joining still requires an account.
  if (!session && live && matchPath('/join/:token', pathname)) {
    return <div className="scooch account-ui"><div className="layer"><div className="sc pa" data-theme="light">
      <JoinGroup />
    </div></div></div>;
  }
  // Remember the page so Login can come back to it (e.g. an invite link).
  if (!session) return <Navigate to="/login" replace state={{ from: pathname + search + hash }} />;
  if (live) return <Outlet key={session.username} />;
  return (
    <div className="app">
      <Outlet />
      {!inQuiz && <BottomNav />}
    </div>
  );
}

function Alias({ to }: { to: string }) {
  const { search, hash, state } = useLocation();
  const params = new URLSearchParams(search);
  if (to === '/feed' && !['saved', 'comments', 'liked', 'item', 'post'].some(key => params.has(key))) {
    params.set('following', '1');
  }
  return <Navigate to={{ pathname: to, search: params.toString(), hash }} state={state} replace />;
}

export function AppRoutes({ live }: Mode) {
  return (
    <Routes>
      <Route path="/login" element={<Login live={live} />} />
      <Route element={<LoggedIn live={live} />}>
        {live && <>
          <Route path="/:page" element={<LiveBoard />} />
          <Route path="/FeedFollowing" element={<Alias to="/feed" />} />
          <Route path="/following" element={<Alias to="/feed" />} />
          <Route path="/Plan" element={<Alias to="/groups" />} />
        </>}
        <Route element={live ? <Tabs /> : <Outlet />}>
          {live ? <>
            <Route path="/feed" element={<Feed />} />
            <Route path="/tonight" element={<Tonight />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/post" element={<PostComposer />} />
            <Route path="/album/:id" element={<Album />} />
            <Route path="/me" element={<Profile />} />
            <Route path="/friends" element={<People />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/list" element={<MyLists />} />
            <Route path="/want" element={<MyLists want />} />
            <Route path="/search" element={<Search />} />
            <Route path="/browse" element={<Search />} />
            <Route path="/venue/:venue" element={<Place />} />
            <Route path="/saved/:saved" element={<Place />} />
          </> : <>
            <Route path="/list" element={<List />} />
            <Route path="/me" element={<Me />} />
          </>}
          <Route path="/rank" element={<Rank live={live} />} />
          <Route path="/nearby" element={<Nearby live={live} />} />
          <Route path="/groups" element={<Groups live={live} />} />
          {live && <Route path="/groups/:id/discover" element={<GroupDiscover />} />}
          <Route path="/groups/:id" element={<GroupDetail />} />
          <Route path="/join/:token" element={<JoinGroup />} />
          <Route path="/wrapped" element={<Wrapped live={live} />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/me/taste" element={<TasteDiet />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to={live ? '/feed' : '/list'} replace />} />
    </Routes>
  );
}

export default function App({ live }: Mode) {
  return (
    <AuthProvider home={live ? '/scooch/live/feed' : '/list'}>
      <BrowserRouter basename={live ? '/scooch/live' : '/'}>
        <AppRoutes live={live} />
      </BrowserRouter>
    </AuthProvider>
  );
}
