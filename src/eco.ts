// ECO leaf subtopic codes per category, mirrored from docs/content-outline.md.
// Used by the Practice subtopic picker, Notes "quiz me" links and scripts/validate.ts.
import type { CategoryId } from './types';

export interface EcoTask {
  code: string;
  label: string;
}

const SYSTEMS: [string, string][] = [
  ['a', 'A&P general'],
  ['b', 'Cardiovascular'],
  ['c', 'Gastrointestinal'],
  ['d', 'Genitourinary'],
  ['e', 'Integumentary'],
  ['f', 'Lymphatic'],
  ['g', 'Muscular'],
  ['h', 'Neurological'],
  ['i', 'Ophthalmic'],
  ['j', 'Otorhinolaryngology'],
  ['k', 'Peripheral vascular'],
  ['l', 'Pulmonary'],
  ['m', 'Reproductive'],
  ['n', 'Skeletal'],
];

function list(prefix: string, labels: string[]): EcoTask[] {
  return labels.map((label, i) => ({ code: `${prefix}.${i + 1}`, label }));
}

export const ECO: Record<CategoryId, EcoTask[]> = {
  preop: list('I.A', [
    'Basic hand wash',
    "Review surgeon's preference card",
    'Verify availability of equipment',
    'Preop documentation (consent, directives, allergies, labs)',
    'Special patient needs',
    'Prepare the OR environment',
    'Obtain extra supplies from central supply',
    'Coordinate additional equipment',
    'Obtain and inspect instruments and supplies',
    'Don PPE',
    'Check package integrity and expiration',
    'Open sterile supplies aseptically',
    'Surgical scrub',
    'Don gown and gloves',
    'Drape Mayo stand and back table',
    'Secondary Mayo setup (cross-contamination)',
    'Assemble and set up instruments and supplies',
    'Transfer patient to OR table',
    'Apply patient safety devices',
    'Compression hose / SCDs',
    'Patient positioning',
    'Prepare surgical site (hair removal, skin prep)',
    'Gown and glove team members',
    'Draping the patient',
    'Secure cords/tubing; light handles',
    'Drape specialty equipment',
    'Universal Protocol (time out)',
  ]),
  intraop: list('I.B', [
    'Aseptic technique; breaks in technique',
    'Standard and Universal Precautions',
    'Anticipate procedure steps',
    'Counts',
    'Prepare hemostatic agents',
    'Medications and solutions on the field',
    'Intraop assistance under direction of surgeon',
    'Operative incisions',
    'Instrument identification',
    'Specialty equipment (scopes, ultrasonic, power, robotic)',
    'Retractors',
    'Second-scrub role',
    'Passing instruments and supplies',
    'Sutures, needles, staplers',
    'Prepare, pass and cut suture',
    'Assist with stapling devices',
    'Methods of hemostasis',
    'Irrigate, suction, sponge',
    'Monitor medication and solution use',
    'Verify implants',
    'Bone and tissue grafts',
    'Specimen care',
    'Drains, catheters, tubing',
    "Observe patient's intraop status",
    'Emergency actions',
    'Preventive actions in harmful situations',
    'Connect drains to suction',
    'Dressings and wound site',
    'Casts, splints, braces',
  ]),
  postop: list('I.C', [
    'Remove drapes and equipment',
    'Postop cleaning of patient',
    'Report abnormal postop findings',
    'Report medication and solution amounts',
    'Quantitative blood loss',
    'Remove positioning devices',
    'Transfer patient to stretcher',
    'Dispose of sharps',
    'Dispose of contaminated waste and drapes',
    'Case debrief',
    'Room clean-up and restock',
    'Dock suction apparatus',
    'Return unused supplies',
    'Chemical wipe-down of equipment',
    'Clean consoles',
    'Reset OR after disinfection',
    'Sterile inventory and expiration dates',
    'End-of-day restock',
  ]),
  admin: list('II.A', [
    'Revise preference cards',
    'Cost containment',
    'Create and maintain preference cards',
    'Disaster plans',
    'Safety and environmental hazards',
    'Electricity and electrical safety',
    'Ethical and legal practice',
    'Interpersonal skills and group dynamics',
    'Cultural diversity',
    'Death and dying',
    'Precepting',
    'Assisting other ORs',
    'Mentoring new/traveling staff',
  ]),
  equipment: list('II.B', [
    'Troubleshoot equipment',
    'Decontaminate and clean instruments',
    'Enzymatic pre-cleaning',
    'Separate instruments into basin with water',
    'Transport dirty instruments',
    'Inspect, test, assemble instruments',
    'Chemical and biological indicators',
    'Restock leftover supplies',
  ]),
  anatomy: [
    { code: 'III.A.1', label: 'Medical terminology and abbreviations' },
    ...SYSTEMS.map(([l, n]) => ({ code: `III.A.2.${l}`, label: `Anatomy: ${n}` })),
    ...SYSTEMS.map(([l, n]) => ({ code: `III.A.3.${l}`, label: `Physiology: ${n}` })),
    { code: 'III.A.4.a', label: 'Pathology: abnormal anatomy' },
    { code: 'III.A.4.b', label: 'Pathology: disease processes' },
    { code: 'III.A.4.c', label: 'Pathology: malignancies' },
    { code: 'III.A.4.d', label: 'Pathology: traumatic injuries' },
  ],
  micro: [
    { code: 'III.B.1.a', label: 'Microorganisms: classification and pathogenesis' },
    { code: 'III.B.1.b', label: 'Infection control procedures' },
    { code: 'III.B.1.c', label: 'Tissue handling (Halsted)' },
    { code: 'III.B.1.d', label: 'Wound healing' },
    { code: 'III.B.1.e', label: 'Surgical wound classification' },
    { code: 'III.B.2', label: 'Factors influencing infection' },
  ],
  pharm: [
    { code: 'III.C.1.a', label: 'Anesthesia agents; malignant hyperthermia' },
    { code: 'III.C.1.b', label: 'Methods of anesthesia' },
    { code: 'III.C.1.c', label: 'Drugs and solutions (hemostatics, antibiotics, IV)' },
    { code: 'III.C.1.d', label: 'Weights, measures, conversions' },
    { code: 'III.C.2', label: 'Maximum dosages' },
  ],
};

const LABELS = new Map<string, string>();
const CATEGORY_OF = new Map<string, CategoryId>();
for (const [cat, tasks] of Object.entries(ECO) as [CategoryId, EcoTask[]][]) {
  for (const t of tasks) {
    LABELS.set(t.code, t.label);
    CATEGORY_OF.set(t.code, cat);
  }
}

export function ecoLabel(code: string): string {
  return LABELS.get(code) ?? code;
}

export function ecoCategory(code: string): CategoryId | undefined {
  return CATEGORY_OF.get(code);
}

export const ECO_LEAF_COUNT = LABELS.size; // 139
