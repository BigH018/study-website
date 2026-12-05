// Sync state machine (CLAUDE.md §6.17). Plain TypeScript, no React: hooks/useSync.ts bridges it into
// the UI with useSyncExternalStore. Browser-only (localStorage, navigator, document).
//
// localStorage stays the primary store. When signed in:
// - on sign-in / app start: merge local with the cloud copy (transaction) and save both;
// - after local changes: upload a few seconds later (debounced, rate-limited), always merging;
// - changes from other devices arrive live (Firestore snapshot) and are merged in;
// - when the tab is hidden: flush a pending upload; when back online: retry.
import type { Progress } from '../types';
import { SYNC_AVAILABLE, SYNC_HINT_KEY } from './config';

type Client = typeof import('./client');

export interface SyncUser {
  uid: string;
  name: string;
  email: string;
}

export type SyncStatus =
  | 'unavailable' // not configured in this build
  | 'loading' // SDK loading / checking the saved sign-in
  | 'signed-out'
  | 'syncing'
  | 'synced'
  | 'offline'
  | 'error';

export interface SyncState {
  status: SyncStatus;
  user: SyncUser | null;
  lastSyncedAt: string | null;
  error: string;
}

interface Hint extends SyncUser {
  lastSyncedAt?: string;
}

/** Upload this long after the last local change… */
const DEBOUNCE_MS = 4_000;
/** …but no more often than this (the study timer saves every 15 s). */
const MIN_INTERVAL_MS = 20_000;
/** After a failed sync, retry automatically after these delays (then every 5 min). */
const RETRY_MS = [5_000, 15_000, 60_000, 300_000];

function readHint(): Hint | null {
  try {
    const h = JSON.parse(localStorage.getItem(SYNC_HINT_KEY) ?? 'null');
    return h && typeof h.uid === 'string' ? h : null;
  } catch {
    return null;
  }
}

function writeHint(h: Hint | null) {
  try {
    if (h) localStorage.setItem(SYNC_HINT_KEY, JSON.stringify(h));
    else localStorage.removeItem(SYNC_HINT_KEY);
  } catch {
    /* storage unavailable: sync still works for this visit */
  }
}

