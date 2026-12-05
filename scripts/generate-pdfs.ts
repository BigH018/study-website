// GoodNotes PDF workbooks (CLAUDE.md §6.14). Reads the same JSON/markdown as the website (one source of truth) and
// writes public/pdfs/*.pdf + public/pdfs/manifest.json. Only REVIEWED content is included (same rule as production).
//   npm run pdfs
import { createWriteStream, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import PDFDocument from 'pdfkit';
import * as fontkit from 'fontkit';
import { CATEGORIES, type CategoryConfig } from '../src/config.ts';
import { ECO, ecoLabel } from '../src/eco.ts';
import type { Question } from '../src/types.ts';

const ROOT = join(import.meta.dirname, '..');
const OUT = join(ROOT, 'public', 'pdfs');
const FONTS = join(ROOT, 'scripts', 'fonts');
const F = { regular: join(FONTS, 'NotoSans-Regular.ttf'), bold: join(FONTS, 'NotoSans-Bold.ttf'), italic: join(FONTS, 'NotoSans-Italic.ttf'), math: join(FONTS, 'NotoSansMath-Regular.ttf') };
type FontKey = keyof typeof F;
const mainFont = fontkit.openSync(F.regular) as unknown as { hasGlyphForCodePoint(cp: number): boolean };

// US Letter portrait (612 × 792 pt); wide margins for handwriting.
const PAGE = { w: 612, h: 792 };
const M = { left: 60, right: 60, top: 70, bottom: 60 };
const WIDTH = PAGE.w - M.left - M.right;
const INK = '#1f2937', MUTED = '#6b7280', RULE = '#d1d5db';

export interface ManifestEntry { title: string; file: string; kind: 'questions' | 'notes' | 'mock'; category: string | null; pages: number; bytes: number; generatedAt: string }

// ---------- text helpers (font fallback for → ≈ ≥, which Noto Sans lacks) ----------
type Doc = PDFKit.PDFDocument;
function runs(text: string): { str: string; math: boolean }[] {
  const out: { str: string; math: boolean }[] = [];
  for (const ch of text) {
    const math = (ch.codePointAt(0) ?? 0) > 126 && !mainFont.hasGlyphForCodePoint(ch.codePointAt(0)!);
    const last = out.at(-1);
    if (last && last.math === math) last.str += ch; else out.push({ str: ch, math });
  }
  return out.length ? out : [{ str: '', math: false }];
}
/** Write text in `font`, switching to the math font for glyphs the main font lacks. */
function write(doc: Doc, text: string, font: FontKey, size: number, opts: PDFKit.Mixins.TextOptions & { x?: number; y?: number } = {}) {
  const parts = runs(text);
  const { x, y, ...o } = opts;
  parts.forEach((p, i) => {
    doc.font(p.math ? 'math' : font).fontSize(size);
    const more = i < parts.length - 1;
    const first = i === 0;
    const options = first ? { ...o, continued: more || o.continued } : { continued: more || o.continued };
    if (first && x !== undefined) doc.text(p.str, x, y, options); else doc.text(p.str, options);
  });
}
function height(doc: Doc, text: string, font: FontKey, size: number, width: number) {
  doc.font(font).fontSize(size);
  return doc.heightOfString(text, { width });
}
function ensureSpace(doc: Doc, needed: number) {
  if (doc.y + needed > PAGE.h - M.bottom) doc.addPage();
}

function newDoc(title: string): Doc {
  const doc = new PDFDocument({ size: 'LETTER', margins: M, bufferPages: true, info: { Title: title, Author: 'CST Study', Subject: 'CST exam study workbook' }, pdfVersion: '1.7' });
  for (const [k, path] of Object.entries(F)) doc.registerFont(k, path);
  doc.font('regular').fillColor(INK);
  return doc;
}

/** Header band + running title + page numbers on every page (after the content is laid out). */
function decorate(doc: Doc, headerTitle: string, color: string) {
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const keep = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc.rect(0, 0, PAGE.w, 10).fill(color);
    doc.fillColor(MUTED);
    write(doc, headerTitle, 'regular', 8.5, { x: M.left, y: 24, width: WIDTH, lineBreak: false });
    doc.fillColor(MUTED);
    write(doc, `Page ${i + 1} of ${range.count}`, 'regular', 8.5, { x: M.left, y: PAGE.h - 38, width: WIDTH, align: 'center', lineBreak: false });
    doc.fillColor(INK);
    doc.page.margins.bottom = keep;
  }
}

