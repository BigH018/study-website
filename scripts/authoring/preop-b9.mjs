// Run from repo root: node scripts/authoring/preop-b9.mjs content-batches
// Preop batch 9 (bank doubling): I.A.18 transfer (6), I.A.19 safety devices (9), I.A.20 SCDs (4),
// I.A.21 positioning (17), I.A.22 skin prep (13).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json', initialKeys: [81, 81, 82, 81] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;
const POS = AORN('positioning the patient');
const PREP = AORN('patient skin antisepsis');

// ───────── I.A.18 Transfer (6)
let N = 'I.A.18';
q(N, 2, 'A patient with an IV line and a Foley catheter is moved from the stretcher to the OR table. What should be done with them?',
  ['Secure them and move them with the patient so nothing pulls loose', 'Leave the drainage bag hanging on the stretcher until the move ends', 'Clamp and disconnect the IV line so it can’t catch during the move', 'Hold the Foley bag above the bladder so it doesn’t drain on the floor'],
  ['Lines and drains are controlled and moved with the patient to prevent dislodgement.', 'A bag left on the stretcher pulls on the catheter as the patient moves.', 'Disconnecting IV lines isn’t routine and risks contamination.', 'Lifting the bag above the bladder lets urine flow back.'],
  'During transfers, control and move all lines, tubes and drains with the patient.', AORN('patient safety'));
q(N, 1, 'An awake patient is moving from the stretcher to the OR table. Where should staff stand?',
  ['On both sides, including the far side of the OR table', 'Only at the head, to talk the patient through the move', 'Only at the foot, to guide the patient’s legs across', 'Away from the table, so the patient has room to move'],
  ['Staff on the far side stop the patient rolling off the narrow table; the near side steadies the stretcher.', 'One person at the head can’t stop a fall.', 'One person at the foot can’t stop a fall.', 'Standing back leaves the patient unprotected.'],
  'Transfers: brakes locked, surfaces level, staff on both sides, patient never left alone on the table.', AORN('patient safety'));
q(N, 2, 'A patient with a fractured hip is moved to the OR table. How is the injured leg handled?',
  ['Supported and moved in line with the body, as a unit', 'Left to hang off the edge so the patient isn’t hurt', 'Lifted by the foot alone to keep the leg straight', 'Rotated outward so the patient feels more comfortable'],
  ['Supporting the limb and moving the patient as a unit limits pain and further injury.', 'An unsupported limb moves the fracture.', 'Lifting by the foot alone strains the fracture site.', 'Rotation moves the fracture.'],
  'Support injured limbs and move the patient in alignment, with enough staff.', ref('transporting and transferring the patient'));
q(N, 3, 'An anesthetized patient is turned from the stretcher to the prone position on the OR table. How is this done?',
  ['Log-rolled with the body aligned, anesthesia controlling the head and airway', 'Rolled by two people quickly, while anesthesia disconnects the monitors', 'Lifted by the arms and legs and placed face down on the OR table', 'Turned in stages, first the legs and then the trunk about a minute later'],
  ['A coordinated log roll keeps the spine aligned while anesthesia protects the airway and gives the signal.', 'Two people are too few, and monitoring is kept where possible.', 'Lifting by limbs injures joints and nerves.', 'Turning in stages twists the spine.'],
  'Prone turns: enough staff, log roll, anesthesia controls head and airway and calls the move.', POS);
q(N, 1, 'When moving a patient, which practice best protects the staff’s backs?',
  ['Using a transfer device, enough staff and good body mechanics', 'Pulling the patient across quickly by the draw sheet alone, with no device', 'Having one strong person lift the patient across the gap', 'Twisting at the waist while holding the patient’s weight'],
  ['Friction-reducing devices, enough people and using the legs, not the back, reduce injury.', 'Pulling alone with no device strains staff.', 'One person lifting causes injuries.', 'Twisting while loaded injures the back.'],
  'Safe patient handling protects both patient and staff.', ref('transporting and transferring the patient'));
q(N, 1, 'After the patient is on the OR table, how is their privacy protected before the prep?',
  ['They are kept covered, with only the needed area exposed', 'Their gown is removed at once to save time later on', 'The door is propped open so that staff can see in', 'Nothing is needed once the patient is fully asleep'],
  ['Covering the patient protects dignity and helps prevent heat loss.', 'Exposing them early is unnecessary.', 'An open door exposes them and increases traffic.', 'Privacy matters for anesthetized patients too.'],
  'Maintain privacy and warmth; expose only what is needed, when it is needed.', ref('patient care'));

