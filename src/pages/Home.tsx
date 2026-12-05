import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import ComingSoon from '../components/ComingSoon';
import Countdown from '../components/Countdown';
import Icon, { type IconName } from '../components/Icon';
import { CATEGORIES } from '../config';
import { useAsync } from '../hooks/useAsync';
import { useProgress } from '../hooks/useProgress';
import { loadAllQuestions } from '../lib/content';
import { MODES } from '../modes';
import type { CategoryId, Question } from '../types';

interface CatStats { bank: number; answered: number; correct: number; mastered: number }

export default function Home() {
  const { progress } = useProgress();
  const { data: questions } = useAsync(loadAllQuestions, []);

  const stats = {} as Record<CategoryId, CatStats>;
  for (const c of CATEGORIES) stats[c.id] = { bank: 0, answered: 0, correct: 0, mastered: 0 };
  for (const q of (questions ?? []) as Question[]) {
    const s = stats[q.category];
    s.bank++;
    const qp = progress.questions[q.id];
    const last = qp?.attempts.at(-1);
    if (last) {
      s.answered++;
      if (last.correct) s.correct++;
    }
    if (qp?.sr?.box === 5) s.mastered++;
  }

  return (
    <div className="space-y-6">
      <Countdown />

      <section aria-labelledby="plan-h" className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 id="plan-h" className="flex items-center gap-2 text-lg font-semibold"><Icon name="calendar" className="size-5 text-brand-700" /> Today’s plan</h2>
        <p className="mt-1 text-slate-600">A daily session built from what’s due, your weakest areas and new questions.</p>
        <div className="mt-3"><ComingSoon /></div>
        <Link to="/practice" className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-brand-700 px-4 font-semibold text-white hover:bg-brand-800">
          Start mixed practice
        </Link>
      </section>

      <section aria-labelledby="cats-h">
        <h2 id="cats-h" className="mb-3 text-lg font-semibold">Categories</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map((c) => {
            const s = stats[c.id];
            return (
              <CategoryCard key={c.id} cat={c} bankSize={s.bank} answered={s.answered}
                correctPct={s.answered ? s.correct / s.answered : null} mastered={s.mastered} />
            );
          })}
        </div>
      </section>

      <section aria-labelledby="modes-h">
        <h2 id="modes-h" className="mb-3 text-lg font-semibold">Study modes</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {MODES.map((m) => (
            <Link key={m.path} to={m.path} className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
              <Icon name={m.icon} className="size-7 text-brand-700" />
              <span className="mt-2 font-semibold leading-tight text-slate-900">{m.title}</span>
              <span className="mt-0.5 text-xs font-medium text-slate-500">{m.method}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="more-h">
        <h2 id="more-h" className="mb-3 text-lg font-semibold">More</h2>
        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {MORE.map((l) => (
            <Link key={l.to} to={l.to} className="flex min-h-14 items-center gap-3 px-4 hover:bg-slate-50">
              <Icon name={l.icon} className="size-6 text-brand-700" />
              <span className="flex-1">
                <span className="block font-medium text-slate-900">{l.label}</span>
                <span className="block text-sm text-slate-500">{l.sub}</span>
              </span>
              <Icon name="right" className="size-5 text-slate-400" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

const MORE: { to: string; label: string; sub: string; icon: IconName }[] = [
  { to: '/results', label: 'Mock exam results', sub: 'Scores and wrong-answer review', icon: 'calendar' },
  { to: '/printables', label: 'Printables', sub: 'PDF workbooks for GoodNotes', icon: 'printer' },
  { to: '/settings', label: 'Settings', sub: 'Exam date, timer, backup', icon: 'gear' },
];
