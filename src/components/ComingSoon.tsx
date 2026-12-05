import type { ReactNode } from 'react';

/** Placeholder block for features scheduled in a later build stage. */
export default function ComingSoon({ stage = 2, children }: { stage?: number | string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-slate-600">
      <p className="font-semibold text-slate-800">Arrives in build stage {stage}</p>
      {children && <div className="mt-2 space-y-2">{children}</div>}
    </div>
  );
}
