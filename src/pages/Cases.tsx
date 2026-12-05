import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { useAsync } from '../hooks/useAsync';
import { loadCases } from '../lib/content';
import { MODE_BY_PATH } from '../modes';
import type { CaseWalkthrough, OptionIndex } from '../types';

const PHASE_LABEL: Record<string, string> = {
  setup: 'Setup', counts: 'Counts', 'positioning-prep': 'Positioning & prep', procedure: 'Procedure',
  'instrument-passing': 'Instrument passing', specimen: 'Specimen', closing: 'Closing', dressing: 'Dressing', postop: 'Postop',
};

export default function Cases() {
  const mode = MODE_BY_PATH['/cases'];
  const { id } = useParams();
  const { data: cases, loading } = useAsync(loadCases, []);
  if (loading) return <Loading />;

  const current = id ? cases?.find((c) => c.id === id) : undefined;
  if (id && current) return <CasePlayer key={current.id} c={current} />;

  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      {id && <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-amber-900">Case not found.</p>}
      <div className="space-y-3">
        {(cases ?? []).map((c) => (
          <Link key={c.id} to={`/cases/${c.id}`} className="block rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 hover:shadow-md">
            <p className="text-sm font-medium text-brand-700">{c.specialty}</p>
            <h2 className="text-lg font-semibold">{c.title}</h2>
            <p className="mt-1 text-slate-600">{c.summary}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {c.categories.map((cat) => <CategoryChip key={cat} cat={cat} />)}
              <span className="ml-auto text-sm text-slate-500">{c.steps.length} steps</span>
            </div>
          </Link>
        ))}
        {!cases?.length && <EmptyState title="No cases yet" />}
      </div>
    </div>
  );
}

function CasePlayer({ c }: { c: CaseWalkthrough }) {
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState<OptionIndex | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);

  if (i >= c.steps.length) {
    return (
      <EmptyState title={`Case complete: ${score} / ${c.steps.length}`}>
        <Link to="/cases" className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-brand-700 px-6 font-semibold text-white">All cases</Link>
      </EmptyState>
    );
  }
  const step = c.steps[i];
  return (
    <div>
      <Link to="/cases" className="text-sm font-medium text-brand-700">← All cases</Link>
      <h1 className="mt-1 text-2xl font-bold">{c.title}</h1>
      <div className="my-3 flex items-center gap-3">
        <ProgressBar value={i / c.steps.length} label="Case progress" />
        <span className="shrink-0 text-sm text-slate-600">Step {i + 1} / {c.steps.length}</span>
      </div>
      <section className="mb-4 rounded-2xl bg-brand-50 p-4">
        <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">{PHASE_LABEL[step.phase] ?? step.phase}</p>
        <h2 className="text-lg font-semibold">{step.title}</h2>
        <p className="mt-1 leading-relaxed text-slate-700">{step.narrative}</p>
      </section>
      <QuestionCard question={step.question} selected={selected} revealed={revealed} onSelect={setSelected}
        footer={
          <button type="button" disabled={selected == null}
            onClick={() => {
              if (!revealed) {
                setRevealed(true);
                if (selected === step.question.answer) setScore((s) => s + 1);
              } else {
                setI((n) => n + 1);
                setSelected(null);
                setRevealed(false);
              }
            }}
            className="min-h-12 w-full rounded-xl bg-brand-700 font-semibold text-white hover:bg-brand-800 disabled:bg-slate-300">
            {!revealed ? 'Check answer' : i + 1 === c.steps.length ? 'Finish case' : 'Next step'}
          </button>
        } />
    </div>
  );
}
