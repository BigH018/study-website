// Run from repo root: node scripts/authoring/preop-b5.mjs content-batches
// Preop batch 5: I.A.18 transfer patient (6), I.A.19 safety devices (9), I.A.20 compression hose/SCDs (4),
// I.A.21 positioning (16).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const POS = `${F}, patient positioning`;

// ───────── I.A.18 Transfer patient to the OR table (6)
let T = 'I.A.18';
q(T, 1, 'What must be done before an awake patient moves from the stretcher to the OR table?',
  ['Lock the wheels of both the stretcher and the OR table', 'Raise the stretcher higher than the OR table for a downhill slide', 'Remove the patient’s IV line so it cannot catch during the move', 'Lower the side rails on both sides of the stretcher at the same time'],
  ['Locked wheels stop the stretcher or table from moving apart and the patient from falling between them.', 'The surfaces should be level, so the patient does not slide or fall.', 'IV lines are protected and moved with the patient, not removed.', 'Only the rail next to the table is lowered; the far rail protects the patient.'],
  'Before any transfer, the stretcher and OR table wheels are locked and the surfaces are level.', `${F}, patient transfer`);
q(T, 2, 'An anesthetized patient is being moved from the OR table to the stretcher. Who controls the head and airway and gives the signal to move?',
  ['The anesthesia provider at the head of the table', 'The surgeon, standing at the patient’s right side', 'The surgical technologist at the patient’s feet', 'The circulator, standing at the stretcher side'],
  ['The anesthesia provider protects the head, neck and airway and coordinates the move.', 'The surgeon may help but does not usually control the head and airway.', 'The person at the feet supports the legs.', 'The circulator helps move the patient but does not control the airway.'],
  'During transfer of an anesthetized patient, anesthesia controls the head and airway and calls the move.', `${F}, patient transfer`);
q(T, 2, 'How many people are generally needed to move an anesthetized adult from the OR table to a stretcher safely?',
  ['At least four: head, feet and one on each side', 'One, using a sliding board under the patient', 'Two, one at the head and one at the feet', 'Six, all standing together on the stretcher side only'],
  ['At least four people (head, feet, each side), with a lateral transfer device, protect the patient and staff.', 'One person cannot safely control an unconscious patient.', 'Two people cannot support the trunk and protect lines.', 'Team members are needed on both sides, not only one side.'],
  'Moving an unconscious adult usually needs at least four people and a lateral transfer device.', `${F}, patient transfer`);
q(T, 2, 'Why is a lateral transfer device (slider board or air-assisted mattress) used to move an anesthetized patient?',
  ['It reduces friction, protecting the patient’s skin and the staff’s backs', 'It warms the patient during the move from the OR table to the stretcher', 'It removes the need to lock the stretcher and OR table before the move', 'It lets a single person move the patient without anyone else in the room'],
  ['Low-friction devices reduce shearing of skin and the force needed, lowering injury risk for patients and staff.', 'Transfer devices do not provide warmth.', 'Wheels must still be locked.', 'Several people are still needed.'],
  'Lateral transfer devices reduce friction, skin shear and staff injury.', `${AORN}, safe patient handling`);
q(T, 3, 'A trauma patient with a suspected cervical spine injury is being moved to the OR table. What is the priority?',
  ['Keep the head, neck and spine aligned and move the body as one unit', 'Let the patient move across to the table to show the spine is stable', 'Turn the head toward the anesthesia provider to make airway care easier', 'Remove the cervical collar first so that the table straps can be applied'],
  ['Spinal alignment is maintained (log-roll principles, collar in place) to prevent further injury.', 'The patient should not move themselves with a possible spinal injury.', 'Turning the head could worsen a cervical injury.', 'The collar stays on until the spine is cleared or the team directs otherwise.'],
  'Patients with possible spinal injury are moved with the spine kept aligned as one unit.', `${F}, trauma surgery – patient transfer`);
q(T, 1, 'What should be done straight after the patient is moved onto the OR table?',
  ['Apply the safety strap and stay beside the patient', 'Leave the patient briefly to get warm blankets', 'Raise the table to its highest level for prep', 'Remove the patient’s gown to begin the skin prep'],
  ['The safety strap is applied at once and a team member stays with the patient to prevent falls.', 'The patient is never left alone on the narrow table.', 'Table height is adjusted later for the surgical team.', 'Exposure is limited until the prep, to preserve dignity and warmth.'],
  'After transfer, the safety strap is applied and the patient is never left alone.', `${F}, patient safety`);

