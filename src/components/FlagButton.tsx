import { useProgress } from '../hooks/useProgress';
import { toggleFlag } from '../lib/progressOps';
import Icon from './Icon';

/** Persistent "flag for later" on a bank question (used by Final review and the Practice "Flagged" pool). */
export default function FlagButton({ qid }: { qid: string }) {
  const { progress, update } = useProgress();
  const on = !!progress.questions[qid]?.flagged;
  return (
    <button type="button" aria-pressed={on} onClick={() => update((p) => toggleFlag(p, qid))}
      className={`flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-medium ${on ? 'text-amber-700 dark:text-amber-300' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
      <Icon name="flag" className={`size-4 ${on ? 'fill-amber-400' : ''}`} />
      {on ? 'Flagged' : 'Flag'}
    </button>
  );
}
