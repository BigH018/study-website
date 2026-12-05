// Run from repo root: node scripts/authoring/postop-cards-cloze-match.mjs content-batches
// Postop flashcards (77 new → 80; POS-F-0001..0003: QBL, removing drapes, where blades go),
// cloze (37 new → 40; POS-C-0001..0003: 1 g = 1 mL, sharps container, roll drapes away) and
// match/sort sets (4 new → 5; POS-M-001 "Where does it go?" exists).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'postop', subtopic, kind, front, back, ...(extra ? { extra } : {}) });

c('I.C.1', 'fact', 'When drapes come off', 'After the dressing is applied and the final count is correct.');
c('I.C.1', 'fact', 'Protecting the dressing', 'Hold it in place and peel the drapes away from it.');
c('I.C.1', 'fact', 'Sterile setup at the end of a case', 'Kept intact until the patient leaves the room (emergency re-entry).');
c('I.C.1', 'fact', 'Adhesive incise drape removal', 'Slowly, low to the skin, supporting the skin.');
c('I.C.1', 'fact', 'Before removing drapes', 'Clear sharps and devices attached to the drapes (ESU pencil, suction).');
c('I.C.2', 'fact', 'Cleaning the patient after surgery', 'Warm, moist cloths to remove blood and prep; pat dry; clean gown and warm blankets.');
c('I.C.2', 'fact', 'Skin check during postop cleaning', 'Look for ESU burns, pressure injuries, blisters, rashes, prep burns.');
c('I.C.2', 'fact', 'Tape on fragile skin', 'Peel slowly and low with skin support, or use an adhesive remover.');
c('I.C.2', 'fact', 'After lithotomy', 'Clean and dry the perineum; pad if needed; protect dignity.');
c('I.C.3', 'fact', 'Bleeding through the dressing', 'Tell the surgeon at once, before the patient leaves the OR.');
c('I.C.3', 'term', 'Hematoma', 'Collection of blood under the skin: a growing, tense swelling. Report it.');
c('I.C.3', 'fact', 'Hives + falling BP at the end of a case', 'Possible anaphylaxis (latex, drug): emergency.');
c('I.C.3', 'fact', 'After tourniquet release', 'Report a limb that stays pale, cold or pulseless.');
c('I.C.3', 'fact', 'Blister under pooled prep solution', 'Chemical burn: report and document.');
c('I.C.3', 'fact', 'Bloody urine after pelvic surgery', 'Possible bladder or ureter injury: report.');
c('I.C.3', 'term', 'Postop hypothermia', 'Core temperature < 36 °C (96.8 °F): report and actively warm.');
c('I.C.3', 'fact', 'Who to report abnormal findings to', 'The surgeon and the circulator; findings are documented.');
c('I.C.4', 'fact', 'Local anesthetic total', 'Reported and recorded: maximum safe doses (toxicity).');
c('I.C.4', 'fact', 'Irrigation total', 'Reported so it can be subtracted from suction when calculating blood loss.');
c('I.C.4', 'term', 'Hysteroscopy fluid deficit', 'Fluid in minus fluid out; absorption can cause overload and low sodium.');
c('I.C.4', 'term', 'TURP syndrome', 'Absorbed irrigation → fluid overload and electrolyte problems.');
c('I.C.4', 'fact', 'Drug used on the field', 'Amount received − amount left = amount used; the circulator documents it.');
c('I.C.4', 'fact', 'Contrast media', 'Total recorded: kidney effects and allergic reactions.');
c('I.C.5', 'fact', 'QBL from sponges', 'Wet weight − dry weight (g) ≈ mL of blood.');
c('I.C.5', 'fact', 'QBL from suction', 'Canister volume − irrigation used.');
c('I.C.5', 'fact', 'QBL in cesarean delivery', 'Suction amniotic fluid separately before the placenta.');
c('I.C.5', 'fact', 'Why QBL, not visual estimate', 'Measuring is more accurate; eyeballing often underestimates large losses.');
c('I.C.6', 'fact', 'Returning a patient to supine', 'Slowly, to avoid hypotension and joint or nerve strain.');
c('I.C.6', 'fact', 'Removing positioning devices', 'Inspect the skin underneath; enough staff to turn safely.');
c('I.C.6', 'term', 'Abduction pillow', 'Between the legs after posterior hip arthroplasty to help prevent dislocation.');
c('I.C.6', 'fact', 'Safety strap at the end of a case', 'Removed just before transfer to the stretcher.');
c('I.C.7', 'fact', 'Lines and drains in transfer', 'Gather and protect them; move them with the patient.');
c('I.C.7', 'fact', 'Urinary drainage bag', 'Below bladder level.');
c('I.C.7', 'fact', 'After moving to the stretcher', 'Side rails up, warm blankets, never left alone.');
c('I.C.7', 'fact', 'Prone patient to stretcher', 'Log-roll supine onto the stretcher with the spine aligned.');
c('I.C.7', 'fact', 'External fixator', 'Support the limb and frame together; never lift by the frame.');
c('I.C.7', 'fact', 'PACU handoff', 'Given by anesthesia and the circulator.');
c('I.C.8', 'fact', 'Sharps container fill level', 'Replace at the fill line (about three-quarters full).');
c('I.C.8', 'fact', 'Recapping needles', 'Never two-handed: one-handed scoop or a safety device.');
c('I.C.8', 'fact', 'Needlestick', 'Wash with soap and water; report immediately.');
c('I.C.8', 'fact', 'Broken ampules', 'Sharps container.');
c('I.C.9', 'term', 'Regulated medical waste (red bag)', 'Items that would release blood or OPIM if squeezed.');
c('I.C.9', 'fact', 'Clean paper wrappers', 'Regular waste or recycling.');
c('I.C.9', 'fact', 'Soiled linen', 'Bag at the point of use; minimal handling; no shaking.');
c('I.C.9', 'fact', 'Chemotherapy waste', 'Designated hazardous drug containers.');
c('I.C.9', 'fact', 'Suction fluid disposal', 'Closed system or solidifier per policy.');
c('I.C.10', 'term', 'Debrief / sign-out', 'End of case, before the patient leaves: procedure, counts, specimen labels, equipment problems, recovery concerns.');
c('I.C.10', 'fact', 'Equipment problem noticed in a case', 'Raise it at the debrief so it is fixed.');
c('I.C.10', 'fact', 'Preference card differences', 'Raise them at the debrief so the card is updated.');
c('I.C.10', 'fact', 'Specimen labels at sign-out', 'Read aloud: patient, specimen, side.');
c('I.C.11', 'fact', 'When turnover cleaning starts', 'After the patient leaves the room.');
c('I.C.11', 'fact', 'Turnover cleaning', 'Patient-zone surfaces, floor around the table, spills, kick buckets; contact times kept.');
c('I.C.11', 'fact', 'Turnover in a hurry', 'Work fast but never skip steps or contact times.');
c('I.C.12', 'fact', 'Closed suction system', 'Drained and rinsed at its docking station; less splash exposure.');
c('I.C.12', 'fact', 'Docking error', 'Follow the IFU troubleshooting; report; never pour out by hand.');
c('I.C.13', 'fact', 'Unopened, intact supplies', 'Checked and returned to storage (unless isolation policy says no).');
c('I.C.13', 'fact', 'Dropped package', 'Follow policy; if in doubt, not returned as sterile.');
c('I.C.14', 'fact', 'Equipment OR staff wipe', 'ESU, warmers, monitors, keyboards, cords near the patient.');
c('I.C.14', 'fact', 'Electronics', 'Approved disinfectant wipes; never spray liquid into them.');
c('I.C.14', 'fact', 'Anesthesia machine', 'Cleaned between cases, usually by anesthesia staff per policy.');
c('I.C.15', 'fact', 'Robot console and video tower', 'Wipe high-touch areas with products approved in the IFU.');
c('I.C.16', 'fact', 'Resetting the room', 'Clean linen, standard positioning items, new suction canister and tubing, standard layout.');
c('I.C.16', 'fact', 'Before the next patient enters', 'Cleaning complete and surfaces dry.');
c('I.C.16', 'fact', 'Next case needs special positioning', 'Set out its positioning devices during reset.');
c('I.C.17', 'fact', 'Expired sterile item', 'Removed from stock for reprocessing or disposal.');
c('I.C.17', 'fact', 'Torn wrapper in storage', 'Reprocess and report the cause.');
c('I.C.17', 'fact', 'New stock', 'Placed behind older stock (first in, first out).');
c('I.C.17', 'fact', 'Low stock found', 'Report early so it is reordered.');
c('I.C.18', 'fact', 'End of the day', 'Terminal cleaning, then restock and organize every room to par.');
c('I.C.18', 'fact', 'Repeated midday shortage', 'Report it so the par level is reviewed.');
c('I.C.18', 'fact', 'Heavy supplies', 'Lower shelves.');
c('I.C.5', 'fact', 'Who totals QBL', 'The circulator, using the scrub’s irrigation and sponge information.');
c('I.C.8', 'fact', 'Disposable sharps from trays', 'Removed by the user at the point of use, before decontamination.');
c('I.C.9', 'fact', 'Waste bags', 'Don’t overfill: they split and leak.');
c('I.C.10', 'fact', 'Why everyone speaks at debrief', 'Each person may have seen a risk the others missed.');

