// Lazy content loading. Each category file becomes its own chunk (dynamic import),
// so only the content a page needs is downloaded. Results are cached in memory.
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

function byCategory<T>(
  files: Record<string, Loader<T[]>>,
  dir: string,
  cat: CategoryId,
): Promise<T[]> {
  const loader = files[`../data/${dir}/${cat}.json`];
  if (!loader) return Promise.resolve([]); // no content yet for this category
  return cached(`${dir}/${cat}`, loader);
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
    return list.sort((a, b) => a.id.localeCompare(b.id));
  });
}

export async function loadCase(id: string): Promise<CaseWalkthrough | undefined> {
  return (await loadCases()).find((c) => c.id === id);
}

export function loadNotes(cat: CategoryId): Promise<string | null> {
  const loader = noteFiles[`../notes/${cat}.md`];
  if (!loader) return Promise.resolve(null);
  return cached(`notes/${cat}`, loader);
}

export function hasNotes(cat: CategoryId): boolean {
  return `../notes/${cat}.md` in noteFiles;
}
