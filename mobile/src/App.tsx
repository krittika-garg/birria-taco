import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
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
import { Feed } from './scooch/live/Feed';
import { People, Profile, Settings } from './scooch/live/Profile';
import { MyLists, Place, Search } from './scooch/live/Places';

const LiveBoard = lazy(() => import('./scooch/live/LiveBoard'));

type Mode = { live?: boolean };

function LoggedIn({ live }: Mode) {
  const { session } = useAuth();
  const { pathname, search, hash } = useLocation();
  // Remember the page so Login can come back to it (e.g. an invite link).
  if (!session) return <Navigate to="/login" replace state={{ from: pathname + search + hash }} />;
  if (live) return <Outlet key={session.username} />;
  return (
    <div className="app">
      <Outlet />
      <BottomNav />
    </div>
  );
}

export function AppRoutes({ live }: Mode) {
  return (
    <Routes>
      <Route path="/login" element={<Login live={live} />} />
      <Route element={<LoggedIn live={live} />}>
        {live && <>
          <Route path="/:page" element={<LiveBoard />} />
          <Route path="/following" element={<Navigate to="/feed" replace />} />
          <Route path="/Plan" element={<Navigate to="/groups" replace />} />
        </>}
        <Route element={live ? <Tabs /> : <Outlet />}>
          {live ? <>
            <Route path="/feed" element={<Feed />} />
            <Route path="/post" element={<PostComposer />} />
            <Route path="/me" element={<Profile />} />
            <Route path="/friends" element={<People />} />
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
    <AuthProvider>
      <BrowserRouter basename={live ? '/scooch/live' : '/'}>
        <AppRoutes live={live} />
      </BrowserRouter>
    </AuthProvider>
  );
}