const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'postop', subtopic, text, answers, explanation });
z('I.C.1', 'Drapes are removed only after the dressing is on and the final ___ is correct.', ['count'], 'Nothing can be lost in the drapes.');
z('I.C.1', 'The sterile setup is kept until the patient leaves the ___.', ['room', 'OR'], 'In case of emergency re-entry.');
z('I.C.2', 'Blood and prep solution are removed with warm, ___ cloths.', ['moist', 'damp', 'wet'], 'Then the skin is patted dry.');
z('I.C.3', 'A growing, tense swelling near the incision may be a ___.', ['hematoma'], 'Report it to the surgeon.');
z('I.C.3', 'Hives with a falling blood pressure suggest ___.', ['anaphylaxis'], 'An emergency; latex or drugs are common causes.');
z('I.C.3', 'A core temperature below 36 °C is called ___.', ['hypothermia'], 'Report it and actively warm the patient.');
z('I.C.4', 'The amount of irrigation used is subtracted from the ___ total when calculating blood loss.', ['suction', 'canister'], 'Otherwise blood loss is overestimated.');
z('I.C.4', 'Absorbed irrigation during a TURP can cause fluid ___.', ['overload'], 'And electrolyte problems (TURP syndrome).');
z('I.C.4', 'During hysteroscopy, fluid in minus fluid out is called the fluid ___.', ['deficit'], 'It is monitored and reported.');
z('I.C.5', 'Blood loss in sponges = wet weight minus ___ weight.', ['dry'], '1 g ≈ 1 mL.');
z('I.C.5', 'In a cesarean delivery, ___ fluid is suctioned separately before the placenta.', ['amniotic'], 'So it is not counted as blood.');
z('I.C.5', 'Measuring blood loss by weighing and measuring is called ___ blood loss.', ['quantitative'], 'QBL is more accurate than visual estimation.');
z('I.C.6', 'An ___ pillow is placed between the legs after posterior hip arthroplasty.', ['abduction'], 'It helps prevent dislocation.');
z('I.C.6', 'Patients are returned to supine ___ to avoid a drop in blood pressure.', ['slowly'], 'Rapid repositioning shifts blood volume.');
z('I.C.7', 'The urinary drainage bag is kept below the level of the ___.', ['bladder'], 'To prevent backflow.');
z('I.C.7', 'After spine surgery in prone position, the patient is ___-rolled onto the stretcher.', ['log'], 'Keeping the spine aligned.');
z('I.C.7', 'After transfer, the stretcher side ___ are raised.', ['rails'], 'To prevent falls.');
z('I.C.7', 'The PACU handoff is given by anesthesia and the ___.', ['circulator', 'circulating nurse'], 'The scrub may add information.');
z('I.C.8', 'Sharps containers are replaced when they are about three-___ full.', ['quarters', 'quarter'], 'At the fill line.');
z('I.C.8', 'Needles are never recapped with ___ hands.', ['two', 'both'], 'Use a one-handed scoop or a safety device.');
z('I.C.8', 'After a needlestick, wash the area with soap and ___ and report it.', ['water'], 'Prompt reporting allows prophylaxis if needed.');
z('I.C.9', 'Items that would release blood if squeezed go in a ___ bag.', ['red', 'biohazard'], 'Regulated medical waste.');
z('I.C.9', 'Chemotherapy waste goes in designated hazardous ___ containers.', ['drug'], 'Not regular red bags.');
z('I.C.9', 'Soiled linen is bagged at the point of ___.', ['use'], 'With minimal handling.');
z('I.C.10', 'The end-of-case debrief is also called the ___-out.', ['sign'], 'From the WHO Surgical Safety Checklist.');
z('I.C.10', 'Specimen labels are read ___ at sign-out.', ['aloud', 'out loud'], 'To catch labeling errors.');
z('I.C.11', 'Turnover cleaning starts after the patient has ___ the room.', ['left'], 'Never around the patient.');
z('I.C.11', 'Disinfectants must stay wet for their full contact ___.', ['time'], 'Even when the turnover is rushed.');
z('I.C.12', 'Closed suction systems are emptied at their ___ station.', ['docking'], 'This limits splash exposure.');
z('I.C.13', 'Unopened, intact supplies can be returned to ___.', ['storage', 'stock'], 'After checking their integrity.');
z('I.C.14', 'Electronic equipment is cleaned with approved wipes, never by ___ liquid into it.', ['spraying', 'pouring'], 'Liquid can damage electronics.');
z('I.C.15', 'Robot consoles are cleaned only with products approved in the maker’s ___.', ['IFU', 'instructions'], 'Instructions for use.');
z('I.C.16', 'At reset, a new suction canister and ___ are set up.', ['tubing'], 'And suction is tested.');
z('I.C.17', 'New stock is placed ___ older stock.', ['behind'], 'First in, first out.');
z('I.C.17', 'A sterile package with a torn wrapper is sent for ___.', ['reprocessing'], 'And the cause is reported.');
z('I.C.18', 'At the end of the day, each room is restocked to its ___ levels.', ['par'], 'So the next day starts ready.');
z('I.C.18', 'Heavy supplies are stored on ___ shelves.', ['lower', 'low', 'bottom'], 'To prevent lifting injuries.');

