// Run from repo root: node scripts/authoring/preop-b7.mjs content-batches
// Preop batch 7 (bank doubling, step 9): I.A.1 hand wash (4), I.A.2 preference card (5), I.A.3 equipment (4),
// I.A.4 documentation (10), I.A.5 patient needs (11), I.A.6 OR environment (10), I.A.7 central supply (3),
// I.A.8 additional equipment (9), I.A.9 inspect instruments (6).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json', initialKeys: [50, 50, 50, 50] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── I.A.1 Basic hand wash (4)
let N = 'I.A.1';
q(N, 1, 'According to CDC guidance, how long should the hands be lathered and rubbed during a basic hand wash with soap and water?',
  ['At least 20 seconds', 'About 5 seconds only', 'A full 5 minutes each', 'Until the water runs warm'],
  ['The CDC recommends rubbing lathered hands for at least 20 seconds, covering all surfaces.', 'Five seconds is too short to remove soil and transient flora.', 'Five minutes is longer than a basic hand wash needs; that is closer to old surgical scrub times.', 'Water temperature isn’t a timer for hand washing.'],
  'Basic hand wash: wet, soap, rub all surfaces for at least 20 seconds, rinse, dry with paper towel.', 'CDC, hand hygiene in healthcare settings');
q(N, 2, 'How should an alcohol-based hand rub be used for routine hand hygiene?',
  ['Cover all hand surfaces and rub until the hands are dry', 'Use a few drops on the palms, then wipe them on the scrubs', 'Rub for 5 seconds, then rinse the alcohol off with water', 'Apply it over visibly soiled hands to save time at the sink'],
  ['Enough product to cover every surface, rubbed in until dry (about 20 seconds), kills transient organisms.', 'Too little product misses surfaces, and wiping on scrubs recontaminates the hands.', 'Alcohol rub isn’t rinsed off and needs more than 5 seconds.', 'Visibly soiled hands need soap and water.'],
  'Alcohol rub: enough to wet all surfaces, rub until dry; wash with soap and water if hands are soiled.', 'CDC, hand hygiene in healthcare settings');
q(N, 2, 'Why should OR staff use only facility-approved hand lotions?',
  ['Some lotions can weaken gloves or reduce the effect of antiseptics', 'Any lotion is fine, because gloves are always worn over the skin', 'Lotion is never allowed in the OR because it carries bacteria', 'Approved lotions are only needed by staff who have very dry skin'],
  ['Petroleum-based lotions can break down latex gloves, and some lotions interfere with CHG activity.', 'Gloves don’t protect against a lotion that damages them.', 'Lotion is allowed and helps protect skin integrity; the product must be compatible.', 'Anyone using lotion should use a compatible one.'],
  'Use lotions compatible with gloves and hand antiseptics; healthy skin is part of hand hygiene.', AORN('hand hygiene'));
q(N, 2, 'A surgical technologist has an open, weeping cut on one hand. What should they do before scrubbing in?',
  ['Report it, since skin that isn’t intact may bar them from scrubbing', 'Cover it with a bandage and scrub in as planned for the case', 'Wash it with alcohol rub so that it is sterile before the surgical scrub', 'Wear a second pair of gloves to hide it from the rest of the surgical team'],
  ['Non-intact or weeping skin harbors microbes and risks exposure; it is reported and assessed under facility policy.', 'A bandage doesn’t make open skin safe to scrub with.', 'Alcohol doesn’t sterilize a wound and irritates it.', 'Hiding it ignores the infection and exposure risk.'],
  'Staff with open or weeping skin lesions report them; they may be restricted from scrubbing.', AORN('hand hygiene'));

// ───────── I.A.2 Preference card (5)
N = 'I.A.2';
q(N, 1, 'Besides instruments and suture, what else does a preference card usually include?',
  ['Positioning, skin prep, draping and special equipment', 'The patient’s allergies and lab results for the day', 'The anesthesia provider’s choice of induction drugs', 'The names of the circulator and the scrub on the case'],
  ['Cards list the surgeon’s usual position, prep, drapes, equipment, supplies, instruments, sutures and dressings.', 'Patient details come from the chart, not the card.', 'Anesthesia plans aren’t on the surgeon’s card.', 'Staffing isn’t on the card.'],
  'The preference card guides room setup: position, prep, drapes, equipment, instruments, supplies, sutures, dressings.', ref('preference cards'));
q(N, 2, 'The preference card lists 2-0 silk ties, but during the case the surgeon asks for 2-0 polyglactin. What should happen?',
  ['Get what the surgeon asks for, and have the card updated if it is a lasting change', 'Insist on the silk, since the preference card is the surgeon’s official written order', 'Open both kinds of suture and let the surgeon choose between them on the field', 'Ignore the request until the circulator has had time to check the card again'],
  ['The surgeon’s request in the case comes first; if the preference has changed, the card is updated per policy.', 'The card is a guide, not a rule that overrides the surgeon.', 'Opening both wastes supplies.', 'Delaying the request slows the case.'],
  'Preference cards must be kept current; report lasting changes so they are updated.', ref('preference cards'));