// ───────── I.A.19 Safety devices (9)
N = 'I.A.19';
q(N, 2, 'In the lateral position, where is the safety strap usually placed?',
  ['Across the hip, often with tape over the hip as policy directs', 'Across the neck, so the head can’t move at all during the case', 'Around both ankles, so the legs can’t slide off the table', 'Under the patient, so that it doesn’t press on the skin at all'],
  ['A strap across the hip (with tape per policy) holds the patient in the lateral position.', 'A strap on the neck is dangerous.', 'Ankles don’t stabilize the trunk.', 'A strap under the patient doesn’t secure anything.'],
  'Lateral: strap across the hip, supported by positioning devices.', POS);
q(N, 2, 'An arm is to be tucked at the patient’s side. How is it secured?',
  ['With the draw sheet tucked under the patient, palm facing the thigh, elbow padded', 'With the draw sheet tucked under the mattress, so that the arm is held very tightly', 'With tape wrapped around the arm and table, so it can’t move at all', 'With the palm facing down and the fingers near the table break'],
  ['Tucking the sheet under the patient holds the arm without pressure; neutral palm and padding protect nerves.', 'Under the mattress can let the arm slip or put pressure on it.', 'Taping around the arm can constrict it.', 'Fingers near the table break can be crushed.'],
  'Tucked arms: neutral position, padded elbow, fingers clear of breaks, sheet tucked under the patient.', POS);
q(N, 2, 'In the lateral position, which areas on the down side need padding?',
  ['The ear, shoulder, hip, knee and ankle', 'The sacrum and both of the heels only', 'The forehead, the chin and the chest', 'The back of the head and the elbows'],
  ['The dependent ear, shoulder, hip, knee and ankle carry pressure in lateral.', 'Those are the supine pressure points.', 'Those are prone pressure points.', 'Those are mostly supine pressure points.'],
  'Pressure points change with each position; pad the dependent bony prominences.', POS);
q(N, 2, 'A patient is in reverse Trendelenburg. What helps stop them sliding down the table?',
  ['A padded footboard', 'A padded wrist restraint', 'A rolled shoulder bolster', 'A gel head ring'],
  ['A padded footboard supports the feet in a head-up tilt.', 'Wrist restraints don’t prevent sliding.', 'A shoulder roll extends the neck.', 'A head ring supports the head.'],
  'Reverse Trendelenburg: padded footboard and safety strap.', POS);
q(N, 2, 'In the prone position, where is the safety strap usually placed?',
  ['Across the thighs', 'Across the lower back', 'Around the neck area', 'Across both shoulders'],
  ['For prone patients, the strap is placed across the thighs.', 'Over the lower back it can press on the operative area and breathing.', 'The neck is never strapped.', 'Shoulders aren’t the strap site.'],
  'Prone: strap across the thighs; chest supports leave the abdomen free.', POS);
q(N, 2, 'How are the heels protected during a long supine case?',
  ['Lifted off the table with support under the calves', 'Resting flat on the mattress with a folded towel on top', 'Strapped to the table with a padded strap', 'Raised by a rolled towel placed under the heels'],
  ['“Floating” the heels with support along the calves removes pressure from them.', 'Flat on the mattress keeps pressure on the heels.', 'Strapping doesn’t relieve pressure.', 'A roll under the heels concentrates pressure on them.'],
  'Offload the heels by supporting the calves; avoid pressure on the Achilles tendon.', POS);
q(N, 3, 'Before a long case, the team uses a validated tool to score the patient’s risk of pressure injury. What is an example?',
  ['The Munro scale', 'The Glasgow coma scale', 'The Apgar score', 'The ASA physical status'],
  ['The Munro scale is designed for perioperative pressure injury risk.', 'The Glasgow scale measures consciousness.', 'Apgar scores newborns.', 'ASA status classifies anesthetic risk.'],
  'Assess pressure injury risk perioperatively (e.g. Munro scale) and plan positioning and padding.', POS);