const match = [];
match.push({ id: 'auto', category: 'postop', subtopic: 'I.C.3', kind: 'match', title: 'Postop findings and what they suggest',
  instructions: 'Match each finding to what it may mean.',
  pairs: [
    { id: 'p1', left: 'Blister at the dispersive pad site', right: 'ESU burn' },
    { id: 'p2', left: 'Hives and falling blood pressure', right: 'Anaphylaxis' },
    { id: 'p3', left: 'Growing, tense swelling by the wound', right: 'Hematoma' },
    { id: 'p4', left: 'Red mark on the cheek after prone', right: 'Pressure injury' },
    { id: 'p5', left: 'Bloody urine after pelvic surgery', right: 'Possible bladder injury' },
  ] });
match.push({ id: 'auto', category: 'postop', subtopic: 'I.C.5', kind: 'sort', title: 'Count it in QBL or not?',
  instructions: 'Sort each item: added to blood loss, or subtracted / excluded.',
  buckets: [{ id: 'add', label: 'Counts as blood' }, { id: 'sub', label: 'Subtract or exclude' }],
  items: [
    { id: 'i1', label: 'Extra weight of used sponges', bucket: 'add' },
    { id: 'i2', label: 'Blood in soaked drapes and pads', bucket: 'add' },
    { id: 'i3', label: 'Suction volume after irrigation is removed', bucket: 'add' },
    { id: 'i4', label: 'Irrigation used during the case', bucket: 'sub' },
    { id: 'i5', label: 'Dry weight of the sponges', bucket: 'sub' },
    { id: 'i6', label: 'Amniotic fluid suctioned first', bucket: 'sub' },
  ] });