q(N, 2, 'Some items on a preference card are marked “hold” or “PRN.” What does this mean?',
  ['Have them available in the room, but open them only if needed', 'Open them onto the field at the start of every case for speed', 'Leave them in central supply and order them after the case', 'Throw them away if they aren’t used by the end of the case'],
  ['Hold/PRN items are kept unopened in the room so they are ready without being wasted.', 'Opening them routinely wastes supplies.', 'They need to be in the room, not in central supply.', 'Unopened items are returned to stock, not discarded.'],
  'Hold items: in the room, unopened, opened only when the surgeon needs them.', ref('preference cards'));
q(N, 2, 'A surgeon is doing an open hernia repair today but usually does laparoscopic ones. Which card should be used?',
  ['The surgeon’s card for the open procedure being done', 'The surgeon’s laparoscopic card, since it is used most', 'Any open hernia card, from whichever surgeon is on file', 'No card, since the surgeon will ask for what is needed'],
  ['Cards are specific to both the surgeon and the procedure.', 'The laparoscopic card lists different equipment and supplies.', 'Another surgeon’s card reflects different preferences.', 'Setting up without a card risks missing items.'],
  'Use the card that matches both the surgeon and the procedure.', ref('preference cards'));
q(N, 1, 'How is a case cart usually assembled in central supply?',
  ['From a pick list generated from the preference card', 'From a list the patient provides at admission', 'From whatever was used in that room’s last case', 'From the anesthesia record for the scheduled procedure'],
  ['The pick list, based on the surgeon’s card for that procedure, tells central supply what to pull.', 'Patients don’t provide supply lists.', 'The last case may be a different procedure.', 'Anesthesia records don’t list surgical supplies.'],
  'Preference card → pick list → case cart.', ref('preference cards'));

// ───────── I.A.3 Verify equipment (4)
N = 'I.A.3';
q(N, 2, 'A laser case is scheduled. What should be confirmed before the patient enters the room?',
  ['The laser works and the right eyewear and warning signs are ready', 'The laser is plugged in, and it will be tested after the incision', 'The laser is booked, and the vendor will bring the eyewear later', 'The laser key is in the machine and the door is left wide open'],
  ['The laser is tested, and wavelength-specific eyewear and door signs are in place before the patient arrives.', 'Testing during surgery is too late.', 'Eyewear must be ready before the laser is used.', 'Leaving the key in the machine and the door open is unsafe.'],
  'Laser readiness: tested unit, correct eyewear, signs, safety officer, standby key control.', AORN('laser safety'));
q(N, 1, 'Before the patient is brought in, which OR table check is done?',
  ['That it raises, lowers, tilts and locks properly', 'That its mattress is warm to the touch for the patient', 'That its color matches the rest of the equipment', 'That it has been moved as close to the door as possible'],
  ['The table’s movements and locks are tested before the patient is placed on it.', 'Warmth comes from warming devices, not the bare table.', 'Color doesn’t matter.', 'Position depends on the case, not the door.'],
  'Check the OR table, lights, suction and ESU before the patient enters.', ref('OR furniture and equipment'));
q(N, 2, 'A case needs intraoperative fluoroscopy. What should be arranged in advance?',
  ['The C-arm and the radiology technologist, plus lead aprons for the team', 'A portable ultrasound unit and a gel warmer for the surgeon to use', 'An MRI slot for the patient right after surgery to check the final result', 'Extra lights, since the C-arm image is hard to see in a bright room'],
  ['The C-arm and imaging staff are scheduled, and enough lead protection is available.', 'Ultrasound isn’t fluoroscopy.', 'An MRI isn’t part of the setup.', 'Lighting isn’t the arrangement needed.'],
  'Fluoroscopy cases: book the C-arm and radiology tech, radiolucent table, lead aprons and thyroid shields.', ref('diagnostic imaging in surgery'));
q(N, 3, 'A vendor’s loaner implant set is needed for a case tomorrow morning. Why must it arrive well before the case?',
  ['It must be checked in, cleaned, inspected and sterilized by the facility', 'It must be signed for by the surgeon before the vendor is allowed to leave it', 'It must be stored in the OR overnight so it reaches room temperature', 'It must be photographed so that the facility can bill for each instrument'],
  ['Loaner sets are processed by the facility’s sterile processing department, which takes time; late arrival leads to rushed or immediate-use sterilization.', 'Surgeon sign-off isn’t the reason.', 'Temperature isn’t the reason.', 'Billing photos aren’t the reason.'],
  'Loaner instruments must arrive early enough for full processing; avoid immediate-use sterilization of implants.', AORN('instrument processing'));

