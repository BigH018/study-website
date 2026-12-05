// Run from repo root: node scripts/authoring/pharm-cards-cloze-match.mjs content-batches
// Pharm flashcards (→ ~100; PHA-F-0001..0003: dantrolene, protamine, 1% solution), cloze (37 new → 40; existing:
// MH drug, heparin reversal, 1% = 10 mg/mL) and match/sort sets (4 new → 5; PHA-M-001 "Drugs and their actions").
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'pharm', subtopic, kind, front, back, ...(extra ? { extra } : {}) });
const A = 'III.C.1.a', B = 'III.C.1.b', C = 'III.C.1.c', D = 'III.C.1.d', M = 'III.C.2';

// ── Anesthesia agents
c(A, 'drug', 'Propofol (Diprivan)', 'Milky-white IV induction and sedation agent; rapid onset; can lower BP.');
c(A, 'drug', 'Etomidate (Amidate)', 'IV induction agent chosen for cardiovascular stability.');
c(A, 'drug', 'Ketamine (Ketalar)', 'Dissociative anesthetic; keeps airway reflexes; emergence hallucinations (quiet room).');
c(A, 'drug', 'Midazolam (Versed)', 'Benzodiazepine: anxiety relief, sedation, amnesia. Reversed by flumazenil.');
c(A, 'drug', 'Fentanyl / morphine / hydromorphone', 'Opioid analgesics. Reversed by naloxone.');
c(A, 'drug', 'Succinylcholine (Anectine)', 'Depolarizing muscle relaxant: fast, fasciculations, MH trigger, raises K⁺.');
c(A, 'drug', 'Rocuronium / vecuronium', 'Nondepolarizing muscle relaxants. Reversed by sugammadex or neostigmine (+ glycopyrrolate).');
c(A, 'drug', 'Sugammadex (Bridion)', 'Binds and reverses rocuronium and vecuronium.');
c(A, 'drug', 'Neostigmine', 'Reverses nondepolarizing block; given with glycopyrrolate to prevent bradycardia.');
c(A, 'drug', 'Naloxone (Narcan)', 'Opioid antagonist.');
c(A, 'drug', 'Flumazenil (Romazicon)', 'Benzodiazepine antagonist.');
c(A, 'drug', 'Sevoflurane', 'Volatile inhaled agent; used for mask induction (children); MH trigger.');
c(A, 'drug', 'Desflurane / isoflurane', 'Volatile inhaled agents for maintenance; MH triggers.');
c(A, 'drug', 'Nitrous oxide', 'Weak inhaled agent; supports combustion (fire risk); expands air spaces.');
c(A, 'fact', 'Malignant hyperthermia triggers', 'Volatile agents and succinylcholine.');
c(A, 'fact', 'Early signs of MH', 'Rising ETCO₂, tachycardia, masseter or general rigidity; high temperature is often late.');
c(A, 'fact', 'MH response', 'Stop triggers, call for help, 100% O₂, dantrolene, cool, treat acidosis and K⁺.');
c(A, 'drug', 'Atropine / glycopyrrolate', 'Anticholinergics: treat bradycardia, reduce secretions.');
c(A, 'drug', 'Ondansetron (Zofran)', 'Antiemetic for postoperative nausea and vomiting.');
c(A, 'term', 'Phases of general anesthesia', 'Induction → maintenance → emergence (quiet room at induction and emergence).');
c(A, 'term', 'Cricoid (Sellick) pressure', 'Pressure on the cricoid during rapid-sequence induction to reduce aspiration.');
c(A, 'term', 'Pseudocholinesterase deficiency', 'Inherited; prolongs paralysis after succinylcholine.');