q(N, 2, 'In the prone position, which areas must be kept free of pressure?',
  ['The breasts and the genitalia', 'The palms and the soles of the feet', 'The heels and the elbows', 'The ears and the tips of the toes only'],
  ['The breasts and male genitalia must be free of pressure from the frame or rolls.', 'Palms and soles aren’t the main concern prone.', 'Heels aren’t weight-bearing prone.', 'Toes need care, but the breasts and genitalia are the key areas.'],
  'Prone: eyes, breasts and genitalia free; chest rolls from clavicle to iliac crest.', POS);
q(N, 1, 'Why is a small pillow often placed under the knees of a supine patient?',
  ['To ease strain on the lower back', 'To keep the heels on the mattress', 'To hold the patient on the table', 'To raise the legs above the heart'],
  ['Slight knee flexion relaxes the lower back.', 'The goal is to offload the heels, not press them down.', 'A pillow doesn’t secure the patient.', 'It doesn’t raise the legs that much.'],
  'Supine comfort and safety: knee support, padded heels, strap above the knees.', POS);

// ───────── I.A.20 SCDs and stockings (4)
N = 'I.A.20';
q(N, 2, 'Graduated compression stockings are applied with SCDs. How should the stockings look?',
  ['Smooth, with no wrinkles or rolled tops', 'Rolled at the top to hold them in place', 'Folded over at the toes for comfort', 'Loose, so they can be pulled up later'],
  ['Wrinkles or rolled edges act like tourniquets and can cause pressure injury.', 'Rolled tops constrict the leg.', 'Folds cause pressure points.', 'Loose stockings don’t provide graduated compression.'],
  'Apply stockings smoothly, correctly sized; check for wrinkles before SCD sleeves go on.', AORN('VTE prevention'));
q(N, 1, 'After SCD sleeves are applied, what should be checked?',
  ['That the tubing is connected and the pump is cycling', 'That the sleeves are taped securely to the OR table', 'That the pump is turned off until the skin incision', 'That the sleeves are fully covered by the drapes'],
  ['The pump must be connected and running to compress the legs.', 'Taping isn’t needed.', 'It should be running before induction.', 'Drapes don’t make it work.'],
  'Confirm SCDs are connected, on and cycling.', AORN('VTE prevention'));
q(N, 2, 'How is the right SCD sleeve size chosen?',
  ['By measuring the leg as the manufacturer directs', 'By the patient’s shoe size on the admission form', 'By the patient’s height as recorded in the chart', 'By using the largest size, which fits every leg'],
  ['Sleeves are sized by leg circumference (calf or thigh) per the manufacturer.', 'Shoe size doesn’t determine sleeve size.', 'Height alone isn’t used.', 'A too-large sleeve doesn’t compress properly.'],
  'Size SCD sleeves by leg measurement for effective compression.', AORN('VTE prevention'));
q(N, 2, 'Besides mechanical devices, what other DVT prevention may be ordered for a surgical patient?',
  ['An anticoagulant, such as subcutaneous heparin', 'Extra IV fluids to thin out the patient’s blood', 'A cold room to slow the patient’s circulation', 'Keeping the legs crossed to support the veins'],
  ['Pharmacologic prophylaxis (e.g. heparin or enoxaparin) may be ordered with or instead of SCDs.', 'IV fluids aren’t DVT prophylaxis.', 'Cold slows blood flow and raises clotting risk.', 'Crossed legs impede venous return.'],
  'DVT prophylaxis: mechanical (stockings, SCDs) and pharmacologic (heparin, enoxaparin), plus early mobility.', AORN('VTE prevention'));

// ───────── I.A.21 Positioning (17)
N = 'I.A.21';
q(N, 1, 'In semi-Fowler’s position, about how high is the head of the bed raised?',
  ['About 30 to 45 degrees', 'About 5 to 10 degrees', 'Fully upright at 90 degrees', 'Lowered below the feet'],
  ['Semi-Fowler’s raises the head about 30–45°.', 'That is barely raised.', 'Upright is high Fowler’s or sitting.', 'Head lower than feet is Trendelenburg.'],
  'Fowler’s positions: semi (≈30–45°), Fowler (≈45–60°), high/sitting (≈90°).', ref('positioning'));
