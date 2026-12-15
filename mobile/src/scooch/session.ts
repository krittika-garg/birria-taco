import type { Bucket } from '../api/endpoints';
import { createContext, useContext } from 'react';
import type { ScoochApi, Saved } from '../api/scooch/contracts';

export interface Session {
  api: ScoochApi;
  recent: string;
  rank: number;
  bucket: Bucket;
  added: Saved[];
  notify: (message: string) => void;
  add: (row: Saved) => void;
}
export const SessionContext = createContext<Session | null>(null);
export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw Error('Missing Scooch session');
  return session;
}
