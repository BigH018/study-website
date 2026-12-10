import type { ReactNode } from 'react';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import PageHeader from '../components/PageHeader';
import { CATEGORIES, CATEGORY_BY_ID } from '../config';
import { useAsync } from '../hooks/useAsync';
import type { CategoryId } from '../types';

// Lists the GoodNotes PDFs written by scripts/generate-pdfs.ts (CLAUDE.md §6.14). The manifest and PDF links are
// RELATIVE ("pdfs/…") so they work with base './' under any repo name. PDFs open in a new tab: on iPad Safari,
// Share → "Open in GoodNotes".
interface ManifestEntry { title: string; file: string; kind: 'questions' | 'notes' | 'mock'; category: CategoryId | null; pages: number; bytes: number; generatedAt: string }

async function loadManifest(): Promise<ManifestEntry[]> {
  const res = await fetch('pdfs/manifest.json', { cache: 'no-cache' });
  if (!res.ok) return [];
  return (await res.json()) as ManifestEntry[];
}

const size = (b: number) => (b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

function PdfCard({ e, label }: { e: ManifestEntry; label: string }) {
  const color = e.category ? CATEGORY_BY_ID[e.category].color : '#0f766e';
  return (
    <a
      href={`pdfs/${e.file}`}
      target="_blank"
      rel="noopener"
      className="flex min-h-11 items-center justify-between gap-3 rounded-xl border-l-4 bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60"
      style={{ borderLeftColor: color }}
    >
      <span>
        <span className="block font-semibold text-slate-800 dark:text-slate-200">{label}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {e.pages} pages · {size(e.bytes)}
        </span>
      </span>
      <span className="shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">Open PDF</span>
    </a>
  );
}

function Section({ title, blurb, children }: { title: string; blurb: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{title}</h2>
      <p className="mb-3 text-slate-600 dark:text-slate-300">{blurb}</p>
      <div className="grid gap-3 @2xl:grid-cols-2">{children}</div>
    </section>
  );
}

export default function Printables() {
  const { data, loading } = useAsync(loadManifest, []);
  const byKind = (k: ManifestEntry['kind']) =>
    (data ?? []).filter((e) => e.kind === k).sort((a, b) => CATEGORIES.findIndex((c) => c.id === a.category) - CATEGORIES.findIndex((c) => c.id === b.category));
  const covered = new Set((data ?? []).map((e) => e.category));
  const waiting = CATEGORIES.filter((c) => !covered.has(c.id));

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Printables" method="PDF workbooks for GoodNotes">
        Workbooks to write on with an Apple Pencil, made from the same questions and notes as this site. On the iPad, open a PDF, tap
        Share, then “Open in GoodNotes”.
      </PageHeader>
      {loading ? (
        <Loading />
      ) : !data?.length ? (
        <EmptyState title="No PDFs yet">PDFs appear here once a category has passed its accuracy check.</EmptyState>
      ) : (
        <>
          <Section title="Question workbooks" blurb="Questions with A–D bubbles to circle and space to write; the answer key with every explanation is at the back. Tap a question number to jump to its answer.">
            {byKind('questions').map((e) => <PdfCard key={e.file} e={e} label={CATEGORY_BY_ID[e.category!].name} />)}
          </Section>
          <Section title="Study notes" blurb="The high-yield notes for each category, with bookmarks for every section.">
            {byKind('notes').map((e) => <PdfCard key={e.file} e={e} label={CATEGORY_BY_ID[e.category!].name} />)}
          </Section>
          <Section
            title="Mock exams"
            blurb={`${byKind('mock').length || 'Several'} full 150-question exams in real exam proportions, with no question repeated across them. Start at mock 1 and work up.`}
          >
            {byKind('mock').length ? (
              byKind('mock').map((e) => <PdfCard key={e.file} e={e} label={e.title} />)
            ) : (
              <p className="text-slate-600 dark:text-slate-300 @2xl:col-span-2">The mock exam PDFs are added once every category is live, so each exam can match the real blueprint.</p>
            )}
          </Section>
          {waiting.length > 0 && (
            <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">Coming as each category passes its accuracy check: {waiting.map((c) => c.short).join(' · ')}.</p>
          )}
        </>
      )}
    </div>
  );
}
