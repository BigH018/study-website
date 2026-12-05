// Run from repo root: node scripts/authoring/preop-cloze-match.mjs content-batches
// Preop cloze (37 new → 40) and match/sort sets (4 new → 5). Writes two batch files (one type each).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'preop', subtopic, text, answers, explanation });

z('I.A.1', 'Hands that are visibly soiled are washed with soap and ___ rather than an alcohol rub.', ['water', 'running water'], 'Alcohol does not remove visible soil or C. difficile spores.');
z('I.A.1', 'Perioperative staff keep natural nails short and do not wear ___ nails.', ['artificial', 'fake', 'acrylic'], 'Artificial nails harbour more bacteria and fungi.');
z('I.A.2', 'The surgeon’s ___ card lists the instruments, supplies and setup wanted for a procedure.', ['preference'], 'It is reviewed before pulling the case.');
z('I.A.3', 'Faulty equipment is removed from service, ___ as defective and reported to biomedical engineering.', ['tagged', 'labeled', 'labelled'], 'It is never used "for now".');
z('I.A.4', 'Informed consent for surgery is obtained by the ___.', ['surgeon'], 'The circulator may witness the signature.');
z('I.A.4', 'A patient taking warfarin has their PT and ___ checked before surgery.', ['INR'], 'A high INR means a higher bleeding risk.');
z('I.A.4', 'The abbreviation NPO means nothing by ___.', ['mouth'], 'Fasting lowers the risk of aspiration.');
z('I.A.4', 'A living will is one type of ___ directive.', ['advance'], 'It states care wishes for when the patient cannot speak for themselves.');
z('I.A.5', 'A patient with a latex allergy is ideally scheduled as the ___ case of the day.', ['first', '1st'], 'Airborne latex is lowest after the room has been empty.');
z('I.A.5', 'Infants lose heat quickly because of their large body ___ area for their weight.', ['surface'], 'The room is warmed before they arrive.');
z('I.A.6', 'OR humidity is kept between 20% and ___%.', ['60'], 'Low humidity raises static; high humidity encourages microbial growth.');
z('I.A.6', 'The OR is kept at ___ pressure compared with the corridors.', ['positive'], 'Air flows out of the room when the door opens.');
z('I.A.6', 'Before the first case, horizontal surfaces and lights are ___ dusted with a disinfectant.', ['damp'], 'Dust settles overnight.');
z('I.A.6', 'Masks are required in the ___ area of the surgical suite.', ['restricted'], 'Semi-restricted areas need surgical attire and head covers.');
z('I.A.8', 'The dispersive pad is placed over a large, well-vascularized ___ mass near the operative site.', ['muscle'], 'Avoid bony prominences, scars and metal implants.');
z('I.A.8', 'Blowing warm air straight from a forced-air warmer hose without its blanket is called free ___.', ['hosing'], 'It causes burns.');
z('I.A.8', 'A limb is exsanguinated before tourniquet inflation with an ___ bandage.', ['Esmarch'], 'Wrapped from distal to proximal.');
z('I.A.9', 'Laparoscopic instruments are inspected for breaks in their ___ before use.', ['insulation'], 'Damaged insulation lets current escape and burn tissue out of view.');
z('I.A.10', 'Staff caring for a patient with active TB wear a fit-tested ___ respirator.', ['N95', 'N-95'], 'Surgical masks do not protect against airborne particles.');
z('I.A.10', 'When removing PPE, the ___ come off first because they are the most contaminated.', ['gloves'], 'The mask comes off last, then hand hygiene.');
z('I.A.11', 'Moisture soaking through a sterile barrier and carrying organisms with it is called ___.', ['strike-through', 'strikethrough', 'strike through'], 'Wet or stained packages are considered contaminated.');
z('I.A.11', 'Sterile stock is rotated first in, first ___.', ['out'], 'Older items are used first.');
z('I.A.12', 'Nonsterile staff stay at least ___ inches from the sterile field.', ['12', 'twelve'], 'About 30 cm.');
z('I.A.12', 'When opening a wrapped pack on a table, the flap ___ from the circulator is opened first.', ['farthest', 'furthest', 'away'], 'The near flap is opened last so the circulator never reaches over the contents.');
z('I.A.12', 'A sterile field that has been left ___ is considered contaminated.', ['unattended', 'unwatched', 'unobserved'], 'Sterility depends on continuous observation.');
z('I.A.13', 'During the surgical scrub, the hands are held ___ the elbows.', ['above', 'higher than'], 'Water runs from the hands toward the elbows.');
z('I.A.13', 'The surgical scrub covers the hands and arms to about ___ inches above the elbows.', ['2', 'two'], 'All surfaces are cleaned.');
z('I.A.14', 'In ___ gloving, the hands stay inside the gown sleeves until they are in the gloves.', ['closed'], 'Open gloving is used for glove changes.');
z('I.A.14', 'The ___ of a sterile gown is never considered sterile, even with a wraparound gown.', ['back'], 'It cannot be watched by the wearer.');
z('I.A.16', 'Keeping instruments that touched the open bowel on a separate setup is called ___ technique.', ['bowel', 'contamination', 'isolation'], 'They are removed before closure.');
z('I.A.17', 'Scalpel blades are loaded onto the handle with a ___.', ['needle holder', 'needle driver'], 'Never with the fingers.');
z('I.A.17', 'Sharps are placed and picked up from a ___ zone instead of being passed hand to hand.', ['neutral'], 'This reduces sharps injuries.');
z('I.A.19', 'The safety strap is placed about ___ inches above the knees.', ['2', 'two'], 'Over a blanket, snug but not tight.');
z('I.A.19', 'Arms on arm boards are kept at less than ___ degrees of abduction.', ['90', 'ninety'], 'This protects the brachial plexus.');
z('I.A.21', 'In the prone position, chest ___ run from the clavicles to the iliac crests.', ['rolls', 'bolsters'], 'They let the chest and abdomen expand.');
z('I.A.21', 'The sitting position for posterior fossa craniotomy carries a risk of venous air ___.', ['embolism', 'embolus'], 'Open veins above the heart can draw in air.');
z('I.A.27', 'The surgical site is marked by the person who will ___ the procedure.', ['perform', 'do'], 'The mark must be visible after prep and draping.');

