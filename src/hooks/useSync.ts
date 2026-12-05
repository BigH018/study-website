// Optional Google sign-in + cloud sync of progress (CLAUDE.md §6.17). The logic lives in
// sync/engine.ts; this provider connects it to useProgress and exposes its state to the UI.
import { createContext, createElement, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { SyncEngine, type SyncState } from '../sync/engine';
import { useProgress } from './useProgress';

export type { SyncStatus, SyncUser } from '../sync/engine';

interface SyncContextValue extends SyncState {
  /** Start downloading the SDK early (Settings), so the sign-in popup opens straight from the tap. */
  prepare: () => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  syncNow: () => void;
}

const SyncContext = createContext<SyncContextValue | null>(null);

export function SyncProvider({ children }: { children: ReactNode }) {
  const { progress, mergeIn, localRevision } = useProgress();
  const progressRef = useRef(progress);
  const [engine] = useState(() => new SyncEngine(progressRef, mergeIn));
  const state = useSyncExternalStore(engine.subscribe, engine.getState);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    engine.start();
    return engine.stop;
  }, [engine]);

  useEffect(() => {
    if (localRevision > 0) engine.localChanged();
  }, [engine, localRevision]);

  const value = useMemo<SyncContextValue>(
    () => ({ ...state, prepare: engine.prepare, signIn: engine.signIn, signOut: engine.signOut, syncNow: engine.syncNow }),
    [state, engine],
  );
  return createElement(SyncContext.Provider, { value }, children);
}

export function useSync(): SyncContextValue {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error('useSync must be used inside <SyncProvider>');
  return ctx;
}
