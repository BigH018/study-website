import type { Confidence } from '../types';

const OPTIONS: { value: Confidence; label: string; hint: string; cls: string }[] = [
  { value: 'sure', label: 'Sure', hint: 'I know it', cls: 'border-green-600 dark:border-green-500 text-green-800 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950/40' },
  { value: 'unsure', label: 'Unsure', hint: 'Fairly confident', cls: 'border-amber-500 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40' },
  { value: 'guess', label: 'Guess', hint: 'No idea', cls: 'border-slate-400 dark:border-slate-500 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60' },
];

/** Shown after an option is picked; tapping a confidence level submits the answer. */
export default function ConfidencePicker({ onPick, disabled }: { onPick: (c: Confidence) => void; disabled?: boolean }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">How sure are you? Tap to submit.</p>
      <div className="grid grid-cols-3 gap-2">
        {OPTIONS.map((o) => (
          <button key={o.value} type="button" disabled={disabled} onClick={() => onPick(o.value)}
            className={`flex min-h-14 flex-col items-center justify-center rounded-xl border-2 bg-white dark:bg-slate-900 px-2 font-semibold disabled:opacity-40 ${o.cls}`}>
            {o.label}
            <span className="text-xs font-normal opacity-80">{o.hint}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