// ───────── I.A.4 Preop documentation (10)
N = 'I.A.4';
q(N, 2, 'Which information must be explained to the patient for informed consent to be valid?',
  ['The procedure, its risks and benefits, and the alternatives', 'The cost of the procedure and the surgeon’s full fee schedule', 'The names of every staff member who will be in the room that day', 'The instruments and sutures that will be used in the case'],
  ['Informed consent requires the nature of the procedure, risks, benefits and alternatives (including no treatment).', 'Cost isn’t an element of informed consent.', 'Staff names aren’t required.', 'Instrument details aren’t part of consent.'],
  'Informed consent: procedure, risks, benefits, alternatives, given by the surgeon, to a competent patient.', ref('legal and ethical issues'));
q(N, 3, 'A surgical technologist signs as a witness on a consent form. What does the signature confirm?',
  ['That the patient was the person who signed the form', 'That the patient fully understands all of the risks', 'That the surgeon explained every possible complication', 'That the procedure is the best choice for the patient'],
  ['A witness confirms the identity of the signer and that they signed voluntarily; explaining risks is the surgeon’s job.', 'Understanding is the surgeon’s responsibility to ensure.', 'The witness doesn’t confirm what the surgeon explained.', 'The witness doesn’t judge the treatment choice.'],
  'Witnessing consent confirms the signature, not the content of the discussion.', ref('legal and ethical issues'));
q(N, 2, 'An unconscious trauma patient needs emergency surgery to save their life, and no family can be reached. What applies?',
  ['Implied consent, with the emergency documented in the record', 'No surgery until a family member is found and signs a form', 'A consent signed by the surgical technologist on their behalf', 'A consent signed by any staff member who saw the injury'],
  ['In a life-threatening emergency, consent is implied; the reasons are documented.', 'Waiting could cost the patient’s life.', 'Staff can’t consent for patients.', 'Staff can’t consent for patients.'],
  'Emergency exception: implied consent when delay would threaten life or limb; document it.', ref('legal and ethical issues'));
q(N, 2, 'In the holding area, a patient says they no longer want the surgery. What should happen?',
  ['Stop the process and tell the surgeon right away', 'Continue, since the consent form was already signed', 'Give a sedative so the patient feels more relaxed', 'Ask the family to sign a new consent for the patient'],
  ['A competent patient can withdraw consent at any time; the surgeon must be told.', 'A signed form doesn’t remove the right to refuse.', 'Sedating a refusing patient is unethical.', 'Family can’t override a competent patient.'],
  'Consent can be withdrawn at any time before the procedure.', ref('legal and ethical issues'));
q(N, 2, 'How should the procedure and side be written on a surgical consent form?',
  ['In full words, with the side spelled out, such as “left”', 'In abbreviations, such as “L lap chole,” to save space', 'As a procedure code number taken from the billing list', 'Left blank, to be filled in by the surgeon after the case'],
  ['Consents use full, plain wording with no abbreviations, and the side is spelled out.', 'Abbreviations can be misread.', 'Codes aren’t meaningful to patients.', 'A blank consent is invalid.'],
  'Consent forms: no abbreviations; procedure and laterality written in full.', ref('legal and ethical issues'));
q(N, 2, 'Significant blood loss is expected. Which test result shows that compatible blood is available?',
  ['A type and crossmatch', 'A routine urinalysis', 'A two-view chest x-ray', 'A fasting blood glucose'],
  ['Type and crossmatch identifies compatible units reserved for the patient.', 'Urinalysis doesn’t address blood availability.', 'A chest x-ray doesn’t either.', 'Glucose doesn’t either.'],
  'Type and screen/crossmatch is done when transfusion may be needed.', ref('preoperative patient assessment'));
q(N, 2, 'A patient’s preoperative platelet count is very low. Why does this matter?',
  ['The patient is at higher risk of bleeding', 'The patient is at higher risk of a clot', 'The patient will need a larger dispersive pad', 'The patient will wake from anesthesia faster'],
  ['Platelets are needed for clotting, so a low count raises the bleeding risk.', 'Low platelets lower clot formation.', 'Pad size depends on patient size.', 'Platelets don’t affect emergence.'],
  'Know key labs: hemoglobin, platelets, PT/INR, electrolytes, glucose, renal function, pregnancy test.', ref('preoperative patient assessment'));
q(N, 2, 'Contrast dye will be used during the procedure. Which preoperative labs are especially important?',
  ['BUN and creatinine, which show kidney function', 'White blood cell count, which shows infection', 'Hemoglobin A1c, which shows long-term glucose', 'Liver enzymes, which show the liver is working'],
  ['Contrast can harm the kidneys, so renal function is checked.', 'WBC isn’t the main concern for contrast.', 'A1c doesn’t address contrast safety.', 'Liver enzymes aren’t the main concern.'],
  'Contrast: check renal function (BUN, creatinine) and allergies.', ref('preoperative patient assessment'));
q(N, 3, 'Under CMS rules, how current must a patient’s history and physical (H&P) be before surgery?',
  ['Done within 30 days, and updated within 24 hours before surgery', 'Done within 1 year, with no update needed if nothing changed', 'Done within 90 days, and updated only if the patient asks for it', 'Done on the day of surgery only, or the case must be cancelled'],
  ['An H&P within 30 days must be updated within 24 hours before surgery (and before the procedure).', 'One year is too old.', '90 days is too old.', 'A same-day H&P is allowed but not the only option.'],
  'H&P: within 30 days, with an update within 24 hours before surgery.', 'CMS Conditions of Participation, history and physical');
