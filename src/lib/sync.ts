// Pure progress-sync logic (CLAUDE.md §6.17): change stamping, merging two copies of Progress,
// and the payload stored in the cloud. No React, Firebase or browser APIs — Node-safe and unit-tested.
//
// Rules:
// - Every per-item record (questions, flashcards, cloze, match, cases, reports) gets `updatedAt`
//   whenever its content changes locally (stampChanges, run inside useProgress.update()).
// - merge: newest record wins (ties broken deterministically), except question attempts, which are
//   unioned so answers made on two devices are never lost. Mocks are unioned by id, study time per
//   day takes the max, settings use `sync.settingsAt`.
// - Reset/Import set `sync.resetAt`. When merging, the copy with the OLDER resetAt only contributes
//   data changed after the newer reset, so a reset on one device is not undone by another device.
// - Sessions (resumable in-progress runs) are device-local and never synced.
// - merge is idempotent and order-independent for everything except sessions (always local).
import { toISODate } from './dates';
import type { Attempt, Progress, QuestionProgress, Report } from '../types';

type Rec = Record<string, unknown> & { updatedAt?: string };
type RecMap = Record<string, Rec>;

/** Record maps stamped and merged newest-wins. */
const MAPS = ['questions', 'flashcards', 'cloze', 'match', 'cases'] as const;
type MapKey = (typeof MAPS)[number];

