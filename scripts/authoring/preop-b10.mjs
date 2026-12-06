// Run from repo root: node scripts/authoring/preop-b10.mjs content-batches
// Preop batch 10 (bank doubling): I.A.23 gown/glove others (5), I.A.24 draping (9), I.A.25 cords and light handles (3),
// I.A.26 drape specialty equipment (4), I.A.27 Universal Protocol (5).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json', initialKeys: [93, 94, 93, 94] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;
const DR = ref('draping');
const UP = 'The Joint Commission, Universal Protocol';

// ───────── I.A.23 Gown and glove others (5)
let N = 'I.A.23';
q(N, 2, 'The scrub holds a sterile gown open for the surgeon. Which side of the gown faces the surgeon?',
  ['The inside of the gown', 'The outside of the gown', 'The back panel of the gown', 'Either side, if it is held high'],
  ['The surgeon slides their arms into the inside of the gown, so the inside faces them.', 'The outside is the sterile surface and faces away from the surgeon.', 'The back panel isn’t presented to the surgeon.', 'Orientation matters to keep the outside sterile.'],
  'Gowning another: hold at the shoulders, inside toward them, hands protected under the cuffed neck and shoulders.', ref('gowning and gloving'));
q(N, 3, 'After gloving, the scrub notices that the surgeon’s knitted gown cuff is showing below the glove cuff. What should happen?',
  ['Treat the exposed cuff as contaminated and correct it, re-gloving or re-gowning per policy', 'Fold the knitted cuff back up under the glove using the scrub’s gloved fingers', 'Leave it, since the cuff was sterile when the surgeon first put the gown on in the room', 'Wipe the exposed cuff with a moist sterile sponge and carry on with the case'],
  ['Gown cuffs are considered unsterile once the hands pass through; an exposed cuff is a break that must be corrected.', 'Touching the cuff contaminates the scrub’s glove.', 'The cuff stops being considered sterile once the hand passes through it.', 'Wiping doesn’t make it sterile.'],
  'Glove cuffs must cover the gown cuffs completely.', AORN('sterile technique'));
q(N, 2, 'While the scrub is gloving the surgeon, the glove tears as the hand goes in. What should be done?',
  ['Discard it and glove the surgeon with a new glove', 'Pull a second glove over the torn one to cover it', 'Tape the tear closed with a sterile adhesive strip', 'Leave it, since the outer glove will cover the tear'],
  ['A torn glove is no longer a barrier and is replaced.', 'Layering over a tear doesn’t meet the standard for a new glove.', 'Tape doesn’t restore the barrier.', 'A torn glove must not stay on.'],
  'A torn or damaged glove is no longer a barrier and is always replaced.', ref('gowning and gloving'));
q(N, 2, 'The surgeon’s first glove is on. How can the surgeon help as the scrub opens the second glove?',
  ['Slip the gloved fingers under the cuff to help hold it open', 'Grasp the outside of the second glove with the bare fingers', 'Push the bare hand in while pulling on the scrub’s gown', 'Put the second glove on alone using the open-glove method'],
  ['The gloved hand can touch the outside of the second glove under its cuff to help widen it.', 'Bare fingers on the outside of the glove contaminate it.', 'Pulling on the scrub’s gown risks contamination.', 'Assisted gloving is being done; the scrub completes it.'],
  'Assisted gloving: gloved hand may help with the outside of the second glove; bare hand never touches the outside.', ref('gowning and gloving'));
q(N, 1, 'While gloving the surgeon, the scrub drops the glove. What should be done?',
  ['Open a new glove', 'Pick it up and use it', 'Shake it off and use it', 'Ask the circulator to wipe it'],
  ['A dropped glove is contaminated and replaced.', 'It touched the floor.', 'Shaking doesn’t clean it.', 'Wiping doesn’t sterilize it.'],
  'Anything that drops below the sterile field is unsterile.', ref('gowning and gloving'));

// ───────── I.A.24 Draping (9)
N = 'I.A.24';
q(N, 2, 'For a laparotomy, what is commonly placed before the laparotomy sheet?',
  ['Four towels to square off the incision site', 'An adhesive drape placed over the entire chest', 'A stockinette pulled over the abdomen', 'A U-drape placed under the patient’s hips'],
  ['Towels outline the prepped incision area, then the fenestrated lap sheet goes on.', 'A chest incise drape isn’t the standard first step.', 'Stockinette is for extremities.', 'U-drapes are for hips and shoulders.'],
  'Laparotomy draping: towels squaring the site, then the lap sheet, unfolded from the incision outward.', DR);