// ── Methods
c(B, 'term', 'General anesthesia', 'Unconscious, reflexes lost; airway managed (ETT or LMA).');
c(B, 'term', 'Spinal anesthesia', 'Local anesthetic into the subarachnoid space (CSF), below L2. Fast onset.');
c(B, 'term', 'Epidural anesthesia', 'Into the epidural space outside the dura; catheter for continuous dosing (labor).');
c(B, 'fact', 'Post-spinal headache', 'CSF leak through the dural puncture; worse upright; epidural blood patch.');
c(B, 'fact', 'Hypotension after spinal', 'Sympathetic block → vasodilation; fluids and vasopressors.');
c(B, 'term', 'Peripheral nerve block', 'Local anesthetic around nerves supplying a region (e.g. interscalene for the shoulder).');
c(B, 'term', 'Bier block (IV regional)', 'Local anesthetic into a vein of an exsanguinated limb under a tourniquet; early release → toxicity.');
c(B, 'term', 'MAC', 'Monitored anesthesia care: sedation and monitoring by anesthesia, usually with local.');
c(B, 'term', 'Moderate (conscious) sedation', 'Patient responds to voice; given by credentialed staff (often an RN) under a physician, with monitoring.');
c(B, 'term', 'Topical anesthesia', 'Applied to surfaces (cornea, throat, mucosa).');
c(B, 'term', 'Laryngeal mask airway (LMA)', 'Supraglottic airway that sits above the larynx.');
c(B, 'fact', 'Position for spinal/epidural', 'Sitting or lateral with the back curved forward.');

// ── Drugs and solutions
c(C, 'fact', 'Antibiotic prophylaxis timing', 'Within 60 min before incision (vancomycin within 120 min).');
c(C, 'drug', 'Cefazolin (Ancef)', 'First-generation cephalosporin; common surgical prophylaxis.');
c(C, 'fact', 'Severe penicillin allergy prophylaxis', 'Clindamycin or vancomycin, as ordered.');
c(C, 'drug', 'Lactated Ringer’s', 'Isotonic balanced electrolyte IV fluid.');
c(C, 'drug', 'Normal saline (0.9% NaCl)', 'Isotonic; standard irrigant and IV fluid.');
c(C, 'drug', 'Heparin', 'Anticoagulant, dosed in units. Reversed by protamine.');
c(C, 'drug', 'Warfarin (Coumadin)', 'Oral anticoagulant monitored by PT/INR. Reversed by vitamin K.');
c(C, 'drug', 'Enoxaparin (Lovenox)', 'Low-molecular-weight heparin for DVT prevention.');
c(C, 'drug', 'Aspirin', 'Irreversible antiplatelet; often stopped before elective surgery.');
c(C, 'drug', 'Isosulfan blue (Lymphazurin)', 'Sentinel node dye; risk of anaphylaxis.');
c(C, 'drug', 'Methylene blue / indigo carmine', 'Blue dyes excreted in urine to check ureters and bladder.');
c(C, 'drug', 'Indocyanine green (ICG)', 'Fluorescent dye for perfusion and biliary imaging (near-infrared).');
c(C, 'drug', 'Gentian violet', 'Skin-marking dye.');
c(C, 'drug', 'Oxytocin (Pitocin)', 'Uterotonic; given after delivery of the baby.');
c(C, 'drug', 'Methylergonovine (Methergine)', 'Uterotonic; avoid in hypertension.');
c(C, 'drug', 'Carboprost (Hemabate)', 'Uterotonic; caution in asthma.');
c(C, 'drug', 'Mannitol', 'Osmotic diuretic; lowers intracranial pressure.');
c(C, 'drug', 'Furosemide (Lasix)', 'Loop diuretic.');
c(C, 'drug', 'Phenylephrine / ephedrine', 'Vasopressors used to raise blood pressure.');
c(C, 'drug', 'Epinephrine', 'First-line for anaphylaxis; vasoconstrictor in local anesthetics; 1:1,000 topical = 1 mg/mL.');
c(C, 'drug', 'Hydrocortisone (stress dose)', 'For patients on long-term steroids, to prevent adrenal crisis.');
c(C, 'term', 'Mydriatic / miotic', 'Drops that dilate / constrict the pupil.');
c(C, 'term', 'Viscoelastic (e.g. Healon)', 'Keeps the anterior chamber formed; protects the corneal endothelium.');
c(C, 'term', 'BSS', 'Balanced salt solution: intraocular irrigant.');
c(C, 'fact', 'Contrast in surgery', 'Water-soluble iodinated contrast; never barium in an open abdomen. Check allergy and kidney function.');
c(C, 'drug', 'Dexamethasone (Decadron)', 'Corticosteroid; reduces swelling (e.g. cerebral edema) and PONV.');
c(C, 'drug', 'Ketorolac (Toradol)', 'IV NSAID for pain; bleeding and kidney cautions.');