q(N, 2, 'What is the difference between a living will and a health care power of attorney?',
  ['A living will states care wishes; a power of attorney names a decision-maker', 'A living will names a decision-maker; a power of attorney lists the wishes', 'A living will is about money; a power of attorney is about property', 'A living will expires at surgery; a power of attorney only starts at surgery'],
  ['Both are advance directives: one records treatment wishes, the other appoints someone to decide.', 'This reverses them.', 'Neither is about money or property here.', 'Neither works that way.'],
  'Advance directives: living will (wishes) and health care power of attorney (proxy).', ref('legal and ethical issues'));

// ───────── I.A.5 Patient needs (11)
N = 'I.A.5';
q(N, 3, 'A patient with severe obesity is having general anesthesia. How is the patient often positioned for intubation?',
  ['Ramped, with the head and shoulders raised on supports', 'Flat, with no pillow at all, so the neck is fully extended', 'In steep Trendelenburg, so the airway falls open by itself', 'Prone, so the weight comes off the patient’s chest'],
  ['Ramping lines up the ear with the sternal notch, which improves airway view and breathing.', 'Flat positioning makes intubation harder in obesity.', 'Head-down worsens breathing.', 'Prone isn’t used for induction.'],
  'Bariatric airway: ramped position; have a video laryngoscope and extra help.', ref('bariatric surgery'));
q(N, 2, 'A blood pressure cuff that is too small is placed on a large arm. What happens to the reading?',
  ['It reads falsely high', 'It reads falsely low', 'It reads exactly right', 'It gives no reading'],
  ['A small cuff needs more pressure to compress the artery, giving a falsely high reading.', 'A too-large cuff tends to read low.', 'The wrong size affects accuracy.', 'It still gives a reading, just an inaccurate one.'],
  'Use a correctly sized BP cuff; bariatric patients often need large cuffs.', ref('bariatric surgery'));
q(N, 2, 'Why are older adults at higher risk of hypothermia in the OR?',
  ['They regulate body heat less well and have less insulation', 'They make extra heat, so the room is kept much colder', 'They need cold rooms to keep their blood pressure stable', 'They sweat more under the drapes and lose heat that way'],
  ['Aging reduces thermoregulation and subcutaneous fat, so older patients cool quickly.', 'They don’t make extra heat.', 'Cold rooms aren’t used for BP.', 'Sweating isn’t the main reason.'],
  'Geriatric patients: warm the room, use warming devices, limit exposure.', ref('geriatric patients'));
q(N, 2, 'An older patient wears hearing aids. When should they usually be removed?',
  ['As late as possible, often just before induction', 'At admission, so they are not lost before surgery', 'Never, because they must stay in during the surgery', 'In the waiting room, by a family member'],
  ['Keeping them in until induction lets the patient hear and answer questions during checks.', 'Removing them early makes communication hard.', 'They are usually removed for anesthesia and kept safely.', 'Removal is timed for communication, not convenience.'],
  'Keep sensory aids (hearing aids, glasses) with the patient as long as possible; record where they are kept.', ref('geriatric patients'));
q(N, 1, 'What helps an anxious young child before induction, if facility policy allows it?',
  ['A parent present and a favorite comfort object', 'A long wait alone in a bright, quiet room', 'A detailed talk about all of the surgical risks', 'Bright lights and many staff all talking at once'],
  ['Parental presence and familiar items reduce fear in children.', 'Being alone increases anxiety.', 'A detailed risk talk frightens children.', 'Noise and crowding increase fear.'],
  'Pediatric needs: comfort, age-appropriate explanations, warmth, correctly sized equipment.', ref('pediatric surgery'));
q(N, 2, 'Why must a child’s weight be recorded in kilograms before surgery?',
  ['Drug and fluid doses for children are calculated by weight', 'The OR table must be set to the child’s exact weight', 'The dispersive pad is chosen from the child’s weight in pounds', 'The surgeon must document the weight for the billing code'],
  ['Pediatric medications and fluids are dosed per kilogram, so an accurate weight prevents dose errors.', 'Tables aren’t set to weight.', 'Pads are chosen by size category, and pounds/kg mix-ups cause dosing errors.', 'Billing isn’t the reason.'],
  'Record pediatric weights in kilograms to avoid dosing errors.', ref('pediatric surgery'));
q(N, 2, 'A patient is HIV positive. Which precautions does the surgical team use?',
  ['Standard Precautions, the same as for every patient', 'A separate set of instruments that is thrown away', 'Gowns worn only by the surgeon and not by the scrub', 'Surgery delayed until the patient’s viral load is zero'],
  ['Standard Precautions protect against bloodborne pathogens for every patient, whatever the diagnosis.', 'Instruments are reprocessed normally.', 'Everyone uses PPE.', 'Surgery isn’t delayed for this reason alone.'],
  'Treat all patients with Standard Precautions; bloodborne status doesn’t change sterile technique.', 'CDC, Standard Precautions');