// ───────── I.A.19 Apply safety devices (9)
T = 'I.A.19';
q(T, 1, 'Where is the safety strap usually placed on a supine patient?',
  ['About 2 inches above the knees, over a blanket', 'Directly across the knees, on the bare skin', 'Across the chest, just below the armpits', 'Around both ankles, to hold the feet still on the table'],
  ['About 2 inches above the knees, over a blanket, holds the patient without pressing on nerves or the kneecaps.', 'Directly over the knees presses on the patella and nerves.', 'A chest strap restricts breathing.', 'Ankle straps do not stop a fall and press on nerves.'],
  'The safety strap goes about 2 inches above the knees, over a blanket.', `${F}, patient safety`);
q(T, 2, 'How tight should the safety strap be?',
  ['Snug enough to secure the patient without restricting circulation', 'As tight as possible, so the patient cannot move at all', 'Loose enough that it hangs off the side of the table', 'Only fastened once the patient is fully under general anesthesia, never before induction'],
  ['The strap secures without compressing; excessive tightness reduces circulation and causes nerve or skin injury.', 'Over-tightening injures skin, vessels and nerves.', 'A loose strap cannot stop a fall.', 'The strap is applied straight after transfer, before induction.'],
  'The safety strap is snug but not tight enough to impair circulation.', `${F}, patient safety`);
q(T, 2, 'Which areas need padding in a supine patient to prevent pressure injury?',
  ['Heels, elbows, sacrum and the back of the head', 'Palms, knees, abdomen and the front of the shins', 'Chest, cheeks, forearms and the backs of the knees', 'Toes, wrists, thighs and the backs of the ankles'],
  ['In the supine position the heels, elbows, sacrum and occiput bear weight over bone and need padding.', 'These areas do not bear weight in the supine position.', 'These are not the main weight-bearing points when supine.', 'These are not the usual pressure points when supine.'],
  'Supine pressure points include the occiput, elbows, sacrum and heels.', POS);
q(T, 2, 'Why are the patient’s arms on arm boards kept at less than 90 degrees from the body?',
  ['To avoid stretching the brachial plexus', 'To keep the IV lines from kinking', 'To give the surgeon more room to stand', 'To stop the arms from getting cold'],
  ['Abduction over 90 degrees stretches the brachial plexus and can cause nerve injury.', 'Lines can be managed at any angle; nerve injury is the concern.', 'Team space is not the reason for the limit.', 'Arm angle does not affect warmth.'],
  'Arm boards are kept below 90 degrees of abduction to protect the brachial plexus.', POS);
q(T, 2, 'How should the arms be placed on arm boards to protect the ulnar nerve?',
  ['Palms up (supinated) with the elbow padded', 'Palms down (pronated) with the elbow bare', 'Elbows bent sharply over the board edge', 'Wrists strapped tightly to the board end'],
  ['Supination keeps pressure off the ulnar groove, and padding protects the elbow.', 'Pronation puts pressure on the ulnar nerve at the elbow.', 'Bending over the edge presses on the nerve.', 'Tight straps can injure the wrist and nerves.'],
  'Supinated arms with padded elbows protect the ulnar nerve.', POS);
q(T, 2, 'During fluoroscopy, how can a patient’s reproductive organs be protected when they are not in the imaging field?',
  ['With a lead shield placed over the area, outside the beam path', 'With a folded sterile towel placed over the area before the scan', 'With a thicker drape over the area, placed after the prep is done', 'With an ice pack placed under the area to reduce absorbed radiation'],
  ['A lead shield over areas outside the imaging field reduces unnecessary radiation exposure.', 'Cloth towels do not block radiation.', 'Drapes do not stop x-rays.', 'Cooling has no effect on radiation dose.'],
  'Lead shields protect radiosensitive areas outside the imaging field.', `${F}, radiation safety`);
q(T, 3, 'After the patient is positioned and the safety devices are in place, the table is tilted into steep Trendelenburg. What should the team do?',
  ['Recheck the patient’s position, padding and devices after the change', 'Nothing, because all devices were checked before the table moved', 'Loosen the safety strap a little so the patient can slide into the new position', 'Remove the arm boards, since they are no longer needed'],
  ['Any change in table position can shift the patient and devices, so positioning and padding are checked again.', 'Positions shift with tilting; earlier checks are not enough.', 'Loosening the strap increases the risk of sliding off the table.', 'The arms still need support.'],
  'Positioning and safety devices are reassessed after any change in table or patient position.', POS);
