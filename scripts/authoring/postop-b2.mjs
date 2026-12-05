// Run from repo root: node scripts/authoring/postop-b2.mjs content-batches
// Postop batch 2: I.C.6 remove positioning devices (5), I.C.7 transfer to stretcher (11), I.C.8 sharps (7),
// I.C.9 contaminated waste and drapes (8), I.C.10 case debrief (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('postop', { outDir: OUT, stateFile: 'content-batches/postop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const OSHA = 'OSHA Bloodborne Pathogens Standard';
const TR = `${F}, postoperative transfer`;

// ───────── I.C.6 Remove positioning devices (5)
let T = 'I.C.6';
q(T, 2, 'At the end of a case, why is a patient returned slowly from a lateral or lithotomy position to supine?',
  ['Sudden changes can drop the blood pressure and strain joints', 'Slow movement lets the drapes dry before they are removed', 'Moving slowly keeps the dressing from getting wet with blood', 'Slow movement gives the scrub time to finish the final count'],
  ['Rapid repositioning shifts blood volume (hypotension) and can injure joints and nerves.', 'Drapes are already off; drying is not the reason.', 'The dressing is not the main reason.', 'Counts are done before this point.'],
  'Reposition slowly at the end of a case to avoid hypotension and injury.', `${F}, patient positioning`);
q(T, 1, 'What should be checked when positioning devices such as arm boards, rolls and pads are removed?',
  ['The skin underneath, for pressure injury', 'The color of the devices, to match the next case', 'The weight of each device, for the inventory list', 'The serial numbers, for the equipment log only'],
  ['Removing devices is a chance to inspect the skin over pressure points.', 'Color is not relevant.', 'Weight is not relevant.', 'Serial numbers are not the safety check.'],
  'Inspect the skin under positioning devices as they are removed.', `${AORN}, positioning`);
q(T, 2, 'After a lateral position case, who helps remove the beanbag and axillary roll?',
  ['Enough team members to turn the patient safely', 'The scrub alone, while the rest of the team leaves the room', 'The patient, who is asked to roll over without any help', 'Nobody; the devices are left for the recovery staff to remove'],
  ['Removing lateral supports involves turning the patient, which needs enough staff to keep them safe and aligned.', 'One person cannot turn an anesthetized patient safely.', 'The patient may still be sedated.', 'Positioning devices stay with the OR table, not the patient.'],
  'Use enough staff to turn the patient and remove positioning devices safely.', `${F}, patient positioning`);
q(T, 3, 'At the end of a total hip arthroplasty via a posterior approach, what device is often placed between the legs before transfer?',
  ['An abduction pillow, to help prevent dislocation', 'A sandbag, to press the knees together for comfort', 'A tourniquet, to stop bleeding from the incision', 'An axillary roll, to support the upper body'],
  ['An abduction pillow keeps the operated hip in abduction, reducing the risk of posterior dislocation.', 'Pressing the knees together (adduction) increases dislocation risk.', 'Tourniquets are not used for hip arthroplasty this way.', 'Axillary rolls are for lateral positioning of the chest.'],
  'After posterior hip arthroplasty, an abduction pillow helps prevent dislocation.', `${F}, orthopedic surgery – hip arthroplasty`);
q(T, 2, 'When should the safety strap be removed at the end of a case?',
  ['Just before the patient is moved to the stretcher', 'As soon as the dressing has been applied to the wound', 'Before the drapes are removed from the patient', 'Once the patient has been moved to the recovery room'],
  ['The strap protects the patient until the team is ready to move them.', 'Removing it early risks a fall while the patient is still on the narrow table.', 'The strap stays on while drapes are removed.', 'The strap belongs to the OR table and is removed before transfer.'],
  'Keep the safety strap on until just before transfer.', `${F}, patient safety`);

