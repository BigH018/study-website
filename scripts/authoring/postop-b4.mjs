// Run from repo root: node scripts/authoring/postop-b4.mjs content-batches
// Postop batch 4 (bank doubling): I.C.1 remove drapes (7), I.C.2 clean patient (6), I.C.3 abnormal findings (12),
// I.C.4 report meds/solutions (8), I.C.5 QBL (9), I.C.6 positioning devices (5), I.C.7 transfer to stretcher (11).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('postop', { outDir: OUT, stateFile: 'content-batches/postop-state.json', initialKeys: [30, 30, 30, 30] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── I.C.1 Remove drapes (7)
let N = 'I.C.1';
q(N, 2, 'Before pulling the drapes off, what should the team check about drains and lines?',
  ['Where they run, so the drapes don’t pull them out', 'That they are clamped and cut short to the skin', 'That they are taped to the drapes so they come off together', 'Nothing, since drains are always sutured very securely'],
  ['Knowing where drains, catheters and IV lines run prevents dislodging them as drapes come off.', 'Drains aren’t cut short at drape removal.', 'Taping them to drapes would pull them out.', 'Sutures can still pull through.'],
  'Remove drapes slowly while protecting drains, lines and the dressing.', F('postoperative care'));
q(N, 2, 'A drape has a fluid collection pouch. What is done with the fluid before the drapes are removed?',
  ['It is measured for blood loss, then disposed of safely', 'It is poured onto the floor drain beside the OR table', 'It is left in the pouch and thrown away without measuring', 'It is suctioned back into the patient’s body cavity'],
  ['Pouch fluid is part of the blood and fluid loss and is measured before disposal.', 'Fluid isn’t poured onto the floor.', 'Unmeasured fluid makes QBL inaccurate.', 'Fluid isn’t returned to the patient.'],
  'Account for all fluid (pouches, canisters, sponges) before drapes are removed.', F('blood loss measurement'));
q(N, 2, 'At the end of the case, what is done with the Mayo stand and back table before the drapes come off?',
  ['They are moved away but kept sterile until the patient leaves', 'They are broken down at once and taken to decontamination', 'They are pushed against the patient to hold the drapes down', 'They are uncovered so that the circulator can count everything again'],
  ['They are moved clear for access but kept intact in case of an emergency return to surgery.', 'Breaking down before the patient leaves removes the backup setup.', 'They never rest on the patient.', 'Counts are already complete.'],
  'Keep the sterile setup until the patient has left the room.', F('postoperative care'));
q(N, 1, 'Who usually removes the drapes at the end of a case?',
  ['The scrub, still gowned and gloved, with the circulator helping', 'The surgeon alone, after taking off the gown and gloves', 'The anesthesia provider, after the patient is extubated', 'Environmental services staff, after the patient leaves the room'],
  ['The scrub removes the soiled drapes, with help, while protecting the patient and dressing.', 'The surgeon may help but doesn’t usually do it alone.', 'Anesthesia manages the airway.', 'Drapes are removed before the patient leaves.'],
  'Drape removal is a team task, led by the scrub.', F('postoperative care'));
q(N, 2, 'Why are drapes checked before they are thrown away?',
  ['Instruments or counted items may be caught in them', 'They must be weighed for the hospital laundry bill', 'They are folded and saved for use in the next case', 'They must be signed by the surgeon before disposal'],
  ['Instruments and other items can be rolled up in drapes and lost.', 'Laundry billing isn’t the reason.', 'Used drapes aren’t reused like that.', 'No signature is needed.'],
  'Check drapes and linen for instruments before disposal.', F('postoperative care'));
q(N, 2, 'As the head drape is lowered at the end of a case, what must the team be careful not to disturb?',
  ['The airway, IV lines and monitors', 'The dressing on the patient’s lower leg', 'The labels on the specimen containers', 'The suction canister on its wall mount bracket'],
  ['Anesthesia’s airway, lines and monitors are near the head and are easily dislodged.', 'The leg dressing is far from the head drape.', 'Specimens aren’t at the head of the table.', 'The canister isn’t near the head drape.'],
  'Coordinate with anesthesia when removing the head drape.', F('postoperative care'));
