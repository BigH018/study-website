// Run from repo root: node scripts/authoring/postop-b1.mjs content-batches
// Postop batch 1: I.C.1 remove drapes (6), I.C.2 clean the patient (6), I.C.3 report abnormal findings (12),
// I.C.4 report medication and solution amounts (8), I.C.5 quantitative blood loss (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
// Existing POS-Q-0001..0003 keys: B, C, A → A1 B1 C1 D0.
const { q, write } = author('postop', { outDir: OUT, stateFile: 'content-batches/postop-state.json', initialKeys: [1, 1, 1, 0] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const END = `${F}, end-of-procedure care`;

// ───────── I.C.1 Remove drapes and equipment (6)
let T = 'I.C.1';
q(T, 2, 'When should the drapes be removed at the end of a procedure?',
  ['After the dressing is applied and the final count is complete', 'Before the skin is closed, so the surgeon can see the whole wound', 'As soon as the specimen is passed off, before the counts are done', 'After the patient is moved onto the stretcher in the corridor'],
  ['Drapes stay until the wound is closed, dressed and counts are reconciled, so the field stays protected.', 'The field must stay draped during closure.', 'Counts are completed before drapes are removed, so nothing is lost in them.', 'Drapes come off in the OR, before transfer.'],
  'Remove drapes only after the dressing is on and the counts are correct.', END);
q(T, 2, 'How should the scrub protect the dressing while removing the drapes?',
  ['Hold the dressing in place while peeling the drapes away', 'Pull the drapes off quickly toward the incision so they come off in one piece', 'Leave the drapes on until the patient is in the recovery room', 'Cut the drapes away with scissors directly over the dressing'],
  ['Supporting the dressing while drapes are peeled away from it stops it being pulled off.', 'Pulling toward the incision can dislodge the dressing and contaminate the wound.', 'Drapes are removed in the OR.', 'Cutting over the dressing risks injuring the patient or cutting the dressing.'],
  'Support the dressing and peel drapes away from the incision.', END);
q(T, 3, 'Why does the scrub keep the sterile setup intact until the patient has left the OR?',
  ['In case the patient must be reopened in an emergency', 'Because the counts cannot be finished until the room has been cleaned', 'Because the instruments must cool on the field before they are moved', 'So the next case can use the same setup without opening new supplies'],
  ['Keeping the field sterile allows quick re-entry if the patient deteriorates before leaving.', 'Counts are completed before the drapes come off.', 'Instruments do not need to cool on the field.', 'Each case gets a new sterile setup.'],
  'The sterile field is kept until the patient leaves the room, in case of emergency re-entry.', `${AORN}, sterile technique`);
q(T, 2, 'An adhesive incise drape is stuck firmly to the patient’s skin. How should it be removed?',
  ['Slowly and low to the skin, supporting the skin', 'Quickly in one pull, to reduce the patient’s discomfort', 'With a scalpel blade lifting the edge all the way around', 'By soaking it with alcohol prep and pulling it off upward'],
  ['Slow, low removal with skin support prevents skin tears, especially in fragile skin.', 'Fast pulling can tear or strip skin.', 'Using a blade near skin is a cutting hazard.', 'Alcohol is flammable, and pulling upward tears skin.'],
  'Remove adhesive drapes slowly, low and with the skin supported.', END);
q(T, 1, 'What should be removed from the field before the drapes are taken off?',
  ['Sharps and devices attached to the drapes', 'The patient’s safety strap and arm boards', 'The dressing that has just been applied', 'The indwelling urinary catheter bag'],
  ['Sharps and attached devices are removed first, so they are not lost in the drapes or cause injury.', 'The safety strap stays on until transfer.', 'The dressing stays on.', 'The catheter stays in place.'],
  'Clear sharps and attached devices before removing drapes.', END);
q(T, 2, 'Where should used drapes be placed as they are removed?',
  ['Rolled soiled side in, into the correct waste or linen bag', 'Thrown onto the floor so they can be gathered up after the patient leaves', 'Draped over the back table until the room is ready to be cleaned', 'Folded with the soiled side out and left on the patient’s legs'],
  ['Rolling them soiled side in contains contamination; they go straight into the right container.', 'Drapes on the floor spread contamination and are a slip hazard.', 'Used drapes must not contaminate the back table.', 'Soiled drapes are not left on the patient.'],
  'Roll drapes soiled side in and dispose of them correctly at once.', `${AORN}, standard precautions`);

// ───────── I.C.2 Postop cleaning of the patient (6)
T = 'I.C.2';
q(T, 1, 'How should dried blood and prep solution be removed from the patient’s skin after surgery?',
  ['With a warm, moist cloth, then patting the skin dry', 'With a dry, rough towel rubbed firmly over the skin', 'With alcohol prep, left to dry on the skin', 'With sterile water poured over the patient on the table'],
  ['Warm, moist cloths gently remove residue, and drying prevents skin damage and heat loss.', 'Rubbing harshly damages the skin.', 'Alcohol dries and irritates skin.', 'Pouring water soaks the linen and chills the patient.'],
  'Clean the skin gently with warm, moist cloths and dry it.', END);
q(T, 2, 'Why is the patient’s skin cleaned and dried before leaving the OR?',
  ['To remove irritants, protect the skin and keep the patient warm', 'To make sure the dressing comes off more easily in recovery', 'To sterilize the skin before the patient is moved to recovery', 'To remove the surgeon’s site marking before the patient wakes up'],
  ['Prep residue and blood can irritate skin; wet skin loses heat; cleaning also supports dignity and comfort.', 'The dressing should stay on.', 'Skin cannot be sterilized.', 'Site marking removal is not the purpose.'],
  'Postop cleaning removes irritants, protects skin and helps keep the patient warm.', END);
q(T, 2, 'While cleaning the patient after surgery, what should the team also check?',
  ['The skin for burns, pressure injuries, blisters or rashes', 'The surgical incision under the dressing for redness', 'The patient’s hair for any prep solution that was left behind', 'The patient’s nails for the color of the nail beds only'],
  ['Postop cleaning is a chance to inspect the skin for injuries such as ESU burns, pressure areas or reactions.', 'The dressing is not removed to inspect the incision.', 'Hair is not the main concern.', 'Nail beds alone do not show skin injuries.'],
  'Inspect the skin during postop cleaning and report any injury.', `${AORN}, positioning and skin safety`);
q(T, 2, 'After a lithotomy procedure, the perineum is wet with prep solution and fluid. What should be done?',
  ['Gently clean and dry the perineum and apply a clean pad if needed', 'Leave it wet, because moisture helps the area to heal faster', 'Pour alcohol over the area to make sure it is clean and sterile', 'Cover it with the used drapes so that the patient stays warm'],
  ['Cleaning and drying protects skin and dignity, with a pad for drainage if needed.', 'Moist skin breaks down more easily.', 'Alcohol irritates mucous membranes and is flammable.', 'Used drapes are contaminated.'],
  'Clean and dry the perineum after lithotomy; maintain dignity.', END);
q(T, 1, 'What is put on the patient after cleaning and before transfer?',
  ['A clean gown and warm blankets', 'The used drapes from the case', 'A fresh sterile drape only', 'Nothing until they reach recovery'],
  ['A clean gown and warm blankets protect dignity and reduce heat loss.', 'Used drapes are contaminated.', 'A sterile drape is not needed after surgery.', 'The patient should be covered and kept warm for transport.'],
  'Cover the patient with a clean gown and warm blankets.', END);
q(T, 3, 'An older patient has thin, fragile skin with tape from the drapes stuck to the arm. What is the safest way to remove it?',
  ['Peel it slowly and low, supporting the skin, or use a remover', 'Pull it quickly upward in one movement to get it over with fast', 'Leave it in place for the recovery nurse to remove much later', 'Cut the skin around the tape so that the tape lifts away easily'],
  ['Slow, low removal with skin support (or a medical adhesive remover) prevents skin tears.', 'Fast upward pulling tears fragile skin.', 'Tape is removed carefully now, not left.', 'Cutting the skin is never acceptable.'],
  'Remove tape from fragile skin slowly, low and supported, using a remover if needed.', END);

// ───────── I.C.3 Report abnormal postop findings (12)
T = 'I.C.3';
q(T, 2, 'While the drapes are removed, the scrub sees blood soaking quickly through the new dressing. What should happen?',
  ['Tell the surgeon at once, before the patient leaves', 'Add more dressing on top and say nothing about it', 'Wait to see if it stops before telling anyone', 'Tell the recovery nurse when the patient arrives'],
  ['Active bleeding may need immediate surgical attention, possibly with the sterile setup still available.', 'Hiding bleeding delays treatment.', 'Waiting can let serious bleeding continue.', 'The surgeon needs to know now, in the OR.'],
  'Report bleeding through a dressing to the surgeon immediately.', END);
q(T, 2, 'After surgery, the scrub notices a red, blistered area where the dispersive pad was. What should be done?',
  ['Report it so it is assessed and documented', 'Cover it with a new pad so the patient does not notice the area', 'Ignore it, since redness under a pad always goes away by itself', 'Clean it with alcohol and mention it only if it is still there later'],
  ['A possible burn is reported, assessed, treated and documented, and the equipment checked.', 'Hiding an injury is unsafe and unethical.', 'Blistering suggests a burn, which needs assessment.', 'Alcohol irritates and delays reporting.'],
  'Possible ESU burns are reported, assessed and documented.', `${F}, electrosurgical safety`);
q(T, 2, 'A swelling that is growing and tense appears near the incision at the end of the case. What might it be?',
  ['A hematoma, which is reported to the surgeon', 'A normal reaction that needs no attention', 'An allergic rash that is only cosmetic', 'Air trapped under the skin from the prep solution'],
  ['A growing, tense swelling suggests a collection of blood (hematoma) that may need treatment.', 'Expanding swelling is not normal.', 'A rash is flat and different.', 'Prep solution does not cause air under the skin.'],
  'A growing swelling near the wound may be a hematoma; report it.', END);
q(T, 3, 'At the end of a case, the patient develops hives and the blood pressure falls. Latex gloves were used. What is the most likely problem?',
  ['An allergic (possibly anaphylactic) reaction', 'A normal response to waking from general anesthesia', 'A reaction to the warm blankets put on the patient', 'Low blood sugar from fasting before the surgery'],
  ['Hives with hypotension suggest anaphylaxis, possibly to latex or a drug; it is an emergency.', 'Hives and falling pressure are not normal emergence.', 'Blankets do not cause hives and shock.', 'Low blood sugar does not cause hives.'],
  'Hives with hypotension suggest anaphylaxis; alert the team immediately.', `${AORN}, latex allergy`);
q(T, 2, 'When a pneumatic tourniquet is released at the end of an extremity case, which finding should be reported?',
  ['The limb stays pale, cold or without a pulse', 'The limb becomes pink as blood returns', 'The skin under the cuff is slightly marked', 'The patient’s heart rate changes slightly afterward'],
  ['A limb that does not reperfuse may have a vascular problem and needs urgent assessment.', 'Pinking up is normal reperfusion.', 'Mild marking from the cuff is expected, though skin should still be checked.', 'Small heart-rate changes after release are common.'],
  'Report a limb that stays pale, cold or pulseless after tourniquet release.', `${F}, pneumatic tourniquet`);
q(T, 1, 'To whom does the scrub report an abnormal finding on the patient at the end of surgery?',
  ['The surgeon and the circulator', 'The patient’s family', 'The hospital switchboard', 'The next scrub on duty that day'],
  ['The surgeon and circulator can act on and document the finding.', 'Family are informed by the surgeon or team, not by the scrub first.', 'The switchboard is not involved.', 'The next scrub is not responsible for this patient.'],
  'Report abnormal findings to the surgeon and circulator for action and documentation.', END);
q(T, 2, 'After a long prone case, the patient’s face is swollen and there is a red mark on the cheek. What should happen?',
  ['Report it so pressure areas are assessed and documented', 'Cover it with makeup so the family is not upset', 'Ignore it, because prone patients always look like this', 'Massage it hard to make the redness go away quickly'],
  ['Redness over a pressure point may be a pressure injury and is reported and documented.', 'Hiding findings is inappropriate.', 'Pressure marks still need assessment.', 'Massaging a pressure area can cause more damage.'],
  'Report pressure marks after prone positioning; do not massage them.', `${AORN}, positioning`);
q(T, 2, 'Why are abnormal postop findings documented, not only reported verbally?',
  ['So there is a record for care and quality review', 'So the scrub can be paid for the extra time it takes', 'So the surgeon can bill for an additional procedure', 'So the patient cannot complain about it later on'],
  ['Documentation supports continuity of care, follow-up and safety improvement.', 'Pay is not the reason.', 'Billing is not the reason.', 'The purpose is safety and accuracy, not avoiding complaints.'],
  'Findings are documented for continuity of care and quality review.', `${AORN}, documentation`);
q(T, 3, 'The scrub sees a skin blister under where the prep solution pooled near the patient’s hip. What is the likely cause?',
  ['A chemical burn from prep solution held against the skin', 'A pressure injury caused by the dispersive pad on the thigh', 'An allergy to the warm blankets used at the end of the case', 'Normal sweating under the drapes during the long procedure'],
  ['Pooled prep solution held against skin can cause chemical burns; this is reported and documented.', 'The pad site would be on the thigh, not where solution pooled.', 'Blankets do not cause localized blisters.', 'Sweating does not cause blisters.'],
  'Prep pooling can cause chemical burns; report and document them.', `${AORN}, patient skin antisepsis`);
q(T, 1, 'Which of these is an abnormal finding that should be reported at the end of a case?',
  ['A rash spreading across the chest', 'A dry, intact dressing on the wound', 'Warm, pink fingers and toes', 'Steady vital signs on the monitor'],
  ['A spreading rash may signal an allergic reaction.', 'A dry, intact dressing is expected.', 'Warm, pink fingers show good circulation.', 'Steady vital signs are reassuring.'],
  'Rashes, bleeding, hematomas, burns and pressure marks are reported.', END);
q(T, 2, 'A urinary catheter bag shows dark red urine at the end of a pelvic procedure. What should the scrub do?',
  ['Report it, since it may mean a bladder injury', 'Empty the bag quickly so the color does not upset the recovery staff', 'Ignore it, because urine is always dark red after any surgery', 'Flush the catheter with saline from the back table before leaving'],
  ['Hematuria after pelvic surgery can mean bladder or ureter injury and should be reported.', 'Emptying the bag hides a finding.', 'Bloody urine is not a normal finding.', 'Catheter management is done on the surgeon’s order, not by the scrub alone.'],
  'Report hematuria after pelvic surgery; it may signal urinary tract injury.', END);
q(T, 3, 'At the end of a case, the patient is shivering and their temperature is 35 °C (95 °F). What is this?',
  ['Hypothermia, reported and treated with active warming', 'Malignant hyperthermia, which is treated with dantrolene', 'A normal finding that needs no treatment at all', 'A sign that the patient is allergic to the anesthetic'],
  ['A core temperature below 36 °C is hypothermia; it raises bleeding, infection and cardiac risk and is treated with warming.', 'MH causes a rise in temperature, not a fall.', 'Hypothermia needs treatment.', 'Shivering with a low temperature is not an allergy sign.'],
  'Postop hypothermia (< 36 °C) is reported and actively treated.', `${AORN}, hypothermia prevention`);

// ───────── I.C.4 Report medication and solution amounts (8)
T = 'I.C.4';
q(T, 2, 'Why must the scrub report the total amount of local anesthetic used on the field?',
  ['So the total dose is recorded and kept below the maximum', 'So the pharmacy knows how many vials to bill to the surgeon’s office', 'So that the next case can use the same amount of local anesthetic', 'So the anesthesia provider can give the same dose again in recovery'],
  ['Local anesthetics have maximum doses; the amount used is recorded for safety (toxicity risk) and the record.', 'Billing is not the safety reason.', 'Doses are case-specific.', 'Recovery dosing is a separate decision.'],
  'The total local anesthetic used is reported and recorded because of toxicity limits.', `${AORN}, medication safety`);
q(T, 2, 'Why is the volume of irrigation used during a case reported?',
  ['So it can be subtracted from suction totals', 'So the patient can be charged for every liter of saline used', 'So the irrigation can be reused on the next patient', 'So the scrub knows how much to pour at the next case'],
  ['Irrigation collected in suction must be subtracted to estimate blood loss accurately.', 'Charges are not the safety reason.', 'Irrigation is never reused between patients.', 'Volumes vary by case.'],
  'Irrigation used is reported so suction totals can be corrected for blood loss.', `${F}, blood loss measurement`);
q(T, 3, 'During a hysteroscopy, the irrigating fluid deficit is rising. Why must this be monitored and reported?',
  ['Absorbed fluid can cause overload and low sodium', 'Fluid lost to the floor makes the room slippery for the team', 'A rising deficit shows the patient is bleeding heavily from the uterus', 'The deficit tells the surgeon when the hysteroscope needs cleaning'],
  ['Absorbed distension fluid can cause overload and, with hypotonic fluids, dangerous hyponatremia; limits guide stopping the procedure.', 'Floor spills matter, but the deficit is about absorption.', 'The deficit measures fluid absorbed, not blood loss.', 'It does not relate to scope cleaning.'],
  'Hysteroscopic fluid deficit is monitored because absorption can cause overload and hyponatremia.', `${F}, hysteroscopy`);
q(T, 1, 'Who records the medications and solutions used during the case?',
  ['The circulator, with totals confirmed by the scrub', 'The surgeon, in the operative note only', 'The scrub, on the back table count sheet', 'The patient’s family, on the consent form'],
  ['The circulator documents medications and solutions, using amounts confirmed with the scrub.', 'The surgeon may mention them, but the circulator records them.', 'The count sheet is for counted items.', 'Families do not record medications.'],
  'The circulator records medication and solution totals confirmed with the scrub.', `${AORN}, documentation`);
q(T, 2, 'How does the scrub keep track of how much of a medication was used on the field?',
  ['By knowing how much was received and how much is left at the end', 'By guessing from how long the surgeon spent injecting the drug', 'By asking the patient after surgery how much they remember', 'By reading the label on the empty vial left on the back table'],
  ['Amount used = amount received minus amount remaining, which is reported at the end.', 'Guessing is unsafe.', 'The patient cannot know this.', 'Vials stay with the circulator; the field cup or syringe is what is measured.'],
  'Track field medications: amount received minus amount left = amount used.', `${AORN}, medication safety`);
q(T, 2, 'At the end of a TURP, which fluid amount is especially important to report?',
  ['The irrigation used and returned, since absorption causes overload', 'The amount of local anesthetic, because TURP is always done under local only', 'The volume of saline used to wipe the instruments during the procedure', 'The amount of prep solution, because it is absorbed through the urethra'],
  ['Irrigation absorbed through open prostatic veins can cause fluid overload and electrolyte problems (TURP syndrome).', 'TURP is usually under spinal or general anesthesia.', 'Instrument wiping uses sterile water and is not tracked this way.', 'Prep solution absorption is not the key concern.'],
  'Irrigation in and out is tracked during TURP to detect absorption.', `${F}, genitourinary surgery – TURP`);
q(T, 2, 'Heparinized saline was used on the field during a vascular case. What should the scrub report?',
  ['The amount used, so the heparin given is part of the record', 'Nothing, since heparin on the field is not counted as a drug', 'Only the color of the solution at the end of the case', 'Only whether the cup was empty when the case finished'],
  ['Heparin in irrigation is still a drug given to the patient, so the amount used is recorded.', 'All drugs on the field are tracked.', 'Color does not tell the amount.', 'An empty cup does not show how much was given.'],
  'Drug-containing solutions such as heparinized saline are tracked and reported.', `${AORN}, medication safety`);
q(T, 3, 'Contrast medium was injected several times during a cholangiogram. Why is the total amount reported?',
  ['Contrast can harm the kidneys and cause reactions', 'Contrast is radioactive, so every milliliter needs to be logged for disposal', 'Contrast is used to estimate blood loss at the end of the procedure', 'Contrast amounts decide how long the patient must stay in recovery'],
  ['Contrast agents can affect renal function and cause allergic reactions, so the total given is documented.', 'Iodinated contrast is not radioactive.', 'Contrast is not used to estimate blood loss.', 'Recovery time depends on the patient, not contrast volume.'],
  'Report and document contrast volumes because of renal and allergy risks.', `${F}, radiology in surgery`);

// ───────── I.C.5 Quantitative blood loss (8)
T = 'I.C.5';
q(T, 1, 'In quantitative blood loss (QBL), how is the weight of blood-soaked sponges converted to blood volume?',
  ['1 gram of extra weight equals 1 mL of blood', '1 gram of extra weight equals 10 mL of blood', '10 grams of extra weight equal 1 mL of blood', '1 gram of total weight equals 2 mL of blood'],
  ['Blood weighs about the same as water, so 1 g of added weight ≈ 1 mL.', 'This would greatly overestimate.', 'This would greatly underestimate.', 'The dry weight must be subtracted, and the ratio is 1:1.'],
  'QBL: (wet weight − dry weight) in grams ≈ blood loss in mL.', `${AORN}, quantitative blood loss`);
q(T, 2, 'The suction canister holds 1,200 mL. During the case 700 mL of irrigation was used. About how much blood is in the canister?',
  ['500 mL', '1,900 mL', '1,200 mL', '700 mL'],
  ['Subtract irrigation from the canister total: 1,200 − 700 = 500 mL.', 'Irrigation is subtracted, not added.', 'This ignores the irrigation in the canister.', 'That is the irrigation volume, not the blood.'],
  'Blood in suction = canister volume − irrigation used.', `${AORN}, quantitative blood loss`);
q(T, 2, 'Why is quantitative blood loss preferred to visual estimation?',
  ['Measuring is more accurate than estimating by eye', 'Measuring is faster because sponges are never weighed', 'Visual estimates always overestimate blood loss', 'Visual estimates are not allowed in the record'],
  ['Visual estimates are often inaccurate; weighing and measuring give a better figure.', 'Weighing takes some time; accuracy is the benefit.', 'Visual estimates often underestimate, especially large losses.', 'They are recorded but are less accurate.'],
  'QBL is more accurate than visual estimation, which often underestimates large losses.', `${AORN}, quantitative blood loss`);
q(T, 3, 'During a cesarean section, why is amniotic fluid measured and suctioned separately before the placenta is delivered?',
  ['So it is not counted as blood in the QBL', 'So the baby’s blood type can be tested from the fluid', 'So the fluid can be returned to the mother afterward', 'So the surgeon can see when the uterus is fully empty'],
  ['Amniotic fluid would falsely raise the blood loss figure; it is separated or measured first.', 'Blood typing is done on cord blood.', 'Amniotic fluid is not returned.', 'This is not how the surgeon judges the uterus.'],
  'Separate amniotic fluid from blood when calculating QBL in cesarean delivery.', `${AORN}, obstetric hemorrhage`);
q(T, 2, 'Ten laparotomy sponges weigh 900 g when wet. Their dry weight is 200 g. What is the blood loss in the sponges?',
  ['700 mL', '900 mL', '1,100 mL', '200 mL'],
  ['900 g − 200 g = 700 g ≈ 700 mL.', 'This forgets to subtract the dry weight.', 'Dry weight is subtracted, not added.', 'That is the dry weight.'],
  'Sponge blood loss = wet weight − dry weight.', `${AORN}, quantitative blood loss`);
q(T, 1, 'Where is blood loss collected and measured from during QBL?',
  ['Suction, weighed sponges and soaked drapes', 'Only from the blood pressure readings', 'Only from the patient’s hemoglobin', 'Only from the color of the urine bag'],
  ['QBL adds blood from suction (minus irrigation), weighed sponges and soaked materials.', 'Blood pressure is not a volume measure.', 'Hemoglobin changes lag and do not measure volume directly.', 'Urine color does not measure blood loss.'],
  'QBL combines suction, weighed sponges and other soaked materials.', `${AORN}, quantitative blood loss`);
q(T, 2, 'Who usually totals the QBL and tells the team?',
  ['The circulator, using the scrub’s data', 'The surgeon alone, from what they see in the wound', 'The patient’s family, from the recovery records', 'The anesthesia provider, from the blood pressure'],
  ['The circulator calculates QBL using measurements and the scrub’s information on irrigation and sponges.', 'The surgeon’s view alone is an estimate, not QBL.', 'Families are not involved.', 'Blood pressure does not measure blood loss.'],
  'The circulator calculates QBL with the scrub’s input.', `${AORN}, quantitative blood loss`);
q(T, 3, 'Why should the team know the running blood loss during a case, not only at the end?',
  ['So fluid or blood can be replaced in time', 'So that the case can be stopped at exactly 500 mL every time', 'So the circulator can order more sponges before running out', 'So the hospital can bill for blood products before they are used'],
  ['Timely blood loss figures guide fluid and blood replacement and surgical decisions.', 'There is no fixed stopping point.', 'Supply is not the main reason.', 'Billing is not the reason.'],
  'Ongoing QBL guides timely resuscitation and decisions.', `${AORN}, quantitative blood loss`);

write('postop-b1');