// ───────── I.C.7 Transfer patient to the stretcher (11)
T = 'I.C.7';
q(T, 2, 'Before moving the patient from the OR table to the stretcher, how should drains and lines be handled?',
  ['Gathered and protected so nothing is pulled out during the move', 'Disconnected and left on the OR table for the circulator to collect', 'Draped over the patient’s face where they are easy to see', 'Pulled tight so they cannot catch on the stretcher rail'],
  ['IV lines, drains and catheters are gathered and moved with the patient so they are not dislodged.', 'Disconnecting lines risks losing access and contamination.', 'Lines are never placed over the face.', 'Tight lines can be pulled out.'],
  'Secure and move all lines and drains with the patient.', TR);
q(T, 1, 'Where should a urinary catheter drainage bag be placed during transfer?',
  ['Below the level of the bladder', 'On the patient’s chest', 'Above the patient’s head', 'Inside the stretcher pillowcase'],
  ['Keeping the bag below the bladder prevents backflow of urine and infection.', 'On the chest is above the bladder, causing backflow.', 'Above the head causes backflow.', 'Inside a pillow hides it and may cause backflow.'],
  'Keep the urine bag below bladder level to prevent backflow.', TR);
q(T, 2, 'What should be done right after the patient is placed on the stretcher?',
  ['Raise the side rails and cover the patient with warm blankets', 'Lower the stretcher fully and leave the rails down for access', 'Remove the patient’s IV so it cannot be pulled out in transport', 'Leave the patient to help clean the room before transport'],
  ['Raised rails prevent falls, and blankets keep the patient warm.', 'Rails down risks a fall.', 'IV access is kept.', 'Patients are never left unattended.'],
  'Raise the rails and keep the patient warm and covered after transfer.', TR);
q(T, 3, 'A patient had spine surgery in the prone position. How are they usually moved to the stretcher?',
  ['Log-rolled supine onto the stretcher, keeping the spine aligned', 'Turned onto their side on the OR table first, then asked to slide across by themselves', 'Lifted by two people under the arms and knees, with the head left unsupported', 'Left prone on the OR table until they are fully awake and can turn themselves'],
  ['The patient is log-rolled as a unit onto the stretcher, keeping the spine aligned, with anesthesia controlling the head and airway.', 'Patients are not asked to move themselves after spine surgery.', 'Two-person lifts without head support are unsafe.', 'The team turns the patient; they are not left prone to wake.'],
  'Prone patients are log-rolled supine onto the stretcher with the spine aligned.', TR);
q(T, 2, 'Why is a patient never left alone on the stretcher after leaving the OR table?',
  ['They may be drowsy and at risk of falls or airway problems', 'They need help to fill in their discharge paperwork', 'They might take the warm blankets back to the ward', 'They might leave the OR area before the surgeon sees them'],
  ['Recently anesthetized patients can fall, vomit or have airway problems and need constant observation.', 'Paperwork is not the reason.', 'Blankets are not the reason.', 'Supervision is about safety, not leaving.'],
  'Recently anesthetized patients need constant supervision.', TR);
q(T, 1, 'Before the move to the stretcher, what must be checked about the stretcher and OR table?',
  ['Both are locked and at the same height', 'Both have clean sheets of the same color', 'Both are facing the door of the room', 'Both have their side rails fully down'],
  ['Locked wheels and level surfaces stop a gap opening during transfer.', 'Sheet color does not matter.', 'Direction is not a safety check.', 'The far stretcher rail should be up to stop the patient rolling off.'],
  'Lock both surfaces and level them before transfer.', TR);
q(T, 2, 'During transport to recovery, which equipment may the patient need?',
  ['Oxygen and monitoring, as anesthesia directs', 'The surgical lights from the operating room', 'The back table with the used instruments', 'The ESU, in case more cautery is needed'],
  ['Anesthesia decides whether oxygen and monitoring are needed during transport.', 'Lights stay in the OR.', 'Used instruments go to decontamination.', 'The ESU is not taken to recovery.'],
  'Patients may need oxygen and monitoring during transport, per anesthesia.', TR);
