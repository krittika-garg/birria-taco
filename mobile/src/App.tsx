import { useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useMatch } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { useAuth } from './auth/useAuth';
import { BottomNav } from './components/BottomNav';
import { tabChange } from './motion';
import { GroupDetail } from './screens/GroupDetail';
import { Groups } from './screens/Groups';
import { JoinGroup } from './screens/JoinGroup';
import { List } from './screens/List';
import { Login } from './screens/Login';
import { Me } from './screens/Me';
import { Nearby } from './screens/Nearby';
import { Notes } from './screens/Notes';
import { Onboarding } from './screens/Onboarding';
import { Rank } from './screens/Rank';
import { TasteDiet } from './screens/TasteDiet';
import { ScoochWrapped } from './screens/ScoochWrapped';
import { Wrapped } from './screens/Wrapped';

import { lazy } from 'react';
import { Tabs } from './scooch/live/Tabs';
import { Place, Search } from './scooch/live/Places';

const LiveBoard = lazy(() => import('./scooch/live/LiveBoard'));

type Mode = { live?: boolean };

function LoggedIn({ live }: Mode) {
  const { session } = useAuth();
  const { pathname, search, key } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  // Skip is the way out of the quiz, so a tab can't lose the answers.
  const inQuiz = useMatch('/onboarding') !== null;
  // Remember the page so Login can come back to it (e.g. an invite link).
  if (!session) return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  if (live) return <Outlet key={session.username} />;
  return (
    <div className="app">
      {/* 'default' is the page the app opened on: no entrance there. */}
      <div className="stage">
        <motion.div key={pathname} className="page" {...tabChange} initial={key === 'default' ? false : tabChange.initial}>
          <Outlet />
        </motion.div>
      </div>
      {!inQuiz && <BottomNav />}
    </div>
  );
}

export function AppRoutes({ live }: Mode) {
  return (
    <Routes>
      <Route path="/login" element={<Login live={live} />} />
      <Route element={<LoggedIn live={live} />}>
        {live && <Route path="/:page" element={<LiveBoard />} />}
        <Route element={live ? <Tabs /> : <Outlet />}>
          {live ? <>
            <Route path="/browse" element={<Search />} />
            <Route path="/venue/:venue" element={<Place />} />
            <Route path="/saved/:saved" element={<Place />} />
            {/* Scooch keeps friends' notes nearby; the classic app has Notes instead. */}
            <Route path="/nearby" element={<Nearby />} />
          </> : <>
            <Route path="/list" element={<List />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/me" element={<Me />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/nearby" element={<Navigate to="/notes" replace />} />
          </>}
          <Route path="/rank" element={<Rank live={live} />} />
          <Route path="/groups/:id" element={<GroupDetail />} />
          <Route path="/join/:token" element={<JoinGroup />} />
          <Route path="/wrapped" element={live ? <ScoochWrapped live /> : <Wrapped />} />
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
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter basename={live ? '/scooch/live' : '/'}>
          <AppRoutes live={live} />
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