// ── Conversions
c(D, 'fact', '1 mL', '= 1 cc.');
c(D, 'fact', 'kg ↔ lb', '1 kg = 2.2 lb (divide lb by 2.2).');
c(D, 'fact', 'g / mg / mcg', '1 g = 1,000 mg; 1 mg = 1,000 mcg.');
c(D, 'fact', '1 L', '= 1,000 mL.');
c(D, 'fact', '°F ↔ °C', '°C = (°F − 32) × 5/9; °F = °C × 9/5 + 32. 98.6 °F = 37 °C.');
c(D, 'fact', 'Household measures', '1 oz ≈ 30 mL; 1 tbsp = 15 mL; 1 tsp = 5 mL.');
c(D, 'fact', '1 inch', '= 2.54 cm.');
c(D, 'fact', 'Percent solutions', '1% = 10 mg/mL; 2% = 20 mg/mL; 0.5% = 5 mg/mL; 0.25% = 2.5 mg/mL.');
c(D, 'fact', 'Epinephrine ratios', '1:1,000 = 1 mg/mL · 1:10,000 = 0.1 mg/mL · 1:100,000 = 0.01 mg/mL · 1:200,000 = 0.005 mg/mL.');
c(D, 'fact', 'mg given from a % solution', 'mL × (percent × 10).');

// ── Maximum doses
c(M, 'fact', 'Lidocaine plain: max dose', '≈ 4.5 mg/kg, up to 300 mg.');
c(M, 'fact', 'Lidocaine with epinephrine: max dose', '≈ 7 mg/kg, up to 500 mg.');
c(M, 'fact', 'Bupivacaine plain: max dose', '≈ 2.5 mg/kg, up to 175 mg.');
c(M, 'fact', 'Bupivacaine with epinephrine: max dose', '≈ 3 mg/kg, up to 225 mg.');
c(M, 'fact', 'Why epinephrine raises the limit', 'Vasoconstriction slows absorption, so blood levels peak lower and the block lasts longer.');
c(M, 'fact', 'Bupivacaine vs lidocaine', 'Bupivacaine: longer acting, more cardiotoxic, lower max dose.');
c(M, 'term', 'LAST', 'Local anesthetic systemic toxicity: perioral numbness, metallic taste, tinnitus → seizures, arrhythmias. Treat with lipid emulsion 20%.');
c(M, 'fact', 'Heparin labeling', 'Dosed in units; write "units", never "U".');
c(M, 'fact', 'Maximum mL calculation', '(kg × mg/kg) ÷ (percent × 10), never above the absolute maximum.');
c(M, 'term', 'Six rights of medication administration', 'Right patient, drug, dose, route, time and documentation.');

