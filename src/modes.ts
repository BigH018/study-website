// Registry of study modes — drives the Home grid and the navigation.
import type { IconName } from './components/Icon';

export interface StudyMode {
  path: string;
  title: string;
  short: string; // nav label
  method: string; // the evidence-based method it uses
  blurb: string;
  icon: IconName;
}

export const MODES: StudyMode[] = [
  { path: '/practice', title: 'Practice Questions', short: 'Practice', method: 'Retrieval practice', blurb: 'Exam-style questions with instant feedback. Mixed across categories by default.', icon: 'quiz' },
  { path: '/review', title: 'Smart Review', short: 'Review', method: 'Spaced repetition', blurb: "Today's due questions and flashcards, scheduled with Leitner boxes.", icon: 'repeat' },
  { path: '/flashcards', title: 'Flashcards', short: 'Cards', method: 'Retrieval + spacing', blurb: 'Terms, instruments and drugs. Flip, then rate how well you knew it.', icon: 'cards' },
  { path: '/explain', title: 'Explain It', short: 'Explain', method: 'Elaboration', blurb: 'Say why the answer is right before you see the explanation.', icon: 'bulb' },
  { path: '/cases', title: 'Case Walkthroughs', short: 'Cases', method: 'Concrete examples', blurb: 'Follow a real procedure step by step, from setup to PACU.', icon: 'case' },
  { path: '/cloze', title: 'Fill in the Blank', short: 'Cloze', method: 'Cued recall', blurb: 'Type the missing key fact: temperatures, times, names.', icon: 'blank' },
  { path: '/match', title: 'Match & Sort', short: 'Match', method: 'Dual coding', blurb: 'Drag or tap to match instruments, organisms, drugs and more.', icon: 'puzzle' },
  { path: '/mock', title: 'Mock Exam', short: 'Mock', method: 'Exam simulation', blurb: '150 questions in real exam proportions, timed, scored vs 98/150.', icon: 'timer' },
  { path: '/notes', title: 'Study Notes', short: 'Notes', method: 'High-yield summaries', blurb: 'Tables, mnemonics and key facts for every category.', icon: 'book' },
];

export const MODE_BY_PATH = Object.fromEntries(MODES.map((m) => [m.path, m])) as Record<string, StudyMode>;
