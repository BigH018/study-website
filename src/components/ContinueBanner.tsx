import ProgressBar from './ProgressBar';

interface Props {
  label: string;
  pos: number;
  total: number;
  onContinue: () => void;
  onDiscard?: () => void;
}

/** "You have an unfinished session" card with Continue / Discard. */
export default function ContinueBanner({ label, pos, total, onContinue, onDiscard }: Props) {
  return (
    <div className="mb-5 rounded-2xl bg-brand-50 dark:bg-brand-950/50 p-4 ring-1 ring-brand-100 dark:ring-brand-900">
      <p className="font-semibold text-brand-800 dark:text-brand-200">{label}</p>
      <div className="mt-2 flex items-center gap-3">
        <ProgressBar value={pos / Math.max(1, total)} label={label} />
        <span className="shrink-0 text-sm text-slate-600 dark:text-slate-300">{Math.min(pos, total)} / {total}</span>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onContinue} className="min-h-11 flex-1 rounded-xl bg-brand-700 font-semibold text-white">Continue</button>
        {onDiscard && (
          <button type="button" onClick={() => { if (confirm('Discard this unfinished session? Answers you already gave stay saved.')) onDiscard(); }}
            className="min-h-11 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 font-medium text-slate-700 dark:text-slate-300">Discard</button>
        )}
      </div>
    </div>
  );
}
