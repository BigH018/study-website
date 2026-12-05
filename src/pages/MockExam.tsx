import { Link } from 'react-router-dom';
import ComingSoon from '../components/ComingSoon';
import PageHeader from '../components/PageHeader';
import { CATEGORIES, effectiveMockTimer, MOCK_TIMER_LABELS, PASS_MARK, SCORED_QUESTIONS } from '../config';
import { useProgress } from '../hooks/useProgress';
import { MODE_BY_PATH } from '../modes';

export default function MockExam() {
  const mode = MODE_BY_PATH['/mock'];
  const { progress } = useProgress();
  const timer = effectiveMockTimer(progress.settings);
  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <div className="mb-5 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-slate-50"><tr><th className="px-4 py-2">Category</th><th className="px-4 py-2 text-right">Questions</th></tr></thead>
          <tbody>
            {CATEGORIES.map((c) => (
              <tr key={c.id} className="border-t border-slate-100">
                <td className="px-4 py-2"><span className="mr-2 inline-block size-2.5 rounded-full" style={{ backgroundColor: c.color }} />{c.name}</td>
                <td className="px-4 py-2 text-right font-semibold">{c.examItems}</td>
              </tr>
            ))}
            <tr className="border-t border-slate-200 bg-slate-50 font-semibold"><td className="px-4 py-2">Total · pass mark {PASS_MARK}</td><td className="px-4 py-2 text-right">{SCORED_QUESTIONS}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-4 text-slate-600">Timer: <strong>{MOCK_TIMER_LABELS[timer]}</strong> · <Link to="/settings" className="text-brand-700 underline">change</Link></p>
      <ComingSoon><p>Timer that survives refresh, question navigator, flag-for-review, and a full results breakdown.</p></ComingSoon>
    </div>
  );
}
