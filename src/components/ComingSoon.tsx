import type { ReactNode } from 'react';

/** Placeholder block for a feature that isn't available yet (plain wording; no build-stage jargon). */
export default function ComingSoon({ title = 'Coming soon', children }: { title?: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-5 text-slate-600 dark:text-slate-300">
      <p className="font-semibold text-slate-800 dark:text-slate-200">{title}</p>
      {children && <div className="mt-2 space-y-2">{children}</div>}
    </div>
  );
}
