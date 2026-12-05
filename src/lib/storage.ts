// Progress persistence in localStorage. Stage 1: load/save + defaults + migrate skeleton.
// Stage 2 adds export/import and real migration steps. See CLAUDE.md §5 and §6.13.
import type { Progress } from '../types';

export const STORAGE_KEY = 'cst-study-progress';
export const STORAGE_VERSION = 1;

export function emptyProgress(): Progress {
  return {
    version: STORAGE_VERSION,
    questions: {},
    flashcards: {},
    cloze: {},
    match: {},
    cases: {},
    mocks: [],
    sessions: {},
    studyLog: {},
    reports: [],
    settings: {},
  };
}

/**
 * Upgrade any older stored shape to the current version, filling missing fields with
 * defaults. Unknown fields are preserved. Add a step per version bump:
 *   if (p.version < 2) { ...; p.version = 2; }
 */
export function migrate(raw: unknown): Progress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const p = { ...base, ...(raw as Partial<Progress>) } as Progress;
  p.settings = { ...base.settings, ...(p.settings ?? {}) };
  p.version = STORAGE_VERSION;
  return p;
}

export function loadProgress(): Progress {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    return text ? migrate(JSON.parse(text)) : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/** Returns false if saving failed (private mode, quota exceeded). */
export function saveProgress(p: Progress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}
