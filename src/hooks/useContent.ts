// Loads the whole question bank + flashcards (lazily, cached) with id → item maps.
import { loadAllFlashcards, loadAllQuestions } from '../lib/content';
import type { Flashcard, Question } from '../types';
import { useAsync } from './useAsync';

export interface AllContent {
  questions: Question[];
  cards: Flashcard[];
  qMap: Map<string, Question>;
  fMap: Map<string, Flashcard>;
}

async function loadAll(): Promise<AllContent> {
  const [questions, cards] = await Promise.all([loadAllQuestions(), loadAllFlashcards()]);
  return {
    questions,
    cards,
    qMap: new Map(questions.map((q) => [q.id, q])),
    fMap: new Map(cards.map((f) => [f.id, f])),
  };
}

export function useAllContent() {
  return useAsync(loadAll, []);
}
