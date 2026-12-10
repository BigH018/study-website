// "Real" mocks: practice exams written by other people and hosted on their own sites (CLAUDE.md §6.18).
// We LINK to them and never copy their questions into this site: the questions belong to their publishers
// (and CLAUDE.md §7 rule 1 forbids reusing them). Every entry was opened and checked on CHECKED; re-check
// before relying on counts or prices, since these sites change.

export const REAL_MOCKS_CHECKED = '2026-12-10';

export type RealMockAccess = 'free' | 'free-account' | 'free-library' | 'paid';
export type RealMockGroup = 'official' | 'free' | 'account' | 'library';

export interface RealMock {
  id: string;
  group: RealMockGroup;
  title: string;
  publisher: string;
  url: string; // where to take it
  source: string; // where we found it (cited on the page)
  access: RealMockAccess;
  cost?: string; // for paid or trial items
  questions: string; // as verified, e.g. '80' or '220+ (claimed)'
  answers: string; // what feedback it gives
  format: string; // timed / full length / quiz
  about: string;
  caution?: string; // quality or access warnings
}

export const REAL_MOCK_GROUPS: { id: RealMockGroup; title: string; blurb: string }[] = [
  { id: 'official', title: 'Official (from the NBSTSA)', blurb: 'Written by the people who write the real exam. The sample questions are free; the full practice exams cost money.' },
  { id: 'free', title: 'Free, no account needed', blurb: 'Unofficial question sets from test-prep websites. Quality varies, so read the warnings and check anything surprising against the Study Notes.' },
  { id: 'account', title: 'Free with an account or trial', blurb: 'Paid question banks with a free sample. You need to sign up (no credit card for the ones listed).' },
  { id: 'library', title: 'Free through a library', blurb: 'Full-length exams that are free if your public library, school or college subscribes.' },
];