/** JSON with object keys sorted, so equal data always gives the same string. */
export function stableStringify(v: unknown): string {
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'null';
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(',')}]`;
  const o = v as Record<string, unknown>;
  return `{${Object.keys(o)
    .filter((k) => o[k] !== undefined)
    .sort()
    .map((k) => `${JSON.stringify(k)}:${stableStringify(o[k])}`)
    .join(',')}}`;
}

const reportKey = (r: Report) => `${r.itemId}|${r.at}`;
const attemptKey = (a: Attempt) => `${a.at}|${a.chosen}|${a.mode}`;
const maxStr = (a?: string, b?: string) => ((a ?? '') >= (b ?? '') ? a : b);

// ---------------------------------------------------------------- stamping

/**
 * Stamp `updatedAt = now` on every record that differs between prev and next (mutates and returns
 * next). Called once per local change, so other devices can tell which copy is newer.
 */
export function stampChanges(prev: Progress, next: Progress, now: string): Progress {
  for (const k of MAPS) {
    const a = prev[k] as unknown as RecMap;
    const b = next[k] as unknown as RecMap;
    if (a === b) continue;
    for (const id of Object.keys(b)) {
      const ra = a[id];
      const rb = b[id];
      if (ra === rb) continue;
      if (!ra || JSON.stringify(ra) !== JSON.stringify(rb)) b[id] = { ...rb, updatedAt: now };
    }
  }
  if (prev.reports !== next.reports) {
    const before = new Map(prev.reports.map((r) => [reportKey(r), JSON.stringify(r)]));
    next.reports = next.reports.map((r) => (before.get(reportKey(r)) === JSON.stringify(r) ? r : { ...r, updatedAt: now }));
  }
  if (JSON.stringify(prev.settings) !== JSON.stringify(next.settings)) {
    next.sync = { ...next.sync, settingsAt: now };
  }
  return next;
}

/** Mark a full replacement (Reset or Import): data from other devices older than now is dropped on merge. */
export function markReplaced(p: Progress, now: string): Progress {
  p.sync = { ...p.sync, resetAt: now, settingsAt: now };
  return p;
}

// ---------------------------------------------------------------- merging

/** Keep only what a stale copy changed after the other copy's reset. */
function trimBefore(p: Progress, resetAt: string): Progress {
  const out: Progress = { ...p };
  for (const k of MAPS) {
    const src = p[k] as unknown as RecMap;
    const kept: RecMap = {};
    for (const [id, r] of Object.entries(src)) {
      if ((r.updatedAt ?? '') <= resetAt) continue;
      if (k === 'questions') {
        const q = r as unknown as QuestionProgress;
        kept[id] = { ...q, attempts: (q.attempts ?? []).filter((a) => a.at > resetAt) } as unknown as Rec;
      } else kept[id] = r;
    }
    (out as unknown as Record<MapKey, RecMap>)[k] = kept;
  }
  out.mocks = p.mocks.filter((m) => m.finishedAt > resetAt);
  out.reports = p.reports.filter((r) => r.at > resetAt || (r.updatedAt ?? '') > resetAt);
  const resetDay = toISODate(new Date(resetAt));
  out.studyLog = Object.fromEntries(Object.entries(p.studyLog).filter(([d]) => d > resetDay));
  if ((p.sync?.settingsAt ?? '') <= resetAt) out.sync = { ...p.sync, settingsAt: undefined };
  return out;
}

/** Newer by updatedAt; ties broken by content so both devices pick the same copy. */
function newer<T extends { updatedAt?: string }>(a: T, b: T): T {
  const ta = a.updatedAt ?? '';
  const tb = b.updatedAt ?? '';
  if (ta !== tb) return ta > tb ? a : b;
  return stableStringify(a) >= stableStringify(b) ? a : b;
}

function mergeQuestion(a: QuestionProgress, b: QuestionProgress): QuestionProgress {
  const base = newer(a, b);
  const byKey = new Map<string, Attempt>();
  for (const at of [...(a.attempts ?? []), ...(b.attempts ?? [])]) byKey.set(attemptKey(at), at);
  const attempts = [...byKey.values()].sort((x, y) => (x.at < y.at ? -1 : x.at > y.at ? 1 : attemptKey(x) < attemptKey(y) ? -1 : 1));
  return { ...base, attempts, seen: Math.max(a.seen ?? 0, b.seen ?? 0, attempts.length) };
}

function mergeMap(k: MapKey, a: RecMap, b: RecMap): RecMap {
  const out: RecMap = { ...a };
  for (const [id, rb] of Object.entries(b)) {
    const ra = out[id];
    if (!ra) out[id] = rb;
    else if (k === 'questions') out[id] = mergeQuestion(ra as unknown as QuestionProgress, rb as unknown as QuestionProgress) as unknown as Rec;
    else out[id] = newer(ra, rb);
  }
  return out;
}

/**
 * Merge a remote copy into the local one. Sessions always come from `local` (device-local).
 * Unknown top-level fields from local are kept.
 */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const resetAt = maxStr(local.sync?.resetAt, remote.sync?.resetAt);
  const L = resetAt && (local.sync?.resetAt ?? '') < resetAt ? trimBefore(local, resetAt) : local;
  const R = resetAt && (remote.sync?.resetAt ?? '') < resetAt ? trimBefore(remote, resetAt) : remote;

  const out: Progress = { ...local, version: Math.max(local.version, remote.version) };
  for (const k of MAPS) {
    (out as unknown as Record<MapKey, RecMap>)[k] = mergeMap(k, L[k] as unknown as RecMap, R[k] as unknown as RecMap);
  }

  const mocks = new Map(L.mocks.map((m) => [m.id, m]));
  for (const m of R.mocks) if (!mocks.has(m.id)) mocks.set(m.id, m);
  out.mocks = [...mocks.values()].sort((x, y) => (x.finishedAt < y.finishedAt ? -1 : x.finishedAt > y.finishedAt ? 1 : x.id < y.id ? -1 : 1));

  const reports = new Map(L.reports.map((r) => [reportKey(r), r]));
  for (const r of R.reports) {
    const have = reports.get(reportKey(r));
    reports.set(reportKey(r), have ? newer(have, r) : r);
  }
  out.reports = [...reports.values()].sort((x, y) => (x.at < y.at ? -1 : x.at > y.at ? 1 : reportKey(x) < reportKey(y) ? -1 : 1));

  out.studyLog = { ...L.studyLog };
  for (const [d, e] of Object.entries(R.studyLog)) {
    const have = out.studyLog[d];
    out.studyLog[d] = have ? { seconds: Math.max(have.seconds, e.seconds), answered: Math.max(have.answered, e.answered) } : e;
  }

  const ls = L.sync?.settingsAt ?? '';
  const rs = R.sync?.settingsAt ?? '';
  const useRemoteSettings = rs > ls || (rs === ls && stableStringify(R.settings) > stableStringify(L.settings));
  out.settings = useRemoteSettings ? R.settings : L.settings;
  const settingsAt = maxStr(L.sync?.settingsAt, R.sync?.settingsAt);
  const sync = { ...(resetAt ? { resetAt } : {}), ...(settingsAt ? { settingsAt } : {}) };
  if (Object.keys(sync).length) out.sync = sync;
  else delete out.sync;

  out.sessions = local.sessions;
  return out;
}

// ---------------------------------------------------------------- cloud payload

/** What goes to the cloud: everything except device-local sessions. */
export function toSyncPayload(p: Progress): Progress {
  return { ...p, sessions: {} };
}

/** True when two copies hold the same synced data (sessions ignored). */
export function sameSyncedData(a: Progress, b: Progress): boolean {
  return stableStringify(toSyncPayload(a)) === stableStringify(toSyncPayload(b));
}
