import type { ReactNode } from 'react';

export default function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 text-center shadow-sm ring-1 ring-slate-200 dark:ring-slate-700">
      <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">{title}</p>
      {children && <div className="mt-2 text-slate-600 dark:text-slate-300">{children}</div>}
    </div>
  );
}