q(N, 2, 'A patient is allergic to chlorhexidine gluconate (CHG). What should be planned for the skin prep?',
  ['An alternative antiseptic, such as povidone-iodine, if not allergic', 'CHG anyway, since allergic reactions to skin prep agents are rare', 'No skin prep at all, since every agent could cause a reaction', 'Soap and water only, scrubbed on for twice as long as usual'],
  ['A different antiseptic the patient isn’t allergic to is chosen.', 'A known allergy must be respected; CHG anaphylaxis can occur.', 'Skipping the prep raises infection risk.', 'Soap and water isn’t an antiseptic prep.'],
  'Check allergies to prep agents and choose a suitable alternative.', AORN('patient skin antisepsis'));
q(N, 3, 'A woman who is 28 weeks pregnant needs an appendectomy. How is she positioned supine?',
  ['With a wedge under the right hip to tilt the uterus to the left', 'Completely flat, so the uterus rests evenly on the spine', 'In steep Trendelenburg, to move the uterus up toward the head', 'On her right side, so the surgeon has better access to the appendix'],
  ['Left uterine displacement keeps the uterus off the vena cava and aorta, protecting blood pressure and fetal blood flow.', 'Flat supine can compress the vena cava.', 'Steep head-down doesn’t relieve compression.', 'Right lateral isn’t the supine setup and can compress vessels.'],
  'Pregnant patients after about 20 weeks: left uterine displacement (wedge under the right hip).', ref('obstetric surgery'));
q(N, 3, 'A patient who is a Jehovah’s Witness refuses blood transfusion. What should the team do?',
  ['Respect and document the refusal and discuss accepted alternatives', 'Plan to transfuse anyway if the bleeding becomes serious during the case', 'Cancel the case, since surgery is unsafe without blood', 'Ask the family to override the patient’s documented wishes in writing'],
  ['A competent adult may refuse blood; the refusal and any accepted options (e.g. cell saver per patient choice) are documented.', 'Transfusing against a valid refusal is battery.', 'Many surgeries proceed with blood conservation.', 'Family can’t override a competent adult.'],
  'Respect informed refusal of blood; plan blood conservation and document carefully.', ref('legal and ethical issues'));
q(N, 3, 'A patient with sickle cell disease is having surgery. Which condition should the team work hardest to avoid?',
  ['Hypothermia, dehydration and low oxygen, which trigger sickling', 'High oxygen levels, which make the red cells sickle faster', 'A warm room, which raises the risk of a sickle crisis', 'Extra IV fluids, which overload the patient and sickle the red cells'],
  ['Cold, dehydration, hypoxia and acidosis all promote sickling, so the team keeps the patient warm, hydrated and well oxygenated.', 'High oxygen protects against sickling.', 'Warmth helps; cold triggers sickling.', 'Good hydration helps prevent sickling.'],
  'Sickle cell: avoid hypothermia, hypoxia, dehydration and acidosis; tourniquets used with caution.', ref('preoperative patient assessment'));

// ───────── I.A.6 OR environment (10)
N = 'I.A.6';
q(N, 2, 'About how many total air exchanges per hour are recommended in an operating room?',
  ['At least 20 per hour', 'About 2 per hour', 'About 6 per hour', 'Exactly 100 per hour'],
  ['ORs need at least 20 total air changes per hour, with a minimum of fresh outdoor air.', 'Two is far too few.', 'Six is too few for an OR.', '100 isn’t the standard.'],
  'OR ventilation: ≥ 20 air changes/hour (≥ 4 fresh), positive pressure, filtered air.', AORN('environment of care'));
q(N, 2, 'What is included in terminal cleaning at the end of the day?',
  ['All surfaces, furniture and the whole floor, wet vacuumed or mopped', 'Only the OR table and the floor area within a few feet of it', 'Only the trash and linen, which are removed from the room', 'Only the surgical lights, wiped down with a damp cloth and then dried'],
  ['Terminal cleaning covers all surfaces, equipment and the entire floor.', 'That describes turnover cleaning between cases.', 'Removing trash and linen isn’t cleaning.', 'Lights alone aren’t enough.'],
  'Terminal clean: the whole room, every surface and the entire floor, at the end of the day.', AORN('environmental cleaning'));
q(N, 2, 'Between two cases, what is cleaned during room turnover?',
  ['Surfaces touched during the case and the floor around the field', 'The ceiling, walls and air vents across the whole of the room', 'Nothing, unless blood is seen on the surfaces or floor', 'Only the back table, since it is what holds the sterile supplies'],
  ['Turnover cleaning covers high-touch and used surfaces and the floor around the operative area.', 'Ceilings and vents are part of scheduled cleaning, not every turnover.', 'All used surfaces are cleaned, visible soil or not.', 'More than the back table is cleaned.'],
  'Turnover: clean surfaces used or touched, the OR bed, and the floor in the work area.', AORN('environmental cleaning'));
