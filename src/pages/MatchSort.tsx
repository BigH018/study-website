import { useState } from 'react';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import MatchGame from '../components/MatchGame';
import PageHeader from '../components/PageHeader';
import ReportButton from '../components/ReportButton';
import UnreviewedBadge from '../components/UnreviewedBadge';
import { isUnreviewed } from '../lib/content';
import { useAsync } from '../hooks/useAsync';
import { useProgress } from '../hooks/useProgress';
import { loadAllMatchSets } from '../lib/content';
import { recordMatch } from '../lib/progressOps';
import { MODE_BY_PATH } from '../modes';

export default function MatchSort() {
  const mode = MODE_BY_PATH['/match'];
  const { progress, update } = useProgress();
  const { data: sets, loading } = useAsync(loadAllMatchSets, []);
  const [openId, setOpenId] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  if (loading) return <Loading />;

  const open = sets?.find((s) => s.id === openId);
  if (open) {
    return (
      <div>
        <button type="button" onClick={() => setOpenId(null)} className="text-sm font-medium text-brand-700 dark:text-brand-300">← All sets</button>
        <div className="mt-2 flex items-center gap-2"><CategoryChip cat={open.category} /></div>
        <h1 className="mt-1 text-2xl font-bold">{open.title}</h1>
        <p className="mb-4 text-slate-600 dark:text-slate-300">{open.instructions}</p>
        {open.image && <img src={open.image} alt="" className="mx-auto mb-4 max-h-56" />}
        <MatchGame key={`${open.id}-${round}`} set={open} onFirstCheck={(score, t) => update((p) => recordMatch(p, open.id, score, t))} />
        <div className="mt-3 flex items-center justify-between">
          <button type="button" onClick={() => setRound((r) => r + 1)} className="min-h-10 text-sm text-slate-500 dark:text-slate-400">Shuffle &amp; restart</button>
          <ReportButton itemId={open.id} itemType="match" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <div className="grid gap-3 @4xl:grid-cols-2">
        {(sets ?? []).map((s) => {
          const rec = progress.match[s.id];
          return (
            <button key={s.id} type="button" onClick={() => setOpenId(s.id)}
              className="block w-full rounded-2xl bg-white dark:bg-slate-900 p-4 text-left shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 hover:shadow-md">
              <div className="flex items-center gap-2">
                <CategoryChip cat={s.category} />
                {isUnreviewed(s) && <UnreviewedBadge />}
                <span className="ml-auto rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {s.kind === 'match' ? `Match · ${s.pairs.length}` : `Sort · ${s.items.length}`}
                </span>
              </div>
              <h2 className="mt-2 font-semibold">{s.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">{s.instructions}</p>
              {rec && <p className="mt-1 text-sm font-medium text-brand-700 dark:text-brand-300">Best: {rec.bestScore}% · {rec.bestTimeSec}s · played {rec.plays}×</p>}
            </button>
          );
        })}
        {!sets?.length && <EmptyState title="No sets yet" />}
      </div>
    </div>
  );
}