function finish(doc: Doc, file: string): Promise<number> {
  const pages = doc.bufferedPageRange().count;
  return new Promise((resolve, reject) => {
    const stream = createWriteStream(join(OUT, file));
    stream.on('finish', () => resolve(pages));
    stream.on('error', reject);
    doc.pipe(stream);
    doc.end();
  });
}

function coverPage(doc: Doc, cat: CategoryConfig | null, title: string, subtitle: string, lines: string[]) {
  const color = cat?.color ?? '#0f766e';
  doc.rect(M.left, 150, 8, 120).fill(color);
  doc.fillColor(INK);
  write(doc, title, 'bold', 26, { x: M.left + 24, y: 150, width: WIDTH - 24 });
  doc.moveDown(0.3);
  doc.fillColor(MUTED);
  write(doc, subtitle, 'regular', 13, { x: M.left + 24, width: WIDTH - 24 });
  doc.fillColor(INK);
  doc.y = 320;
  for (const l of lines) { write(doc, l, 'regular', 11.5, { x: M.left, width: WIDTH, lineGap: 3 }); doc.moveDown(0.5); }
}

// ---------- question workbooks ----------
const LETTERS = ['A', 'B', 'C', 'D'];

function readJson<T>(path: string): T { return JSON.parse(readFileSync(path, 'utf8')) as T; }
function reviewedQuestions(cat: CategoryConfig): Question[] {
  const path = join(ROOT, 'src', 'data', 'questions', `${cat.id}.json`);
  if (!existsSync(path)) return [];
  return readJson<(Question & { reviewed?: string })[]>(path).filter((q) => !!q.reviewed);
}

function questionBlock(doc: Doc, n: number, q: Question, showCategory: string | null) {
  const stemH = height(doc, q.stem, 'regular', 11.5, WIDTH - 34);
  const optH = q.options.reduce((h, o) => h + Math.max(20, height(doc, o, 'regular', 11, WIDTH - 64) + 6), 0);
  ensureSpace(doc, stemH + optH + 70);
  const top = doc.y;
  doc.fillColor(INK);
  write(doc, `${n}.`, 'bold', 11.5, { x: M.left, y: top, width: 30, destination: `q-${n}`, goTo: `a-${n}` });
  write(doc, q.stem, 'regular', 11.5, { x: M.left + 34, y: top, width: WIDTH - 34, lineGap: 2 });
  if (showCategory) { doc.fillColor(MUTED); write(doc, showCategory, 'italic', 8.5, { x: M.left + 34, width: WIDTH - 34 }); doc.fillColor(INK); }
  doc.moveDown(0.5);
  q.options.forEach((o, i) => {
    const y = doc.y;
    // Empty bubble with the letter inside, to circle with the Pencil.
    doc.lineWidth(0.9).strokeColor(INK).circle(M.left + 44, y + 7, 8).stroke();
    write(doc, LETTERS[i], 'bold', 9, { x: M.left + 40.6, y: y + 2.2, width: 10, lineBreak: false });
    write(doc, o, 'regular', 11, { x: M.left + 64, y, width: WIDTH - 64, lineGap: 1.5 });
    doc.y = Math.max(doc.y, y + 16) + 5;
  });
  doc.moveDown(1.6); // writing space
  doc.strokeColor(RULE).lineWidth(0.5).moveTo(M.left, doc.y).lineTo(PAGE.w - M.right, doc.y).stroke();
  doc.moveDown(0.9);
}

