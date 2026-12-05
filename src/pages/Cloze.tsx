import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryChip from '../components/CategoryChip';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import Chips from '../components/Chips';
import ContinueBanner from '../components/ContinueBanner';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import ReportButton from '../components/ReportButton';
import UnreviewedBadge from '../components/UnreviewedBadge';
import { isUnreviewed } from '../lib/content';
import { useAsync } from '../hooks/useAsync';
import { useProgress } from '../hooks/useProgress';
import { isClozeMatch } from '../lib/answerMatch';
import { loadAllCloze } from '../lib/content';
import { endSession, gotoIndex, recordCloze, setSessionAnswer, startSession } from '../lib/progressOps';
import { shuffle } from '../lib/shuffle';
import { MODE_BY_PATH } from '../modes';
import type { ClozeItem, Progress } from '../types';

/** Never tried → previously wrong → the rest (least recent first). */
function order(items: ClozeItem[], p: Progress): ClozeItem[] {
  const rank = (c: ClozeItem) => {
    const r = p.cloze[c.id];
    if (!r) return 0;
    return r.correct < r.attempts ? 1 : 2;
  };
  return shuffle(items).sort((a, b) => rank(a) - rank(b) || (p.cloze[a.id]?.lastAt ?? '').localeCompare(p.cloze[b.id]?.lastAt ?? ''));
}

export default function Cloze() {
  const mode = MODE_BY_PATH['/cloze'];
  const [params] = useSearchParams();
  const { progress, update } = useProgress();
  const { data: all, loading } = useAsync(loadAllCloze, []);
  const [cat, setCat] = useState<CategoryChoice>('mixed');
  const [count, setCount] = useState('10');
  const [running, setRunning] = useState(() => params.get('resume') === '1');
  const session = progress.sessions.cloze;
  const byId = useMemo(() => new Map((all ?? []).map((c) => [c.id, c])), [all]);

  if (loading || !all) return <Loading />;

  if (running && session) {
    const pos = session.index;
    if (pos >= session.itemIds.length) {
      const ans = Object.values(session.answers);
      const right = ans.filter((a) => a.correct).length;
      return (
        <EmptyState title={`${right} / ${ans.length} correct`}>
          <button type="button" onClick={() => { update((p) => endSession(p, 'cloze')); setRunning(false); }}
            className="mt-4 min-h-12 rounded-xl bg-brand-700 px-6 font-semibold text-white">Done</button>
        </EmptyState>
      );
    }
    const item = byId.get(session.itemIds[pos]);
    const saved = session.answers[String(pos)];
    return (
      <div>
        <div className="mb-3 flex items-center gap-3">
          <button type="button" onClick={() => setRunning(false)} className="min-h-11 shrink-0 rounded-lg px-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Save &amp; exit</button>
          <ProgressBar value={pos / session.itemIds.length} label="Session progress" />
          <span className="shrink-0 text-sm text-slate-600 dark:text-slate-300">{pos + 1} / {session.itemIds.length}</span>
        </div>
        {item ? (
          <ClozeCard key={pos} item={item} saved={saved}
            onCheck={(text, ok) => update((p) => { recordCloze(p, item.id, ok); setSessionAnswer(p, 'cloze', pos, { text, correct: ok }); })}
            onNext={() => update((p) => gotoIndex(p, 'cloze', pos + 1))} />
        ) : (
          <EmptyState title="This item was removed"><button type="button" className="mt-3 min-h-11 rounded-xl bg-brand-700 px-5 font-semibold text-white" onClick={() => update((p) => gotoIndex(p, 'cloze', pos + 1))}>Skip</button></EmptyState>
        )}
      </div>
    );
  }

  const pool = all.filter((c) => cat === 'mixed' || c.category === cat);
  const n = count === 'all' ? pool.length : Math.min(Number(count), pool.length);
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb} Small typos and accepted alternatives are fine; numbers must be exact.</PageHeader>
      {session && (
        <ContinueBanner label="Unfinished fill-in-the-blank session" pos={session.index} total={session.itemIds.length}
          onContinue={() => setRunning(true)} onDiscard={() => update((p) => endSession(p, 'cloze'))} />
      )}
      <CategoryPicker value={cat} onChange={setCat} mixedLabel="All categories" />
      <h2 className="mt-5 mb-2 font-semibold">How many</h2>
      <Chips label="How many" value={count} onChange={setCount} options={[{ id: '10', label: '10' }, { id: '20', label: '20' }, { id: 'all', label: 'All' }]} />
      <button type="button" disabled={!n}
        onClick={() => { update((p) => startSession(p, 'cloze', order(pool, p).slice(0, n).map((c) => c.id))); setRunning(true); }}
        className="mt-6 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
        Start {n} item{n === 1 ? '' : 's'}
      </button>
    </div>
  );
}

function ClozeCard({ item, saved, onCheck, onNext }: {
  item: ClozeItem;
  saved: { text?: string; correct?: boolean } | undefined;
  onCheck: (text: string, ok: boolean) => void;
  onNext: () => void;
}) {
  const [value, setValue] = useState(saved?.text ?? '');
  const input = useRef<HTMLInputElement>(null);
  const checked = saved?.correct != null;
  const [before, after] = item.text.split('___');
  return (
    <form className="mx-auto max-w-3xl rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700"
      onSubmit={(e) => { e.preventDefault(); if (checked) onNext(); else if (value.trim()) onCheck(value, isClozeMatch(value, item.answers)); }}>
      <div className="flex items-center gap-2"><CategoryChip cat={item.category} />{isUnreviewed(item) && <UnreviewedBadge />}</div>
      <p className="mt-3 text-xl leading-relaxed">
        {before}
        <span className={`mx-1 inline-block min-w-20 border-b-2 px-1 text-center font-semibold ${checked ? (saved!.correct ? 'border-green-600 dark:border-green-500 text-green-700 dark:text-green-400' : 'border-red-500 text-red-600 dark:text-red-400') : 'border-slate-400 dark:border-slate-500 text-slate-400 dark:text-slate-500'}`}>
          {checked ? item.answers[0] : '?'}
        </span>
        {after}
      </p>
      <input ref={input} value={value} onChange={(e) => setValue(e.target.value)} readOnly={checked} autoFocus aria-label="Your answer"
        autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint={checked ? 'next' : 'done'}
        className="mt-4 min-h-12 w-full rounded-xl border border-slate-300 dark:border-slate-600 px-3 text-[17px]" placeholder="Type the missing word" />
      {checked && (
        <div className={`mt-3 rounded-xl p-3 ${saved!.correct ? 'bg-green-50 dark:bg-green-950/40 text-green-800 dark:text-green-300' : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300'}`}>
          <p className="font-semibold">{saved!.correct ? 'Correct!' : `Answer: ${item.answers[0]}`}</p>
          {item.answers.length > 1 && <p className="text-sm text-slate-600 dark:text-slate-300">Also accepted: {item.answers.slice(1).join(', ')}</p>}
          {item.explanation && <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{item.explanation}</p>}
        </div>
      )}
      <button type="submit" disabled={!checked && !value.trim()}
        className="mt-4 min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
        {checked ? 'Next' : 'Check'}
      </button>
      <div className="mt-2 flex justify-end"><ReportButton itemId={item.id} itemType="cloze" /></div>
    </form>
  );
}