q(T, 3, 'Who gives the handoff report to the recovery (PACU) nurse when the patient arrives?',
  ['The anesthesia provider and the circulator', 'The scrub alone, after counting the instruments', 'The patient’s family, who wait in the corridor', 'The housekeeping staff who clean the OR'],
  ['Anesthesia and the circulator give a structured handoff about the procedure, anesthesia, fluids, lines and concerns.', 'The scrub may add information but does not give the main handoff.', 'Families do not give clinical handoffs.', 'Housekeeping staff do not give clinical reports.'],
  'Anesthesia and the circulator give the PACU handoff report.', `${AORN}, patient handoff`);
q(T, 2, 'A patient with an external fixator on the leg is being moved to the stretcher. What is important?',
  ['Support the limb and frame together', 'Lift the patient by holding the fixator frame like a handle', 'Remove the fixator so the patient can be moved more easily', 'Let the leg hang off the table while the body is moved first'],
  ['The limb and frame are supported together; the frame is not used as a handle.', 'Lifting by the frame stresses the pins and fracture.', 'The fixator is part of the treatment and stays on.', 'An unsupported limb strains the fracture and pins.'],
  'Support limbs with fixators; never lift by the frame.', `${F}, orthopedic surgery`);
q(T, 2, 'What should the team watch for as the anesthetized patient is moved onto the stretcher?',
  ['The airway, breathing and vital signs', 'The color of the drapes going into the linen bag', 'The number of instruments left on the back table', 'The clock, so the transfer takes exactly one minute'],
  ['Movement can disturb breathing and blood pressure, so the airway and vital signs are watched.', 'Drape color is irrelevant.', 'Instruments are not the focus during transfer.', 'Speed is not the goal; safety is.'],
  'Watch the airway and vital signs during transfer.', TR);
q(T, 1, 'What device reduces friction when sliding a patient from the OR table to the stretcher?',
  ['A slider board or air-assisted mattress', 'A pneumatic tourniquet cuff and its pressure tubing', 'An arm board fastened to the side of the OR table', 'A Mayo stand placed between the table and stretcher'],
  ['Slider boards and air-assisted mattresses reduce friction and injury.', 'A tourniquet is not a transfer device.', 'An arm board supports an arm.', 'A Mayo stand is not a transfer aid.'],
  'Use lateral transfer devices to reduce friction and injury.', `${AORN}, safe patient handling`);

// ───────── I.C.8 Dispose of sharps (7)
T = 'I.C.8';
q(T, 1, 'When should a sharps container be replaced?',
  ['At the fill line (about three-quarters full)', 'Only when it is completely full to the top', 'Once a week, however full it is', 'When it is overflowing onto the counter'],
  ['Containers are closed and replaced at the fill line (about ¾ full) to prevent injuries.', 'Filling to the top makes items stick out and causes injuries.', 'Fill level decides replacement, not time.', 'Overflowing is a serious hazard.'],
  'Replace sharps containers at the fill line (about three-quarters full).', `${OSHA}, sharps disposal`);
q(T, 2, 'How should used suture needles be handled at the end of a case?',
  ['Counted, then put in a needle counter', 'Left loose on the Mayo stand for the cleaning staff', 'Wrapped in a sponge and put in the linen bag', 'Placed back in the suture packet and thrown in the trash'],
  ['Needles are accounted for and contained in a counter or sharps container.', 'Loose needles injure staff.', 'Linen bags are not for sharps.', 'Packets in regular trash can be punctured.'],
  'Contain used needles in a needle counter or sharps container.', `${OSHA}, sharps disposal`);
q(T, 2, 'Which practice is NOT acceptable when disposing of sharps?',
  ['Pushing sharps into a full container by hand', 'Using a one-handed technique to drop sharps in', 'Keeping the container upright and close by', 'Closing the container lid before it is moved'],
  ['Reaching into or pressing down on sharps containers causes needlesticks.', 'One-handed disposal is safe.', 'Upright, nearby containers are correct.', 'Closing before moving is correct.'],
  'Never put hands into, or force items into, sharps containers.', `${OSHA}, sharps disposal`);
