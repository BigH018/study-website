import ComingSoon from '../components/ComingSoon';
import PageHeader from '../components/PageHeader';
import { CATEGORIES } from '../config';

// Placeholder. Stage 4.5 fills this from public/pdfs/manifest.json written by scripts/generate-pdfs.ts
// (CLAUDE.md §6.14). Links must stay relative ("pdfs/<file>.pdf") so they work with base './'.
export default function Printables() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Printables" method="PDF workbooks for GoodNotes">
        Download question workbooks and study notes to write on with an Apple Pencil.
      </PageHeader>
      <ComingSoon stage="4.5">
        <p>These PDFs are made from the same content as this site, after it has passed the accuracy review:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>A question workbook for each category: answer bubbles to circle and space for notes, with the answer key and explanations at the end.</li>
          <li>3 full mock exams (150 questions each, in real exam proportions).</li>
          <li>Study notes for each category.</li>
        </ul>
        <p className="text-sm">
          Categories: {CATEGORIES.map((c) => c.short).join(' · ')}
        </p>
      </ComingSoon>
    </div>
  );
}
