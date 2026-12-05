import ReactMarkdown, { type Components } from 'react-markdown';
import { Link, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import { CATEGORIES, CATEGORY_BY_ID, isCategoryId } from '../config';
import { useAsync } from '../hooks/useAsync';
import { hasNotes, loadNotes } from '../lib/content';
import { MODE_BY_PATH } from '../modes';

// In-app links in notes are written as [Quiz me](#/practice?cat=micro&sub=III.B.1.e) and become router buttons.
const components: Components = {
  a: ({ href = '', children }) =>
    href.startsWith('#/') ? (
      <Link to={href.slice(1)} className="not-prose my-1 inline-flex min-h-10 items-center rounded-lg bg-brand-700 px-3 text-[15px] font-semibold text-white no-underline hover:bg-brand-800">
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer" className="text-brand-700 dark:text-brand-300 underline">{children}</a>
    ),
  table: ({ children }) => (
    <div className="table-wrap"><table>{children}</table></div>
  ),
};

export default function Notes() {
  const { cat } = useParams();
  if (cat && isCategoryId(cat)) return <NotesPage cat={cat} />;
  const mode = MODE_BY_PATH['/notes'];
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <div className="grid gap-3 sm:grid-cols-2 @4xl:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={`/notes/${c.id}`} className="flex min-h-16 items-center gap-3 rounded-2xl border-l-[6px] bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 hover:shadow-md" style={{ borderLeftColor: c.color }}>
            <span className="flex-1 font-semibold">{c.name}</span>
            {!hasNotes(c.id) && <span className="text-xs text-slate-400 dark:text-slate-500">soon</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

function NotesPage({ cat }: { cat: keyof typeof CATEGORY_BY_ID }) {
  const { data: md, loading } = useAsync(() => loadNotes(cat), [cat]);
  const c = CATEGORY_BY_ID[cat];
  if (loading) return <Loading />;
  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/notes" className="text-sm font-medium text-brand-700 dark:text-brand-300">← All notes</Link>
      <div className="mt-2 mb-4 h-1.5 w-16 rounded-full" style={{ backgroundColor: c.color }} />
      {md ? (
        <div className="notes"><ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{md}</ReactMarkdown></div>
      ) : (
        <EmptyState title={`Notes for ${c.name} are coming soon`} />
      )}
    </div>
  );
}
