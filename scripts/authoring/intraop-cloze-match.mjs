// Run from repo root: node scripts/authoring/intraop-cloze-match.mjs content-batches
// Intraop cloze (37 new → 40) and match/sort sets (5 new → 6). Writes two batch files (one type each).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'intraop', subtopic, text, answers, explanation });

z('I.B.9', 'The ___ hemostat has transverse serrations along the whole length of its jaws.', ['Crile'], 'The Kelly looks similar but is serrated only on the distal half.');
z('I.B.9', 'The ___ blade is the pointed stab blade used for drain sites and arteriotomies.', ['#11', '11', 'number 11'], 'The #10 is for long skin incisions; the #15 for small fine ones.');
z('I.B.9', 'The ___ clamp grasps tubular structures such as the appendix without crushing them.', ['Babcock'], 'Its rounded, fenestrated jaws have no teeth.');
z('I.B.9', 'A ___ rongeur has a footplate and bites small, controlled pieces of lamina near the dura.', ['Kerrison'], 'The Leksell is a heavier double-action rongeur.');
z('I.B.9', 'Cervical dilation before curettage is done with graduated ___ dilators.', ['Hegar', 'Pratt'], 'Bakes dilators are for the bile duct; Van Buren sounds for the urethra.');
z('I.B.9', 'The ___ needle is used to insufflate CO₂ in closed laparoscopic entry.', ['Veress'], 'Its blunt spring-loaded stylet protects bowel once the peritoneum is entered.');
z('I.B.9', 'The ___ suction tip has a thumb port so the surgeon can vary the suction on delicate tissue.', ['Frazier'], 'It also comes with a stylet to clear clots.');
z('I.B.9', 'Before a screw is placed, the drilled hole is measured with a ___ gauge.', ['depth'], 'Sequence: drill, measure, tap, insert.');
z('I.B.14', 'Suture sizes with more zeros are ___ in diameter.', ['smaller', 'finer', 'thinner'], 'So 6-0 is finer than 2-0.');
z('I.B.14', 'Polyglactin 910 is better known by its brand name ___.', ['Vicryl'], 'It is a braided synthetic absorbable suture.');
z('I.B.14', 'A ___ needle has its third cutting edge on the outer curve and is preferred for skin.', ['reverse cutting', 'reverse-cutting'], 'Conventional cutting needles cut toward the wound edge on the inner curve.');
z('I.B.14', 'Bowel and blood vessels are usually sutured with a ___ (round-body) needle.', ['taper', 'tapered'], 'It spreads tissue rather than cutting it.');
z('I.B.14', 'The tendency of a suture to wick fluid and bacteria along its length is called ___.', ['capillarity'], 'Braided sutures have more capillarity than monofilaments.');
z('I.B.14', 'Vascular anastomoses are usually sewn with fine ___, an inert nonabsorbable monofilament.', ['polypropylene', 'Prolene'], 'It slides smoothly through vessel walls.');
z('I.B.14', 'Adult sternotomies are usually closed with stainless steel ___.', ['wire', 'wires'], 'Steel gives the strength needed while the sternum heals.');
z('I.B.15', 'A curved needle is clamped about one-___ of the way from the swaged end.', ['third', '3rd'], 'Never at the swage, which is the weakest point.');
z('I.B.16', 'After a circular stapler fires, the two rings of tissue, called ___, are checked to be complete.', ['donuts', 'doughnuts'], 'Complete donuts support an intact anastomosis.');
z('I.B.16', 'The ___ stapler places staple rows and cuts between them.', ['GIA', 'linear cutting'], 'The TA places staples without cutting.');
z('I.B.5', 'Oxidized regenerated cellulose is applied ___, because its acidity inactivates thrombin.', ['dry'], 'It is also bactericidal.');
z('I.B.5', 'Topical thrombin must never be ___.', ['injected', 'injected IV', 'given IV'], 'Injection can cause fatal clotting; label it "topical".');
z('I.B.5', 'Microfibrillar collagen is handled with ___ gloves and instruments because it sticks to wet surfaces.', ['dry'], 'Avitene clings to anything moist.');
z('I.B.17', 'In bipolar electrosurgery, current passes only between the tips of the ___.', ['forceps'], 'So no dispersive pad is needed.');
z('I.B.17', 'Before inflating a tourniquet, the limb is exsanguinated with an ___ bandage.', ['Esmarch'], 'It is wrapped from distal to proximal.');
z('I.B.6', 'Normal saline is ___% sodium chloride and is isotonic.', ['0.9', '.9'], 'Sterile water is hypotonic and can cause hemolysis.');
z('I.B.6', 'An unlabeled medication found on the sterile field must be ___.', ['discarded', 'thrown away'], 'Never guess its identity.');
z('I.B.6', 'Monopolar TURP needs a non-conductive irrigant such as ___.', ['glycine', 'sorbitol', 'mannitol'], 'Saline would disperse the monopolar current.');
z('I.B.10', 'Laparoscopic insufflation uses ___ gas because it is non-flammable and absorbed quickly.', ['carbon dioxide', 'CO2', 'CO₂'], 'Usual adult pressure is about 12–15 mmHg.');
z('I.B.10', 'Before insertion, the camera is ___ balanced by aiming it at a white sponge.', ['white'], 'This makes colours accurate.');
z('I.B.10', 'When not firing, the laser is kept in ___ mode.', ['standby'], 'This prevents accidental firing.');
z('I.B.8', 'The low transverse suprapubic incision used for most C-sections is the ___ incision.', ['Pfannenstiel'], 'It is strong and cosmetic.');
z('I.B.8', 'An open appendectomy is usually done through a ___ incision in the right lower quadrant.', ['McBurney', 'McBurney’s', 'gridiron'], 'It splits rather than cuts the muscles.');
z('I.B.8', 'Open-heart surgery is usually done through a median ___.', ['sternotomy'], 'The sternum is split with a sternal saw.');
z('I.B.23', 'A Foley catheter balloon is inflated with sterile ___.', ['water'], 'Saline can crystallize and block the inflation channel.');
z('I.B.23', 'A catheter’s French size describes its outer ___.', ['diameter'], '1 Fr ≈ 0.33 mm; bigger number, bigger tube.');
z('I.B.25', 'The earliest sign of malignant hyperthermia is a rise in end-tidal ___.', ['carbon dioxide', 'CO2', 'CO₂'], 'High fever is a late sign.');
z('I.B.25', 'Malignant hyperthermia is treated with IV ___.', ['dantrolene', 'Dantrium', 'Ryanodex', 'Revonto'], 'Each 20 mg vial is mixed with 60 mL of sterile water.');
z('I.B.4', 'When a count can’t be reconciled, an intraoperative ___ is taken before the patient leaves the OR.', ['x-ray', 'xray', 'radiograph'], 'If the patient is stable; the result is read before they leave.');