q(T, 3, 'A needlestick happens while the scrub is clearing the Mayo stand. What should be done first?',
  ['Wash it with soap and water, then report it at once', 'Squeeze the wound hard and finish the cleanup before saying anything', 'Soak the finger in bleach to kill any virus present in the wound', 'Cover it with a bandage and report it at the end of the shift'],
  ['Immediate washing and prompt reporting allow evaluation and post-exposure treatment if needed.', 'Squeezing is not recommended and delay is harmful.', 'Bleach damages tissue and is not recommended.', 'Delaying reporting delays possible prophylaxis.'],
  'After a sharps injury: wash with soap and water and report immediately.', `${OSHA}, exposure incidents`);
q(T, 1, 'Where do broken glass ampules from the field go?',
  ['Into a sharps container', 'Into the linen bag', 'Into a paper recycling bin', 'Into the suction canister'],
  ['Broken glass is a sharp and goes in a puncture-resistant sharps container.', 'Linen bags can be punctured.', 'Recycling bins are not for contaminated sharps.', 'Canisters are not for sharps.'],
  'Broken glass, including ampules, goes in a sharps container.', `${OSHA}, sharps disposal`);
q(T, 2, 'Why should the scrub never recap a used needle with two hands?',
  ['Two-handed recapping often causes needlesticks', 'Recapping makes the needle impossible to count afterward', 'Recapping blunts the needle so it cannot be used again', 'Recapping wastes the plastic caps the facility needs'],
  ['Guiding a cap with one hand toward a needle held in the other causes needlesticks.', 'Counting is not the reason.', 'Needles are not reused.', 'Cost is not the reason.'],
  'Never recap two-handed; use a one-handed scoop or a safety device.', `${OSHA}, sharps safety`);
q(T, 2, 'Before instruments are sent to decontamination, who removes disposable sharps from the trays?',
  ['The person who used them (the scrub) at the point of use', 'The decontamination staff, who are trained to find them', 'The circulator, after the trays reach sterile processing', 'Nobody, because the washer removes the sharps on its own'],
  ['The user removes disposable sharps before trays leave the OR.', 'Leaving sharps for decontamination staff causes injuries.', 'Sharps are removed in the OR, not later.', 'Washers do not remove sharps.'],
  'The user removes disposable sharps at the point of use.', `${AORN}, sharps safety`);

// ───────── I.C.9 Dispose of contaminated waste and drapes (8)
T = 'I.C.9';
q(T, 2, 'Which waste goes in a red biohazard (regulated medical waste) bag?',
  ['Items that would release blood if squeezed', 'All paper wrappers from the sterile supplies', 'Every item in the OR, however clean it is', 'Unopened supplies that are past their date'],
  ['Regulated medical waste includes items that would release blood or OPIM if compressed.', 'Clean wrappers go in regular waste or recycling.', 'Putting everything in red bags is wasteful and costly.', 'Unopened expired supplies are not biohazardous.'],
  'Red bags are for items saturated with blood or OPIM, not all OR waste.', `${OSHA}, regulated waste`);
q(T, 1, 'Where do clean paper wrappers from opened supplies go?',
  ['Regular waste or recycling', 'The red biohazard bag', 'The sharps container', 'The linen bag'],
  ['Unsoiled wrappers are not biohazardous and go in regular waste or recycling.', 'Red bags are for blood-saturated items.', 'Sharps containers are for sharps.', 'Linen bags are for reusable linen.'],
  'Clean wrappers go in regular waste or recycling.', `${AORN}, waste management`);
q(T, 2, 'How should used reusable linen be bagged after a case?',
  ['In a linen bag at the point of use, with little handling', 'Shaken out over the floor to check for instruments first', 'Rinsed in the scrub sink before being bagged', 'Left on the OR table for the next case'],
  ['Soiled linen is handled as little as possible and bagged where it is used.', 'Shaking spreads contamination (though linen is checked for instruments by feel per policy).', 'Rinsing in the OR spreads contamination.', 'Used linen is never reused for another patient.'],
  'Bag soiled linen at the point of use with minimal handling.', `${OSHA}, contaminated laundry`);
