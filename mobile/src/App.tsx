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
import { Rank } from './screens/Rank';
import { Wrapped } from './screens/Wrapped';

function LoggedIn() {
  const { session } = useAuth();
  const { pathname, search } = useLocation();
  // Remember the page so Login can come back to it (e.g. an invite link).
  if (!session) return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  return (
    <div className="app">
      <Outlet />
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
        <Route path="/groups/:id" element={<GroupDetail />} />
        <Route path="/join/:token" element={<JoinGroup />} />
        <Route path="/me" element={<Me />} />
        <Route path="/wrapped" element={<Wrapped />} />
      </Route>
      <Route path="*" element={<Navigate to="/list" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