q(N, 1, 'Which attire is required in the semi-restricted area of the surgical suite?',
  ['Scrub attire and a head covering', 'Street clothes and a lab coat', 'Scrub attire, mask and sterile gown', 'Any clothes, as long as hands are clean'],
  ['The semi-restricted area needs scrubs and a hair covering; masks are needed in restricted areas where sterile items are open.', 'Street clothes are for the unrestricted area.', 'Sterile gowns are for scrubbed staff.', 'Proper attire is required.'],
  'Unrestricted: street clothes. Semi-restricted: scrubs and hair cover. Restricted: plus mask when sterile items are open.', AORN('surgical attire'));
q(N, 2, 'Why might a total joint replacement be done in a room with laminar (unidirectional) airflow?',
  ['It reduces airborne bacteria over the field for implant surgery', 'It keeps the room warm enough for the bone cement to set quickly', 'It removes the need for masks and caps for the scrub team', 'It cools the power tools so that they don’t overheat in use'],
  ['Unidirectional airflow sweeps air over the field, lowering airborne contamination where implant infection is a major concern.', 'Airflow isn’t for warming cement.', 'Attire is still required.', 'It isn’t for cooling tools.'],
  'Laminar airflow may be used for implant cases to reduce airborne contamination.', ref('surgical environment'));
q(N, 2, 'Where should the back table be placed when the room is set up?',
  ['Away from the door and traffic, near the field', 'Next to the door, so supplies can be added fast', 'Against the wall, touching it for stability', 'In the corridor, until the patient is asleep'],
  ['Keeping the sterile field away from doors and traffic reduces contamination.', 'Doors bring traffic and air currents.', 'Touching the wall can contaminate the drape.', 'Sterile setups aren’t left in corridors.'],
  'Plan room layout so sterile fields are away from doors and traffic.', ref('surgical environment'));
q(N, 2, 'How should damp-dusting be done before the first case?',
  ['With a clean cloth and disinfectant, from clean to dirty, top to bottom', 'With a dry cloth, so that no liquid at all is left on the surfaces', 'From the floor up, so the dirt from below isn’t spread any higher', 'With the same cloth for every room, to save on cleaning supplies'],
  ['A disinfectant-moistened cloth used clean to dirty and high to low avoids spreading dust and microbes.', 'Dry dusting spreads dust into the air.', 'Working floor upward spreads dirt to clean areas.', 'Reusing cloths between rooms spreads contamination.'],
  'Damp dust: hospital-grade disinfectant, clean to dirty, top to bottom, fresh cloths.', AORN('environmental cleaning'));
q(N, 1, 'Why are two working suction setups prepared before a general anesthetic?',
  ['One is for the anesthesia provider’s airway, one for the field', 'One is for the field, and the other is a spare kept in the box', 'One is for blood and the other one is only for the irrigation', 'One is for the surgeon and one is for the circulating nurse’s use'],
  ['Anesthesia needs its own suction ready to clear the airway at any moment, separate from the surgical suction.', 'The second suction is set up and working, not left boxed.', 'Field suction handles both blood and irrigation.', 'The circulator doesn’t need a separate suction.'],
  'Before induction: working suction for anesthesia (airway) and for the surgical field.', ref('OR furniture and equipment'));
q(N, 3, 'Why is OR humidity kept within a set range?',
  ['Too low builds static; too high encourages condensation and microbes', 'Too low makes the room hot; too high makes the room too cold', 'Too low dries the drapes out; too high makes the surgical lights flicker', 'Too low makes the masks fail; too high makes the gloves tear more often'],
  ['Very low humidity raises static and fire risk; high humidity allows condensation and microbial growth and can affect sterile packaging.', 'Humidity doesn’t control temperature like this.', 'These aren’t the main effects.', 'These aren’t the main effects.'],
  'Humidity range (about 20–60%): avoid static at the low end and moisture/microbes at the high end.', AORN('environment of care'));
q(N, 1, 'Why are portable fans not used in the operating room?',
  ['They stir up air and spread airborne contaminants', 'They make too much noise for the surgical team to work', 'They cool the room below the safe temperature', 'They use too much power from the OR electrical circuits'],
  ['Fans cause turbulent airflow that spreads dust and microbes.', 'Noise isn’t the main reason.', 'Cooling isn’t the main reason.', 'Power use isn’t the main reason.'],
  'No fans in the OR: they disrupt controlled airflow.', ref('surgical environment'));

// ───────── I.A.7 Obtain supplies from central supply (3)
N = 'I.A.7';
q(N, 1, 'While checking the case cart, you find a required item is missing. When should you get it?',
  ['Before the patient enters the room', 'After the incision, when it is needed', 'After the case, for the next patient', 'Only if the surgeon asks for it'],
  ['Missing items are obtained during setup so the case isn’t delayed.', 'Waiting until it is needed causes delays.', 'The current patient needs it.', 'Anticipation is part of the role.'],
  'Check the cart against the card early and fill gaps before the patient arrives.', ref('case preparation'));
