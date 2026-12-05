// Progress state shared via React context, persisted to localStorage on every change.
// Domain changes are pure functions in lib/progressOps.ts, applied through update(p => ...).
// Each local change also stamps the changed records for cloud sync (lib/sync.ts, CLAUDE.md §6.17).
import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { effectiveExamDate } from '../config';
import { loadProgress, migrate, saveProgress, STORAGE_KEY } from '../lib/storage';
import { markReplaced, mergeProgress, sameSyncedData, stampChanges } from '../lib/sync';
import type { ISODate, Progress, Settings } from '../types';

type Updater = (draft: Progress) => Progress | void;

interface ProgressContextValue {
  progress: Progress;
  /** Apply a change. The updater gets a deep copy, so it may mutate it or return a new object. */
  update: (fn: Updater) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  /** Replace everything (import) or reset to empty. Also wins over older data from other devices. */
  replace: (next: Progress) => void;
  /** Merge a copy from the cloud into local progress (sync). Not counted as a local change. */
  mergeIn: (remote: Progress) => void;
  /** Increments on every local change (update/replace), so sync knows when to upload. */
  localRevision: number;
  examDate: ISODate; // effective exam date (Settings override ?? config default)
  saveError: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [saveError, setSaveError] = useState(false);
  const [localRevision, setLocalRevision] = useState(0);

  const update = useCallback((fn: Updater) => {
    setProgress((prev) => {
      const draft = structuredClone(prev);
      const next = stampChanges(prev, fn(draft) ?? draft, new Date().toISOString());
      setSaveError(!saveProgress(next));
      return next;
    });
    setLocalRevision((r) => r + 1);
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<Settings>) =>
      update((p) => {
        p.settings = { ...p.settings, ...patch };
      }),
    [update],
  );

  const replace = useCallback((next: Progress) => {
    const p = markReplaced(structuredClone(next), new Date().toISOString());
    setSaveError(!saveProgress(p));
    setProgress(p);
    setLocalRevision((r) => r + 1);
  }, []);

  const mergeIn = useCallback((remote: Progress) => {
    setProgress((prev) => {
      const next = mergeProgress(prev, migrate(remote));
      if (sameSyncedData(prev, next)) return prev;
      setSaveError(!saveProgress(next));
      return next;
    });
  }, []);

  // Keep multiple open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        setProgress(migrate(JSON.parse(e.newValue)));
      } catch {
        /* ignore malformed */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      update,
      updateSettings,
      replace,
      mergeIn,
      localRevision,
      examDate: effectiveExamDate(progress.settings),
      saveError,
    }),
    [progress, update, updateSettings, replace, mergeIn, localRevision, saveError],
  );

  return createElement(ProgressContext.Provider, { value }, children);
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