q(T, 1, 'Which item helps stop the patient’s legs from crossing on the OR table?',
  ['The safety strap above the knees', 'The lead apron worn by the scrub', 'The dispersive pad on the thigh', 'The arm board on the right side'],
  ['The strap helps keep the legs uncrossed and still; crossed legs press on nerves and vessels.', 'The lead apron protects staff, not the patient’s legs.', 'The dispersive pad completes the ESU circuit.', 'The arm board supports the arm.'],
  'The safety strap helps keep the legs parallel and uncrossed.', `${F}, patient safety`);
q(T, 3, 'Why should the patient’s legs not be crossed at the ankles during a long supine case?',
  ['It presses on nerves and vessels and can cause injury or clots', 'It makes it harder to place the dispersive pad on the thigh', 'It raises the patient’s blood pressure to dangerous levels', 'It causes the patient to slide toward the foot of the table'],
  ['Crossed legs create pressure points on the peroneal nerve and impede venous return, raising the risk of injury and DVT.', 'Pad placement is not the main issue.', 'Crossing the legs does not cause dangerous hypertension.', 'Crossing does not cause sliding.'],
  'Uncrossed legs prevent nerve compression and venous stasis.', POS);

// ───────── I.A.20 Apply compression hose / SCDs (4)
T = 'I.A.20';
q(T, 2, 'When should sequential compression devices be applied and started?',
  ['Before induction of anesthesia', 'After the incision has been made', 'Only at the end of the procedure', 'Once the patient reaches recovery'],
  ['Venous stasis starts with anesthesia and immobility, so compression begins before induction.', 'Waiting until after incision misses the start of the risk period.', 'Starting at the end leaves the whole procedure unprotected.', 'Recovery is too late to protect the patient during surgery.'],
  'SCDs are applied and turned on before induction.', `${F}, DVT prevention`);
q(T, 2, 'How should SCD sleeves fit on the patient’s legs?',
  ['Snug, with room for about two fingers between sleeve and leg', 'As tight as possible, so the sleeves cannot slip down the leg', 'Loose enough to slide around freely when the leg is moved', 'Over the bandages, wrinkled to give extra cushioning'],
  ['A snug fit with about two fingers of space lets the device compress properly without injuring skin or nerves.', 'Overly tight sleeves impair circulation and injure skin.', 'Loose sleeves do not compress effectively.', 'Wrinkles create pressure points.'],
  'SCD sleeves fit snugly with about two fingers of space.', `${F}, DVT prevention`);
q(T, 3, 'Which patient condition is a reason NOT to apply an SCD sleeve to a leg?',
  ['A known deep vein thrombosis in that leg', 'A planned laparoscopic procedure on the abdomen', 'An age older than 60 years', 'Obesity with a BMI over 30'],
  ['Compression over an existing DVT could dislodge the clot and cause a pulmonary embolism.', 'Laparoscopy is not a contraindication; it often increases DVT risk.', 'Older age raises DVT risk, which is a reason to use SCDs.', 'Obesity raises DVT risk; it is not a contraindication.'],
  'SCDs are not applied over a leg with a known DVT; other contraindications include severe arterial disease and leg infection.', `${F}, DVT prevention`);
q(T, 1, 'Which three factors (Virchow’s triad) increase the risk of DVT?',
  ['Venous stasis, vessel wall injury and increased clotting', 'Fever, low blood pressure and a fast heart rate', 'Anemia, dehydration and low blood sugar levels after fasting', 'Infection, bleeding and electrolyte loss'],
  ['Stasis, endothelial injury and hypercoagulability make up Virchow’s triad.', 'These are vital-sign changes, not Virchow’s triad.', 'These are not the triad components.', 'These are not the triad components.'],
  'Virchow’s triad: stasis, vessel injury and hypercoagulability.', `${F}, DVT prevention`);

// ───────── I.A.21 Positioning (16)
T = 'I.A.21';
q(T, 1, 'Which position is used most often in surgery?',
  ['Supine', 'Prone', 'Lithotomy', 'Lateral'],
  ['Supine (lying on the back) is used for most abdominal, thoracic, head and limb procedures.', 'Prone is used for back and spine procedures.', 'Lithotomy is used for perineal and gynecologic procedures.', 'Lateral is used for kidney, chest and hip procedures.'],
  'Supine is the most common surgical position.', POS);
q(T, 1, 'In which position is the patient’s head lowered and feet raised?',
  ['Trendelenburg', 'Reverse Trendelenburg', 'Fowler', 'Jackknife'],
  ['Trendelenburg tilts the patient head down, moving abdominal organs toward the head.', 'Reverse Trendelenburg tilts the head up.', 'Fowler is a sitting position.', 'Jackknife is prone with the hips flexed.'],
  'Trendelenburg is head down; reverse Trendelenburg is head up.', POS);
