// Run from repo root: node scripts/authoring/topup-cards.mjs content-batches
// Flashcard top-ups to reach the deck targets: postop (+2 → 80), admin (+9 → 80), pharm (+16 → 100).
// Writes one batch file per category (merge-batch takes one category per batch).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const decks = { postop: [], admin: [], pharm: [] };
const c = (category, subtopic, kind, front, back) => decks[category].push({ id: 'auto', category, subtopic, kind, front, back });

c('postop', 'I.C.2', 'fact', 'Postop warming', 'Clean gown and warm blankets before transfer; hypothermia raises bleeding, infection and cardiac risk.');
c('postop', 'I.C.4', 'fact', 'Heparinized saline on the field', 'Still a drug: the amount used is reported and recorded.');

c('admin', 'II.A.2', 'fact', 'Instrument care and cost', 'Correct use and cleaning extend instrument life and cut repair costs.');
c('admin', 'II.A.4', 'fact', 'Disaster plan: what each person knows', 'Their role, evacuation routes and how they will be called in.');
c('admin', 'II.A.5', 'fact', 'Lifting injuries', 'Use lift devices and good body mechanics.');
c('admin', 'II.A.6', 'term', 'Watt', 'Unit of electrical power (volts × amperes).');
c('admin', 'II.A.7', 'term', 'Res ipsa loquitur example', 'A sponge left in a patient: the injury itself shows negligence.');
c('admin', 'II.A.7', 'term', 'Veracity / fidelity', 'Telling the truth / keeping promises.');
c('admin', 'II.A.8', 'term', 'Active listening', 'Full attention plus checking you understood (e.g. summarizing).');
c('admin', 'II.A.9', 'fact', 'Modesty requests', 'Accommodate same-gender care when possible; keep the patient covered.');
c('admin', 'II.A.10', 'fact', 'Postmortem care (non-ME case)', 'Prepare the body with respect; keep identification on.');

c('pharm', 'III.C.1.a', 'fact', 'Masseter rigidity after succinylcholine', 'Possible early sign of MH: alert anesthesia at once.');
c('pharm', 'III.C.1.a', 'drug', 'Dantrolene mixing', 'Each 20 mg vial (Dantrium/Revonto) is mixed with 60 mL preservative-free sterile water.');
c('pharm', 'III.C.1.a', 'fact', 'Stages of light anesthesia', 'Induction and emergence: stimulation can cause laryngospasm, movement or vomiting.');
c('pharm', 'III.C.1.b', 'fact', 'Spinal vs epidural onset', 'Spinal works faster; epidural is slower and can be topped up through a catheter.');
c('pharm', 'III.C.1.b', 'fact', 'Endotracheal tube', 'Through the vocal cords into the trachea; secures the airway.');
c('pharm', 'III.C.1.c', 'drug', 'Clindamycin / vancomycin', 'Prophylaxis alternatives for severe penicillin allergy (vancomycin within 120 min).');
c('pharm', 'III.C.1.c', 'drug', 'Vitamin K (phytonadione)', 'Reverses warfarin by restoring clotting factor production.');
c('pharm', 'III.C.1.c', 'drug', 'Diphenhydramine (Benadryl)', 'Antihistamine; second-line after epinephrine in anaphylaxis.');
c('pharm', 'III.C.1.c', 'drug', 'Tropicamide / phenylephrine eye drops', 'Mydriatics: dilate the pupil before eye surgery.');
c('pharm', 'III.C.1.c', 'drug', 'Acetylcholine intraocular (Miochol)', 'Miotic: constricts the pupil during eye surgery.');
c('pharm', 'III.C.1.c', 'fact', 'Sterile water vs saline', 'Sterile water is hypotonic and can lyse cells; saline is the standard irrigant.');
c('pharm', 'III.C.1.d', 'fact', 'Pounds to kilograms example', '154 lb ÷ 2.2 = 70 kg.');
c('pharm', 'III.C.1.d', 'fact', 'mcg from mg', 'Multiply by 1,000 (0.5 mg = 500 mcg).');
c('pharm', 'III.C.2', 'fact', 'Local anesthetic example', '60 kg × 4.5 mg/kg = 270 mg of plain lidocaine = 27 mL of 1%.');
c('pharm', 'III.C.2', 'fact', 'Early LAST signs', 'Perioral numbness, metallic taste, tinnitus, dizziness.');
c('pharm', 'III.C.2', 'fact', 'Epinephrine in local anesthetics', 'Prolongs the block and reduces bleeding by vasoconstriction.');

mkdirSync(OUT, { recursive: true });
for (const [cat, cards] of Object.entries(decks)) {
  writeFileSync(join(OUT, `${cat}-cards-topup.json`), JSON.stringify(cards, null, 2));
  console.log(`${cat}: ${cards.length} cards`);
}
