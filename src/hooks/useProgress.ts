// Progress state shared via React context, persisted to localStorage on every change.
// Domain changes are pure functions in lib/progressOps.ts, applied through update(p => ...).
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
import type { ISODate, Progress, Settings } from '../types';

type Updater = (draft: Progress) => Progress | void;

interface ProgressContextValue {
  progress: Progress;
  /** Apply a change. The updater gets a deep copy, so it may mutate it or return a new object. */
  update: (fn: Updater) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  /** Replace everything (import) or reset to empty. */
  replace: (next: Progress) => void;
  examDate: ISODate; // effective exam date (Settings override ?? config default)
  saveError: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [saveError, setSaveError] = useState(false);

  const update = useCallback((fn: Updater) => {
    setProgress((prev) => {
      const draft = structuredClone(prev);
      const next = fn(draft) ?? draft;
      setSaveError(!saveProgress(next));
      return next;
    });
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<Settings>) =>
      update((p) => {
        p.settings = { ...p.settings, ...patch };
      }),
    [update],
  );

  const replace = useCallback((next: Progress) => update(() => structuredClone(next)), [update]);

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
      examDate: effectiveExamDate(progress.settings),
      saveError,
    }),
    [progress, update, updateSettings, replace, saveError],
  );

  return createElement(ProgressContext.Provider, { value }, children);
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