q(N, 3, 'For a patient in lithotomy, in which order are the main drapes usually placed?',
  ['Under-buttocks drape, then leggings, then the top drape', 'Leggings first, then the top drape, then the under-buttocks drape', 'Top drape first, then under-buttocks drape, then leggings', 'Under-buttocks drape, then top drape, then the leggings last'],
  ['The under-buttocks drape goes first while the hips are accessible, then leggings over the legs, then the top (abdominal) drape.', 'The under-buttocks drape is hard to place once leggings are on.', 'The top drape goes last.', 'Leggings go on before the top drape.'],
  'Lithotomy draping: under-buttocks → leggings → top drape (with perineal fenestration as needed).', DR);
q(N, 1, 'How high should drapes be held while they are being placed?',
  ['High enough to stay clear of unsterile areas, above the waist', 'Below the waist, so that they don’t block the scrub’s view of the patient', 'At floor level, so that they unfold slowly and evenly over the patient', 'Any height, as long as the drape is still folded'],
  ['Drapes are held high to avoid touching unsterile surfaces, and never allowed below waist level.', 'Below the waist is unsterile.', 'Near the floor is unsterile.', 'Height matters even when folded.'],
  'Hold drapes high; anything below waist level is considered unsterile.', DR);
q(N, 2, 'Which drape is commonly used to isolate the hip or shoulder?',
  ['A split (U-shaped) sheet', 'A fenestrated laparotomy sheet', 'A small fenestrated eye drape', 'A lithotomy perineal drape'],
  ['The U-drape wraps around the joint from below and above.', 'A lap sheet has a central window for the abdomen.', 'An eye drape is small.', 'A perineal drape is for lithotomy.'],
  'Split sheets wrap around extremities and joints.', DR);
q(N, 3, 'Which patient condition is a reason to avoid an iodophor-impregnated adhesive incise drape?',
  ['A known allergy to iodine products', 'A planned laparoscopic procedure', 'Use of a CHG prep on the skin first', 'A small skin incision on the abdomen'],
  ['Iodine-impregnated drapes release iodine into the skin, so iodine allergy is a contraindication.', 'Lap cases may use them where appropriate.', 'Prep choice doesn’t forbid them if dry and compatible.', 'Incision size isn’t the issue.'],
  'Check allergies before iodine-impregnated drapes; apply only to dry skin.', DR);
q(N, 2, 'How is the drape at the head of the table usually arranged for an abdominal case?',
  ['Attached to IV poles to form a barrier in front of anesthesia', 'Pulled over the patient’s face so the field is fully covered', 'Left off, since anesthesia must see the incision at all times', 'Rolled down to the chest so the drape stays out of the way'],
  ['The head drape is raised on poles (ether screen) to separate the sterile field from the anesthesia area.', 'Covering the face blocks the airway and monitoring.', 'The barrier is needed.', 'Rolling it down removes the barrier.'],
  'The anesthesia screen is the boundary between the sterile field and the anesthesia area.', DR);
q(N, 3, 'At the end of the case, how are the drapes removed?',
  ['Rolled away from the incision, soiled side inward, protecting the dressing', 'Pulled off quickly from the foot end of the table to save turnover time', 'Lifted up and shaken out over the patient to loosen them from the skin', 'Left on until the patient reaches the PACU, then taken off by the PACU nurse'],
  ['Rolling them away from the wound keeps fluids contained and doesn’t disturb the dressing or lines.', 'Pulling quickly can dislodge drains, lines and dressings.', 'Shaking spreads contaminants.', 'Drapes are removed in the OR.'],
  'Remove drapes carefully, away from the incision, watching drains, lines and the dressing.', DR);
q(N, 2, 'Why should drapes be placed slowly and not fanned through the air?',
  ['Fanning creates air currents that can carry contaminants', 'Fanning makes the drapes wrinkle and look untidy to the team', 'Fanning uses up more drape material than is actually needed', 'Fanning makes the drapes lose their fluid barrier'],
  ['Quick, flapping motions stir up air and dust over the field.', 'Appearance isn’t the reason.', 'Material use isn’t the reason.', 'The barrier isn’t lost by fanning.'],
  'Drape deliberately, without shaking or fanning.', DR);
