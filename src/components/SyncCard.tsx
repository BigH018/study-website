import { useEffect } from 'react';
import { useSync, type SyncStatus } from '../hooks/useSync';
import Icon from './Icon';
import SyncDot from './SyncDot';

const STATUS_TEXT: Record<SyncStatus, string> = {
  unavailable: '',
  loading: 'Connecting…',
  'signed-out': 'Not signed in',
  syncing: 'Syncing…',
  synced: 'Up to date',
  offline: 'Offline: will sync when you’re back online',
  error: 'Not synced yet',
};

function timeAgo(iso: string | null): string {
  if (!iso) return '';
  const s = Math.round((Date.now() - Date.parse(iso)) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86_400) return `${Math.round(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString();
}

const btn = 'min-h-11 rounded-xl px-4 font-semibold';

/** Settings → "Sync across devices". Hidden entirely when this build has no Firebase config. */
export default function SyncCard() {
  const { status, user, lastSyncedAt, error, prepare, signIn, signOut, syncNow } = useSync();
  useEffect(() => prepare(), [prepare]);
  if (status === 'unavailable') return null;
  const signedIn = !!user && status !== 'signed-out';

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700" aria-labelledby="sync-heading">
      <h2 id="sync-heading" className="flex items-center gap-2 text-lg font-semibold">
        <Icon name="cloud" className="size-6 text-brand-700 dark:text-brand-300" /> Sync across devices
      </h2>
      {!signedIn ? (
        <>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            Sign in with Google to keep your progress the same on your computer and iPad. Optional: without signing in,
            progress stays on this device.
          </p>
          <button type="button" onClick={() => void signIn()} disabled={status === 'loading'}
            className={`${btn} mt-3 inline-flex items-center gap-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 disabled:text-slate-400 dark:disabled:text-slate-500`}>
            <GoogleMark /> Sign in with Google
          </button>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Your progress is stored in your own private space; only your Google account can read it. Sign in with the same
            account on each device.
          </p>
        </>
      ) : (
        <>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            Signed in as <strong>{user.name || user.email}</strong>{user.name && user.email ? <span className="text-slate-500 dark:text-slate-400"> ({user.email})</span> : null}
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300" role="status">
            <SyncDot status={status} /> {STATUS_TEXT[status]}
            {status === 'synced' && lastSyncedAt ? ` · ${timeAgo(lastSyncedAt)}` : ''}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={syncNow} disabled={status === 'syncing'}
              className={`${btn} border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 disabled:text-slate-400 dark:disabled:text-slate-500`}>Sync now</button>
            <button type="button" onClick={() => void signOut()} className={`${btn} border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300`}>Sign out</button>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Changes sync automatically a few seconds after you study. Signing out keeps your progress on this device.
          </p>
        </>
      )}
      {error && <p className="mt-2 text-sm text-red-700 dark:text-red-300" role="alert">{error}</p>}
    </section>
  );
}

function GoogleMark() {
  // Google "G" mark, as required next to "Sign in with Google" by Google's sign-in branding guidance.
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.6 10.7l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}