q(T, 2, 'Why is a laparoscopic cholecystectomy often done in reverse Trendelenburg with the table tilted left?',
  ['Gravity moves the bowel away from the gallbladder, improving the view', 'It keeps blood from collecting in the legs during the procedure', 'It lowers the patient’s blood pressure to reduce bleeding', 'It lets the surgeon stand closer to the patient’s feet and the camera monitor'],
  ['Head up and left tilt let the intestines fall away from the right upper quadrant, exposing the gallbladder.', 'Head-up actually increases pooling in the legs, which is why SCDs matter.', 'Lowering blood pressure is not the purpose.', 'Team position is not the reason.'],
  'Reverse Trendelenburg with left tilt exposes the gallbladder by letting the bowel move away.', POS);
q(T, 2, 'What is a risk of steep Trendelenburg position?',
  ['Increased intracranial and intraocular pressure and reduced lung expansion', 'Lower pressure inside the skull and better lung expansion', 'Pooling of blood in the legs and low blood pressure', 'Pressure injury to the knees and to the front of both shins, from the weight of the legs'],
  ['Head-down tilt raises pressure in the head and eyes, and the abdominal organs push on the diaphragm, reducing lung expansion.', 'Pressures in the head rise, and lung expansion falls.', 'Pooling in the legs is a risk of head-up positions.', 'Knees and shins are pressure points in prone, not Trendelenburg.'],
  'Trendelenburg raises intracranial and intraocular pressure and limits lung expansion.', POS);
q(T, 2, 'A patient is placed prone for a lumbar spine procedure. What is the purpose of chest rolls?',
  ['To let the chest and abdomen expand, aiding breathing and venous return', 'To lift the head so that the anesthesia provider can reach the airway', 'To keep the arms close to the body so they do not slide off the table', 'To raise the hips so that the spine curves forward for easier access'],
  ['Rolls from the clavicles to the iliac crests free the chest and abdomen, helping ventilation and reducing venous pressure and bleeding.', 'Chest rolls do not lift the head.', 'They do not hold the arms in place.', 'Raising the hips is not their purpose.'],
  'Chest rolls in prone position allow chest and abdominal expansion.', POS);
q(T, 3, 'In the prone position, which area needs the most careful protection to avoid blindness?',
  ['The eyes, which must be free of any pressure', 'The ears, which can be folded under the head', 'The knees, which rest on the table padding', 'The toes, which hang over the end of the table'],
  ['Pressure on the eyes can cause retinal ischemia and permanent vision loss, so a headrest keeps them free.', 'Ears are protected too, but they are not linked to blindness.', 'Knees need padding, but they are not linked to blindness.', 'Toes are kept off the table, but this is not linked to blindness.'],
  'In prone position, the eyes are kept free of pressure to prevent vision loss.', POS);
q(T, 2, 'In the lateral position, where is the axillary roll placed?',
  ['Under the upper chest wall, just below the down-side axilla', 'Directly in the down-side armpit, to lift the shoulder', 'Under the upper (non-dependent) arm, to support its weight', 'Under the hip, to raise the flank for the incision'],
  ['A roll just caudal to the dependent axilla takes body weight off the shoulder and protects the brachial plexus.', 'A roll placed in the armpit compresses the nerves and vessels it is meant to protect.', 'The upper arm is supported on an arm board or pillows, not the roll.', 'The kidney rest or table flex raises the flank, not the axillary roll.'],
  'The axillary roll goes under the chest just below the dependent axilla to protect the brachial plexus.', POS);
q(T, 2, 'For a lateral position, how are the legs usually placed?',
  ['Lower leg flexed, upper leg straight, with a pillow between them', 'Both legs straight and crossed at the ankles for stability', 'Upper leg flexed over the lower leg without any padding', 'Both legs flexed and tied together at the knees with adhesive tape for stability'],
  ['A flexed lower leg stabilises the body, and a pillow between the legs prevents pressure on bony areas and nerves.', 'Crossed legs press on nerves and vessels.', 'Without padding, the knees and ankles press on each other.', 'Taping legs together is not standard practice.'],
  'In lateral position, the lower leg is flexed, the upper leg straight, with a pillow between them.', POS);
q(T, 1, 'In a "left lateral" position, which side is the patient lying on?',
  ['The left side, with the right side up', 'The right side, with the left side up', 'The back, tilted slightly to the left', 'The front, with the head turned left'],
  ['Lateral positions are named for the side lying down; left lateral means the left side is down.', 'Right side down is right lateral.', 'This describes a tilt, not lateral position.', 'This is prone.'],
  'Lateral positions are named for the dependent (down) side.', POS);