q(N, 2, 'Why are drapes rolled off slowly instead of pulled off quickly?',
  ['Fast pulling can spread fluid and dislodge drains or lines', 'Fast pulling makes the drapes tear and they cost more to replace', 'Slow removal keeps the drapes sterile for the next case', 'Slow removal lets the patient wake up more gradually'],
  ['Rolling drapes gently contains fluids and protects tubes and the dressing.', 'Cost isn’t the main reason.', 'Used drapes aren’t sterile.', 'Wake-up isn’t controlled by drape removal.'],
  'Roll drapes soiled side in, slowly, away from the incision.', F('postoperative care'));

// ───────── I.C.2 Clean the patient (6)
N = 'I.C.2';
q(N, 1, 'When cleaning the skin around a fresh dressing, what should be avoided?',
  ['Disturbing or wetting the dressing', 'Drying the skin with a clean towel', 'Using warm water on the skin', 'Checking the skin for any marks'],
  ['The dressing must stay intact and dry over the incision.', 'Drying the skin is correct.', 'Warm water is fine.', 'Checking the skin is correct.'],
  'Clean around the dressing without disturbing it.', F('postoperative care'));
q(N, 2, 'Tape residue is left on the skin near the incision. What should be used to remove it?',
  ['A gentle adhesive remover, away from the incision', 'Alcohol rubbed hard over the incision and the residue', 'Hot water poured straight onto the incision site', 'A scrub brush used firmly over the whole area until clean'],
  ['A gentle, approved adhesive remover avoids irritating skin and the wound.', 'Alcohol on the incision stings and irritates.', 'Hot water risks burns and wets the dressing.', 'Brushing damages the skin.'],
  'Use gentle methods and approved products to remove adhesive.', F('postoperative care'));
q(N, 2, 'How is the tape over the patient’s eyes removed at the end of the case?',
  ['Gently, then the eyes are checked for injury', 'Quickly in one pull, so the patient doesn’t feel it', 'Left in place for the PACU nurse to remove later on', 'Peeled with the eyelids held open by the scrub'],
  ['Gentle removal protects lids and lashes; the eyes are checked for redness or abrasion.', 'A quick pull can injure the lids and lashes.', 'It is removed in the OR so the eyes can be checked.', 'Holding the lids open risks injury.'],
  'Remove eye tape gently and check for corneal injury.', AORN('positioning the patient'));
q(N, 2, 'How is the perineum of a female patient cleaned after a vaginal procedure?',
  ['From front to back, with a clean area for each wipe', 'From back to front, so the anal area is cleaned first', 'In circles, starting at the anus and moving outward', 'With one cloth used several times over the whole perineal area'],
  ['Front-to-back cleaning avoids moving bacteria from the anus to the urethra and vagina.', 'Back to front spreads contamination.', 'Starting at the anus spreads contamination.', 'Reusing the same area spreads organisms.'],
  'Perineal care: front to back, clean area each stroke.', F('postoperative care'));
q(N, 2, 'Why is an infant kept covered as much as possible while being cleaned after surgery?',
  ['Infants lose heat quickly and become hypothermic', 'Infants are allergic to most cleaning solutions', 'Infants must not be touched by more than one person', 'Infants need their skin to stay wet after surgery'],
  ['Large surface area and little fat make infants lose heat fast.', 'Allergy isn’t the reason.', 'Several people can safely help.', 'Skin is dried, not left wet.'],
  'Keep pediatric patients warm during all postop care.', F('pediatric surgery'));
q(N, 2, 'Before cleaning the patient, what should the scrub do with the gloves used during the case?',
  ['Change them for a pair of clean gloves', 'Keep them on, since they are sterile', 'Rinse them in the saline basin first', 'Remove them and clean bare-handed'],
  ['Gloves soiled during the case are replaced with clean gloves for patient care.', 'Gloves used in the case are soiled, no longer sterile.', 'Rinsing doesn’t clean them.', 'Gloves are worn for Standard Precautions.'],
  'Use clean gloves for postoperative patient cleaning.', 'CDC, Standard Precautions');