q(N, 2, 'For lumbar spine surgery, the patient is placed prone on a Wilson frame. What does the frame do?',
  ['It flexes the spine and keeps the abdomen free', 'It holds the head with pins in a fixed position', 'It raises the legs above the level of the heart', 'It rotates the patient onto the side for access'],
  ['The curved frame opens the lumbar spaces and lets the abdomen hang free, lowering venous pressure.', 'Pins are part of a skull clamp.', 'It doesn’t raise the legs.', 'It doesn’t rotate the patient.'],
  'Prone frames (Wilson, Jackson) free the abdomen and support the chest and pelvis.', POS);
q(N, 2, 'In the kidney (lateral) position, what is done to open the space between the ribs and the hip?',
  ['The kidney rest is raised and the table is flexed', 'The foot of the table is lowered all the way down', 'The head of the table is raised to sitting height', 'The patient’s arms are tucked along the sides'],
  ['Raising the kidney rest and flexing the table widens the flank for access.', 'Lowering the foot alone doesn’t open the flank.', 'Raising the head doesn’t open the flank.', 'Arm position doesn’t open the flank.'],
  'Kidney position: lateral, kidney rest under the iliac crest raised, table flexed; return to flat before closure.', POS);
q(N, 2, 'In the lateral position, how are the arms usually supported?',
  ['On a double arm board, with the upper arm padded and supported', 'Both tucked under the patient’s body to keep them out of the way', 'The upper arm hanging freely over the edge of the OR table', 'Both arms raised above the head and strapped to the frame'],
  ['A double arm board supports both arms at less than 90° and keeps the upper arm from pulling on the shoulder.', 'Arms under the body are compressed.', 'A hanging arm stretches nerves.', 'Arms above the head stretch the brachial plexus.'],
  'Lateral: lower arm forward on an arm board, upper arm on a padded support, both under 90°.', POS);
q(N, 2, 'Which type of stirrup supports the whole lower leg and reduces pressure on the peroneal nerve?',
  ['Boot-type (e.g. Allen) stirrups', 'Candy-cane stirrups with slings', 'Knee crutch stirrups only', 'A simple foot loop on a post'],
  ['Boot stirrups cradle the calf and foot, spreading pressure away from the lateral knee.', 'Candy-cane slings support only the feet and allow leg contact with the post.', 'Knee crutches press behind the knee.', 'A foot loop gives little support.'],
  'Lithotomy: boot stirrups reduce point pressure; keep the leg off the post.', POS);
q(N, 3, 'At the end of a lithotomy case, the legs are lowered. What should the team watch for?',
  ['A drop in blood pressure as blood shifts to the legs', 'A sudden rise in blood pressure from the leg movement', 'A rise in body temperature from the drapes coming off', 'A slower breathing rate from the change in position'],
  ['Lowering the legs lets blood pool in them, which can cause hypotension; legs are lowered slowly together.', 'BP usually falls, not rises.', 'Temperature doesn’t rise from this.', 'Breathing isn’t the main concern.'],
  'Raise and lower legs slowly and together; anesthesia watches the blood pressure.', POS);
q(N, 3, 'In the beach chair position for shoulder surgery, why does anesthesia pay close attention to blood pressure?',
  ['Low pressure can reduce blood flow to the brain in the upright position', 'High pressure can make the shoulder joint bleed far more than usual', 'Low pressure makes the arthroscopy fluid pump stop working', 'High pressure forces air into the shoulder joint during the surgery'],
  ['With the head above the heart, hypotension can mean poor cerebral perfusion; BP is assessed at brain level.', 'Bleeding is a concern, but brain perfusion is the danger.', 'BP doesn’t affect the pump.', 'BP doesn’t force air into the joint.'],
  'Beach chair: risk of cerebral hypoperfusion and venous air embolism; protect the head and neck.', POS);
q(N, 2, 'In the prone position, how are the arms often placed?',
  ['On arm boards, under 90 degrees, elbows bent and padded', 'Straight up above the head with the elbows locked', 'Under the chest so that they help support the patient’s weight', 'Hanging down toward the floor from both of the shoulders'],
  ['The “swimmer’s” position keeps the shoulders abducted under 90° with padded elbows.', 'Locked arms over the head stretch the plexus.', 'Arms under the chest are compressed.', 'Hanging arms stretch nerves and swell.'],
  'Prone arms: on boards, < 90° abduction, elbows flexed and padded, or tucked at the sides.', POS);