match.push({ id: 'auto', category: 'postop', subtopic: 'I.C.10', kind: 'sort', title: 'Sign-out or not?',
  instructions: 'Sort each item: confirmed at the end-of-case sign-out, or not part of it.',
  buckets: [{ id: 'yes', label: 'Sign-out' }, { id: 'no', label: 'Not part of sign-out' }],
  items: [
    { id: 'i1', label: 'Name of the procedure performed', bucket: 'yes' },
    { id: 'i2', label: 'Instrument, sponge and needle counts', bucket: 'yes' },
    { id: 'i3', label: 'Specimen labels read aloud', bucket: 'yes' },
    { id: 'i4', label: 'Equipment problems to fix', bucket: 'yes' },
    { id: 'i5', label: 'The cost of supplies used', bucket: 'no' },
    { id: 'i6', label: 'The patient’s home address', bucket: 'no' },
  ] });
match.push({ id: 'auto', category: 'postop', subtopic: 'I.C.7', kind: 'match', title: 'Safe transfer to the stretcher',
  instructions: 'Match each item to the correct practice.',
  pairs: [
    { id: 'p1', left: 'Urinary drainage bag', right: 'Below bladder level' },
    { id: 'p2', left: 'Stretcher and OR table', right: 'Locked and level' },
    { id: 'p3', left: 'Prone spine patient', right: 'Log-rolled supine' },
    { id: 'p4', left: 'Posterior hip arthroplasty', right: 'Abduction pillow' },
    { id: 'p5', left: 'Patient on the stretcher', right: 'Rails up, warm, never alone' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'postop-cards.json'), JSON.stringify(cards, null, 2));
writeFileSync(join(OUT, 'postop-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'postop-match.json'), JSON.stringify(match, null, 2));
console.log(`${cards.length} cards, ${cloze.length} cloze, ${match.length} match/sort sets`);