// ───────── I.C.3 Abnormal findings (12)
N = 'I.C.3';
q(N, 2, 'After a long case, a red area that doesn’t blanch is found over the sacrum. What is it, and what should happen?',
  ['A possible pressure injury, to be reported', 'Normal redness, which will fade in a few minutes', 'A prep allergy, to be washed off with saline', 'A bruise from the safety strap, which needs no report at all'],
  ['Non-blanching redness over a bony prominence suggests a pressure injury and is reported.', 'Non-blanching redness isn’t normal.', 'Its location and type point to pressure, not prep.', 'Skin injuries are always reported.'],
  'Report and document skin changes over pressure points.', AORN('positioning the patient'));
q(N, 2, 'In the PACU, a patient complains of a gritty, painful eye after general anesthesia. What is a likely cause?',
  ['A corneal abrasion', 'A detached retina', 'An allergic rash', 'A cataract forming'],
  ['Corneal abrasion is a common anesthesia-related eye injury, causing pain and a gritty feeling.', 'Retinal detachment causes flashes and vision loss, not grittiness.', 'A rash isn’t an eye surface injury.', 'Cataracts form slowly and aren’t painful.'],
  'Protect eyes during anesthesia; report eye complaints.', AORN('positioning the patient'));
q(N, 2, 'After a long lithotomy case, the patient can’t lift the front of the foot. Which nerve injury is suspected?',
  ['The common peroneal (fibular) nerve', 'The femoral nerve in the groin', 'The ulnar nerve at the elbow', 'The radial nerve in the upper arm'],
  ['Pressure at the lateral knee (stirrup post) injures the peroneal nerve, causing foot drop.', 'Femoral injury weakens hip flexion and knee extension.', 'The ulnar nerve affects the hand.', 'The radial nerve affects the wrist.'],
  'Report suspected nerve injuries and the position used.', AORN('positioning the patient'));
q(N, 2, 'After surgery, the patient reports numbness of the little and ring fingers. Which nerve may have been compressed?',
  ['The ulnar nerve', 'The median nerve', 'The sciatic nerve', 'The phrenic nerve'],
  ['The ulnar nerve supplies the little and ring fingers and is vulnerable at the elbow.', 'The median nerve supplies the thumb side.', 'The sciatic nerve is in the leg.', 'The phrenic nerve supplies the diaphragm.'],
  'Ulnar injury: little and ring fingers; pad elbows and supinate the forearm.', AORN('positioning the patient'));
q(N, 3, 'At the end of a laparoscopic case, the patient’s oxygen saturation drops and breath sounds are reduced on one side. What may this be?',
  ['A pneumothorax or capnothorax', 'Normal post-insufflation pain', 'A mild allergic skin rash', 'Low blood sugar after fasting'],
  ['Gas can track into the chest during laparoscopy, collapsing a lung; this is urgent.', 'Shoulder pain is common, but low saturation isn’t normal.', 'A rash doesn’t cause these signs.', 'Hypoglycemia doesn’t reduce breath sounds.'],
  'Report any change in breathing or oxygen saturation to anesthesia at once.', F('minimally invasive surgery'));
q(N, 3, 'After a laparoscopy, the skin of the chest and neck crackles when pressed. What is this?',
  ['Subcutaneous emphysema from trapped CO₂', 'An allergic reaction to the skin prep that was used', 'A hematoma forming under the port sites', 'A normal finding that doesn’t need reporting'],
  ['CO₂ can track into subcutaneous tissue, causing crepitus; it is reported and monitored.', 'Allergy doesn’t cause crackling.', 'A hematoma is swelling, not crepitus.', 'It should be reported.'],
  'Crepitus after laparoscopy = subcutaneous emphysema; report it.', F('minimally invasive surgery'));
q(N, 3, 'After a femoral bypass, the foot on that side is cold, pale and has no pulse. What should happen?',
  ['Tell the surgeon at once, since the graft may be blocked', 'Cover the foot with a warm blanket and reassess tomorrow', 'Raise the leg on two pillows and wait for color to return', 'Massage the foot firmly to bring back the circulation'],
  ['Signs of acute ischemia after vascular surgery need immediate surgical attention.', 'Waiting risks limb loss.', 'Raising the leg can worsen arterial ischemia.', 'Massage doesn’t fix a blocked graft.'],
  'Report the “6 Ps” of ischemia immediately.', F('peripheral vascular surgery'));
