// All shared TypeScript types. Schemas are documented with examples in CLAUDE.md §5.

export type CategoryId =
  | 'preop'
  | 'intraop'
  | 'postop'
  | 'admin'
  | 'equipment'
  | 'anatomy'
  | 'micro'
  | 'pharm';

export type OptionIndex = 0 | 1 | 2 | 3; // 0 = A ... 3 = D
export type Confidence = 'sure' | 'unsure' | 'guess';
export type ISODate = string; // 'YYYY-MM-DD' in LOCAL time (see lib/dates.ts)
export type ISODateTime = string; // new Date().toISOString()
export type Difficulty = 1 | 2 | 3;

// ---------------------------------------------------------------- content

export interface Question {
  id: string; // '<PREFIX>-Q-0001'
  category: CategoryId;
  subtopic: string; // ECO leaf code, e.g. 'III.B.1.e'
  difficulty: Difficulty;
  stem: string;
  options: [string, string, string, string];
  answer: OptionIndex;
  explanation: string; // short summary: why the key is right
  optionRationales: [string, string, string, string]; // REQUIRED, index-aligned with options
  reference: string; // textbook topic, e.g. 'Fuller – Surgical Technology, wound classification'
  tags?: string[];
  reviewed?: ISODate; // set when the item passes the Stage 4 accuracy review (CLAUDE.md §6.15)
}

export interface Flashcard {
  id: string; // '<PREFIX>-F-0001'
  category: CategoryId;
  subtopic: string;
  kind: 'term' | 'instrument' | 'drug' | 'fact' | 'procedure';
  front: string;
  back: string;
  extra?: string;
  reviewed?: ISODate;
}

export interface ClozeItem {
  id: string; // '<PREFIX>-C-0001'
  category: CategoryId;
  subtopic: string;
  text: string; // exactly one '___'
  answers: string[]; // [canonical, ...accepted alternatives]
  explanation?: string;
  reviewed?: ISODate;
}

interface MatchBase {
  id: string; // '<PREFIX>-M-001'
  category: CategoryId;
  subtopic: string;
  title: string;
  instructions: string;
  image?: string; // path under public/, e.g. 'svg/gram-stain.svg'
  reviewed?: ISODate;
}

export interface MatchPairsSet extends MatchBase {
  kind: 'match';
  pairs: { id: string; left: string; right: string }[];
}

export interface SortSet extends MatchBase {
  kind: 'sort';
  buckets: { id: string; label: string }[];
  items: { id: string; label: string; bucket: string }[];
}

export type MatchSet = MatchPairsSet | SortSet;

export type CasePhase =
  | 'setup'
  | 'counts'
  | 'positioning-prep'
  | 'procedure'
  | 'instrument-passing'
  | 'specimen'
  | 'closing'
  | 'dressing'
  | 'postop';

export type CaseQuestion = Pick<
  Question,
  'stem' | 'options' | 'answer' | 'explanation' | 'optionRationales'
>;

export interface CaseStep {
  id: string;
  phase: CasePhase;
  title: string;
  narrative: string;
  question: CaseQuestion;
  subtopic: string;
}

export interface CaseWalkthrough {
  id: string; // 'CASE-001'
  title: string;
  specialty: string;
  summary: string;
  categories: CategoryId[];
  steps: CaseStep[];
  reviewed?: ISODate;
}

// ---------------------------------------------------------------- progress

export type Box = 1 | 2 | 3 | 4 | 5; // 5 = mastered
export interface SRState {
  box: Box;
  due: ISODate | null; // null when box 5
}

export type AttemptMode = 'practice' | 'review' | 'mock' | 'plan';

export interface Attempt {
  at: ISODateTime;
  chosen: OptionIndex;
  correct: boolean;
  confidence: Confidence | null;
  mode: AttemptMode;
}

export interface QuestionProgress {
  attempts: Attempt[];
  seen: number;
  sr?: SRState;
  flagged?: boolean;
  lastExplain?: 'got' | 'partly' | 'missed';
  updatedAt?: ISODateTime; // sync: last local change (set by lib/sync.ts stampChanges)
}

export type FlashRating = 'again' | 'hard' | 'good' | 'easy';

export interface MockResult {
  id: string;
  startedAt: ISODateTime;
  finishedAt: ISODateTime;
  total: number;
  correct: number;
  passMark: number;
  byCategory: Record<CategoryId, { correct: number; total: number }>;
  answers: { qid: string; chosen: OptionIndex | null; correct: boolean; flagged: boolean }[];
  timeUsedSec: number;
}

export type SessionKey =
  | 'practice'
  | 'review'
  | 'flashcards'
  | 'explain'
  | 'cloze'
  | 'plan'
  | 'mock'
  | `case:${string}`;

/** Per-position answer inside a session. Keyed by position index (String(i)), because an item can be re-queued. */
export interface SessionAnswer {
  chosen?: OptionIndex;
  confidence?: Confidence;
  correct?: boolean;
  rating?: FlashRating;
  flagged?: boolean;
  text?: string;
  explain?: 'got' | 'partly' | 'missed';
}

export interface ActiveSession {
  key: SessionKey;
  /** Item refs. Mixed sessions prefix the type: 'q:<id>' (question) or 'f:<id>' (flashcard); others store plain ids. */
  itemIds: string[];
  index: number;
  startedAt: ISODateTime;
  answers: Record<string, SessionAnswer>;
  config?: Record<string, unknown>;
  /** Mock timer. Timed: endsAt (epoch ms) while running; remainingMs while paused. Untimed: totalMs null. */
  mock?: { totalMs: number | null; endsAt: number | null; remainingMs: number; paused: boolean };
}

export type ReportItemType = 'question' | 'flashcard' | 'cloze' | 'match' | 'case';

export interface Report {
  itemId: string;
  itemType: ReportItemType;
  note: string;
  at: ISODateTime;
  resolved?: boolean;
  updatedAt?: ISODateTime; // sync stamp
}

export type MockTimerMode = 'real' | 'full' | 'untimed';

export interface Settings {
  examDate?: ISODate; // overrides config EXAM_DATE when set
  dailyNewCap?: number;
  mockTimer?: MockTimerMode;
}

/** Every per-item record carries an optional sync stamp: when it last changed on any device (lib/sync.ts). */
export interface Stamped {
  updatedAt?: ISODateTime;
}

/** Sync bookkeeping (CLAUDE.md §6.17). Absent until something sets it; local-only users never need it. */
export interface SyncMeta {
  resetAt?: ISODateTime; // last Reset/Import: older data from other devices is dropped on merge
  settingsAt?: ISODateTime; // last settings change (newest settings win)
}

export interface Progress {
  version: number;
  questions: Record<string, QuestionProgress>;
  flashcards: Record<string, SRState & { lastRating?: FlashRating } & Stamped>;
  cloze: Record<string, { attempts: number; correct: number; lastAt: ISODateTime } & Stamped>;
  match: Record<string, { bestScore: number; bestTimeSec: number; plays: number } & Stamped>;
  cases: Record<string, { completedAt?: ISODateTime; stepCorrect: Record<string, boolean> } & Stamped>;
  mocks: MockResult[];
  sessions: Partial<Record<string, ActiveSession>>;
  studyLog: Record<ISODate, { seconds: number; answered: number }>;
  reports: Report[];
  settings: Settings;
  sync?: SyncMeta;
}