q(T, 3, 'Waste from a case using chemotherapy drugs (e.g., HIPEC) needs to be discarded. What is correct?',
  ['Use the designated hazardous drug waste containers', 'Put it in regular trash, because the drug was diluted', 'Put it in a red bag, the same as blood-soaked sponges', 'Pour the remaining drug down the scrub sink drain'],
  ['Chemotherapy waste is hazardous drug waste and goes in designated (often yellow or black) containers per policy.', 'Diluted chemo is still hazardous.', 'Chemo waste has its own stream, not regular red bags.', 'Hazardous drugs are not poured down drains.'],
  'Chemotherapy waste goes in designated hazardous drug containers.', `${AORN}, hazardous drugs`);
q(T, 2, 'How is fluid in suction canisters usually disposed of at the end of a case?',
  ['With a closed system or a solidifier, per policy', 'By pouring it into the scrub sink and rinsing the sink well', 'By leaving it in the room for housekeeping to empty later', 'By pouring it into the linen bag so it soaks into the drapes'],
  ['Closed suction systems or solidifiers reduce splash exposure and follow regulated waste rules.', 'Pouring fluid in a scrub sink risks splashes and is not standard.', 'Waste is dealt with as part of turnover.', 'Linen bags are not for fluids.'],
  'Dispose of suction fluid with a closed system or solidifier per policy.', `${AORN}, waste management`);
q(T, 1, 'Why should waste bags not be overfilled?',
  ['They can split or leak', 'Overfilled bags weigh too little to move', 'Full bags make the room look too clean', 'Overfilled bags are cheaper to replace'],
  ['Overfilled bags can tear and leak, exposing staff.', 'Weight is not the issue in that way.', 'Appearance is not the reason.', 'Cost is not the reason.'],
  'Do not overfill waste bags; they can split and leak.', `${AORN}, waste management`);
q(T, 2, 'Who is responsible for sorting OR waste into the right containers at the end of a case?',
  ['The OR team, at the point of use', 'The patient, before discharge', 'Housekeeping, after the waste is mixed', 'The surgeon, during the time out'],
  ['Waste is separated correctly where it is generated, by the people who used it.', 'Patients do not sort OR waste.', 'Sorting mixed waste later is unsafe.', 'The time out is unrelated.'],
  'Sort waste at the point of use, by the people who generated it.', `${AORN}, waste management`);
q(T, 2, 'A specimen container leaks onto the counter after a case. What should be done?',
  ['Contain and clean the spill with PPE and a disinfectant, then report it', 'Wipe it with a paper towel without gloves, since it is only a small spill', 'Leave it for housekeeping to clean during terminal cleaning', 'Pour more formalin into the container to replace what leaked'],
  ['Spills of blood/OPIM or formalin are cleaned with PPE and the correct method, and reported per policy.', 'Gloves and correct cleaning are always needed.', 'Spills are dealt with straight away.', 'Adding fluid does not fix the leak or the spill.'],
  'Clean spills promptly with PPE and the right disinfectant, and report them.', `${OSHA}, spill cleanup`);

// ───────── I.C.10 Case debrief (8)
T = 'I.C.10';
q(T, 1, 'When does the surgical team debrief?',
  ['At the end of the procedure, before the patient leaves', 'At the start of the case, before the patient enters the room', 'The next day, at the weekly department meeting', 'Only after cases where a serious error happened'],
  ['The debrief (sign-out) happens at the end of the procedure, while the team is still together.', 'Before the case is the briefing and time out.', 'Debrief happens at the end of each case.', 'It is done after every case, not only after errors.'],
  'Debrief at the end of every procedure, before the patient leaves.', `${AORN}, team communication`);
