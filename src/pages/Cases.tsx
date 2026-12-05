import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import ReportButton from '../components/ReportButton';
import { useAsync } from '../hooks/useAsync';
import { answerKeys, useHotkeys } from '../hooks/useHotkeys';
import ShortcutHint from '../components/ShortcutHint';
import UnreviewedBadge from '../components/UnreviewedBadge';
import { isUnreviewed } from '../lib/content';
import { useProgress } from '../hooks/useProgress';
import { loadCases } from '../lib/content';
import { endSession, gotoIndex, recordCaseStep, setSessionAnswer, startSession } from '../lib/progressOps';
import { hashString, permutation, seededRng } from '../lib/shuffle';
import { MODE_BY_PATH } from '../modes';
import type { CaseWalkthrough, OptionIndex, SessionKey } from '../types';

const PHASE_LABEL: Record<string, string> = {
  setup: 'Setup', counts: 'Counts', 'positioning-prep': 'Positioning & prep', procedure: 'Procedure',
  'instrument-passing': 'Instrument passing', specimen: 'Specimen', closing: 'Closing', dressing: 'Dressing', postop: 'Postop',
};

export default function Cases() {
  const mode = MODE_BY_PATH['/cases'];
  const { id } = useParams();
  const { progress } = useProgress();
  const { data: cases, loading } = useAsync(loadCases, []);
  if (loading) return <Loading />;

  const current = id ? cases?.find((c) => c.id === id) : undefined;
  if (id && current) return <CasePlayer key={current.id} c={current} />;

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      {id && <p className="mb-4 rounded-lg bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-amber-900 dark:text-amber-200">Case not found.</p>}
      <div className="grid gap-3 @4xl:grid-cols-2">
        {(cases ?? []).map((c) => {
          const rec = progress.cases[c.id];
          const s = progress.sessions[`case:${c.id}`];
          const right = rec ? Object.values(rec.stepCorrect).filter(Boolean).length : 0;
          return (
            <Link key={c.id} to={`/cases/${c.id}`} className="block rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 hover:shadow-md">
              <div className="flex items-start justify-between gap-2">
                <p className="flex items-center gap-2 text-sm font-medium text-brand-700 dark:text-brand-300">{c.specialty}{isUnreviewed(c) && <UnreviewedBadge />}</p>
                {s ? <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300">Step {Math.min(s.index + 1, c.steps.length)} / {c.steps.length}</span>
                  : rec?.completedAt ? <span className="rounded-full bg-green-100 dark:bg-green-900/40 px-2 py-0.5 text-xs font-semibold text-green-800 dark:text-green-300">Done · {right}/{c.steps.length}</span> : null}
              </div>
              <h2 className="text-lg font-semibold">{c.title}</h2>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{c.summary}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {c.categories.map((cat) => <CategoryChip key={cat} cat={cat} />)}
                <span className="ml-auto text-sm text-slate-500 dark:text-slate-400">{c.steps.length} steps</span>
              </div>
            </Link>
          );
        })}
        {!cases?.length && <EmptyState title="No cases yet" />}
      </div>
    </div>
  );
}

