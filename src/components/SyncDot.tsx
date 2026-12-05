import type { SyncStatus } from '../hooks/useSync';

const STATUS_DOT: Record<SyncStatus, string> = {
  unavailable: 'bg-slate-300 dark:bg-slate-700',
  loading: 'bg-slate-400 dark:bg-slate-500',
  'signed-out': 'bg-slate-300 dark:bg-slate-700',
  syncing: 'bg-sky-500',
  synced: 'bg-green-600',
  offline: 'bg-amber-500',
  error: 'bg-red-600',
};

/** Coloured status dot for progress sync (decorative: always paired with text or a label). */
export default function SyncDot({ status }: { status: SyncStatus }) {
  return <span className={`inline-block size-2.5 shrink-0 rounded-full ${STATUS_DOT[status]}`} aria-hidden />;
}
