import type { ReactNode } from 'react';

export default function PageHeader({ title, method, children }: { title: string; method?: string; children?: ReactNode }) {
  return (
    <header className="mb-5">
      {method && <p className="text-sm font-medium tracking-wide text-brand-700 dark:text-brand-300 uppercase">{method}</p>}
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">{title}</h1>
      {children && <div className="mt-2 text-slate-600 dark:text-slate-300">{children}</div>}
    </header>
  );
}