q(N, 2, 'How are sterile supplies from central supply usually brought to the OR?',
  ['In a covered or closed cart to protect the packages', 'Carried loose in the arms down the public hallway', 'In an open cart together with the dirty instruments', 'In a paper bag carried down by the patient’s family'],
  ['Closed or covered carts protect sterile packages from dust, moisture and damage.', 'Loose carrying risks damage and contamination.', 'Clean and dirty items are never mixed.', 'Patients don’t carry supplies.'],
  'Transport sterile items in closed or covered carts, separate from soiled items.', AORN('sterile storage'));
q(N, 2, 'A case cart arrives labeled for a different procedure than the one scheduled. What should be done?',
  ['Correct it with central supply before anything is opened', 'Use it anyway, since most of the items will be similar', 'Open the items and return whatever isn’t needed later', 'Ask the surgeon to change the planned procedure to match'],
  ['The cart is corrected before setup to avoid missing items and waste.', 'Similar isn’t the same; items will be missing.', 'Opened items can’t be returned to stock.', 'The procedure isn’t changed to fit the cart.'],
  'Verify the case cart matches the patient, procedure and surgeon before opening.', ref('case preparation'));

// ───────── I.A.8 Additional equipment (9)
N = 'I.A.8';
q(N, 2, 'Irrigation fluid is kept in a warming cabinet. What is required?',
  ['The temperature is set and logged per the manufacturer and policy', 'The fluid is kept as hot as possible so that it is ready faster', 'The cabinet is turned on only on the morning of each surgical case', 'The fluid stays in the cabinet indefinitely until it is finally used'],
  ['Warming cabinets are temperature-controlled and monitored, and solutions are rotated per the manufacturer’s limits.', 'Overheated fluid can burn tissue.', 'Cabinets run continuously with monitoring.', 'Warmed fluids have time limits.'],
  'Warm solutions only in monitored cabinets within the manufacturer’s limits.', AORN('hypothermia prevention'));
q(N, 3, 'When a pneumatic tourniquet cuff is wrapped around a limb, how much should it overlap itself?',
  ['At least 3 inches, but no more than 6 inches', 'About half an inch, so it isn’t too bulky', 'At least 12 inches, so it can’t come loose', 'It shouldn’t overlap; the ends should just meet'],
  ['An overlap of 3–6 inches gives even pressure; too little or too much overlap causes uneven pressure or rolling.', 'Too little overlap can let it open.', 'Too much overlap causes pressure ridges.', 'The cuff must overlap.'],
  'Tourniquet cuff: correct width and length, 3–6 in overlap, smooth padding.', AORN('pneumatic tourniquet'));
q(N, 1, 'Who sets the tourniquet inflation pressure?',
  ['The surgeon', 'The patient', 'The vendor', 'The radiologist'],
  ['The surgeon orders the pressure, often based on the patient’s blood pressure and limb size.', 'Patients don’t set it.', 'Vendors don’t set it.', 'Radiology isn’t involved.'],
  'Tourniquet pressure is ordered by the surgeon and documented with inflation and deflation times.', AORN('pneumatic tourniquet'));
q(N, 2, 'The planned site for the dispersive pad has thick hair. What should be done?',
  ['Clip the hair so the pad can make full contact', 'Place the pad over the hair and press down hard', 'Wet the hair with saline so the pad sticks', 'Cut the pad smaller to fit around the hair'],
  ['Hair prevents full contact, which can cause burns; clipping improves adhesion.', 'Pressing doesn’t overcome poor contact.', 'Saline can make the pad lift.', 'Pads aren’t cut.'],
  'Dispersive pad site: clean, dry, hair-free, over muscle, near the site.', ref('electrosurgery'));
q(N, 2, 'A water-circulating warming pad is used under the patient. What is needed?',
  ['A layer, such as a sheet, between the patient and the pad', 'Direct skin contact, so heat is passed on more quickly', 'The highest setting for the whole case to prevent cooling', 'Pins through the pad to hold it in place on the table'],
  ['A thin layer between skin and pad helps prevent burns and pressure injuries.', 'Direct contact raises the burn risk.', 'Temperature is set per the manufacturer, not the highest.', 'Pins would puncture the pad.'],
  'Use warming devices per the manufacturer; protect the skin and monitor temperature.', AORN('hypothermia prevention'));
q(N, 1, 'Before positioning aids are used, what should they be checked for?',
  ['Tears, damage and cleanliness', 'The color and the brand name', 'The date that they were bought', 'Their weight on a floor scale'],
  ['Damaged covers can’t be cleaned properly and may not protect pressure points.', 'Color and brand don’t matter.', 'Purchase date isn’t the check.', 'Weight isn’t the check.'],
  'Inspect positioning devices for damage before use; remove damaged ones.', AORN('positioning the patient'));