q(N, 2, 'At the end of the case, a surgical drain is filling quickly with bright red blood. What should be done?',
  ['Report it to the surgeon right away', 'Empty it and write down the amount later', 'Clamp the drain so it stops filling', 'Remove the drain to check the wound'],
  ['Rapid bright red output suggests active bleeding and must be reported.', 'Delay risks serious bleeding.', 'Clamping hides the problem and can cause a hematoma.', 'Only the surgeon decides on drain removal.'],
  'Watch drain output; report sudden, bright red bleeding.', F('drains'));
q(N, 3, 'Just after extubation, the patient’s lips and tongue swell and they sound hoarse. What should happen?',
  ['Alert anesthesia at once, as this may be angioedema of the airway', 'Give the patient a drink of cold water to help soothe it', 'Wait until the PACU, as swelling is normal after surgery', 'Remove the dressing and look for a reaction at the wound'],
  ['Facial and tongue swelling can block the airway and is an emergency.', 'Nothing is given by mouth, and it doesn’t treat the cause.', 'This swelling isn’t normal.', 'The airway is the priority.'],
  'Airway swelling after surgery is an emergency.', F('anesthesia complications'));
q(N, 1, 'A small skin tear is found where tape was removed. What should be done?',
  ['Report and document it so it can be cared for', 'Cover it with new tape and say nothing about it', 'Ignore it, since skin tears always heal by themselves', 'Rub alcohol on it to keep it from getting infected'],
  ['Skin injuries are documented and treated.', 'Taping over it hides it and can tear more skin.', 'All injuries are reported.', 'Alcohol damages the tissue.'],
  'Document and report all skin injuries, however small, for follow-up care.', AORN('patient safety'));
q(N, 2, 'At the end of the case, the area around the patient’s IV site is swollen and cool. What should be done?',
  ['Tell anesthesia: the IV may have infiltrated', 'Massage the swelling to push the fluid away', 'Raise the IV bag higher to make it run in faster', 'Leave it for the PACU nurse to look at later'],
  ['Swelling and coolness at the site suggest fluid entering the tissue; anesthesia must assess it.', 'Massage doesn’t help and can harm.', 'Running faster worsens infiltration.', 'It needs attention now.'],
  'Report IV site problems such as infiltration to anesthesia right away.', F('postoperative care'));
q(N, 2, 'A red, warm area is found on the skin under a forced-air warming blanket. What should be done?',
  ['Report it as a possible thermal injury', 'Turn the warmer higher to even it out', 'Ignore it, since warmers can’t burn skin', 'Cover it with the blanket and move on'],
  ['Warming devices can burn skin, especially if misused; the area is reported.', 'Higher heat worsens injury.', 'Warmers can cause burns.', 'It must be reported and assessed.'],
  'Report possible burns from any warming or electrical device for assessment.', AORN('hypothermia prevention'));

// ───────── I.C.4 Report medications and solutions (8)
N = 'I.C.4';
q(N, 1, 'Topical thrombin was used on the field. What should be reported at the end of the case?',
  ['The amount used and its strength', 'Only that “some thrombin” was used', 'Nothing, since it is a topical agent', 'The color of the thrombin solution'],
  ['Any medication used on the field is documented by amount and strength.', 'Vague reporting isn’t enough.', 'Topical agents are still documented.', 'Color isn’t relevant.'],
  'Report all field medications with amount and strength.', AORN('medication safety'));
q(N, 2, 'The surgeon injected 15 mL of 0.25% bupivacaine with epinephrine. What should the scrub report?',
  ['The drug, strength, epinephrine and volume used', 'Only the total volume of fluid used on the field', 'Only the brand name of the anesthetic used', 'Only that a local anesthetic was injected'],
  ['The record needs the drug, concentration, additives and volume to know the dose.', 'Volume alone doesn’t give the dose.', 'Brand alone isn’t enough.', 'More detail is needed.'],
  'Dose = concentration × volume; report both.', AORN('medication safety'));
q(N, 2, 'At the end of a knee arthroscopy, the surgeon injected a steroid into the joint. What should be reported?',
  ['The drug, dose and injection site', 'Only the time the injection was given', 'Nothing, since steroids aren’t controlled', 'Only the size of the needle that was used for it'],
  ['All medications given are documented by drug, dose and route or site.', 'Time alone isn’t enough.', 'All medications are documented, controlled or not.', 'Needle size isn’t the key information.'],
  'Report every medication given from the field.', AORN('medication safety'));
