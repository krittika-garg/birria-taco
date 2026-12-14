import { useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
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
import { Notes } from './screens/Notes';
import { Onboarding } from './screens/Onboarding';
import { Rank } from './screens/Rank';
import { TasteDiet } from './screens/TasteDiet';
import { Wrapped } from './screens/Wrapped';

function LoggedIn() {
  const { session } = useAuth();
  const { pathname, search, key } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  // Remember the page so Login can come back to it (e.g. an invite link).
  if (!session) return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  return (
    <div className="app">
      {/* 'default' is the page the app opened on: no entrance there. */}
      <div className="stage">
        <motion.div key={pathname} className="page" {...tabChange} initial={key === 'default' ? false : tabChange.initial}>
          <Outlet />
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<LoggedIn />}>
        <Route path="/list" element={<List />} />
        <Route path="/rank" element={<Rank />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/nearby" element={<Navigate to="/notes" replace />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/groups/:id" element={<GroupDetail />} />
        <Route path="/join/:token" element={<JoinGroup />} />
        <Route path="/me" element={<Me />} />
        <Route path="/wrapped" element={<Wrapped />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/me/taste" element={<TasteDiet />} />
      </Route>
      <Route path="*" element={<Navigate to="/list" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