q(T, 2, 'Which procedure is commonly done in the jackknife (Kraske) position?',
  ['Excision of a pilonidal cyst', 'Laparoscopic cholecystectomy', 'Total knee arthroplasty', 'Thyroidectomy'],
  ['Jackknife (prone with hips flexed) gives access to the sacrococcygeal and rectal areas.', 'Lap chole is done supine in reverse Trendelenburg.', 'TKA is done supine.', 'Thyroidectomy is done supine with the neck extended.'],
  'Jackknife position is used for rectal and pilonidal procedures.', POS);
q(T, 2, 'Which position is used for a shoulder arthroscopy in which the patient is semi-sitting?',
  ['Beach chair (modified Fowler)', 'Lithotomy with the legs raised', 'Trendelenburg (head down)', 'Kraske (jackknife), prone'],
  ['Beach chair raises the back so the shoulder is free for access.', 'Lithotomy is for perineal procedures.', 'Trendelenburg tilts the head down.', 'Kraske is prone with flexed hips.'],
  'Beach chair (modified Fowler) is used for shoulder surgery.', POS);
q(T, 3, 'A patient in the sitting (Fowler) position for a posterior fossa craniotomy is at risk of which serious complication?',
  ['Venous air embolism', 'Brachial plexus stretching', 'Increased intraocular pressure', 'Compartment syndrome of the legs'],
  ['With the head above the heart, open veins can draw in air, which is a classic risk of sitting craniotomies.', 'This is a risk of arm abduction over 90 degrees, not sitting position.', 'This is a risk of head-down positions.', 'This is linked to prolonged lithotomy, not sitting.'],
  'The sitting position for cranial surgery carries a risk of venous air embolism.', POS);
q(T, 2, 'At the end of a lithotomy case, the foot of the table is raised back into place. What must be checked first?',
  ['That the patient’s hands and fingers are clear of the table break', 'That the stirrups have been cleaned before the legs come down', 'That the safety strap is fastened tightly across the knees', 'That the arms have been tucked tightly under the patient’s body and buttocks'],
  ['Fingers resting near the table break can be crushed when the foot section is raised.', 'Cleaning comes after the patient leaves.', 'The strap goes above the knees, not tightly across them.', 'Arms are not tucked under the body; that causes nerve injury.'],
  'Fingers are kept clear of the table break before the foot section is raised.', POS);
q(T, 3, 'A patient has been in lithotomy for a long gynecologic procedure. Which complication is the team watching for?',
  ['Compartment syndrome and nerve injury in the legs', 'Venous air embolism through open neck veins', 'Corneal abrasion from pressure on the face', 'Brachial plexus injury from the raised arms on boards'],
  ['Long periods with the legs raised reduce leg perfusion and press on nerves, risking compartment syndrome and peroneal injury.', 'Air embolism is linked to sitting craniotomy.', 'Face pressure is a prone-position risk.', 'Arm position is not the specific lithotomy risk.'],
  'Prolonged lithotomy risks compartment syndrome and leg nerve injury.', POS);
q(T, 2, 'Which nerve is injured when the outer side of the knee presses against a stirrup post?',
  ['The common peroneal (fibular) nerve, causing foot drop', 'The femoral nerve, causing loss of hip flexion', 'The ulnar nerve, causing weakness of the hand', 'The sciatic nerve, causing loss of knee flexion and hip extension'],
  ['The common peroneal nerve runs around the fibular head near the lateral knee; compression causes foot drop.', 'The femoral nerve is at risk from extreme hip flexion, not stirrup posts.', 'The ulnar nerve is at the elbow.', 'The sciatic nerve is deep in the buttock and thigh.'],
  'Pressure at the lateral knee injures the common peroneal nerve and causes foot drop.', POS);
q(T, 3, 'Who is responsible for confirming that the patient’s head and neck are safely positioned before the procedure starts?',
  ['The anesthesia provider, with the team checking the whole position', 'The surgical technologist, who is scrubbed and ready at the field', 'The surgeon alone, since only the surgeon knows the approach used', 'The patient, who confirms comfort before the anesthetic is given'],
  ['Anesthesia controls and protects the head, neck and airway, while the whole team checks the full position.', 'The scrub helps but does not have this responsibility.', 'The surgeon sets the needs of the approach, but anesthesia protects the head and airway.', 'The patient may help check comfort before induction, but cannot confirm safety under anesthesia.'],
  'Anesthesia is responsible for the head, neck and airway during positioning.', POS);

write('preop-b5');
