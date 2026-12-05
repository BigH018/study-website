import CategoryChip from '../components/CategoryChip';
import ComingSoon from '../components/ComingSoon';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import { useAsync } from '../hooks/useAsync';
import { loadAllMatchSets } from '../lib/content';
import { MODE_BY_PATH } from '../modes';

export default function MatchSort() {
  const mode = MODE_BY_PATH['/match'];
  const { data: sets, loading } = useAsync(loadAllMatchSets, []);
  if (loading) return <Loading />;
  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <div className="space-y-3">
        {(sets ?? []).map((s) => (
          <div key={s.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center gap-2">
              <CategoryChip cat={s.category} />
              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {s.kind === 'match' ? `Match · ${s.pairs.length} pairs` : `Sort · ${s.items.length} items`}
              </span>
            </div>
            <h2 className="mt-2 font-semibold">{s.title}</h2>
            <p className="text-sm text-slate-600">{s.instructions}</p>
          </div>
        ))}
      </div>
      <div className="mt-6"><ComingSoon><p>Drag-and-drop (or tap-to-place) boards with colour-coded buckets.</p></ComingSoon></div>
    </div>
  );
}
