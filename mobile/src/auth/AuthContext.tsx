import { createContext, useEffect, useState, type ReactNode } from 'react';
import { getSession, onSessionChange, setSession, sessionFromTokens, type Session } from '../api/client';
import * as endpoints from '../api/endpoints';
import { clearProgress } from '../screens/quizProgress';

export interface AuthValue {
  session: Session | null;
  logIn: (username: string, password: string) => Promise<void>;
  signUp: (username: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
  logOutEverywhere: () => Promise<void>;
}

export const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setCurrent] = useState<Session | null>(getSession);

  // A failed token refresh anywhere in the app logs the user out here too.
  useEffect(() => onSessionChange(setCurrent), []);

  const value: AuthValue = {
    session,
    logIn: async (username, password) => {
      setSession(sessionFromTokens(username, await endpoints.login(username, password)));
    },
    signUp: async (username, password) => {
      setSession(sessionFromTokens(username, await endpoints.register(username, password)));
    },
    logOut: async () => {
      const current = getSession();
      clearProgress();
      setSession(null);
      if (current) await endpoints.logout(current.refreshToken).catch(() => undefined);
    },
    // Unlike logOut, a failure throws and keeps you logged in: other devices still are.
    logOutEverywhere: async () => {
      await endpoints.logoutAll();
      clearProgress();
      setSession(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
