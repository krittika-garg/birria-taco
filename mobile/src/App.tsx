import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useMatch } from 'react-router-dom';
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

function LoggedIn() {
  const { session } = useAuth();
  const { pathname, search } = useLocation();
  // Skip is the way out of the quiz, so a tab can't lose the answers.
  const inQuiz = useMatch('/onboarding') !== null;
  // Remember the page so Login can come back to it (e.g. an invite link).
  if (!session) return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  return (
    <div className="app">
      <Outlet />
      {!inQuiz && <BottomNav />}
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
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/me/taste" element={<TasteDiet />} />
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