const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'pharm', subtopic, text, answers, explanation });
z(A, 'The milky-white IV induction agent is ___.', ['propofol', 'Diprivan'], 'Rapid onset; can lower blood pressure.');
z(A, 'The depolarizing muscle relaxant that can trigger MH is ___.', ['succinylcholine', 'Anectine'], 'It causes fasciculations.');
z(A, 'Opioids are reversed with ___.', ['naloxone', 'Narcan'], 'Benzodiazepines are reversed with flumazenil.');
z(A, 'Benzodiazepines such as midazolam are reversed with ___.', ['flumazenil', 'Romazicon'], 'Opioids are reversed with naloxone.');
z(A, 'Rocuronium can be reversed by ___, which binds the drug directly.', ['sugammadex', 'Bridion'], 'Neostigmine is another reversal agent.');
z(A, 'An early sign of malignant hyperthermia is a rise in end-tidal ___.', ['CO2', 'CO₂', 'carbon dioxide'], 'Fever often comes later.');
z(A, 'Bradycardia during surgery is treated with ___.', ['atropine', 'glycopyrrolate'], 'Both are anticholinergics.');
z(A, 'The anesthetic that causes a dissociative state is ___.', ['ketamine', 'Ketalar'], 'It can cause emergence hallucinations.');
z(A, 'The three phases of general anesthesia are induction, maintenance and ___.', ['emergence'], 'Keep the room quiet at induction and emergence.');
z(B, 'Spinal anesthesia is injected into the ___ space.', ['subarachnoid'], 'Into the CSF.');
z(B, 'A headache after spinal anesthesia is caused by a leak of ___.', ['CSF', 'cerebrospinal fluid'], 'It may be treated with a blood patch.');
z(B, 'MAC stands for monitored anesthesia ___.', ['care'], 'Sedation plus monitoring, usually with local.');
z(B, 'In a Bier block, the local anesthetic is held in the limb by a ___.', ['tourniquet'], 'Early release risks toxicity.');
z(B, 'An epidural is given outside the ___ mater.', ['dura'], 'Often through a catheter.');
z(B, 'An LMA sits above the ___.', ['larynx', 'vocal cords', 'glottis'], 'It is a supraglottic airway.');
z(C, 'Warfarin is reversed with vitamin ___.', ['K'], 'Heparin is reversed with protamine.');
z(C, 'Isosulfan blue can cause ___, so the team watches the patient closely.', ['anaphylaxis'], 'It is used for sentinel node mapping.');
z(C, 'Indocyanine ___ is used with near-infrared imaging.', ['green'], 'ICG shows perfusion and bile ducts.');
z(C, 'Mannitol is an ___ diuretic that lowers intracranial pressure.', ['osmotic'], 'Furosemide is a loop diuretic.');
z(C, 'Methylergonovine is avoided in patients with ___.', ['hypertension', 'high blood pressure'], 'It causes vasoconstriction.');
z(C, 'Mydriatic eye drops ___ the pupil.', ['dilate', 'enlarge', 'widen'], 'Miotics constrict it.');
z(C, 'The intraocular irrigating solution is balanced ___ solution.', ['salt'], 'BSS.');
z(C, 'The first-line drug for anaphylaxis is ___.', ['epinephrine', 'adrenaline'], 'Antihistamines are second-line.');
z(C, 'Lactated Ringer’s is an ___ IV solution.', ['isotonic'], 'Like 0.9% saline.');
z(C, '___ contrast is never used in an open abdomen.', ['Barium'], 'Water-soluble iodinated contrast is used instead.');
z(D, '1 kg equals ___ pounds.', ['2.2'], 'Divide pounds by 2.2 to get kilograms.');
z(D, '1 mg equals ___ micrograms.', ['1000', '1,000'], '1 g = 1,000 mg.');
z(D, '98.6 °F equals ___ °C.', ['37'], '°C = (°F − 32) × 5/9.');
z(D, 'A 0.5% solution contains ___ mg per mL.', ['5', 'five'], 'Percent × 10 = mg/mL.');
z(D, 'Epinephrine 1:100,000 contains ___ mg per mL.', ['0.01', '.01'], 'That is 10 mcg per mL.');
z(D, 'One fluid ounce is about ___ mL.', ['30', 'thirty'], 'One teaspoon is 5 mL.');
z(M, 'The commonly cited maximum dose of plain lidocaine is about ___ mg/kg.', ['4.5'], 'Up to about 300 mg.');
z(M, 'With epinephrine, the lidocaine maximum rises to about ___ mg/kg.', ['7', 'seven'], 'Up to about 500 mg.');
z(M, 'The commonly cited maximum dose of plain bupivacaine is about ___ mg/kg.', ['2.5'], 'Up to about 175 mg.');
z(M, 'Severe local anesthetic toxicity is treated with IV ___ emulsion.', ['lipid', 'fat'], '20% Intralipid.');
z(M, 'Heparin is dosed in ___.', ['units'], 'Write "units", never "U".');
z(M, 'Bupivacaine is more toxic to the ___ than lidocaine.', ['heart'], 'So its maximum dose is lower.');