q(N, 3, 'For a hip pinning on a fracture table, how is the patient positioned?',
  ['Supine against a padded perineal post, with traction on the injured leg', 'Prone on chest rolls, with both of the legs flexed up into lithotomy stirrups', 'Lateral, with the injured side down on a vacuum bean bag positioner', 'Sitting up, with the injured leg hanging down off the end of the table'],
  ['The fracture table uses a padded post and foot traction to reduce the fracture; the well leg is moved out of the way for imaging.', 'Prone isn’t used for hip pinning on a fracture table.', 'The injured side isn’t placed down.', 'Sitting isn’t used.'],
  'Fracture table: padded perineal post, traction boot on the injured leg, well leg positioned for the C-arm.', ref('orthopedic surgery'));
q(N, 2, 'Why are position changes made slowly under anesthesia?',
  ['So the body can adjust and blood pressure stays stable', 'So that the drapes don’t move off the operative site', 'So the surgeon has time to finish the skin prep', 'So that the room temperature doesn’t change too fast'],
  ['Anesthesia blunts the body’s reflexes, so rapid moves can cause big BP changes.', 'Drapes usually aren’t on during big repositioning.', 'Prep timing isn’t the reason.', 'Room temperature isn’t affected.'],
  'Move anesthetized patients slowly and with anesthesia’s agreement.', POS);
q(N, 2, 'A patient with obesity is placed supine. What may be needed?',
  ['Table width extensions and arm board sleds', 'Narrower arm boards to keep the arms close', 'A child-sized head ring for neck support', 'No changes, since the standard table fits all'],
  ['Extensions keep the patient fully supported and the arms from falling off the table.', 'Narrow boards don’t support the arms.', 'Child-sized devices don’t fit.', 'Standard tables may not be wide or strong enough.'],
  'Bariatric positioning: weight-rated table, width extensions, extra padding and straps.', ref('bariatric surgery'));
q(N, 3, 'Why might a deep tissue pressure injury from surgery not be noticed in the PACU?',
  ['It can take 48–72 hours to appear on the skin', 'It is always hidden under the surgical dressing', 'It only appears after the sutures are removed', 'It shows up only while the patient is asleep'],
  ['Deep tissue injury may look like normal skin at first and appear days later.', 'It isn’t necessarily under the dressing.', 'Suture removal isn’t related.', 'It shows when it shows, asleep or awake.'],
  'Positioning injuries may appear days later; good padding and documentation matter.', POS);
q(N, 2, 'In the lateral position, how is the head supported?',
  ['On a pillow or support that keeps the neck in line with the spine', 'With the head hanging off the table so the airway stays open', 'With the head turned to face the floor for better drainage', 'With no support, since the shoulder holds the head up by itself'],
  ['Head support keeps the cervical spine neutral and the dependent ear and eye free of pressure.', 'A hanging head strains the neck.', 'Turning to the floor twists the neck and presses the face.', 'Without support the neck bends sideways.'],
  'Lateral: head in line with the spine, dependent ear and eye protected.', POS);
q(N, 2, 'For a thyroidectomy, what is placed under the shoulders?',
  ['A shoulder roll, to extend the neck', 'A kidney rest, to open the flank', 'A chest roll, to free the abdomen', 'A footboard, to stop the patient sliding'],
  ['A roll under the shoulders extends the neck and brings the thyroid forward.', 'A kidney rest is for the flank.', 'Chest rolls are for prone.', 'A footboard goes at the feet.'],
  'Thyroid/neck surgery: supine, shoulder roll, head ring, often slight reverse Trendelenburg.', ref('endocrine surgery'));
q(N, 2, 'During a total knee arthroplasty, what device may be clamped to the table to hold the knee bent at set angles?',
  ['A foot positioner (leg holder)', 'A Mayfield three-pin skull clamp', 'A Wilson spinal frame and pads', 'A kidney rest elevator bar'],
  ['A foot positioner or leg holder keeps the knee flexed at chosen angles during the case.', 'A Mayfield is for the head.', 'A Wilson frame is for prone spine cases.', 'A kidney rest is for flank cases.'],
  'TKA: supine, tourniquet, foot positioner or leg holder.', ref('orthopedic surgery'));