q(N, 2, 'A syringe of local anesthetic was drawn up but never used. How is it reported?',
  ['As wasted, not as given to the patient', 'As given, since it was on the field', 'Not at all, since it wasn’t injected', 'As given, but only if it was opened on the field'],
  ['Only what was given is charted as given; the rest is documented as wasted per policy.', 'Reporting it as given overstates the dose.', 'It is still accounted for.', 'Opening doesn’t mean it was given.'],
  'Distinguish given from wasted medications.', AORN('medication safety'));
q(N, 2, 'Why is the total arthroscopy fluid used reported at the end of a long shoulder case?',
  ['Fluid can be absorbed and affect fluid balance', 'Fluid is charged to the surgeon at the end of each case on the list', 'Fluid is reused in the next case if any is left over', 'Fluid volume shows how long the case actually took'],
  ['Large volumes can extravasate into tissues; the team tracks in and out.', 'Billing isn’t the clinical reason.', 'Fluid isn’t reused.', 'Volume isn’t a timer.'],
  'Track irrigation and distension fluid in and out.', F('orthopedic surgery'));
q(N, 2, 'During a myomectomy, dilute vasopressin was injected. Why must the total be reported?',
  ['It can raise blood pressure and affect the heart', 'It is a hemostatic agent left in the wound', 'It is billed by the milliliter to the patient', 'It turns the urine blue for several hours afterward'],
  ['Vasopressin is a powerful vasoconstrictor with cardiovascular effects; the dose is recorded.', 'It is injected, not left as a hemostat.', 'Billing isn’t the clinical reason.', 'That describes methylene blue.'],
  'Report vasoactive drugs given from the field.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, vasoconstrictors');
q(N, 2, 'An antibiotic was injected into the eye at the end of cataract surgery. What should be documented?',
  ['The drug, the dose and the route used', 'Only that the eye surgery went well', 'Only the type of lens that was implanted in the eye', 'Nothing, since it was a tiny amount'],
  ['All medications, however small, are documented with drug, dose and route.', 'Outcome isn’t medication documentation.', 'The lens is an implant record, not a drug record.', 'Small amounts are still documented.'],
  'Document every medication, including intraocular ones.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, ophthalmic agents');
q(N, 3, 'At the end of a case, the amount of local anesthetic left doesn’t match what was received and used. What should the scrub do?',
  ['Report the discrepancy before the record is closed', 'Write down the expected amount so the numbers match', 'Pour the leftover away and say the full amount was used', 'Say nothing, since small differences don’t matter'],
  ['Discrepancies are reported and resolved so the dose given is accurate.', 'Changing numbers falsifies the record.', 'Discarding hides the problem.', 'Discrepancies can matter for safety.'],
  'Medication totals must be accurate; report discrepancies.', AORN('medication safety'));

// ───────── I.C.5 Quantitative blood loss (9)
N = 'I.C.5';
q(N, 2, 'Before weighing bloody sponges, what must be known?',
  ['Their dry weight, so it can be subtracted', 'Their color, to judge how much blood they hold', 'Their size in inches, to estimate blood loss', 'Their brand, to find the price for billing'],
  ['Subtracting dry weight leaves the weight of absorbed blood and fluid.', 'Color estimates are inaccurate.', 'Size isn’t used to calculate blood.', 'Price isn’t relevant.'],
  'QBL: wet weight − dry weight = mL of fluid (1 g ≈ 1 mL).', F('blood loss measurement'));
q(N, 3, 'After a cesarean, what blood loss is generally considered a postpartum hemorrhage?',
  ['1,000 mL or more', '100 mL or more', '250 mL or more', '5,000 mL or more'],
  ['Current US definitions use a cumulative blood loss of 1,000 mL or more (or loss with signs of hypovolemia).', '100 mL is normal.', '250 mL is normal.', '5,000 mL is massive hemorrhage, far beyond the threshold.'],
  'Postpartum hemorrhage: ≥ 1,000 mL cumulative loss; QBL helps recognize it early.', 'ACOG, postpartum hemorrhage');