q(N, 2, 'For a cesarean section or knee arthroscopy, why might a drape with a fluid collection pouch be used?',
  ['To collect amniotic or irrigation fluid and keep it off the floor', 'To hold the counted sponges so that they don’t get lost under the drapes', 'To keep the patient warm by trapping the warm fluid near the skin', 'To give the surgeon a convenient place to rest the instruments'],
  ['Pouches collect large volumes of fluid for measurement and to keep the floor dry.', 'Sponges aren’t stored in the pouch.', 'Trapped fluid cools, not warms.', 'Instruments aren’t rested in it.'],
  'Fluid-collecting drapes help with measurement and safety when lots of fluid is expected.', DR);

// ───────── I.A.25 Cords and light handles (3)
N = 'I.A.25';
q(N, 2, 'After the sterile light handle covers are attached, what should the scrub check?',
  ['That they are secure and won’t fall onto the field', 'That they are warm enough for the surgeon’s hands', 'That they point toward the anesthesia machine', 'That they are loose enough to slide off easily'],
  ['A loose handle could fall into the field or wound.', 'Warmth isn’t a check.', 'Lights are aimed at the field.', 'They must be secure.'],
  'Light handles: attached by the scrub, checked for security, let surgeon adjust lights.', ref('case preparation'));
q(N, 2, 'How much slack should be left when cords and tubing are secured to the drapes?',
  ['Enough to move freely, without loops hanging off the field', 'None, so that they are pulled tight to the drape at all times', 'As much as possible, letting loops rest on the floor', 'Enough to wrap once around the patient’s leg'],
  ['Enough slack allows movement without tension, and nothing loops below the field.', 'Tight cords pull instruments away.', 'Loops on the floor are contaminated and a trip hazard.', 'Wrapping cords around the patient is unsafe.'],
  'Secure cords with slack for use, no dangling loops.', ref('case preparation'));
q(N, 1, 'When are the ESU cord and suction tubing usually passed off and secured?',
  ['After draping, before the incision', 'Before the patient has been draped', 'After the skin has been closed', 'During the time out, and not before'],
  ['Once the drapes are on, cords and tubing are passed off and secured so they are ready for the incision.', 'They need drapes to be secured to.', 'They are needed during the case.', 'They can be done before the time out.'],
  'After draping: pass off and secure cords and tubing, connect, test.', ref('case preparation'));

// ───────── I.A.26 Drape specialty equipment (4)
N = 'I.A.26';
q(N, 3, 'For a hip pinning with lateral fluoroscopy, what drape is often hung to keep the C-arm away from the sterile field?',
  ['A vertical isolation (“shower curtain”) drape', 'A laparotomy sheet with a fenestration', 'A U-drape wrapped around the C-arm', 'A sterile towel clipped over the image intensifier'],
  ['A vertical isolation drape creates a sterile wall so the C-arm can swing under and around without contaminating the field.', 'A lap sheet doesn’t form a wall.', 'A U-drape isolates a limb, not the C-arm path.', 'A towel isn’t an adequate cover.'],
  'Hip pinning on a fracture table: vertical isolation drape plus a draped C-arm.', ref('orthopedic surgery'));
q(N, 2, 'During draping of the C-arm, who touches the unsterile C-arm?',
  ['Only the unsterile person, while the scrub’s hands stay inside the drape cuff', 'The scrub, holding the bare C-arm steady with both gloved hands', 'Both the scrub and the circulator, each holding one bare side of it', 'No one, because the C-arm drape covers it by itself when it is unfolded'],
  ['The circulator or radiology tech handles the unsterile machine; the scrub’s hands stay protected inside the drape.', 'The scrub’s gloves would be contaminated.', 'The scrub can’t touch the bare machine.', 'Someone must apply the drape.'],
  'Draping equipment: sterile person protects hands in the drape cuff; unsterile person handles the equipment.', ref('diagnostic imaging in surgery'));
