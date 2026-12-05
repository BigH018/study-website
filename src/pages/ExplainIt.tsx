import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import ContinueBanner from '../components/ContinueBanner';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import ReportButton from '../components/ReportButton';
import { useAllContent } from '../hooks/useContent';
import { useHotkeys } from '../hooks/useHotkeys';
import ShortcutHint from '../components/ShortcutHint';
import { useProgress } from '../hooks/useProgress';
import { endSession, gotoIndex, setExplain, setSessionAnswer, startSession } from '../lib/progressOps';
import { shuffle } from '../lib/shuffle';
import { MODE_BY_PATH } from '../modes';
import type { Progress, Question } from '../types';

const MIN_CHARS = 15;
const SESSION_SIZE = 10;

/** Prefer questions you got wrong, then correct guesses, then unseen, then the rest. */
function pick(qs: Question[], p: Progress): Question[] {
  const rank = (q: Question) => {
    const qp = p.questions[q.id];
    const last = qp?.attempts.at(-1);
    if (last && !last.correct) return 0;
    if (last?.confidence === 'guess') return 1;
    if (qp?.lastExplain === 'missed') return 1;
    if (!last) return 2;
    return 3;
  };
  return shuffle(qs).sort((a, b) => rank(a) - rank(b)).slice(0, SESSION_SIZE);
}

export default function ExplainIt() {
  const mode = MODE_BY_PATH['/explain'];
  const [params] = useSearchParams();
  const { progress, update } = useProgress();
  const { data, loading } = useAllContent();
  const [cat, setCat] = useState<CategoryChoice>('mixed');
  const [running, setRunning] = useState(() => params.get('resume') === '1');
  const session = progress.sessions.explain;

  if (loading || !data) return <Loading />;

  if (running && session) {
    const pos = session.index;
    if (pos >= session.itemIds.length) {
      const marks = Object.values(session.answers).map((a) => a.explain);
      return (
        <EmptyState title="Nice work explaining!">
          <p>Got it: {marks.filter((m) => m === 'got').length} · Partly: {marks.filter((m) => m === 'partly').length} · Missed: {marks.filter((m) => m === 'missed').length}</p>
          <p className="mt-1 text-sm">Missed items go back into Smart Review today.</p>
          <button type="button" onClick={() => { update((p) => endSession(p, 'explain')); setRunning(false); }}
            className="mt-4 min-h-12 rounded-xl bg-brand-700 px-6 font-semibold text-white">Done</button>
        </EmptyState>
      );
    }
    const q = data.qMap.get(session.itemIds[pos]);
    return (
      <div>
        <div className="mb-3 flex items-center gap-3">
          <button type="button" onClick={() => setRunning(false)} className="min-h-11 shrink-0 rounded-lg px-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Save &amp; exit</button>
          <ProgressBar value={pos / session.itemIds.length} label="Session progress" />
          <span className="shrink-0 text-sm text-slate-600 dark:text-slate-300">{pos + 1} / {session.itemIds.length}</span>
        </div>
        {q ? (
          <ExplainItem key={pos} q={q} draft={session.answers[String(pos)]?.text ?? ''}
            onDraft={(text) => update((p) => setSessionAnswer(p, 'explain', pos, { text }))}
            onMark={(m) => update((p) => { setExplain(p, q.id, m); setSessionAnswer(p, 'explain', pos, { explain: m }); gotoIndex(p, 'explain', pos + 1); })} />
        ) : (
          <EmptyState title="This item was removed"><button type="button" className="mt-3 min-h-11 rounded-xl bg-brand-700 px-5 font-semibold text-white" onClick={() => update((p) => gotoIndex(p, 'explain', pos + 1))}>Skip</button></EmptyState>
        )}
      </div>
    );
  }

  const pool = data.questions.filter((q) => cat === 'mixed' || q.category === cat);
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      {session && (
        <ContinueBanner label="Unfinished Explain It session" pos={session.index} total={session.itemIds.length}
          onContinue={() => setRunning(true)} onDiscard={() => update((p) => endSession(p, 'explain'))} />
      )}
      <ol className="mb-5 list-decimal space-y-1 pl-5 text-slate-700 dark:text-slate-300">
        <li>Read the question. The correct answer is highlighted.</li>
        <li>Type <strong>why</strong> it’s right, in your own words.</li>
        <li>Compare with the model explanation and mark yourself honestly.</li>
      </ol>
      <CategoryPicker value={cat} onChange={setCat} mixedLabel="All categories" />
      <button type="button" disabled={!pool.length}
        onClick={() => { update((p) => startSession(p, 'explain', pick(pool, p).map((q) => q.id))); setRunning(true); }}
        className="mt-6 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
        Start {Math.min(SESSION_SIZE, pool.length)} questions
      </button>
    </div>
  );
}

function ExplainItem({ q, draft, onDraft, onMark }: {
  q: Question;
  draft: string;
  onDraft: (t: string) => void;
  onMark: (m: 'got' | 'partly' | 'missed') => void;
}) {
  const [text, setText] = useState(draft);
  const [revealed, setRevealed] = useState(false);
  useHotkeys({ '1': () => onMark('got'), '2': () => onMark('partly'), '3': () => onMark('missed') }, revealed);
  return (
    <div className="space-y-4">
      <QuestionCard question={q} selected={null} revealed={revealed} showKey />
      {!revealed ? (
        <div>
          <label htmlFor="why" className="mb-1 block font-semibold">Why is the highlighted answer correct?</label>
          <textarea id="why" value={text} rows={4} onChange={(e) => setText(e.target.value)} onBlur={() => onDraft(text)}
            placeholder="Explain it as if teaching a classmate…" className="w-full rounded-xl border border-slate-300 dark:border-slate-600 p-3 text-[16px]" />
          <button type="button" disabled={text.trim().length < MIN_CHARS} onClick={() => { onDraft(text); setRevealed(true); }}
            className="mt-2 min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white disabled:bg-slate-300 dark:disabled:bg-slate-700">
            {text.trim().length < MIN_CHARS ? `Write a little more (${MIN_CHARS - text.trim().length} more characters)` : 'Compare with the model answer'}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-white dark:bg-slate-900 p-4 ring-1 ring-slate-200 dark:ring-slate-700">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Your explanation</p>
            <p className="mt-1 whitespace-pre-wrap">{text}</p>
          </div>
          <p className="font-semibold">How did your explanation compare?</p>
          <ShortcutHint items={[['1', 'got it'], ['2', 'partly'], ['3', 'missed it']]} />
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => onMark('got')} className="min-h-12 rounded-xl border-2 border-green-600 dark:border-green-500 bg-white dark:bg-slate-900 font-semibold text-green-800 dark:text-green-300">Got it</button>
            <button type="button" onClick={() => onMark('partly')} className="min-h-12 rounded-xl border-2 border-amber-500 bg-white dark:bg-slate-900 font-semibold text-amber-800 dark:text-amber-300">Partly</button>
            <button type="button" onClick={() => onMark('missed')} className="min-h-12 rounded-xl border-2 border-red-500 bg-white dark:bg-slate-900 font-semibold text-red-700 dark:text-red-300">Missed it</button>
          </div>
          <div className="flex justify-end"><ReportButton itemId={q.id} itemType="question" /></div>
        </div>
      )}
    </div>
  );
}
