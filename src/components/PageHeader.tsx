import type { ReactNode } from 'react';

export default function PageHeader({ title, method, children }: { title: string; method?: string; children?: ReactNode }) {
  return (
    <header className="mb-5">
      {method && <p className="text-sm font-medium tracking-wide text-brand-700 uppercase">{method}</p>}
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h1>
      {children && <div className="mt-2 text-slate-600">{children}</div>}
    </header>
  );
}