q(N, 2, 'The patient is now in candy-cane stirrups for a cystoscopy. Which leg setup is correct?',
  ['At the same height, with the hips not over-abducted', 'One higher than the other, for better surgical exposure', 'As wide apart as the stirrups will possibly allow', 'Crossed at the ankles to keep them both stable'],
  ['Symmetrical legs with limited abduction protect the hips, nerves and back.', 'Uneven legs strain the pelvis and back.', 'Over-abduction injures hips and nerves.', 'Crossing the ankles isn’t possible or safe in stirrups.'],
  'Lithotomy: legs symmetrical, moved together, hips not over-abducted.', POS);
q(N, 2, 'In reverse Trendelenburg, what happens to the blood in the legs, and what helps?',
  ['It pools in the legs; SCDs help venous return', 'It rushes up to the head; a gel head ring helps', 'It pools in the arms; padded arm boards help', 'It doesn’t move at all; nothing extra is needed'],
  ['Head-up tilt lets blood pool in the legs, lowering return to the heart; compression helps.', 'Head-down, not head-up, sends blood to the head.', 'The arms aren’t the main pooling site.', 'Gravity does move blood.'],
  'Reverse Trendelenburg: venous pooling and hypotension risk; use SCDs and a footboard.', POS);

// ───────── I.A.22 Skin prep (13)
N = 'I.A.22';
q(N, 2, 'If hair must be clipped, where and when should it be done?',
  ['As close to surgery as possible, outside the OR if possible', 'The night before surgery, at home by the patient using a razor', 'Inside the OR after the sterile field has been fully set up', 'A week before surgery, so the skin has time to heal'],
  ['Clipping close to surgery, away from open sterile supplies, limits contamination from loose hair.', 'Earlier removal increases SSI risk.', 'Loose hair contaminates an open sterile field.', 'A week early defeats the purpose.'],
  'Clip (don’t shave) only if needed, close to surgery, away from the sterile field.', PREP);
q(N, 2, 'In a vaginal and perineal prep, which area is prepped last?',
  ['The anus', 'The labia', 'The inner thighs', 'The pubic area'],
  ['The anus is the most contaminated area, so it is prepped last with a sponge then discarded.', 'Labia are prepped before the anus.', 'Thighs are prepped before the anus.', 'The pubic area is prepped early.'],
  'Prep from clean to dirty; the anus is last and each sponge is discarded after it.', PREP);
q(N, 3, 'A trauma patient has a dirty open wound in the operative area. How is it usually managed during the prep?',
  ['The wound is irrigated with saline as the surgeon directs, then the skin around it is prepped', 'The wound is filled with alcohol-based prep and left to dry fully before draping', 'The wound is scrubbed hard with a stiff brush and CHG before any irrigation is done', 'The wound is left alone, and the drapes are placed over it with no prep at all'],
  ['Debris is irrigated out per the surgeon’s orders, and antiseptic prep is used on the surrounding skin, avoiding harsh agents in the wound.', 'Alcohol in an open wound damages tissue and is a fire risk.', 'Harsh scrubbing damages tissue.', 'The skin around the wound still needs antisepsis.'],
  'Traumatic wounds: irrigation per surgeon, gentle handling, antiseptic on intact skin.', PREP);
q(N, 2, 'Which antiseptic is commonly used for an eye prep?',
  ['Povidone-iodine 5% ophthalmic solution', 'Chlorhexidine 2% in 70% isopropyl alcohol', 'Hydrogen peroxide 3% topical solution', 'Isopropyl alcohol 70% prep pad wipes'],
  ['Dilute povidone-iodine is safe for the eye and conjunctiva.', 'CHG-alcohol can injure the cornea.', 'Peroxide isn’t used for eye prep.', 'Alcohol injures the eye.'],
  'Eye prep: povidone-iodine 5% (unless allergic); avoid CHG-alcohol near the eyes.', ref('ophthalmic surgery'));
q(N, 2, 'For hand surgery, how far does the prep usually extend?',
  ['Circumferentially, from the fingertips to above the elbow or tourniquet', 'Only the palm, since that is where the incision is going to be made', 'Only the back of the hand, leaving all of the fingers unprepped', 'From the wrist to the shoulder, leaving the hand itself for last'],
  ['The whole hand and forearm are prepped all the way around, up to the tourniquet.', 'The prep must cover the whole area that will be exposed.', 'The fingers are part of the field.', 'The hand is part of the field and isn’t left out.'],
  'Extremity preps are circumferential and cover all areas exposed by the drapes.', PREP);