function answerBlock(doc: Doc, n: number, q: Question) {
  const rat = q.optionRationales.map((r, i) => `${LETTERS[i]}  ${r}`);
  const need = height(doc, q.explanation, 'regular', 10.5, WIDTH) + rat.reduce((h, r) => h + height(doc, r, 'regular', 9.5, WIDTH - 16) + 3, 0) + 50;
  ensureSpace(doc, Math.min(need, 260));
  const top = doc.y;
  doc.fillColor(INK);
  write(doc, `${n}.  Answer ${LETTERS[q.answer]}`, 'bold', 11.5, { x: M.left, y: top, width: WIDTH, destination: `a-${n}`, goTo: `q-${n}` });
  doc.fillColor(MUTED); write(doc, '↑ back to question', 'regular', 8, { x: M.left, width: WIDTH, goTo: `q-${n}` }); doc.fillColor(INK);
  doc.moveDown(0.2);
  write(doc, q.explanation, 'regular', 10.5, { x: M.left, width: WIDTH, lineGap: 1.5 });
  doc.moveDown(0.3);
  rat.forEach((r, i) => {
    doc.fillColor(i === q.answer ? INK : '#374151');
    write(doc, r, i === q.answer ? 'bold' : 'regular', 9.5, { x: M.left + 16, width: WIDTH - 16, lineGap: 1 });
    doc.moveDown(0.15);
  });
  doc.fillColor(MUTED); write(doc, q.reference, 'italic', 8.5, { x: M.left + 16, width: WIDTH - 16 }); doc.fillColor(INK);
  doc.moveDown(0.5);
  doc.strokeColor(RULE).lineWidth(0.5).moveTo(M.left, doc.y).lineTo(PAGE.w - M.right, doc.y).stroke();
  doc.moveDown(0.6);
}

async function questionWorkbook(cat: CategoryConfig, qs: Question[], date: string): Promise<ManifestEntry> {
  const order = new Map(ECO[cat.id].map((t, i) => [t.code, i]));
  const sorted = [...qs].sort((a, b) => (order.get(a.subtopic) ?? 99) - (order.get(b.subtopic) ?? 99) || a.id.localeCompare(b.id));
  const file = `cst-${cat.id}-questions.pdf`;
  const title = `${cat.name}: question workbook`;
  const doc = newDoc(title);
  coverPage(doc, cat, cat.name, `Question workbook · ${sorted.length} questions · ECO ${cat.eco} · about ${cat.examItems} of 150 exam questions`, [
    'How to use it: circle one bubble (A–D) for each question, then check yourself against the answer key at the back, which explains every option.',
    'Tap a question number to jump to its answer; tap the answer heading (or "back to question") to jump back. The bookmarks panel lists every ECO task.',
    'The questions are the same ones as on the study website, in the same option order. Your answers here aren’t tracked by the website.',
    `Generated ${date}. Original questions written for CST exam practice; not affiliated with the NBSTSA.`,
  ]);
  const qOutline = doc.outline.addItem('Questions');
  doc.addPage();
  let current = '';
  sorted.forEach((q, i) => {
    if (q.subtopic !== current) {
      current = q.subtopic;
      ensureSpace(doc, 120);
      qOutline.addItem(`${q.subtopic} ${ecoLabel(q.subtopic)}`);
      doc.fillColor(cat.color === '#EAB308' ? '#854d0e' : cat.color);
      write(doc, `${q.subtopic}  ${ecoLabel(q.subtopic)}`, 'bold', 13, { x: M.left, width: WIDTH });
      doc.fillColor(INK).moveDown(0.6);
    }
    questionBlock(doc, i + 1, q, null);
  });
  doc.addPage();
  doc.outline.addItem('Answer key');
  write(doc, 'Answer key', 'bold', 18, { x: M.left, width: WIDTH });
  doc.moveDown(0.8);
  sorted.forEach((q, i) => answerBlock(doc, i + 1, q));
  decorate(doc, `CST Study · ${cat.name} · Question workbook`, cat.color);
  const pages = await finish(doc, file);
  return { title, file, kind: 'questions', category: cat.id, pages, bytes: statSync(join(OUT, file)).size, generatedAt: date };
}

// ---------- main ----------
async function main() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const date = new Date().toISOString().slice(0, 10);
  const manifest: ManifestEntry[] = [];
  for (const cat of CATEGORIES) {
    const qs = reviewedQuestions(cat);
    if (!qs.length) { console.log(`- ${cat.id}: no reviewed questions yet, no workbook`); continue; }
    const e = await questionWorkbook(cat, qs, date);
    manifest.push(e);
    console.log(`✓ ${e.file}: ${qs.length} questions, ${e.pages} pages, ${(e.bytes / 1024).toFixed(0)} KB`);
  }
  writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`manifest.json: ${manifest.length} PDFs → ${OUT}`);
}
await main();