export const REAL_MOCKS: RealMock[] = [
  {
    id: 'nbstsa-samples',
    group: 'official',
    title: 'Official CST sample questions',
    publisher: 'NBSTSA (the exam board)',
    url: 'https://www.nbstsa.org/uploads/2024_CST_ECO.pdf',
    source: 'https://www.nbstsa.org/cst-exam-prep',
    access: 'free',
    questions: '5',
    answers: 'Answer key (letters only), no explanations',
    format: 'Short sample set, untimed',
    about: 'The last page of the official CST exam content outline has 5 sample questions "representative of those which appear on the CST examination", with the answers underneath. The closest thing to real exam questions that is free.',
  },
  {
    id: 'nbstsa-hub',
    group: 'official',
    title: 'NBSTSA Practice Exam Hub',
    publisher: 'NBSTSA (the exam board)',
    url: 'https://www.nbstsa.org/cst-exam-prep',
    source: 'https://www.nbstsa.org/cst-exam-prep',
    access: 'paid',
    cost: '$75, access for 60 days',
    questions: '150',
    answers: 'Explains why the right answer is right and why each other choice is wrong',
    format: 'Full-length and timed: one 3-hour sitting',
    about: 'The official full-length practice exam, built from the same outline as the real CST. Bought from the "CST Exam Prep" page on nbstsa.org.',
  },
  {
    id: 'psi-practice',
    group: 'official',
    title: 'CST Practice Exam (PSI store)',
    publisher: 'PSI, the NBSTSA’s testing company',
    url: 'https://www.psionlinestore.com/certified-surgical-technologist-cst-practice-exam/',
    source: 'https://www.nbstsa.org/cst-exam-prep',
    access: 'paid',
    cost: 'Paid (price shown in your local currency), single attempt, 2 months access',
    questions: '150',
    answers: 'Detailed answer explanations',
    format: 'Full-length and timed: one 3-hour sitting',
    about: 'Linked as "CST Practice Test" from the NBSTSA exam-prep page. It may be the same exam as the Practice Exam Hub sold through a different store, so check before buying both.',
  },
  {
    id: 'practicequiz',
    group: 'free',
    title: 'Surgical Technologist Exam Prep',
    publisher: 'PracticeQuiz.com',
    url: 'https://practicequiz.com/surgical-technologist-exam-prep',
    source: 'https://practicequiz.com/surgical-technologist-exam-prep',
    access: 'free',
    questions: '80',
    answers: 'Study Mode shows the answer and a short explanation for each question',
    format: 'Test Mode is timed: choose up to 80 questions and up to 180 minutes; results are emailed',
    about: 'The largest fully free set with answers shown that we could verify. Ad-supported: it asks you to turn off ad blockers.',
    caution: 'The site says its questions were written by a third-party company and have "not been edited, fact checked or updated" (marked 2022). Check any answer that disagrees with the Study Notes.',
  },
  {
    id: 'openexamprep',
    group: 'free',
    title: 'Free Practice Questions for CST',
    publisher: 'OpenExamPrep',
    url: 'https://open-exam-prep.com/practice/cst',
    source: 'https://open-exam-prep.com/practice/cst',
    access: 'free',
    questions: '220+ (as claimed; 10 sample questions visible on the page)',
    answers: 'Explanations shown; the correct letter is not always marked',
    format: 'Practice question sets, not a timed mock',
    about: '"100% free, no registration." Also has flashcards and a cheat sheet.',
    caution: 'Unofficial and looks partly auto-generated. Some exam facts on the page (test vendor, pass rate) do not match the NBSTSA. Use for extra practice, not as a guide to the exam.',
  },
  {
    id: 'mometrix',
    group: 'free',
    title: 'Certified Surgical Technologist Practice Test',
    publisher: 'Mometrix Test Preparation',
    url: 'https://www.mometrix.com/academy/certified-surgical-technician-practice-test/',
    source: 'https://www.mometrix.com/academy/certified-surgical-technician-practice-test/',
    access: 'free',
    questions: 'Not stated (opens in their practice-test app)',
    answers: 'Advertises detailed explanations and a score report',
    format: 'Online practice test ("Start Test" button)',
    about: 'A free practice test from an established test-prep publisher, updated November 2026. The same test is also offered on testprepreview.com.',
    caution: 'Their test app may ask you to sign in. The page mainly advertises a paid course.',
  },
  {
    id: 'ptg-exam2',
    group: 'free',
    title: 'CST Exam: Practice Test 2',
    publisher: 'Practice Test Geeks',
    url: 'https://practicetestgeeks.com/certified-surgical-technologist/exam-2',
    source: 'https://practicetestgeeks.com/certified-surgical-technologist/exam-2',
    access: 'free',
    questions: 'About 175',
    answers: 'Correct answer marked, with a short explanation',
    format: 'Full-length style (the page describes 175 questions in 240 minutes)',
    about: 'The only free full-length-style exam we found. Good for practicing stamina and timing.',
    caution: 'Low quality: many questions have nonsense options (e.g. "love" or "85" as answers about anatomy), some are written for nurses rather than surgical technologists, and the site says it is written with AI help. Do not trust an answer here over the Study Notes.',
  },
  {
    id: 'pocketprep',
    group: 'account',
    title: 'NBSTSA CST',
    publisher: 'Pocket Prep',
    url: 'https://www.pocketprep.com/exams/nbstsa-cst',
    source: 'https://www.pocketprep.com/exams/nbstsa-cst',
    access: 'free-account',
    cost: 'Free account for 30 questions; full bank from $15.99/month',
    questions: '30 free (750 in the paid bank)',
    answers: 'The paid bank has explanations; not confirmed for the free 30',
    format: 'App/website quizzes; the mock exam is a paid feature',
    about: '"Try 30 questions free." A well-known exam-prep app with a CST bank split by exam domain.',
  },
  {
    id: 'boardvitals',
    group: 'account',
    title: 'Surgical Technology Board Review',
    publisher: 'BoardVitals',
    url: 'https://www.boardvitals.com/surgical-technology-review-questions',
    source: 'https://www.boardvitals.com/surgical-technology-review-questions',
    access: 'free-account',
    cost: 'Free trial, no credit card; paid plans from $79/month',
    questions: 'Free trial: "select questions" (1,750 in the paid bank)',
    answers: 'Detailed explanations and rationales',
    format: 'Timed mode available; the bank "includes two free full-length CST mock exams"',
    about: 'Their page says the bank includes two free full-length mock exams. It does not say whether the trial includes them, so try the trial and look. Their blog also has 2 free sample questions with explanations (boardvitals.com/blog/surgical-technology-sample-practice-questions).',
  },
  {
    id: 'learningexpress',
    group: 'library',
    title: 'Certified Surgical Technologist Practice Exams',
    publisher: 'LearningExpress (through a library)',
    url: 'https://iwcc.libguides.com/surg_tech/cst_practice',
    source: 'https://iwcc.libguides.com/surg_tech/cst_practice',
    access: 'free-library',
    questions: '2 full-length exams',
    answers: 'Practice mode shows explanations at the end; Learner mode shows answers as you go',
    format: 'Simulation mode is timed like the real exam',
    about: 'Found through a college library guide (Iowa Western Community College), which explains how to reach it: library login → LearningExpress → Career Preparation → Allied Health exams → Certified Surgical Technologist Practice Exams. Many US public libraries and colleges subscribe to LearningExpress, so ask yours; it is free with a library card if they do.',
    caution: 'The linked guide is for that college’s own students. Use your own library’s LearningExpress link instead.',
  },
];

export const REAL_MOCK_SKIPPED =
  'Not listed: Quizlet and GoConqr sets (made by users, unverified, and often copies of paid exams), StatPearls (blocked our check), Peterson’s (paid, page could not be checked) and Test Prep Review (the same test as Mometrix).';