function deviceId(): string {
  const KEY = 'cst-device';
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      const ipad = /Macintosh|iPad/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
      id = `${ipad ? 'ipad' : 'desktop'}-${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return 'browser';
  }
}

const errorCode = (e: unknown): string => (e as { code?: string })?.code ?? '';

export function describeSyncError(e: unknown): string {
  const code = errorCode(e);
  if (code === 'auth/popup-blocked') return 'The sign-in window was blocked. Allow pop-ups for this site, then try again.';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request' || code === 'auth/user-cancelled') return '';
  if (code === 'auth/unauthorized-domain') return 'Sign-in isn’t allowed from this web address. Open the site from its usual link.';
  if (code === 'auth/network-request-failed' || code === 'unavailable') return 'No connection. Your progress is saved on this device and will sync when you’re back online.';
  if (code === 'permission-denied') return 'The cloud refused access to your progress. Try signing out and in again.';
  if (code === 'too-large') return 'Your progress is too large to sync. Export it from Settings as a backup.';
  return 'Sync failed. Your progress is safe on this device; it will retry automatically.';
}

export class SyncEngine {
  private state: SyncState;
  private listeners = new Set<() => void>();
  private clientP: Promise<Client> | null = null;
  private uid: string | null = null;
  private authStop: (() => void) | null = null;
  private remoteStop: (() => void) | null = null;
  private inFlight = false;
  private again = false;
  private lastPush = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private failures = 0;
  private readonly device: string;
  private readonly local: { readonly current: Progress };
  private readonly mergeIn: (p: Progress) => void;

  /** `local` always holds the latest progress (a React ref); `mergeIn` merges a cloud copy into it. */
  constructor(local: { readonly current: Progress }, mergeIn: (p: Progress) => void) {
    this.local = local;
    this.mergeIn = mergeIn;
    const hint = SYNC_AVAILABLE ? readHint() : null;
    this.device = SYNC_AVAILABLE ? deviceId() : '';
    this.state = {
      status: !SYNC_AVAILABLE ? 'unavailable' : hint ? 'loading' : 'signed-out',
      user: hint ? { uid: hint.uid, name: hint.name, email: hint.email } : null,
      lastSyncedAt: hint?.lastSyncedAt ?? null,
      error: '',
    };
  }

  // ------------------------------------------------------------ store API (useSyncExternalStore)

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  getState = (): SyncState => this.state;

  private set(patch: Partial<SyncState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((fn) => fn());
  }

  // ------------------------------------------------------------ lifecycle

  /** Called once at app start: restores a saved sign-in. The SDK is only downloaded if this device signed in before. */
  start = () => {
    if (!SYNC_AVAILABLE) return;
    window.addEventListener('online', this.onOnline);
    document.addEventListener('visibilitychange', this.onVisibility);
    if (this.state.status === 'loading') {
      this.load().then(this.watchAuthOnce, () => this.set({ status: 'error', error: 'Couldn’t load sign-in. Check your connection.' }));
    }
  };

  stop = () => {
    window.removeEventListener('online', this.onOnline);
    document.removeEventListener('visibilitychange', this.onVisibility);
  };

  /** Start downloading the SDK early (Settings), so the sign-in popup opens straight from the tap. */
  prepare = () => {
    if (SYNC_AVAILABLE) this.load().then(this.watchAuthOnce, () => {});
  };

  signIn = async () => {
    this.set({ error: '' });
    try {
      const c = await this.load();
      this.watchAuthOnce(c);
      await c.signIn();
    } catch (e) {
      this.set({ error: describeSyncError(e) });
    }
  };

  signOut = async () => {
    if (this.uid) await this.push(); // upload anything pending first
    const c = await this.load();
    this.uid = null;
    await c.signOut();
  };

  syncNow = () => void this.push();

  /** A local change happened: upload soon (debounced, at most every MIN_INTERVAL_MS). */
  localChanged = () => {
    if (!this.uid) return;
    if (this.timer) clearTimeout(this.timer);
    const wait = Math.max(DEBOUNCE_MS, MIN_INTERVAL_MS - (Date.now() - this.lastPush));
    this.timer = setTimeout(() => void this.push(), wait);
  };

  // ------------------------------------------------------------ internals

  private load(): Promise<Client> {
    this.clientP ??= import('./client');
    return this.clientP;
  }

  private watchAuthOnce = (c: Client) => {
    this.authStop ??= c.watchAuth(this.onAuth);
  };

  private onOnline = () => {
    if (this.uid) void this.push();
  };

  private onVisibility = () => {
    if (document.visibilityState === 'hidden' && this.timer) void this.push();
  };

  private onAuth = (u: SyncUser | null) => {
    this.remoteStop?.();
    this.remoteStop = null;
    if (!u) {
      this.uid = null;
      if (this.timer) clearTimeout(this.timer);
      if (this.retryTimer) clearTimeout(this.retryTimer);
      this.timer = this.retryTimer = null;
      this.failures = 0;
      writeHint(null);
      this.set({ user: null, status: 'signed-out', lastSyncedAt: null });
      return;
    }
    this.uid = u.uid;
    const prev = readHint();
    const lastSyncedAt = prev?.uid === u.uid ? (prev.lastSyncedAt ?? null) : null;
    writeHint({ ...u, lastSyncedAt: lastSyncedAt ?? undefined });
    this.set({ user: u, lastSyncedAt });
    void this.load().then((c) => {
      if (this.uid !== u.uid) return;
      this.remoteStop = c.watchRemote(
        u.uid,
        (remote) => {
          this.mergeIn(remote);
          this.markSynced(u.uid);
        },
        (e) => this.fail(e),
      );
    });
    void this.push();
  };

  private markSynced(uid: string) {
    const now = new Date().toISOString();
    const h = readHint();
    if (h?.uid === uid) writeHint({ ...h, lastSyncedAt: now });
    this.failures = 0;
    this.set({ status: 'synced', lastSyncedAt: now, error: '' });
  }

  private fail(e: unknown) {
    const code = errorCode(e);
    const offline = !navigator.onLine || code === 'unavailable';
    this.set({ status: offline ? 'offline' : 'error', error: describeSyncError(offline ? { code: 'unavailable' } : e) });
    // Retry on its own (flaky Wi-Fi, a dropped request), unless retrying can't help.
    if (code === 'too-large' || code === 'permission-denied' || !this.uid) return;
    if (this.retryTimer) clearTimeout(this.retryTimer);
    const delay = RETRY_MS[Math.min(this.failures, RETRY_MS.length - 1)];
    this.failures += 1;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      void this.push();
    }, delay);
  }

  /** Merge local with the cloud copy and save both. Overlapping calls are coalesced into one more run. */
  private async push(): Promise<void> {
    const uid = this.uid;
    if (!uid) return;
    if (this.inFlight) {
      this.again = true;
      return;
    }
    this.inFlight = true;
    if (this.timer) clearTimeout(this.timer);
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.timer = this.retryTimer = null;
    this.set({ status: 'syncing' });
    try {
      const c = await this.load();
      const merged = await c.pushMerged(uid, this.local.current, this.device);
      if (this.uid !== uid) return; // signed out meanwhile
      this.mergeIn(merged);
      this.lastPush = Date.now();
      this.markSynced(uid);
    } catch (e) {
      if (this.uid === uid) this.fail(e);
    } finally {
      this.inFlight = false;
      if (this.again && this.uid) {
        this.again = false;
        void this.push();
      }
    }
  }
}
