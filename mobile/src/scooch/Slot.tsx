import { createContext, useContext, type ComponentType, type ReactNode } from 'react';

// Shared boards own placement. Only explicit slots can mount an account action.
export type Slots = Partial<Record<
  'manual' | 'following' | 'start' | 'search' | 'nearby' | 'friends' |
  'name' | 'handle' | 'stats' | 'settings' | 'logout' | 'diet' | 'taste' | 'quiz',
  ReactNode>> & { library?: ComponentType<{ want: boolean; empty?: ReactNode; children?: ReactNode }> };
export const Bindings = createContext<Slots>({});

export function Slot({ name, children }: { name: Exclude<keyof Slots, 'library'>; children?: ReactNode }) {
  const bindings = useContext(Bindings);
  return name in bindings ? bindings[name] : children;
}

export function LibrarySlot({ want = false, empty, cover, children }: { want?: boolean; empty?: ReactNode; cover?: ReactNode; children: ReactNode }) {
  const { library: Library } = useContext(Bindings);
  return Library ? <Library want={want} empty={empty}>{cover}</Library> : children;
}