q(T, 2, 'Which item is normally confirmed in the end-of-case sign-out?',
  ['The procedure, counts and specimen labels', 'The patient’s home address and phone number', 'The cost of every supply used during the case', 'The surgeon’s plans for the weekend'],
  ['Sign-out confirms the procedure performed, count status, specimen labeling and equipment issues.', 'Address details are not part of sign-out.', 'Cost is not part of sign-out.', 'Personal plans are irrelevant.'],
  'Sign-out: procedure, counts, specimen labels, equipment problems, recovery concerns.', `WHO Surgical Safety Checklist, sign-out`);
q(T, 2, 'During the debrief, the scrub mentions that a retractor blade was bent. Why is this useful?',
  ['So the instrument is repaired and it does not happen again', 'So the surgeon can be blamed for damaging it during the case', 'So the scrub does not have to count it at the next case', 'So the patient can be charged for the damaged instrument'],
  ['Reporting equipment problems at debrief gets them fixed and prevents repeat problems.', 'Debriefs are about improvement, not blame.', 'All instruments are still counted.', 'Patients are not charged for damaged instruments.'],
  'Report equipment and instrument problems at the debrief so they are fixed.', `${AORN}, team communication`);
q(T, 2, 'The scrub noticed that the surgeon used a different suture from the one on the preference card. When is this best raised?',
  ['At the debrief, so the preference card can be updated', 'Never, because preference cards cannot be changed', 'In the middle of closure, while the surgeon is suturing', 'Only if the surgeon asks the scrub about it directly'],
  ['The debrief is a good time to note preference card updates.', 'Preference cards are updated when needs change.', 'Interrupting closure is a distraction.', 'Staff should raise card updates without waiting to be asked.'],
  'Use the debrief to update preference cards.', `${F}, preference cards`);
q(T, 3, 'Why is it important for every team member, including the scrub, to speak during the debrief?',
  ['Each person may have seen problems or risks that others missed', 'It makes the debrief take longer, which shows it was done properly', 'Only the scrub knows which instruments were used during the case', 'Speaking lets each person avoid blame for any mistakes'],
  ['Team-wide input captures safety issues and improvements that one person may not see.', 'Length is not the goal.', 'Others also know which instruments were used.', 'The aim is safety and learning, not avoiding blame.'],
  'Everyone contributes to the debrief to capture all safety issues.', `${AORN}, team communication`);
q(T, 2, 'At sign-out, the circulator reads the specimen label aloud. What should the team check?',
  ['That the patient name, specimen name and side are correct', 'That the label has been written in the surgeon’s handwriting', 'That the label color matches the surgeon’s preference card', 'That the specimen weighs exactly what was expected'],
  ['Reading labels aloud catches mislabeling, a major cause of errors.', 'Handwriting is not the check.', 'Label color is not the check.', 'Weight is not the check.'],
  'Confirm specimen labels aloud at sign-out.', `${AORN}, specimen management`);
q(T, 1, 'Which concern is often shared at the debrief for the recovery team?',
  ['Key issues for the patient’s recovery', 'Who will clean the room after the case', 'The surgeon’s schedule for the next day', 'The price of the implants that were used'],
  ['Key concerns for recovery (e.g., airway, bleeding, positioning issues) are shared.', 'Room cleaning is not a recovery concern.', 'The surgeon’s schedule is unrelated.', 'Price is unrelated to patient care.'],
  'Share key recovery concerns at the debrief.', `WHO Surgical Safety Checklist, sign-out`);
q(T, 3, 'At the debrief, the circulator says the sponge count was corrected during the case. What should happen?',
  ['The team confirms and documents the final count', 'The team ignores it, since the count is now correct', 'The scrub counts again after the patient leaves', 'The surgeon reopens the wound to check for sponges'],
  ['The team confirms and documents that the final count was reconciled.', 'Count events are documented, not ignored.', 'Counts are reconciled before the patient leaves.', 'Reopening is only if the count is unresolved and imaging suggests it.'],
  'Confirm and document final count status at sign-out.', `${AORN}, prevention of retained surgical items`);

write('postop-b2');