q(N, 2, 'Why should bloody sponges be weighed promptly?',
  ['Fluid evaporates, which makes the weight too low', 'Blood becomes heavier as it dries in the sponges', 'The scale only works for a few minutes after a case', 'Sponges can’t be counted after they have been weighed'],
  ['Evaporation over time underestimates blood loss.', 'Drying makes them lighter, not heavier.', 'Scales work any time.', 'Counting and weighing go together.'],
  'Weigh sponges promptly, before evaporation, for an accurate QBL.', F('blood loss measurement'));
q(N, 3, 'Some lap sponges were soaked in irrigation before being used. How does this affect QBL?',
  ['The absorbed irrigation must be accounted for', 'It doesn’t matter, since saline weighs nothing at all on the scale', 'It makes the blood loss lower than it really was', 'It means the sponges can’t be weighed at all'],
  ['Saline in sponges adds weight that isn’t blood, so it is subtracted or the sponges are weighed dry before use.', 'Saline has weight.', 'Extra fluid makes it look higher, not lower.', 'They can still be weighed with a correction.'],
  'Account for any non-blood fluid in sponges and canisters.', F('blood loss measurement'));
q(N, 1, 'Where is the final QBL recorded?',
  ['In the intraop record and in the handoff', 'On the count board, which is then wiped clean', 'On the suction canister label only', 'Nowhere, as long as the surgeon knows it'],
  ['The total is documented and passed on to the next caregivers.', 'A board is erased.', 'A canister label isn’t the record.', 'It must be documented.'],
  'Document the QBL in the record and include it in the handoff report.', F('blood loss measurement'));
q(N, 1, 'How should a graduated suction canister be read?',
  ['At eye level, on a flat surface', 'From above, looking down at an angle', 'While it is tilted to one side', 'By guessing from how full it looks'],
  ['Reading at eye level on a level surface gives an accurate volume.', 'Viewing from above gives a wrong reading.', 'Tilting changes the reading.', 'Guessing isn’t measurement.'],
  'Measure canisters accurately at eye level.', F('blood loss measurement'));
q(N, 2, 'Clots are removed from the wound. How are they included in blood loss?',
  ['They are weighed and added to the total', 'They are ignored, since they are solid', 'They are counted as sponges on the sheet', 'They are guessed at by their color'],
  ['Clots are blood and are weighed (about 1 g ≈ 1 mL) and added to QBL.', 'Ignoring them underestimates loss.', 'Clots aren’t sponges.', 'Color doesn’t measure volume.'],
  'Include clots and all blood-soaked items in the QBL total.', F('blood loss measurement'));
q(N, 2, 'How can used sponges be weighed while limiting staff exposure to blood?',
  ['In sealed, clear bags of a known weight', 'Placed loose and dripping on the scale', 'Squeezed out by hand into the basin first', 'Held up by the corner over the scale'],
  ['Sealed bags of known weight contain the blood and keep the count visible.', 'Loose, dripping sponges contaminate the scale and staff.', 'Squeezing loses blood and exposes staff.', 'Holding them up drips blood.'],
  'Contain sponges during weighing; use gloves.', 'OSHA Bloodborne Pathogens Standard');
q(N, 2, 'The suction canister contains ascitic fluid as well as blood. How does this affect the blood loss count?',
  ['The non-blood fluid is accounted for separately', 'All fluid in the canister counts as blood loss', 'The canister can’t be used for any measurement now', 'Ascitic fluid always makes the canister weigh much less'],
  ['Ascites, amniotic fluid, urine or irrigation are separated or subtracted to estimate true blood loss.', 'Counting all of it as blood overestimates loss.', 'It can still be measured.', 'Fluid adds volume, not less.'],
  'Separate or account for non-blood fluids when calculating QBL.', F('blood loss measurement'));

// ───────── I.C.6 Remove positioning devices (5)
N = 'I.C.6';
q(N, 2, 'At the end of a craniotomy, the Mayfield head holder pins are removed. What is done for the pin sites?',
  ['Pressure is applied and the sites checked for bleeding', 'The pin sites are left open to drain into the hair', 'The pins are left in place until the patient reaches the PACU', 'The scrub removes them alone, without anesthesia present'],
  ['Pin sites can bleed; pressure is applied, and the head is controlled with anesthesia.', 'They aren’t left open to bleed.', 'Pins are removed in the OR.', 'Anesthesia must control the head and airway.'],
  'Remove head pins with the head supported; apply pressure and inspect.', F('neurosurgery'));