q(N, 2, 'A microscope drape has clear lens covers. What must be checked when it is applied?',
  ['That the lens covers are secure and clear, with no fingerprints', 'That the lens covers are removed so the surgeon can see', 'That the lens covers are wet with saline to prevent any fog', 'That the lens covers are taped over with sterile tape strips'],
  ['Lens covers must fit securely over the objective and be clean so the view is clear.', 'Removing them leaves the lens unsterile.', 'Saline would blur the view.', 'Tape over the lens blocks vision.'],
  'Microscope drapes: secure lens covers, keep optics clear, drape before positioning over the field.', ref('ophthalmic and microsurgery'));
q(N, 2, 'Before a robotic case, how is the robotic camera prepared for the sterile field?',
  ['It is covered with a sterile drape and connected per the maker’s instructions', 'It is wiped with alcohol and placed on the field without any drape at all', 'It is sterilized in steam just before the patient is brought into the room', 'It is held by the circulator, who points it wherever the surgeon wants'],
  ['The camera head is draped and set up per the manufacturer’s instructions.', 'Alcohol doesn’t make it sterile.', 'Camera electronics aren’t steam sterilized just before use unless designed for it.', 'The circulator isn’t sterile.'],
  'Follow the robotic system’s instructions for draping arms and camera.', ref('robotic surgery'));

// ───────── I.A.27 Universal Protocol (5)
N = 'I.A.27';
q(N, 2, 'Which items are confirmed during the time out?',
  ['Patient, procedure, site and side, position, and needed implants or equipment', 'The patient’s home address, insurance company and next of kin on the chart', 'The surgeon’s schedule for the rest of the day and the next case on the list', 'The scrub’s and circulator’s break times and who will relieve each of them'],
  ['The time out confirms correct patient, procedure, site/side and position, plus items such as implants, antibiotics and fire risk.', 'Address and insurance aren’t time-out items.', 'Schedules aren’t time-out items.', 'Breaks aren’t time-out items.'],
  'Time out: patient, procedure, site/side, position, implants/equipment, antibiotics, concerns.', UP);
q(N, 3, 'Two different surgeons will do two procedures on the same patient in one session. How many time outs are needed?',
  ['A separate time out before each procedure', 'One time out at the start covers both', 'One time out after both are finished', 'None for the second, if it is the same room'],
  ['Each procedure (especially with a different surgeon or site) needs its own time out before it starts.', 'One time out doesn’t verify the second procedure.', 'A time out after the procedure is too late.', 'Same room doesn’t remove the need.'],
  'Do a time out before each separate procedure.', UP);
q(N, 3, 'Which procedure usually does not need the site to be marked?',
  ['A single-organ, midline procedure with no left or right', 'A left knee arthroscopy for a torn medial meniscus', 'A right inguinal hernia repair in an adult patient', 'A left breast biopsy for a palpable lump in the breast'],
  ['Marking is required for laterality or multiple structures; midline single-organ procedures may be exempt.', 'Knee procedures have laterality and are marked.', 'Hernia repairs have laterality and are marked.', 'Breast procedures have laterality and are marked.'],
  'Mark the site when there is laterality, multiple structures or levels; exemptions follow policy.', UP);
q(N, 2, 'What is confirmed at the “sign out” before the patient leaves the OR?',
  ['The procedure done, counts, specimen labels and any equipment problems', 'The patient’s preference for what to eat for lunch after the surgery is over', 'The surgeon’s follow-up clinic schedule for the rest of the coming week', 'The time the next patient on the schedule will be ready to come into the room'],
  ['The sign-out confirms the procedure, correct counts, labeled specimens, equipment issues and handoff concerns.', 'Meals aren’t part of sign-out.', 'Schedules aren’t part of it.', 'The next case isn’t part of it.'],
  'Surgical safety checklist: sign in, time out, sign out.', 'World Health Organization, Surgical Safety Checklist');
q(N, 1, 'Which are acceptable patient identifiers during preprocedure verification?',
  ['The patient’s name and date of birth', 'The patient’s room and bed number', 'The patient’s diagnosis and their surgeon', 'The patient’s age and the procedure'],
  ['Two identifiers such as name and date of birth are used, never a location.', 'Room numbers aren’t identifiers.', 'Diagnosis isn’t an identifier.', 'Age and procedure aren’t reliable identifiers.'],
  'Use at least two patient identifiers (e.g. name and date of birth).', 'The Joint Commission, National Patient Safety Goals');

write('preop-b10');