const match = [];
match.push({ id: 'auto', category: 'pharm', subtopic: 'III.C.1.a', kind: 'match', title: 'Drugs and their reversal agents',
  instructions: 'Match each drug to the agent that reverses it.',
  pairs: [
    { id: 'p1', left: 'Fentanyl (opioid)', right: 'Naloxone' },
    { id: 'p2', left: 'Midazolam (benzodiazepine)', right: 'Flumazenil' },
    { id: 'p3', left: 'Rocuronium', right: 'Sugammadex' },
    { id: 'p4', left: 'Heparin', right: 'Protamine sulfate' },
    { id: 'p5', left: 'Warfarin', right: 'Vitamin K' },
  ] });
match.push({ id: 'auto', category: 'pharm', subtopic: 'III.C.1.b', kind: 'match', title: 'Types of anesthesia',
  instructions: 'Match each type of anesthesia to its description.',
  pairs: [
    { id: 'p1', left: 'Spinal', right: 'Injected into the CSF' },
    { id: 'p2', left: 'Epidural', right: 'Outside the dura, often by catheter' },
    { id: 'p3', left: 'Bier block', right: 'IV local anesthetic under a tourniquet' },
    { id: 'p4', left: 'MAC', right: 'Sedation monitored by anesthesia' },
    { id: 'p5', left: 'General', right: 'Unconscious, airway managed' },
  ] });
match.push({ id: 'auto', category: 'pharm', subtopic: 'III.C.1.d', kind: 'match', title: 'Strengths and conversions',
  instructions: 'Match each strength or unit to its equivalent.',
  pairs: [
    { id: 'p1', left: '1% solution', right: '10 mg/mL' },
    { id: 'p2', left: 'Epinephrine 1:1,000', right: '1 mg/mL' },
    { id: 'p3', left: 'Epinephrine 1:100,000', right: '0.01 mg/mL' },
    { id: 'p4', left: '1 kg', right: '2.2 lb' },
    { id: 'p5', left: '1 fluid ounce', right: 'About 30 mL' },
  ] });
match.push({ id: 'auto', category: 'pharm', subtopic: 'III.C.1.c', kind: 'sort', title: 'Drug classes',
  instructions: 'Sort each drug into its class.',
  buckets: [{ id: 'ab', label: 'Antibiotic' }, { id: 'ac', label: 'Anticoagulant' }, { id: 'ut', label: 'Uterotonic' }],
  items: [
    { id: 'i1', label: 'Cefazolin', bucket: 'ab' },
    { id: 'i2', label: 'Clindamycin', bucket: 'ab' },
    { id: 'i3', label: 'Heparin', bucket: 'ac' },
    { id: 'i4', label: 'Enoxaparin', bucket: 'ac' },
    { id: 'i5', label: 'Oxytocin', bucket: 'ut' },
    { id: 'i6', label: 'Methylergonovine', bucket: 'ut' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'pharm-cards.json'), JSON.stringify(cards, null, 2));
writeFileSync(join(OUT, 'pharm-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'pharm-match.json'), JSON.stringify(match, null, 2));
console.log(`${cards.length} cards, ${cloze.length} cloze, ${match.length} match/sort sets`);
