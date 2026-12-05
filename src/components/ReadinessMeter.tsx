import { PASS_MARK, SCORED_QUESTIONS } from '../config';
import type { Readiness } from '../lib/scoring';

const BAND = {
  red: { bar: 'bg-red-500', text: 'text-red-700 dark:text-red-300', label: 'Keep building' },
  amber: { bar: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-300', label: 'Borderline' },
  green: { bar: 'bg-green-600', text: 'text-green-700 dark:text-green-400', label: 'On track' },
};

export default function ReadinessMeter({ r }: { r: Readiness }) {
  const b = BAND[r.band];
  const pct = (n: number) => `${(n / SCORED_QUESTIONS) * 100}%`;
  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700" aria-labelledby="ready-h">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="ready-h" className="text-lg font-semibold">Readiness</h2>
        <span className={`text-sm font-semibold ${b.text}`}>{r.answered < 20 ? 'Answer more questions for a reliable estimate' : b.label}</span>
      </div>
      <p className="mt-1 text-3xl font-bold">
        {r.estimate}<span className="text-lg font-semibold text-slate-500 dark:text-slate-400"> / {SCORED_QUESTIONS} estimated</span>
      </p>
      <div className="relative mt-3 h-4 rounded-full bg-slate-200 dark:bg-slate-700" role="img" aria-label={`Estimated ${r.estimate} of ${SCORED_QUESTIONS}; pass mark ${PASS_MARK}`}>
        <div className={`h-full rounded-full ${b.bar}`} style={{ width: pct(r.estimate) }} />
        <div className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-slate-900 dark:bg-slate-100" style={{ left: pct(PASS_MARK) }} />
      </div>
      <div className="relative mt-1 h-5 text-xs text-slate-600 dark:text-slate-300">
        <span className="absolute -translate-x-1/2 font-semibold" style={{ left: pct(PASS_MARK) }}>Pass {PASS_MARK}</span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Based on your latest answer to each question, weighted by exam category{r.fromMock ? ', blended with your mock from the last 7 days' : ''}.
      </p>
    </section>
  );
}