q(N, 1, 'Which device should be ready when the ESU or laser will produce a lot of smoke?',
  ['A smoke evacuator', 'A cell saver unit', 'A fluid warmer', 'A nerve monitor'],
  ['A smoke evacuator captures surgical plume at its source.', 'A cell saver recycles blood.', 'A fluid warmer warms fluids.', 'A nerve monitor checks nerves.'],
  'Plan smoke evacuation for cases that make plume.', AORN('surgical smoke safety'));
q(N, 2, 'A vacuum positioning device (bean bag) is used for a lateral position. How is it made firm?',
  ['Air is suctioned out once the patient is positioned', 'Air is pumped in until the bag is completely inflated', 'Water is added until the bag is heavy and stable', 'It is taped to the table so that it holds its shape'],
  ['Removing the air locks the beads into the molded shape.', 'Inflating doesn’t harden it.', 'Water isn’t used.', 'Tape doesn’t make it rigid.'],
  'Bean bag: mold around the patient, then evacuate the air with suction.', AORN('positioning the patient'));
q(N, 2, 'Before a pneumatic tourniquet is used, what should be checked?',
  ['That the unit, tubing and cuff hold pressure with no leaks', 'That the cuff is warmed in the blanket warmer beforehand for comfort', 'That the cuff is a bright color the surgeon can see', 'That the unit is plugged in after the cuff is inflated'],
  ['The machine, tubing and cuff are inspected and tested so they hold pressure accurately.', 'Cuffs aren’t warmed.', 'Color isn’t a safety check.', 'It must be ready before inflation.'],
  'Test tourniquet equipment before use; document cuff location, pressure and times.', AORN('pneumatic tourniquet'));

// ───────── I.A.9 Obtain and inspect instruments (6)
N = 'I.A.9';
q(N, 1, 'How are the tips of toothed tissue forceps checked?',
  ['The teeth should mesh evenly when closed', 'The tips should cross over each other when closed', 'The tips should be a little bent apart at rest', 'The teeth should be filed down smooth and flat'],
  ['Properly aligned teeth mesh together when the forceps close.', 'Crossed tips mean misalignment.', 'Bent tips need repair.', 'Teeth aren’t filed smooth.'],
  'Inspect forceps tips for alignment and damage.', ref('instrument inspection'));
q(N, 2, 'While inspecting a hemostat, you see a fine crack at the box lock. What should be done?',
  ['Remove it from use and send it for repair or replacement', 'Use it, since the jaws still close and hold the tissue well', 'Oil the box lock and return it to the set for the case', 'Tape the crack so it doesn’t catch on the gloves'],
  ['A cracked box lock can break during use; the instrument is taken out of service.', 'Cracks can fail under load.', 'Lubricant doesn’t fix a crack.', 'Tape isn’t a repair and isn’t sterile.'],
  'Check box locks, jaws and ratchets; remove damaged instruments.', ref('instrument inspection'));
q(N, 2, 'How is a cannulated instrument, such as a suction tip, checked before use?',
  ['Make sure the channel is clear and not blocked', 'Make sure it is cold so it doesn’t burn tissue', 'Make sure the lumen is filled with dried saline', 'Make sure the tip has been bent into a curve'],
  ['A blocked lumen won’t work and may hold debris; patency is checked.', 'Temperature isn’t the check.', 'Dried residue in a lumen is a cleaning failure.', 'Shape depends on the instrument.'],
  'Check lumens for patency and cleanliness.', ref('instrument inspection'));
q(N, 1, 'Before using a battery-powered drill, what should be checked?',
  ['That the battery is charged and fits securely', 'That the drill is plugged into the wall outlet', 'That the battery has been soaked in saline', 'That the drill is still warm from the last case'],
  ['A charged, securely seated battery avoids failure mid-case.', 'Battery drills don’t plug in.', 'Batteries are never soaked.', 'Warmth isn’t a check.'],
  'Power equipment: check batteries, hoses, cords and attachments before use.', ref('power equipment'));
q(N, 2, 'How is the lens of a rigid endoscope checked before a case?',
  ['Look through it to see a clear, sharp image with no haze', 'Shake it gently to hear whether any loose parts are inside', 'Bend it slightly to test that it is still flexible enough', 'Tap it on the table to check that the glass is solid'],
  ['A clear, sharp view shows the lenses are intact.', 'Shaking can damage it.', 'Rigid scopes must never be bent.', 'Tapping can crack the lenses.'],
  'Inspect scopes for a clear image, intact lenses and no dents or bends.', ref('endoscopic equipment'));
q(N, 1, 'During inspection, an instrument shows rust and pitting. What should be done?',
  ['Remove it from the set for repair or replacement', 'Use it, since it will be sterilized again anyway', 'Wipe it with saline and return it to the instrument set', 'Paint over the rust with a sterile marker'],
  ['Rust and pitting harbor debris and can’t be properly cleaned or sterilized.', 'Sterilization doesn’t fix a damaged surface.', 'Saline causes more corrosion.', 'Markers don’t repair instruments.'],
  'Remove corroded or pitted instruments from service.', ref('instrument inspection'));

write('preop-b7');
