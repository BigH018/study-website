// Central configuration. Exam facts: docs/content-outline.md. Algorithms: CLAUDE.md §6.
import type { Box, CategoryId, ISODate, MockTimerMode, Settings } from './types';

/** Default exam date. A date chosen in Settings overrides it — always use effectiveExamDate(). */
/** Site name shown in the app (Harry, 2026-12-05). The exam itself is still the CST. */
export const SITE_NAME = 'BigH Study Tool';

export const EXAM_DATE: ISODate = '2026-12-23';
export const STUDY_START_DATE: ISODate = '2026-12-05';

export const EXAM_TOTAL_QUESTIONS = 175;
export const SCORED_QUESTIONS = 150;
export const PASS_MARK = 98; // of 150 scored (NBSTSA, effective 1/1/2024)
export const EXAM_MINUTES = 240;

/** Mock exam timer options (150 Qs). Real pace = 240 min × 150/175 ≈ 206. null = untimed. */
export const MOCK_TIMER_MINUTES: Record<MockTimerMode, number | null> = {
  real: 206,
  full: 240,
  untimed: null,
};
export const MOCK_TIMER_LABELS: Record<MockTimerMode, string> = {
  real: 'Real pace (206 min)',
  full: 'Full 4 hours (240 min)',
  untimed: 'Untimed',
};
export const DEFAULT_MOCK_TIMER: MockTimerMode = 'real';

/** Leitner: days until next review after landing in a box. Box 5 = mastered (not scheduled). */
export const LEITNER_INTERVALS: Record<Exclude<Box, 5>, number> = { 1: 0, 2: 1, 3: 3, 4: 6 };

/** Daily Plan constants (CLAUDE.md §6.11). */
export const PLAN = {
  FINAL_REVIEW_DAYS: 2,
  MOCK_DAYS_BEFORE_EXAM: [13, 7, 3], // = days 6, 12, 16 of an 18-day plan
  DUE_CAP: 80,
  MOCK_DAY_DUE_CAP: 40,
  WEAK_CATEGORIES: 2,
  WEAK_PER_CAT: 10,
  NEW_MIN: 20,
  NEW_CAP_DEFAULT: 60,
} as const;

export interface CategoryConfig {
  id: CategoryId;
  num: number;
  eco: string; // ECO sub-area code
  name: string;
  short: string; // compact label for chips / small screens
  examItems: number; // scored items on the real exam
  bankTarget: number; // target question-bank size
  colorName: string;
  color: string; // hex accent
  prefix: string; // ID prefix
}

export const CATEGORIES: CategoryConfig[] = [
  { id: 'preop', num: 1, eco: 'I.A', name: 'Preoperative Care', short: 'Preop', examItems: 19, bankTarget: 400, colorName: 'yellow', color: '#EAB308', prefix: 'PRE' },
  { id: 'intraop', num: 2, eco: 'I.B', name: 'Intraoperative Procedures', short: 'Intraop', examItems: 68, bankTarget: 1100, colorName: 'red', color: '#DC2626', prefix: 'INT' },
  { id: 'postop', num: 3, eco: 'I.C', name: 'Postoperative Procedures', short: 'Postop', examItems: 10, bankTarget: 240, colorName: 'orange', color: '#EA580C', prefix: 'POS' },
  { id: 'admin', num: 4, eco: 'II.A', name: 'Administrative & Personnel', short: 'Admin', examItems: 7, bankTarget: 200, colorName: 'grey', color: '#6B7280', prefix: 'ADM' },
  { id: 'equipment', num: 5, eco: 'II.B', name: 'Equipment, Sterilization & Maintenance', short: 'Sterilization', examItems: 16, bankTarget: 360, colorName: 'green', color: '#16A34A', prefix: 'EQP' },
  { id: 'anatomy', num: 6, eco: 'III.A', name: 'Anatomy & Physiology', short: 'A&P', examItems: 18, bankTarget: 400, colorName: 'blue', color: '#2563EB', prefix: 'ANA' },
  { id: 'micro', num: 7, eco: 'III.B', name: 'Microbiology', short: 'Micro', examItems: 6, bankTarget: 160, colorName: 'pink', color: '#DB2777', prefix: 'MIC' },
  { id: 'pharm', num: 8, eco: 'III.C', name: 'Surgical Pharmacology', short: 'Pharm', examItems: 6, bankTarget: 160, colorName: 'purple', color: '#9333EA', prefix: 'PHA' },
];

export const CATEGORY_IDS: CategoryId[] = CATEGORIES.map((c) => c.id);

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  CategoryConfig
>;

export function isCategoryId(v: unknown): v is CategoryId {
  return typeof v === 'string' && v in CATEGORY_BY_ID;
}

/** The exam date in effect: the Settings override if set, else the config default. */
export function effectiveExamDate(settings?: Settings): ISODate {
  return settings?.examDate || EXAM_DATE;
}

export function effectiveMockTimer(settings?: Settings): MockTimerMode {
  return settings?.mockTimer ?? DEFAULT_MOCK_TIMER;
}
