import ComingSoon from '../components/ComingSoon';
import PageHeader from '../components/PageHeader';
import { LEITNER_INTERVALS } from '../config';
import { MODE_BY_PATH } from '../modes';

export default function SmartReview() {
  const mode = MODE_BY_PATH['/review'];
  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <div className="mb-5 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-slate-50"><tr><th className="px-4 py-2">Box</th><th className="px-4 py-2">Next review</th></tr></thead>
          <tbody>
            {Object.entries(LEITNER_INTERVALS).map(([box, d]) => (
              <tr key={box} className="border-t border-slate-100">
                <td className="px-4 py-2 font-semibold">{box}</td>
                <td className="px-4 py-2">{d === 0 ? 'Same day' : `In ${d} day${d === 1 ? '' : 's'}`}</td>
              </tr>
            ))}
            <tr className="border-t border-slate-100"><td className="px-4 py-2 font-semibold">5</td><td className="px-4 py-2">Mastered ✓</td></tr>
          </tbody>
        </table>
      </div>
      <ComingSoon>
        <p>Wrong answers go back to box 1. A correct answer moves an item up one box, but only “Sure” answers can reach Mastered.</p>
      </ComingSoon>
    </div>
  );
}