const match = [];
match.push({ id: 'auto', category: 'intraop', subtopic: 'I.B.14', kind: 'match', title: 'Sutures and their uses',
  instructions: 'Match each suture to a typical use.',
  pairs: [
    { id: 'p1', left: 'Polypropylene (Prolene)', right: 'Vascular anastomosis' },
    { id: 'p2', left: 'Polydioxanone (PDS)', right: 'Fascia closure in a slow healer' },
    { id: 'p3', left: 'Poliglecaprone 25 (Monocryl)', right: 'Subcuticular skin closure' },
    { id: 'p4', left: 'Nylon (Ethilon)', right: 'Interrupted skin sutures to be removed' },
    { id: 'p5', left: 'Stainless steel wire', right: 'Sternal closure' },
    { id: 'p6', left: 'Braided polyester (Ethibond)', right: 'Pledgeted heart valve sutures' },
  ] });
match.push({ id: 'auto', category: 'intraop', subtopic: 'I.B.17', kind: 'sort', title: 'Methods of hemostasis',
  instructions: 'Sort each method into mechanical, thermal or chemical.',
  buckets: [{ id: 'mech', label: 'Mechanical' }, { id: 'therm', label: 'Thermal' }, { id: 'chem', label: 'Chemical' }],
  items: [
    { id: 'i1', label: 'Ligating clips', bucket: 'mech' },
    { id: 'i2', label: 'Bone wax', bucket: 'mech' },
    { id: 'i3', label: 'Suture ligature', bucket: 'mech' },
    { id: 'i4', label: 'Bipolar electrosurgery', bucket: 'therm' },
    { id: 'i5', label: 'Ultrasonic (harmonic) scalpel', bucket: 'therm' },
    { id: 'i6', label: 'Argon beam coagulator', bucket: 'therm' },
    { id: 'i7', label: 'Topical thrombin', bucket: 'chem' },
    { id: 'i8', label: 'Epinephrine in local anesthetic', bucket: 'chem' },
  ] });