q(N, 3, 'A CHG-alcohol prep is used on hairless skin. How long must it dry before draping, according to typical product instructions?',
  ['At least 3 minutes, and longer in hair', 'About 10 seconds, then drape at once', 'Exactly 30 minutes, whatever the prep area', 'No time, as the drapes absorb it'],
  ['Labels typically require at least 3 minutes on hairless skin and up to an hour in hair, so vapors clear before drapes and ignition sources.', '10 seconds leaves flammable liquid.', 'A fixed 30 minutes isn’t the instruction.', 'Draping over wet alcohol traps flammable vapors.'],
  'Follow the prep product’s dry time; alcohol must dry before draping and ESU use.', PREP);
q(N, 2, 'A gowned and gloved scrub has done the skin prep. What should they do before handling the drapes?',
  ['Change their gloves', 'Wash their gloves in saline', 'Wipe their gloves dry', 'Nothing, gloves stay sterile'],
  ['Gloves that touched the patient’s skin during prep are no longer sterile for handling drapes.', 'Rinsing doesn’t restore sterility.', 'Wiping doesn’t restore sterility.', 'The skin isn’t sterile, so the gloves are contaminated.'],
  'After prepping, change gloves before draping or touching the sterile field.', PREP);
q(N, 2, 'The skin at the site is heavily soiled with grease. What is done before the antiseptic prep?',
  ['The soil is cleaned off first', 'The antiseptic is applied over it', 'The area is shaved with a razor', 'The area is covered with a drape'],
  ['Gross soil and oils reduce antiseptic effect, so the skin is cleaned first.', 'Soil inactivates antiseptics.', 'Shaving isn’t cleaning and raises SSI risk.', 'Covering doesn’t clean it.'],
  'Remove gross contamination before applying the antiseptic.', PREP);
q(N, 3, 'Which caution applies when using CHG skin prep on very premature infants?',
  ['It can cause skin irritation and chemical burns', 'It must be heated to body heat before use', 'It must be mixed with sterile water to dilute it', 'It works only if left on the skin for an hour'],
  ['Premature infants’ thin skin is vulnerable to irritation and burns from CHG; use with care per the label.', 'Heating isn’t the caution.', 'It isn’t diluted on the field.', 'There is no hour-long requirement.'],
  'Neonates: choose prep agents carefully; avoid pooling and use the least amount needed.', PREP);
q(N, 2, 'After the prep, the surgical site marking should be:',
  ['Still visible after the prep', 'Washed off during the prep', 'Covered over by the drapes', 'Redrawn by the scrub after it'],
  ['The site mark must remain visible through prep and draping for the time-out.', 'Washing it off defeats its purpose.', 'The mark must be visible in the draped field.', 'The mark is made by the surgeon, not redrawn by the scrub.'],
  'Use marking that survives the prep; it must be visible at the time-out.', 'The Joint Commission, Universal Protocol');
q(N, 1, 'How wet should a prep sponge be when it is applied?',
  ['Moist, but not dripping', 'Soaked and dripping wet', 'Completely dry to touch', 'Wrung out until it is dry'],
  ['A moist sponge applies antiseptic without causing pools under the patient.', 'Dripping causes pooling and burns.', 'A dry sponge applies no antiseptic.', 'Wrung dry applies too little.'],
  'Avoid excess prep solution; prevent pooling.', PREP);
q(N, 1, 'What supplies are used for the skin prep?',
  ['A sterile prep kit and sterile gloves', 'Clean towels and clean exam gloves', 'Any sponges left over from the last case', 'Unsterile gauze from the anesthesia cart'],
  ['Skin prep is done with sterile supplies and sterile gloves.', 'Clean supplies aren’t used for prep.', 'Leftover sponges aren’t sterile or counted for this.', 'Unsterile gauze isn’t used.'],
  'Skin prep uses sterile supplies and technique.', PREP);
q(N, 1, 'What is documented about the skin prep?',
  ['The agent, the area prepped and who did it', 'Only that a prep was done, with no other details', 'The cost of the prep kit used for the patient', 'The number of sponges used for the prep'],
  ['Documentation includes the agent, area, person performing it and skin condition.', 'More detail is needed.', 'Cost isn’t documented in the record.', 'Prep sponge numbers aren’t routinely documented.'],
  'Record the prep agent, area, person and skin condition before and after.', PREP);

write('preop-b9');
