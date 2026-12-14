import { useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { useAuth } from './auth/useAuth';
import { BottomNav } from './components/BottomNav';
import { tabChange } from './motion';
import { Groups } from './screens/Groups';
import { List } from './screens/List';
import { Login } from './screens/Login';
import { Me } from './screens/Me';
import { Nearby } from './screens/Nearby';
import { Rank } from './screens/Rank';
import { Wrapped } from './screens/Wrapped';

function LoggedIn() {
  const { session } = useAuth();
  const { pathname, key } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  if (!session) return <Navigate to="/login" replace />;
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
        <Route path="/nearby" element={<Nearby />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/me" element={<Me />} />
      </Route>
      <Route path="/wrapped" element={<Wrapped />} />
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
