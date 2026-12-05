import { useMemo, useState } from 'react';
import CategoryPicker, { type CategoryChoice } from '../components/CategoryPicker';
import CategoryChip from '../components/CategoryChip';
import ComingSoon from '../components/ComingSoon';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import { useAsync } from '../hooks/useAsync';
import { loadAllCloze } from '../lib/content';
import { MODE_BY_PATH } from '../modes';
import type { ClozeItem } from '../types';

// Stage 1: simple exact (case-insensitive) check. Stage 2: forgiving matching in lib/answerMatch.ts.
const simple = (s: string) => s.trim().toLowerCase().replace(/[\s°.,'"-]+/g, '');

export default function Cloze() {
  const mode = MODE_BY_PATH['/cloze'];
  const { data: all, loading } = useAsync(loadAllCloze, []);
  const [cat, setCat] = useState<CategoryChoice>('mixed');
  const items = useMemo(() => (all ?? []).filter((c) => cat === 'mixed' || c.category === cat), [all, cat]);
  if (loading) return <Loading />;
  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <CategoryPicker value={cat} onChange={setCat} mixedLabel="All categories" />
      <div className="mt-5 space-y-3">
        {items.map((it) => <ClozeRow key={it.id} item={it} />)}
      </div>
      <div className="mt-6"><ComingSoon><p>Forgiving matching (typos, spacing, accepted alternatives) and progress tracking.</p></ComingSoon></div>
    </div>
  );
}

function ClozeRow({ item }: { item: ClozeItem }) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [before, after] = item.text.split('___');
  return (
    <form className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
      onSubmit={(e) => { e.preventDefault(); setResult(item.answers.some((a) => simple(a) === simple(value))); }}>
      <CategoryChip cat={item.category} />
      <p className="mt-2 text-[17px] leading-relaxed">
        {before}<span className="mx-1 inline-block min-w-16 border-b-2 border-slate-400 text-center font-semibold text-brand-800">{result != null ? item.answers[0] : '\u00a0'}</span>{after}
      </p>
      <div className="mt-3 flex gap-2">
        <input value={value} onChange={(e) => { setValue(e.target.value); setResult(null); }} aria-label="Your answer"
          autoCapitalize="off" autoCorrect="off" spellCheck={false}
          className="min-h-11 flex-1 rounded-xl border border-slate-300 px-3 text-[16px]" placeholder="Type the missing word" />
        <button className="min-h-11 rounded-xl bg-brand-700 px-4 font-semibold text-white">Check</button>
      </div>
      {result != null && (
        <p className={`mt-2 text-sm ${result ? 'text-green-700' : 'text-red-600'}`}>
          {result ? 'Correct! ' : `Answer: ${item.answers[0]}. `}<span className="text-slate-600">{item.explanation}</span>
        </p>
      )}
    </form>
  );
}
