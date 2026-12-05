// Progress persistence in localStorage: load/save, versioned migrate, export/import.
// See CLAUDE.md §5 and §6.13. Browser-only (localStorage) — not for scripts/.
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
  // Guard every container against null / wrong types from hand-edited or truncated files.
  for (const k of ['questions', 'flashcards', 'cloze', 'match', 'cases', 'sessions', 'studyLog', 'settings'] as const) {
    if (!p[k] || typeof p[k] !== 'object' || Array.isArray(p[k])) (p as unknown as Record<string, unknown>)[k] = {};
  }
  for (const k of ['mocks', 'reports'] as const) if (!Array.isArray(p[k])) p[k] = [];
  // Optional sync bookkeeping (lib/sync.ts): drop it if malformed rather than fail.
  if (p.sync !== undefined && (!p.sync || typeof p.sync !== 'object' || Array.isArray(p.sync))) delete p.sync;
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

// ---------------------------------------------------------------- export / import

export const EXPORT_APP = 'cst-study';

export function exportProgress(p: Progress): string {
  return JSON.stringify({ app: EXPORT_APP, version: p.version, exportedAt: new Date().toISOString(), progress: p }, null, 1);
}

export interface ImportSummary {
  questionsAttempted: number;
  attempts: number;
  flashcards: number;
  mocks: number;
  reports: number;
  studyDays: number;
  exportedAt?: string;
}

export function summarize(p: Progress): ImportSummary {
  return {
    questionsAttempted: Object.keys(p.questions).length,
    attempts: Object.values(p.questions).reduce((n, q) => n + (q.attempts?.length ?? 0), 0),
    flashcards: Object.keys(p.flashcards).length,
    mocks: p.mocks.length,
    reports: p.reports.length,
    studyDays: Object.values(p.studyLog).filter((d) => d.answered > 0).length,
  };
}

/** Parse an exported file. Accepts the wrapped export format or a bare Progress object. */
export function parseImport(text: string): { ok: true; progress: Progress; summary: ImportSummary } | { ok: false; error: string } {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: 'That file is not valid JSON.' };
  }
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'That file does not contain progress data.' };
  const obj = raw as Record<string, unknown>;
  const inner = obj.app === EXPORT_APP ? obj.progress : obj;
  if (!inner || typeof inner !== 'object' || !('questions' in inner) || typeof (inner as Progress).questions !== 'object') {
    return { ok: false, error: 'That file is not a BigH Study Tool progress export.' };
  }
  const progress = migrate(inner);
  return { ok: true, progress, summary: { ...summarize(progress), exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : undefined } };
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
