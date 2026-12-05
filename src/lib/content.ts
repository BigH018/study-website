// Lazy content loading. Each category file becomes its own chunk (dynamic import),
// so only the content a page needs is downloaded. Results are cached in memory.
// REVIEW GATE (CLAUDE.md §6.15): production builds only expose items with `reviewed`; dev shows all.
import { CATEGORY_IDS } from '../config';
import type {
  CaseWalkthrough,
  CategoryId,
  ClozeItem,
  Flashcard,
  MatchSet,
  Question,
} from '../types';

type Loader<T> = () => Promise<T>;

/** True in `npm run dev` (or a build with VITE_SHOW_UNREVIEWED=1): unreviewed content is visible and badged. */
export const SHOW_UNREVIEWED = import.meta.env.DEV || import.meta.env.VITE_SHOW_UNREVIEWED === '1';

/** Should this item carry the dev-only "Unreviewed" badge? */
export function isUnreviewed(item: { reviewed?: string } | undefined): boolean {
  return SHOW_UNREVIEWED && !!item && !item.reviewed;
}

function gate<T extends { reviewed?: string }>(items: T[]): T[] {
  return SHOW_UNREVIEWED ? items : items.filter((i) => !!i.reviewed);
}

const NOTES_REVIEWED = /^\s*<!--\s*reviewed:\s*\d{4}-\d{2}-\d{2}\s*-->/;
export function notesReviewed(md: string): boolean {
  return NOTES_REVIEWED.test(md);
}

const questionFiles = import.meta.glob<Question[]>('../data/questions/*.json', { import: 'default' });
const flashcardFiles = import.meta.glob<Flashcard[]>('../data/flashcards/*.json', { import: 'default' });
const clozeFiles = import.meta.glob<ClozeItem[]>('../data/cloze/*.json', { import: 'default' });
const matchFiles = import.meta.glob<MatchSet[]>('../data/match/*.json', { import: 'default' });
const caseFiles = import.meta.glob<CaseWalkthrough>('../data/cases/*.json', { import: 'default' });
const noteFiles = import.meta.glob<string>('../notes/*.md', { query: '?raw', import: 'default' });

const cache = new Map<string, Promise<unknown>>();

function cached<T>(key: string, load: Loader<T>): Promise<T> {
  let p = cache.get(key) as Promise<T> | undefined;
  if (!p) {
    p = load().catch((err) => {
      cache.delete(key); // allow retry after a network failure
      throw err;
    });
    cache.set(key, p);
  }
  return p;
}

function byCategory<T extends { reviewed?: string }>(
  files: Record<string, Loader<T[]>>,
  dir: string,
  cat: CategoryId,
): Promise<T[]> {
  const loader = files[`../data/${dir}/${cat}.json`];
  if (!loader) return Promise.resolve([]); // no content yet for this category
  return cached(`${dir}/${cat}`, async () => gate(await loader()));
}

async function all<T>(load: (cat: CategoryId) => Promise<T[]>): Promise<T[]> {
  const parts = await Promise.all(CATEGORY_IDS.map(load));
  return parts.flat();
}

export const loadQuestions = (cat: CategoryId) => byCategory(questionFiles, 'questions', cat);
export const loadFlashcards = (cat: CategoryId) => byCategory(flashcardFiles, 'flashcards', cat);
export const loadCloze = (cat: CategoryId) => byCategory(clozeFiles, 'cloze', cat);
export const loadMatchSets = (cat: CategoryId) => byCategory(matchFiles, 'match', cat);

export const loadAllQuestions = () => all(loadQuestions);
export const loadAllFlashcards = () => all(loadFlashcards);
export const loadAllCloze = () => all(loadCloze);
export const loadAllMatchSets = () => all(loadMatchSets);

export function loadCases(): Promise<CaseWalkthrough[]> {
  return cached('cases', async () => {
    const list = await Promise.all(Object.values(caseFiles).map((load) => load()));
    return gate(list).sort((a, b) => a.id.localeCompare(b.id));
  });
}

export async function loadCase(id: string): Promise<CaseWalkthrough | undefined> {
  return (await loadCases()).find((c) => c.id === id);
}

/** Notes markdown, or null if missing — or unreviewed on the live site. */
export function loadNotes(cat: CategoryId): Promise<string | null> {
  const loader = noteFiles[`../notes/${cat}.md`];
  if (!loader) return Promise.resolve(null);
  return cached(`notes/${cat}`, async () => {
    const md = await loader();
    if (!SHOW_UNREVIEWED && !notesReviewed(md)) return null;
    // The review marker is an HTML comment; react-markdown would print it as text, so strip it.
    return md.replace(NOTES_REVIEWED, '').replace(/^\s+/, '');
  });
}

export function hasNotes(cat: CategoryId): boolean {
  return `../notes/${cat}.md` in noteFiles;
}