q(N, 3, 'At the end of a hip pinning on a fracture table, how is the patient released?',
  ['Traction is released, then the post removed and skin checked', 'The post is pulled out first while traction is still fully applied', 'The patient is slid off the table with the traction boot still on the foot', 'The table is tilted head-down so the patient slides off the post'],
  ['Releasing traction first avoids pressure injury; the perineum is checked after the post is removed.', 'Pulling the post under traction risks injury.', 'The boot is removed before transfer.', 'Tilting isn’t safe.'],
  'Fracture table: release traction, remove post, inspect perineum, then transfer.', F('orthopedic surgery'));
q(N, 1, 'What happens to disposable gel or foam pads after the case?',
  ['They are discarded, or cleaned if reusable', 'They are left on the table for the next patient', 'They are given to the patient to take home', 'They are stored with the sterile supplies'],
  ['Disposables are discarded; reusable pads are cleaned and disinfected.', 'They aren’t reused without cleaning.', 'They aren’t given to patients.', 'Pads aren’t sterile supplies.'],
  'Clean or discard positioning devices after each patient.', AORN('positioning the patient'));
q(N, 2, 'At the end of a beach chair shoulder case, how is the head positioner released?',
  ['With anesthesia controlling the head and airway', 'Quickly, so the patient can lie flat sooner', 'By the scrub alone while anesthesia is charting', 'After the patient has been moved off the table'],
  ['The head and airway are protected as the head positioner is released.', 'Quick release risks neck and airway problems.', 'Anesthesia must control the airway.', 'It is released before transfer.'],
  'Release head positioners in coordination with anesthesia.', F('orthopedic surgery'));
q(N, 2, 'After a kidney (flexed lateral) position case, what is done before the patient is turned and moved?',
  ['The kidney rest is lowered and the table flattened', 'The table is flexed further to open the flank', 'The patient is moved while the kidney rest is still raised', 'The kidney rest is left up until the PACU arrives'],
  ['Lowering the rest and flattening the table restores alignment before turning.', 'Further flexion isn’t needed after closure.', 'Moving over a raised rest risks injury.', 'It is lowered in the OR.'],
  'Return the patient to neutral alignment before transfer.', F('positioning'));

// ───────── I.C.7 Transfer to stretcher (11)
N = 'I.C.7';
q(N, 2, 'After transfer, unless anesthesia directs otherwise, how is the head of the stretcher often positioned?',
  ['Raised slightly to help breathing', 'Lowered below the level of the feet', 'Flat, with the neck flexed forward', 'Tilted steeply to one side'],
  ['A slight head-up position helps breathing and lowers aspiration risk in many patients.', 'Head-down isn’t routine.', 'A flexed neck can block the airway.', 'Tilting isn’t routine.'],
  'Position for airway and breathing as anesthesia directs.', F('postoperative care'));
q(N, 3, 'A critically ill patient is going to the ICU on a ventilator. What is needed for transport?',
  ['A transport ventilator or bag, oxygen and monitors', 'Only a blanket and a pillow for patient comfort', 'Only the patient’s chart and the specimen bag', 'Nothing extra, since the ICU is close to the OR suite'],
  ['Ventilated patients need airway support, oxygen and monitoring during transport.', 'Comfort items aren’t enough.', 'Paperwork isn’t life support.', 'Distance doesn’t remove the need.'],
  'Transport critically ill patients with monitoring and airway support.', F('postoperative care'));
q(N, 3, 'A patient had spinal anesthesia and can’t move their legs yet. What is important during transfer?',
  ['Move and position the numb legs carefully by hand', 'Let the patient lift their own legs onto the stretcher unaided', 'Leave the legs hanging off the table during the move', 'Pull the patient across by the ankles to save time'],
  ['Numb legs can be injured without the patient knowing, so staff support and position them.', 'The patient can’t move them yet.', 'Hanging legs can be injured.', 'Pulling by the ankles is unsafe.'],
  'Protect numb limbs after regional anesthesia.', F('postoperative care'));