function CasePlayer({ c }: { c: CaseWalkthrough }) {
  const key: SessionKey = `case:${c.id}`;
  const { progress, update } = useProgress();
  const s = progress.sessions[key];

  if (!s) {
    const rec = progress.cases[c.id];
    return (
      <div className="mx-auto max-w-4xl">
        <Link to="/cases" className="text-sm font-medium text-brand-700 dark:text-brand-300">← All cases</Link>
        <p className="mt-2 text-sm font-medium text-brand-700 dark:text-brand-300">{c.specialty}</p>
        <h1 className="text-2xl font-bold">{c.title}</h1>
        <p className="mt-2 text-slate-700 dark:text-slate-300">{c.summary}</p>
        <ol className="mt-4 space-y-1 text-slate-600 dark:text-slate-300">
          {c.steps.map((st, i) => <li key={st.id}>{i + 1}. {PHASE_LABEL[st.phase] ?? st.phase}: {st.title}</li>)}
        </ol>
        <button type="button" onClick={() => update((p) => startSession(p, key, c.steps.map((st) => st.id)))}
          className="mt-5 min-h-12 w-full rounded-xl bg-brand-700 text-lg font-semibold text-white">
          {rec?.completedAt ? 'Play again' : 'Start case'}
        </button>
      </div>
    );
  }

  const i = s.index;
  if (i >= c.steps.length) {
    const right = Object.values(s.answers).filter((a) => a.correct).length;
    return (
      <EmptyState title={`Case complete: ${right} / ${c.steps.length}`}>
        <Link to="/cases" onClick={() => update((p) => endSession(p, key))}
          className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-brand-700 px-6 font-semibold text-white">All cases</Link>
      </EmptyState>
    );
  }
  const step = c.steps[i];
  return (
    <div>
      <Link to="/cases" className="text-sm font-medium text-brand-700 dark:text-brand-300">← All cases (your place is saved)</Link>
      <h1 className="mt-1 text-2xl font-bold">{c.title}</h1>
      <div className="my-3 flex items-center gap-3">
        <ProgressBar value={i / c.steps.length} label="Case progress" />
        <span className="shrink-0 text-sm text-slate-600 dark:text-slate-300">Step {i + 1} / {c.steps.length}</span>
      </div>
      <section className="mb-4 rounded-2xl bg-brand-50 dark:bg-brand-950/50 p-4">
        <p className="text-xs font-semibold tracking-wide text-brand-700 dark:text-brand-300 uppercase">{PHASE_LABEL[step.phase] ?? step.phase}</p>
        <h2 className="text-lg font-semibold">{step.title}</h2>
        <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{step.narrative}</p>
      </section>
      <StepQuestion key={i} c={c} i={i} seed={hashString(`${s.startedAt}:${i}`)} saved={s.answers[String(i)]?.chosen}
        onSubmit={(chosen) => update((p) => {
          const ok = chosen === step.question.answer;
          recordCaseStep(p, c.id, step.id, ok, i === c.steps.length - 1);
          setSessionAnswer(p, key, i, { chosen, correct: ok });
        })}
        onNext={() => update((p) => gotoIndex(p, key, i + 1))} />
    </div>
  );
}

function StepQuestion({ c, i, seed, saved, onSubmit, onNext }: {
  c: CaseWalkthrough; i: number; seed: number; saved: OptionIndex | undefined;
  onSubmit: (chosen: OptionIndex) => void; onNext: () => void;
}) {
  const [selected, setSelected] = useState<OptionIndex | null>(saved ?? null);
  const order = permutation(4, seededRng(seed));
  const step = c.steps[i];
  const revealed = saved != null;
  const act = () => (revealed ? onNext() : selected != null && onSubmit(selected));
  useHotkeys({ ...(revealed ? {} : answerKeys((pos) => setSelected(order[pos] as OptionIndex))), enter: act });
  return (
    <QuestionCard question={step.question} order={order} selected={revealed ? saved : selected} revealed={revealed} onSelect={setSelected}
      hint={<ShortcutHint items={revealed ? [['Enter', 'next step']] : [['1–4', 'or A–D answer'], ['Enter', 'check']]} />}
      footer={
        <div className="space-y-2">
          <button type="button" disabled={selected == null}
            onClick={act}
            className="min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white hover:bg-brand-800 disabled:bg-slate-300 dark:disabled:bg-slate-700">
            {!revealed ? 'Check answer' : i + 1 === c.steps.length ? 'Finish case' : 'Next step'}
          </button>
          {revealed && <div className="flex justify-end"><ReportButton itemId={`${c.id}/${step.id}`} itemType="case" /></div>}
        </div>
      } />
  );
}