match.push({ id: 'auto', category: 'intraop', subtopic: 'I.B.8', kind: 'match', title: 'Incisions and procedures',
  instructions: 'Match each incision to the procedure it is typically used for.',
  pairs: [
    { id: 'p1', left: 'McBurney', right: 'Open appendectomy' },
    { id: 'p2', left: 'Pfannenstiel', right: 'Cesarean section' },
    { id: 'p3', left: 'Right subcostal', right: 'Open cholecystectomy' },
    { id: 'p4', left: 'Median sternotomy', right: 'Coronary artery bypass' },
    { id: 'p5', left: 'Posterolateral thoracotomy', right: 'Lobectomy' },
    { id: 'p6', left: 'Flank', right: 'Nephrectomy' },
    { id: 'p7', left: 'Midline laparotomy', right: 'Trauma exploration' },
  ] });
match.push({ id: 'auto', category: 'intraop', subtopic: 'I.B.23', kind: 'sort', title: 'Passive or active drains',
  instructions: 'Sort each drain or tube by how it works.',
  buckets: [{ id: 'passive', label: 'Passive (gravity/capillary)' }, { id: 'active', label: 'Active (suction)' }],
  items: [
    { id: 'i1', label: 'Penrose drain', bucket: 'passive' },
    { id: 'i2', label: 'Cigarette drain', bucket: 'passive' },
    { id: 'i3', label: 'T-tube to gravity drainage', bucket: 'passive' },
    { id: 'i4', label: 'Jackson-Pratt (bulb)', bucket: 'active' },
    { id: 'i5', label: 'Hemovac (spring canister)', bucket: 'active' },
    { id: 'i6', label: 'Wound vac (negative pressure)', bucket: 'active' },
  ] });
match.push({ id: 'auto', category: 'intraop', subtopic: 'I.B.22', kind: 'sort', title: 'How should this specimen be sent?',
  instructions: 'Sort each specimen by how it is usually sent to the lab.',
  buckets: [{ id: 'formalin', label: 'In formalin' }, { id: 'fresh', label: 'Fresh, no preservative' }, { id: 'dry', label: 'Dry' }],
  items: [
    { id: 'i1', label: 'Routine gallbladder', bucket: 'formalin' },
    { id: 'i2', label: 'Uterus after hysterectomy', bucket: 'formalin' },
    { id: 'i3', label: 'Frozen section', bucket: 'fresh' },
    { id: 'i4', label: 'Lymph node for suspected lymphoma', bucket: 'fresh' },
    { id: 'i5', label: 'Peritoneal washings', bucket: 'fresh' },
    { id: 'i6', label: 'Kidney stone', bucket: 'dry' },
    { id: 'i7', label: 'Bullet (forensic evidence)', bucket: 'dry' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'intraop-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'intraop-match.json'), JSON.stringify(match, null, 2));
console.log(`${cloze.length} cloze, ${match.length} match/sort sets`);