q(N, 1, 'A young child is moved after surgery. What is used?',
  ['A crib or stretcher with the rails raised', 'A wheelchair with the brakes off', 'An open adult stretcher with no side rails', 'A parent carrying the child alone down the hall'],
  ['Children are moved in a crib or stretcher with rails up for safety.', 'A wheelchair isn’t used after general anesthesia.', 'Rails prevent falls.', 'Staff move the child safely; parents meet them per policy.'],
  'Pediatric transport: rails up, warmth, monitoring as needed.', F('pediatric surgery'));
q(N, 1, 'When should the stretcher brakes be released?',
  ['Only when everyone is ready to move', 'Before the patient is moved onto it', 'While the patient is sliding across', 'As soon as the drapes are removed'],
  ['The stretcher stays locked during transfer and is unlocked only when ready to leave.', 'It must be locked during transfer.', 'Unlocked brakes during transfer risk a fall.', 'Drape removal isn’t the cue.'],
  'Locked during transfer; unlocked only for transport.', F('transporting and transferring the patient'));
q(N, 1, 'How are IV lines and bags handled during transport?',
  ['Secured, with the bag above the patient', 'Coiled loose on the patient’s chest', 'Clamped and disconnected for the whole trip', 'Hung below the patient to save space'],
  ['IV bags hang above the patient and lines are secured so they don’t pull out.', 'Loose lines can catch.', 'Disconnecting isn’t routine.', 'Below the patient stops flow and can backflow.'],
  'Secure lines; keep IV bags above the patient.', F('transporting and transferring the patient'));
q(N, 3, 'After cervical spine surgery, how is the patient moved to the stretcher?',
  ['With the neck kept aligned, often in a collar, by log roll', 'By lifting the patient under the arms and sitting them up first to check', 'By turning the head first, then the body, to check the incision', 'By having the patient roll over by themselves onto the stretcher'],
  ['Spinal alignment is maintained with neck support and coordinated movement.', 'Sitting up and lifting risks the repair.', 'Turning the head first twists the neck.', 'The patient isn’t safe to roll alone.'],
  'Maintain spinal precautions during transfer.', F('neurosurgery'));
q(N, 1, 'Why shouldn’t a patient be pulled across by the arms?',
  ['It can injure the shoulders and nerves', 'It makes the drapes fall off the patient', 'It is too slow for a busy schedule', 'It makes the patient wake up too soon'],
  ['Pulling on limbs can injure joints and the brachial plexus; use a sheet or slider.', 'Drapes are already off.', 'Speed isn’t the issue.', 'Wake-up isn’t the issue.'],
  'Use a lateral transfer device and enough staff.', F('transporting and transferring the patient'));
q(N, 2, 'Before transport with a portable oxygen tank, what should be checked?',
  ['That the tank has enough oxygen for the trip', 'That the tank is painted the correct color', 'That the tank is empty, for safety in the elevator', 'That the tank is laid flat under the mattress'],
  ['The tank must have enough oxygen; check the gauge before leaving.', 'Color identifies gas type but doesn’t show the amount.', 'An empty tank is useless.', 'Tanks are secured in a holder, not under the mattress.'],
  'Check the portable oxygen supply before every patient transport.', F('transporting and transferring the patient'));
q(N, 2, 'Once the patient is on the stretcher, what should be checked about drains and catheters?',
  ['That they are still connected, not kinked and draining', 'That they are clamped for the trip to the PACU', 'That they are hidden under the blanket and out of sight', 'That they have been emptied and removed'],
  ['After transfer, tubes are checked for kinks, disconnection and drainage.', 'Clamping isn’t routine.', 'Hidden tubes can kink unseen.', 'Drains stay in place.'],
  'Recheck all tubes and lines after every move.', F('drains'));
q(N, 1, 'Before the stretcher goes through doorways, where should the patient’s arms be?',
  ['Inside the rails, on the stretcher', 'Hanging over the side rails', 'Stretched out above the patient’s head', 'Tucked under the metal stretcher frame'],
  ['Arms inside the rails can’t be caught in doors or walls.', 'Hanging arms can be injured.', 'Arms above the head are unsafe.', 'Under the frame isn’t possible or safe.'],
  'Keep limbs inside the stretcher during transport.', F('transporting and transferring the patient'));

write('postop-b4');