const match = [];
match.push({ id: 'auto', category: 'preop', subtopic: 'I.A.21', kind: 'match', title: 'Positions and procedures',
  instructions: 'Match each position to a procedure commonly done in it.',
  pairs: [
    { id: 'p1', left: 'Reverse Trendelenburg', right: 'Laparoscopic cholecystectomy' },
    { id: 'p2', left: 'Prone on chest rolls', right: 'Lumbar laminectomy' },
    { id: 'p3', left: 'Jackknife (Kraske)', right: 'Pilonidal cyst excision' },
    { id: 'p4', left: 'Beach chair', right: 'Shoulder arthroscopy' },
    { id: 'p5', left: 'Lithotomy', right: 'Vaginal hysterectomy' },
    { id: 'p6', left: 'Lateral (kidney)', right: 'Open nephrectomy' },
  ] });
match.push({ id: 'auto', category: 'preop', subtopic: 'I.A.21', kind: 'match', title: 'Positioning injuries',
  instructions: 'Match each nerve or structure to how it is injured during positioning.',
  pairs: [
    { id: 'p1', left: 'Brachial plexus', right: 'Arm abducted more than 90°' },
    { id: 'p2', left: 'Ulnar nerve', right: 'Pressure on the elbow with the palm down' },
    { id: 'p3', left: 'Common peroneal nerve', right: 'Lateral knee against a stirrup post' },
    { id: 'p4', left: 'Eyes (retina)', right: 'Pressure on the face in prone position' },
    { id: 'p5', left: 'Fingers', right: 'Caught in the table break as the foot is raised' },
  ] });
match.push({ id: 'auto', category: 'preop', subtopic: 'I.A.6', kind: 'sort', title: 'Surgical suite areas',
  instructions: 'Sort each place into the correct traffic area.',
  buckets: [{ id: 'un', label: 'Unrestricted' }, { id: 'semi', label: 'Semi-restricted' }, { id: 'res', label: 'Restricted' }],
  items: [
    { id: 'i1', label: 'Locker room', bucket: 'un' },
    { id: 'i2', label: 'Front desk', bucket: 'un' },
    { id: 'i3', label: 'Corridor to the ORs', bucket: 'semi' },
    { id: 'i4', label: 'Sterile storage (sterile core)', bucket: 'semi' },
    { id: 'i5', label: 'Operating room with open sterile supplies', bucket: 'res' },
    { id: 'i6', label: 'Procedure room during a sterile procedure', bucket: 'res' },
  ] });
match.push({ id: 'auto', category: 'preop', subtopic: 'I.A.22', kind: 'sort', title: 'Prep order: clean to dirty',
  instructions: 'Sort each area: prepped at the start (from the incision) or prepped last with separate sponges.',
  buckets: [{ id: 'first', label: 'Start here (clean)' }, { id: 'last', label: 'Prep last (dirty)' }],
  items: [
    { id: 'i1', label: 'Planned incision line', bucket: 'first' },
    { id: 'i2', label: 'Skin around the incision site', bucket: 'first' },
    { id: 'i3', label: 'Colostomy stoma', bucket: 'last' },
    { id: 'i4', label: 'Vagina', bucket: 'last' },
    { id: 'i5', label: 'Anus', bucket: 'last' },
    { id: 'i6', label: 'Open, draining wound', bucket: 'last' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'preop-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'preop-match.json'), JSON.stringify(match, null, 2));
console.log(`${cloze.length} cloze, ${match.length} match/sort sets`);
