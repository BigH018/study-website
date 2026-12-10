// GoodNotes PDF workbooks (CLAUDE.md §6.14). Reads the same JSON/markdown as the website (one source of truth) and
// writes public/pdfs/*.pdf + public/pdfs/manifest.json. Only REVIEWED content is included (same rule as production).
//   npm run pdfs
import { createWriteStream, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import PDFDocument from 'pdfkit';
import * as fontkit from 'fontkit';
import { CATEGORIES, CATEGORY_BY_ID, type CategoryConfig } from '../src/config.ts';
import { blueprintCounts, interleave } from '../src/lib/blueprint.ts';
import { seededRng, shuffle } from '../src/lib/shuffle.ts';
import { ECO, ecoLabel } from '../src/eco.ts';
import type { Question } from '../src/types.ts';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import SVGtoPDF from 'svg-to-pdfkit';

const ROOT = join(import.meta.dirname, '..');
// Test switches (never used in CI): --include-unreviewed uses all content; --mock-size N builds smaller mocks.
const ARGS = process.argv.slice(2);
const INCLUDE_UNREVIEWED = ARGS.includes('--include-unreviewed');
const MOCK_SIZE = Number(ARGS[ARGS.indexOf('--mock-size') + 1]) || 150;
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
  const doc = new PDFDocument({ size: 'LETTER', margins: M, bufferPages: true, info: { Title: title, Author: 'BigH Study Tool', Subject: 'CST exam study workbook' }, pdfVersion: '1.7' });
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
  return readJson<(Question & { reviewed?: string })[]>(path).filter((q) => INCLUDE_UNREVIEWED || !!q.reviewed);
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

function answerBlock(doc: Doc, n: number, q: Question, label?: string) {
  const rat = q.optionRationales.map((r, i) => `${LETTERS[i]}  ${r}`);
  const need = height(doc, q.explanation, 'regular', 10.5, WIDTH) + rat.reduce((h, r) => h + height(doc, r, 'regular', 9.5, WIDTH - 16) + 3, 0) + 50;
  ensureSpace(doc, Math.min(need, 260));
  const top = doc.y;
  doc.fillColor(INK);
  write(doc, `${n}.  Answer ${LETTERS[q.answer]}${label ? `   ·   ${label}` : ''}`, 'bold', 11.5, { x: M.left, y: top, width: WIDTH, destination: `a-${n}`, goTo: `q-${n}` });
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
  decorate(doc, `BigH Study Tool · ${cat.name} · Question workbook`, cat.color);
  const pages = await finish(doc, file);
  return { title, file, kind: 'questions', category: cat.id, pages, bytes: statSync(join(OUT, file)).size, generatedAt: date };
}

// ---------- notes PDFs (markdown → PDF; CLAUDE.md §11 note 5 subset) ----------
interface MdNode { type: string; value?: string; depth?: number; url?: string; alt?: string; ordered?: boolean; start?: number | null; children?: MdNode[]; align?: (string | null)[] }
interface Seg { text: string; font: FontKey }

function inlineSegs(nodes: MdNode[] = [], font: FontKey = 'regular'): Seg[] {
  return nodes.flatMap((n): Seg[] => {
    if (n.type === 'text' || n.type === 'inlineCode') return [{ text: n.value ?? '', font }];
    if (n.type === 'strong') return inlineSegs(n.children, 'bold');
    if (n.type === 'emphasis') return inlineSegs(n.children, font === 'bold' ? 'bold' : 'italic');
    if (n.type === 'delete') return inlineSegs(n.children, font);
    if (n.type === 'break') return [{ text: '\n', font }];
    if (n.type === 'link') return n.url?.startsWith('#/') ? [] : inlineSegs(n.children, font); // in-app links are dropped
    return [];
  });
}
const plain = (segs: Seg[]) => segs.map((s) => s.text).join('');
/** Mixed-font text that wraps as one paragraph (bold/italic runs + math fallback glyphs). */
function writeRich(doc: Doc, segs: Seg[], size: number, x: number, width: number, y?: number, extra: PDFKit.Mixins.TextOptions = {}) {
  const pieces = segs.flatMap((s) => runs(s.text).map((r) => ({ str: r.str, font: (r.math ? 'math' : s.font) as string })));
  if (!pieces.length) return;
  pieces.forEach((p, i) => {
    doc.font(p.font).fontSize(size);
    const more = i < pieces.length - 1;
    if (i === 0) doc.text(p.str, x, y ?? doc.y, { width, lineGap: 1.5, ...extra, continued: more });
    else doc.text(p.str, { continued: more });
  });
}

function drawTable(doc: Doc, node: MdNode, color: string) {
  const rows = (node.children ?? []).map((r) => (r.children ?? []).map((c) => inlineSegs(c.children)));
  if (!rows.length) return;
  const cols = rows[0].length, size = 9.2, pad = 4;
  doc.fontSize(size);
  const natural = Array.from({ length: cols }, (_, c) => Math.max(...rows.map((r, ri) => { doc.font(ri === 0 ? 'bold' : 'regular'); return doc.widthOfString(plain(r[c] ?? [])) + pad * 2; })));
  const capped = natural.map((w) => Math.min(Math.max(w, 48), WIDTH * 0.62));
  const total = capped.reduce((a, b) => a + b, 0);
  const widths = capped.map((w) => (w / total) * WIDTH);
  const rowHeight = (r: Seg[][], header: boolean) => Math.max(...r.map((cell, c) => { doc.font(header || cell.some((sg) => sg.font === 'bold') ? 'bold' : 'regular').fontSize(size); return doc.heightOfString(plain(cell) || ' ', { width: widths[c] - pad * 2, lineGap: 1.5 }); })) + pad * 2;
  const drawRow = (r: Seg[][], header: boolean) => {
    const h = rowHeight(r, header);
    if (doc.y + h > PAGE.h - M.bottom) { doc.addPage(); if (!header) drawRow(rows[0], true); }
    const y = doc.y;
    if (header) doc.rect(M.left, y, WIDTH, h).fill('#f3f4f6');
    let x = M.left;
    r.forEach((cell, c) => {
      doc.fillColor(INK);
      writeRich(doc, header ? cell.map((s) => ({ ...s, font: 'bold' as FontKey })) : cell, size, x + pad, widths[c] - pad * 2, y + pad);
      x += widths[c];
    });
    doc.strokeColor(header ? color : RULE).lineWidth(header ? 1 : 0.5).moveTo(M.left, y + h).lineTo(PAGE.w - M.right, y + h).stroke();
    doc.x = M.left; doc.y = y + h;
  };
  rows.forEach((r, i) => drawRow(r, i === 0));
  doc.moveDown(0.8);
}

function renderBlocks(doc: Doc, nodes: MdNode[], color: string, indent = 0) {
  for (const n of nodes) {
    const x = M.left + indent, w = WIDTH - indent;
    if (n.type === 'heading') {
      const text = plain(inlineSegs(n.children));
      if (n.depth === 1) continue; // title is on the cover
      if (n.depth === 2) {
        if (doc.y > M.top + 40) ensureSpace(doc, 140);
        doc.outline.addItem(text);
        doc.moveDown(0.6);
        doc.fillColor(color === '#EAB308' ? '#854d0e' : color);
        writeRich(doc, [{ text, font: 'bold' }], 16, M.left, WIDTH);
        doc.fillColor(INK).moveDown(0.5);
      } else {
        ensureSpace(doc, 70);
        doc.moveDown(0.4);
        writeRich(doc, [{ text, font: 'bold' }], 12.5, M.left, WIDTH);
        doc.moveDown(0.3);
      }
    } else if (n.type === 'paragraph' && n.children?.some((c) => c.type === 'image')) {
      for (const img of n.children.filter((c) => c.type === 'image')) drawSvg(doc, img.url ?? '');
    } else if (n.type === 'paragraph') {
      const segs = inlineSegs(n.children);
      if (!plain(segs).replace(/[\s·|]/g, '')) continue; // e.g. a line of quiz-me links only
      ensureSpace(doc, 30);
      doc.fillColor(INK);
      writeRich(doc, segs, 10.8, x, w);
      doc.moveDown(0.45);
    } else if (n.type === 'list') {
      (n.children ?? []).forEach((item, i) => {
        const bullet = n.ordered ? `${(n.start ?? 1) + i}.` : '•';
        ensureSpace(doc, 24);
        const y = doc.y;
        doc.fillColor(INK);
        writeRich(doc, [{ text: bullet, font: 'regular' }], 10.8, x + 2, 16, y);
        doc.y = y;
        const [first, ...rest] = item.children ?? [];
        if (first?.type === 'paragraph') { writeRich(doc, inlineSegs(first.children), 10.8, x + 18, w - 18, y); doc.moveDown(0.25); renderBlocks(doc, rest, color, indent + 18); }
        else renderBlocks(doc, item.children ?? [], color, indent + 18);
      });
      doc.moveDown(0.3);
    } else if (n.type === 'table') {
      drawTable(doc, n, color);
    } else if (n.type === 'blockquote') {
      const y0 = doc.y;
      doc.fillColor('#374151');
      renderBlocks(doc, n.children ?? [], color, indent + 14);
      doc.rect(x + 2, y0, 3, Math.max(doc.y - y0 - 6, 10)).fill(color);
      doc.fillColor(INK);
    } else if (n.type === 'thematicBreak') {
      doc.strokeColor(RULE).lineWidth(0.5).moveTo(M.left, doc.y).lineTo(PAGE.w - M.right, doc.y).stroke();
      doc.moveDown(0.6);
    }
    // html (the review marker comment) and anything else are skipped
  }
}

// ---------- notes diagrams (public/svg/*.svg, drawn as vectors at the text width) ----------
const SVG_MATH_FAMILY = 'cst-math-fallback';
const escapeXml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Noto Sans runs ~7% wider than the browser system fonts the diagrams are laid out in, so text is scaled to still fit its box.
const SVG_FONT_SCALE = 0.93;
// Diagrams use more of the page than body text (narrower side margins) so their small text stays legible.
const SVG_MARGIN = 30;
/** Prepares an SVG for svg-to-pdfkit: drops <title>/<desc>, scales font sizes for Noto Sans, and wraps glyphs
 *  Noto Sans lacks (→ ≥ ≠) in a math-font tspan. */
function svgForPdf(svg: string): string {
  return svg.replace(/font-size="([\d.]+)"/g, (_m, n: string) => `font-size="${(Number(n) * SVG_FONT_SCALE).toFixed(2)}"`)
    .replace(/<title[\s\S]*?<\/title>|<desc[\s\S]*?<\/desc>/g, '').replace(/>([^<]+)</g, (_m, text: string) => {
    const decoded = text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const parts = runs(decoded);
    if (!parts.some((r) => r.math)) return `>${text}<`;
    return '>' + parts.map((r) => (r.math ? `<tspan font-family="${SVG_MATH_FAMILY}">${escapeXml(r.str)}</tspan>` : escapeXml(r.str))).join('') + '<';
  });
}
function drawSvg(doc: Doc, url: string) {
  if (!/^svg\/[\w-]+\.svg$/.test(url)) throw new Error(`notes image "${url}": only svg/<name>.svg diagrams from public/svg/ are supported`);
  const svg = readFileSync(join(ROOT, 'public', url), 'utf8');
  const vb = /viewBox="\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/.exec(svg);
  if (!vb) throw new Error(`${url}: missing viewBox`);
  const w = PAGE.w - 2 * SVG_MARGIN, h = (w * Number(vb[2])) / Number(vb[1]);
  ensureSpace(doc, h + 12);
  doc.moveDown(0.3);
  const y = doc.y;
  SVGtoPDF(doc, svgForPdf(svg), SVG_MARGIN, y, {
    width: w, height: h, assumePt: false,
    fontCallback: (family: string, bold: boolean, italic: boolean) =>
      family.includes(SVG_MATH_FAMILY) ? 'math' : bold ? 'bold' : italic ? 'italic' : 'regular',
  });
  doc.x = M.left; doc.y = y + h + 12;
  doc.fillColor(INK);
}

async function notesPdf(cat: CategoryConfig, md: string, date: string): Promise<ManifestEntry> {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(md) as unknown as MdNode;
  const sections = (tree.children ?? []).filter((n) => n.type === 'heading' && n.depth === 2).length;
  const file = `cst-${cat.id}-notes.pdf`;
  const title = `${cat.name}: study notes`;
  const doc = newDoc(title);
  coverPage(doc, cat, cat.name, `Study notes · ${sections} sections · ECO ${cat.eco} · about ${cat.examItems} of 150 exam questions`, [
    'High-yield notes for this category: rules, comparison tables and key sequences. Use the bookmarks panel to jump to a section.',
    'There is plenty of margin to annotate. The same notes are on the study website, where each section links to practice questions.',
    `Generated ${date}. Original notes written for CST exam practice; not affiliated with the NBSTSA.`,
  ]);
  doc.addPage();
  renderBlocks(doc, tree.children ?? [], cat.color);
  decorate(doc, `BigH Study Tool · ${cat.name} · Study notes`, cat.color);
  const pages = await finish(doc, file);
  return { title, file, kind: 'notes', category: cat.id, pages, bytes: statSync(join(OUT, file)).size, generatedAt: date };
}
const REVIEWED_NOTES = /^\s*<!--\s*reviewed:\s*\d{4}-\d{2}-\d{2}\s*-->/;

// ---------- mock exam PDFs (disjoint sets in blueprint proportions, fixed seeds) ----------
// As many mocks as the bank can fill with NO question shared between any two (limited by the category with the
// fewest reviewed questions per blueprint slot; intraop at 1,100 / 68 → 16). Mock m is slice m of a fixed
// per-category shuffle and is interleaved with seed m + 1, so existing mocks keep the same questions and order
// when more are added (as long as the reviewed pool is unchanged).
const MOCK_MIN = 3;
/** Returns the mock sets, or a list of shortfalls if some category lacks MOCK_MIN × its blueprint count. */
function mockSets(pool: Record<string, Question[]>, size: number): { sets: Question[][] } | { short: string[] } {
  const counts = blueprintCounts(size);
  const short = CATEGORIES.filter((c) => (pool[c.id]?.length ?? 0) < counts[c.id] * MOCK_MIN).map((c) => `${c.short} ${pool[c.id]?.length ?? 0}/${counts[c.id] * MOCK_MIN}`);
  if (short.length) return { short };
  const n = Math.min(...CATEGORIES.filter((c) => counts[c.id] > 0).map((c) => Math.floor(pool[c.id].length / counts[c.id])));
  const sets: Question[][] = Array.from({ length: n }, () => []);
  for (const c of CATEGORIES) {
    const drawn = shuffle([...pool[c.id]].sort((a, b) => a.id.localeCompare(b.id)), seededRng(97 + c.num));
    sets.forEach((set, m) => set.push(...drawn.slice(m * counts[c.id], (m + 1) * counts[c.id])));
  }
  return { sets: sets.map((s, m) => interleave(s, (q) => q.category, seededRng(m + 1))) };
}

async function mockPdf(n: number, total: number, qs: Question[], date: string): Promise<ManifestEntry> {
  const file = `cst-mock-exam-${n}.pdf`;
  const title = `Mock exam ${n}`;
  const doc = newDoc(title);
  const minutes = Math.round(240 * (qs.length / 175));
  coverPage(doc, null, `Mock exam ${n}`, `${qs.length} questions in real exam proportions · about ${minutes} minutes at real pace`, [
    `Set a timer for about ${minutes} minutes (the real exam gives 4 hours for 175 questions, including 25 unscored). Answer every question before checking the key.`,
    `Pass mark on the real exam: 98 of 150 scored questions${qs.length !== 150 ? ` (about ${Math.ceil((98 / 150) * qs.length)} of ${qs.length} here)` : ''}.`,
    `This is mock ${n} of ${total}; no two mock PDFs share a question. Categories aren’t shown on the questions, as on the real exam; the answer key shows them.`,
    `Generated ${date}. Original questions written for CST exam practice; not affiliated with the NBSTSA.`,
  ]);
  doc.outline.addItem('Questions');
  doc.addPage();
  qs.forEach((q, i) => questionBlock(doc, i + 1, q, null));
  doc.addPage();
  doc.outline.addItem('Answer key');
  write(doc, 'Answer key', 'bold', 18, { x: M.left, width: WIDTH });
  doc.moveDown(0.8);
  qs.forEach((q, i) => answerBlock(doc, i + 1, q, CATEGORY_BY_ID[q.category].name));
  decorate(doc, `BigH Study Tool · Mock exam ${n}`, '#0f766e');
  const pages = await finish(doc, file);
  return { title, file, kind: 'mock', category: null, pages, bytes: statSync(join(OUT, file)).size, generatedAt: date };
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
  for (const cat of CATEGORIES) {
    const path = join(ROOT, 'src', 'notes', `${cat.id}.md`);
    const md = existsSync(path) ? readFileSync(path, 'utf8') : '';
    if (!REVIEWED_NOTES.test(md)) { console.log(`- ${cat.id}: notes not reviewed yet, no notes PDF`); continue; }
    const e = await notesPdf(cat, md, date);
    manifest.push(e);
    console.log(`✓ ${e.file}: ${e.pages} pages, ${(e.bytes / 1024).toFixed(0)} KB`);
  }
  const pool = Object.fromEntries(CATEGORIES.map((c) => [c.id, reviewedQuestions(c)]));
  const mocks = mockSets(pool, MOCK_SIZE);
  if ('short' in mocks) console.log(`- mock exams skipped: each category needs ${MOCK_MIN}× its blueprint count of reviewed questions (have/need: ${mocks.short.join(', ')})`);
  else for (const [i, set] of mocks.sets.entries()) {
    const e = await mockPdf(i + 1, mocks.sets.length, set, date);
    manifest.push(e);
    console.log(`✓ ${e.file}: ${set.length} questions, ${e.pages} pages, ${(e.bytes / 1024).toFixed(0)} KB`);
  }
  writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`manifest.json: ${manifest.length} PDFs → ${OUT}`);
}
await main();
