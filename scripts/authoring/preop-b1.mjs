// Run from repo root: node scripts/authoring/preop-b1.mjs content-batches
// Preop batch 1: I.A.1 hand wash (4), I.A.2 preference card (5), I.A.3 verify equipment (4),
// I.A.4 preop documentation (10), I.A.5 patient needs (11).
import { author } from './lib.mjs';
const OUT = process.argv[2];
// Existing PRE-Q-0001..0003 keys: C, A, D → A1 B0 C1 D1.
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json', initialKeys: [1, 0, 1, 1] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const AL = 'Alexander’s Care of the Patient in Surgery';

// ───────── I.A.1 Basic hand wash (4)
let T = 'I.A.1';
q(T, 1, 'When is washing with soap and running water preferred over an alcohol-based hand rub?',
  ['When the hands are visibly soiled or after caring for a patient with C. difficile', 'Before every patient contact, because rubs are less effective on clean hands', 'Only after removing sterile gloves at the end of each surgical procedure, whatever the hands look like', 'Whenever the hands feel dry, since the rub would irritate the skin'],
  ['Alcohol does not remove visible soil and does not kill spores, so soap and running water are used for soiled hands and spore-forming organisms such as C. difficile.', 'On hands that are not visibly soiled, alcohol-based rubs are the preferred, more effective method of hand hygiene.', 'Hand hygiene after glove removal can use a rub if the hands are not soiled; this is not the rule that decides the method.', 'Dry skin is not a reason to choose soap and water; rubs contain emollients and are usually gentler.'],
  'Soap and water physically remove soil and spores; alcohol rubs are preferred for clean hands.', `${F}, hand hygiene`);
q(T, 2, 'You are about to enter the OR suite at the start of your shift. Which basic hand-hygiene practice is correct?',
  ['Remove rings and watch, then wash or rub all hand surfaces, including between the fingers', 'Keep a plain wedding band on, because a smooth metal band cannot hold enough bacteria to matter', 'Wash only the palms, because the backs of the hands do not touch the patient', 'Scrub the hands and forearms with a stiff nail brush at every routine hand wash during the day'],
  ['Jewelry harbours microorganisms and prevents thorough cleaning, so it is removed, and every surface of the hands is cleaned.', 'Even a smooth band traps moisture and bacteria under it; jewelry is removed for perioperative hand hygiene.', 'All surfaces of the hands are cleaned, because any surface can carry and transfer organisms.', 'Brushes are not used for routine hand hygiene; repeated brushing damages the skin, and damaged skin holds more bacteria.'],
  'Effective hand hygiene removes jewelry and covers every surface of the hands, including fingertips and between the fingers.', `${AORN}, hand hygiene`);
q(T, 2, 'During a basic hand wash at a sink without foot or knee controls, how should the faucet be turned off?',
  ['With a clean paper towel, so the clean hands do not touch the faucet handle', 'With the bare clean hand, then wash that hand again at once afterwards', 'With the elbow, after the hands have been dried on the front of the scrub top', 'Leave it running for the next person, because handles are always dirty'],
  ['The faucet handle is considered contaminated; using a paper towel protects the freshly washed hands.', 'Touching the handle recontaminates the hand and starts the cycle again.', 'Drying hands on the scrub top recontaminates them; paper towels are used.', 'Leaving water running wastes water and is not an accepted practice.'],
  'Hands are dried with a paper towel, and a towel is used to turn off a hand-operated faucet.', `${F}, hand hygiene`);
q(T, 1, 'Which nail condition is acceptable for perioperative team members according to AORN guidance?',
  ['Natural nails kept short, clean and free of artificial nails or extenders', 'Gel nail polish, as long as it is less than four days old and not chipped', 'Acrylic nails, provided they are shorter than the tips of the fingers', 'Long natural nails, provided they are cleaned with a nail cleaner daily'],
  ['Short natural nails are easy to clean; artificial nails and extenders harbour more bacteria and fungi, even after hand hygiene.', 'Gel and shellac polish are not part of AORN’s accepted nail condition; chipped or long-wear coatings can harbour organisms.', 'Artificial nails of any length are not allowed for perioperative personnel.', 'Long nails can puncture gloves and are harder to clean, whatever the cleaning routine.'],
  'Perioperative staff keep natural nails short and clean; artificial nails are not worn.', `${AORN}, hand hygiene`);

// ───────── I.A.2 Review surgeon’s preference card (5)
T = 'I.A.2';
q(T, 1, 'What is the main purpose of the surgeon’s preference card?',
  ['To list the surgeon’s preferred instruments, supplies, equipment and setup for a procedure', 'To record the patient’s allergies, lab results and the consent for the procedure', 'To document the sponge, sharps and instrument counts during the procedure', 'To show the surgeon’s schedule of cases for the day in each operating room of the department'],
  ['Preference cards tell the team what a particular surgeon needs for a particular procedure: gloves, instruments, supplies, sutures, equipment, positioning and medications.', 'Allergies, labs and consent are in the patient’s record, not on the preference card.', 'Counts are documented on the count sheet or in the intraoperative record.', 'The OR schedule shows the case list; the preference card is about how to set up.'],
  'The preference card is the pick list and setup guide for a surgeon’s procedure.', `${F}, preference cards`);
q(T, 2, 'While pulling supplies for a laparoscopic cholecystectomy, you see that the preference card lists 7-0 suture, which seems unusual for this case. What should you do?',
  ['Pull the case as listed and ask the surgeon or charge nurse to confirm the item', 'Leave the suture off the cart without telling anyone, since it must be an error', 'Replace it with the suture size you usually see used for this procedure', 'Open the 7-0 suture onto the sterile field so it is ready if it is needed'],
  ['Unusual items are clarified, not guessed. Pulling as listed and confirming keeps the case ready and gets the card corrected if needed.', 'Silently removing items risks not having what the surgeon wants and leaves the card uncorrected.', 'Substituting your own choice is guessing; the surgeon decides what is used.', 'Opening an unconfirmed item onto the field wastes supplies if it is not needed.'],
  'Questionable preference-card items are confirmed with the surgeon or charge person; the card is updated if wrong.', `${F}, preference cards`);
q(T, 1, 'Which item is normally found on a surgeon’s preference card?',
  ['The surgeon’s glove size and type', 'The patient’s blood type and crossmatch', 'The anesthesia provider’s drug choices', 'The patient’s preoperative vital signs'],
  ['Glove size and type are standard preference-card entries, along with instruments, sutures, drapes and equipment.', 'Blood type belongs in the patient’s record and lab results.', 'Anesthesia plans its own drugs; they are not on the surgeon’s card.', 'Vital signs are patient data, not a surgeon’s preference.'],
  'Preference cards hold surgeon-specific setup details such as gloves, instruments and supplies.', `${F}, preference cards`);
q(T, 2, 'You are setting up for a surgeon you have never worked with. Before opening supplies, what is the best use of the preference card?',
  ['Read it fully, noting special items, positioning and equipment so that nothing is missing', 'Glance at the glove size only, because every surgeon uses the same instruments', 'Open everything in the room, then remove what the card does not list', 'Wait until the surgeon arrives in the room, then ask them what will be needed for the case'],
  ['Reviewing the whole card ahead of time lets the scrub plan the setup, find special items and check equipment before the patient arrives.', 'Surgeons differ widely; skipping the card leads to missing items and delays.', 'Opening everything wastes sterile supplies and money.', 'Waiting for the surgeon delays the case; the card exists so the team can prepare in advance.'],
  'Reviewing the preference card in advance is how the scrub anticipates a surgeon’s needs.', `${F}, preference cards`);
q(T, 3, 'The preference card for a total hip arthroplasty does not mention the implant system, but the surgeon’s last three cases used a different system from the one in stock. What should the surgical technologist do before the case?',
  ['Confirm with the surgeon which implant system is planned and check it is available', 'Pull the system that is in stock, since the card does not name one', 'Pull every implant system in the department so that all choices are covered', 'Wait until the time out to ask the surgeon, because that is when the team discusses implants'],
  ['Implants must be confirmed and available before the patient enters the room; the card gap is clarified and then fixed.', 'Assuming the in-stock system could leave the surgeon without the planned implant during the case.', 'Pulling every system wastes time and space and still avoids the real question.', 'The time out confirms implants, but finding a problem then delays a patient who may already be anesthetized.'],
  'Implant availability is verified before the case; gaps on the preference card are clarified with the surgeon.', `${F}, preference cards and implant availability`);

// ───────── I.A.3 Verify availability of surgery equipment (4)
T = 'I.A.3';
q(T, 2, 'A craniotomy scheduled for this afternoon needs the operating microscope, and another room has booked it for the same time. When should the conflict be found and resolved?',
  ['While preparing for the case, by checking equipment against the schedule in advance', 'At the time out, when the team confirms that special equipment is available', 'After induction, when the surgeon first asks for the microscope to be brought in', 'At the end of the day, during the review of each room’s equipment usage and booking conflicts'],
  ['Reserving and checking special equipment ahead of time avoids delays and anesthesia time spent waiting for equipment.', 'The time out confirms availability; discovering a conflict then is too late to fix it smoothly.', 'Finding out after induction means the anesthetized patient waits.', 'An end-of-day review cannot help this afternoon’s case.'],
  'Special equipment is reserved and its availability verified before the case starts.', `${F}, case preparation`);
q(T, 2, 'While checking the electrosurgical unit before a case, you find that its power cord is frayed. What should you do?',
  ['Remove it from service, tag it as defective, report it and get a replacement unit', 'Wrap the frayed area with tape and use the unit until biomedical can repair it', 'Use it at low power settings only, since a frayed cord only becomes a hazard at high power', 'Tell the surgeon and use it if the surgeon agrees to continue with it'],
  ['Damaged electrical equipment is a shock and fire hazard; it is taken out of use, labelled and reported to biomedical engineering.', 'Tape does not make a damaged cord safe to use.', 'Any damaged cord is unsafe, whatever the power setting.', 'A surgeon cannot make faulty equipment safe; it must not be used.'],
  'Defective equipment is removed from service, tagged and reported; it is never used "for now".', `${F}, electrical safety`);
q(T, 1, 'Which check is part of verifying that suction is ready before the patient enters the room?',
  ['Turning it on and confirming that it pulls suction at the tubing end', 'Making sure the canister is labelled with the patient’s name and ID', 'Opening the sterile suction tubing onto the field before the room is cleaned', 'Setting it to the highest pressure so it is ready for any bleeding'],
  ['Suction is turned on and tested so it works immediately, for example if the patient vomits at induction.', 'Canisters are not labelled with patient ID as part of the readiness check.', 'Sterile tubing is opened with the rest of the setup, not before cleaning.', 'Suction is set to an appropriate level, not routinely to maximum.'],
  'Working suction must be available before the patient enters the room, mainly for airway emergencies.', `${F}, OR preparation`);
q(T, 2, 'A laparoscopic case is scheduled. Which equipment check is most important before the patient arrives?',
  ['The insufflator, light source and camera are working and the CO₂ tank has enough gas', 'The harmonic scalpel is opened onto the sterile field in case it is needed', 'The OR table has been raised to its highest position for the procedure', 'The video monitors are switched off to stop them overheating during the setup and the time out'],
  ['Laparoscopy depends on the video system and insufflation; they are checked and a spare CO₂ supply is available before the patient enters.', 'Opening single-use devices "in case" wastes them; checking that equipment works is the priority.', 'Table height is set for the team once the patient is positioned.', 'Monitors are tested, not switched off; overheating is not the issue.'],
  'Before laparoscopy, the camera, light source, insufflator and gas supply are tested.', `${F}, minimally invasive surgery equipment`);

// ───────── I.A.4 Preop documentation (10)
T = 'I.A.4';
q(T, 1, 'Who is responsible for obtaining the patient’s informed consent for surgery?',
  ['The surgeon who will perform the procedure', 'The circulating nurse in the operating room', 'The surgical technologist scrubbed for the case', 'The anesthesia provider for the procedure'],
  ['Informed consent requires explaining the procedure, risks, benefits and alternatives, which is the surgeon’s duty.', 'The circulator may witness the signature and verify the form but does not obtain consent for surgery.', 'The surgical technologist does not obtain consent.', 'Anesthesia obtains consent for the anesthetic, not for the surgery itself.'],
  'The surgeon explains the procedure and obtains informed consent; others may witness the signature.', `${F}, legal issues – informed consent`);
q(T, 2, 'A patient received IV midazolam in the holding area before anyone noticed that the surgical consent was not signed. What is the main problem?',
  ['The sedative may affect the patient’s ability to give valid informed consent', 'The patient can no longer have surgery today under any circumstances', 'The consent can now be signed by the circulator on the patient’s behalf', 'Midazolam has no effect on decision-making, so the patient can simply sign it now'],
  ['Consent must be given by a competent patient who is not impaired by mind-altering drugs; signing after sedation may make it invalid.', 'Surgery may still happen, for example after the sedation wears off or according to facility policy.', 'Staff cannot consent on a patient’s behalf.', 'Sedatives impair judgement and memory, which is why consent is signed before premedication.'],
  'Consent is obtained before sedation so that the patient is competent to give it.', `${F}, legal issues – informed consent`);
q(T, 2, 'A 16-year-old patient needs an elective tonsillectomy. Who usually signs the surgical consent?',
  ['A parent or legal guardian, because the patient is a minor', 'The patient alone, because they are old enough to understand', 'The surgeon, because the procedure is elective', 'Any adult relative who comes with the patient'],
  ['For a minor, consent is generally given by a parent or legal guardian (exceptions such as emancipated minors follow state law).', 'A minor usually cannot give legal consent for elective surgery, even if they understand it.', 'A surgeon cannot consent for the patient.', 'Only a parent, legal guardian or legally authorized person can consent, not any relative.'],
  'Minors generally need a parent’s or legal guardian’s consent, apart from legal exceptions such as emancipation.', `${F}, legal issues – informed consent`);
q(T, 1, 'What is an advance directive?',
  ['A legal document stating a patient’s wishes for care if they cannot speak for themselves', 'The surgeon’s written order to start the procedure once the team is ready', 'A preoperative checklist completed by the nursing unit before the patient is transported to surgery', 'The anesthesia plan agreed with the patient during the preoperative visit'],
  ['Advance directives, such as living wills and a durable power of attorney for health care, record wishes for care when the patient cannot decide.', 'This describes a surgical order, not an advance directive.', 'The preoperative checklist is a different document.', 'The anesthesia plan is not an advance directive.'],
  'Advance directives document a patient’s care wishes in advance, including whether to resuscitate.', `${F}, legal issues – advance directives`);
q(T, 2, 'A patient’s chart lists "allergy: latex – anaphylaxis". What is the most important action before the patient enters the room?',
  ['Prepare a latex-safe room and supplies and make sure the whole team is aware', 'Give the patient an antihistamine and use latex gloves as usual', 'Use latex products only for items that will not touch the patient', 'Note the allergy in the chart again, since nothing else about the room or supplies needs to change'],
  ['A latex-safe environment (latex-free gloves, catheters, tubing, a cart and signage) prevents a life-threatening reaction; the whole team must know.', 'Premedication does not make latex exposure safe in a patient with anaphylaxis.', 'Airborne latex proteins and staff gloves can still trigger a reaction.', 'Documentation alone does not protect the patient.'],
  'For latex allergy, the room is set up latex-safe and the team is informed before the patient arrives.', `${AORN}, latex-safe environment`);
q(T, 2, 'Which preoperative lab result should the team pay special attention to in a patient taking warfarin (Coumadin)?',
  ['The prothrombin time and INR', 'The serum glucose level', 'The urine specific gravity value', 'The white blood cell count'],
  ['Warfarin prolongs the PT/INR; a high INR means a higher bleeding risk during surgery.', 'Glucose matters for diabetics but is not the warfarin-related value.', 'Urine specific gravity reflects hydration, not anticoagulation.', 'WBC count suggests infection, not anticoagulant effect.'],
  'PT/INR monitors warfarin therapy and the patient’s bleeding risk.', `${F}, preoperative patient assessment – lab values`);
q(T, 2, 'A woman of childbearing age is scheduled for a procedure that needs intraoperative fluoroscopy. Which preoperative result is especially important?',
  ['A pregnancy (hCG) test result', 'A blood cholesterol level', 'A throat culture result', 'A urine drug screen test result'],
  ['Ionizing radiation can harm an embryo or fetus, so pregnancy status is confirmed before procedures with radiation.', 'Cholesterol has no bearing on radiation safety.', 'A throat culture is unrelated to this procedure.', 'A drug screen does not address fetal radiation risk.'],
  'Pregnancy status is confirmed before radiation exposure in patients of childbearing age.', `${F}, preoperative patient assessment`);
q(T, 2, 'A patient’s preoperative potassium is 2.9 mEq/L (normal about 3.5–5.0). Why does this matter to the surgical team?',
  ['Low potassium raises the risk of cardiac dysrhythmias under anesthesia', 'It means the patient will clot too quickly during the procedure', 'It means the patient has an active infection that needs antibiotics', 'It shows that the patient has not fasted before surgery as they were instructed to'],
  ['Hypokalemia can cause dangerous heart rhythms, especially with anesthetic drugs; it is often corrected before elective surgery.', 'Potassium does not control clotting speed.', 'Potassium level does not indicate infection.', 'Potassium does not show whether the patient fasted.'],
  'Abnormal potassium is a cardiac risk and is reported and corrected before elective surgery.', `${F}, preoperative patient assessment – lab values`);
q(T, 3, 'During the preoperative check, the patient says they have a "do not resuscitate" (DNR) order. What is the correct approach?',
  ['The DNR is reviewed with the patient, surgeon and anesthesia, and the plan for the OR is documented', 'The DNR is automatically cancelled when the patient enters the operating room, without any discussion', 'The DNR is automatically kept and nobody may treat a cardiac arrest during surgery', 'The surgical technologist decides with the patient whether to keep it for surgery'],
  ['Professional guidance calls for "required reconsideration": the DNR is discussed and the plan (kept, changed or suspended) is agreed and documented before surgery.', 'DNR orders are not automatically suspended; that would ignore the patient’s wishes.', 'They are not automatically kept unchanged either; the patient may choose to accept some treatments.', 'This discussion is between the patient, surgeon and anesthesia provider, not the scrub.'],
  'A DNR order is reconsidered and documented before surgery, not automatically kept or cancelled.', `${AL}, ethical and legal issues – DNR`);
q(T, 1, 'What does "NPO" on a preoperative order mean?',
  ['Nothing by mouth', 'No previous operations', 'Not for postoperative care', 'No pain medication ordered'],
  ['NPO (nil per os) means nothing by mouth, to reduce the risk of aspiration under anesthesia.', 'NPO has nothing to do with surgical history.', 'NPO is not about postoperative care.', 'NPO is not a medication order.'],
  'NPO means nothing by mouth; fasting reduces the risk of aspiration during anesthesia.', `${F}, preoperative patient preparation`);

// ───────── I.A.5 Patient needs (11)
T = 'I.A.5';
q(T, 2, 'A patient with a BMI of 52 is scheduled for a laparoscopic gastric bypass. Which preparation is most important?',
  ['Confirm the OR table and transfer devices are rated for the patient’s weight', 'Use the standard OR table, because table limits only apply to children', 'Plan to lift the patient manually with two people from the stretcher', 'Choose the shortest laparoscopic instruments available, because they give better control in the abdomen'],
  ['Bariatric patients need equipment rated for their weight and width (table, extensions, lift devices) to keep patient and staff safe.', 'Table weight limits matter most for bariatric patients.', 'Manual lifting by two people is unsafe for both patient and staff; lift devices are used.', 'Bariatric cases often need extra-long instruments because of the thick abdominal wall.'],
  'Bariatric patients need weight-rated tables, transfer devices and often extra-long instruments.', `${F}, bariatric surgery – patient care`);
q(T, 2, 'An 88-year-old patient is having a hip fracture repaired. Which consideration is most specific to geriatric patients?',
  ['Fragile skin that tears and bruises easily, so tape and positioning need extra care', 'A faster metabolism that clears anesthetic drugs from the body more quickly', 'A larger body surface area for their weight, so they gain heat in the OR', 'Increased sensitivity to pain that means they usually need much larger doses of opioids'],
  ['Older skin is thin and fragile, so careful positioning, padding and tape removal prevent skin tears and pressure injuries.', 'Older adults usually clear drugs more slowly, not faster.', 'Older adults are prone to hypothermia, not heat gain.', 'Older adults often need smaller, not larger, drug doses.'],
  'Geriatric patients need gentle handling of fragile skin, attention to warmth and careful positioning.', `${F}, geriatric patient considerations`);
q(T, 2, 'Why are infants at particular risk of hypothermia in the OR?',
  ['They have a large body surface area for their weight and little fat for insulation', 'They have a high metabolic rate that uses up the heat they produce too fast', 'They shiver strongly under anesthesia, which uses so much energy that they lose body heat', 'Their thick skin traps cold air from the OR and keeps it next to the body'],
  ['A large surface-area-to-weight ratio, thin skin and little subcutaneous fat make infants lose heat quickly.', 'A high metabolic rate generates heat; it is not why they lose it.', 'Infants cannot shiver effectively; they rely on brown fat instead.', 'Infant skin is thin, not thick.'],
  'Infants lose heat fast, so the room is warmed and warming devices are used.', `${F}, pediatric patient considerations`);
q(T, 2, 'A child is scheduled for surgery. Which action best addresses the child’s needs before induction?',
  ['Warm the room, have pediatric-sized equipment ready and use simple, honest explanations', 'Keep the room cool, since children overheat easily under the surgical lights', 'Use adult equipment, because pediatric sizes are only needed for newborns', 'Avoid speaking to the child at all, and talk only to the parents about the plan for surgery'],
  ['A warm room, correctly sized equipment and age-appropriate communication reduce physical risk and fear.', 'Children lose heat faster than adults, so the room is warmed.', 'Children need equipment sized to them, not just newborns.', 'Speaking to the child at their level reduces fear and builds trust.'],
  'Pediatric preparation includes warmth, sized equipment and age-appropriate explanations.', `${F}, pediatric patient considerations`);
q(T, 2, 'A patient receiving chemotherapy has a very low white blood cell count. Which consideration is most important?',
  ['Strict aseptic technique, because the patient has a higher risk of infection', 'Extra padding, because chemotherapy causes the bones to break easily', 'Avoiding all antibiotics, because they interfere with chemotherapy drugs', 'Placing the patient last on the day’s schedule, because they are contagious to other patients'],
  ['An immunocompromised patient cannot fight infection well, so strict asepsis and timely prophylactic antibiotics matter even more.', 'Chemotherapy does not typically cause brittle bones that need extra padding.', 'Prophylactic antibiotics are given as ordered; they are not avoided.', 'Low WBC count makes the patient vulnerable, not contagious.'],
  'Immunocompromised patients need strict asepsis because they are highly susceptible to infection.', `${F}, immunocompromised patient`);
q(T, 3, 'A patient with a documented latex allergy is scheduled for a laparoscopic appendectomy. When is the best time to schedule the case?',
  ['As the first case of the day, when airborne latex particles in the room are lowest', 'As the last case of the day, so the room can be cleaned well afterwards', 'At any time, because latex proteins never stay in the air of an OR', 'In the middle of the day, after the staff have finished their breaks and changed their gloves'],
  ['Latex proteins can be carried on glove powder and in the air; the first case of the day reduces exposure after the room has been empty overnight.', 'Scheduling last means more airborne latex from earlier cases, not less.', 'Latex proteins can stay airborne and settle on surfaces.', 'Staff breaks do not change the latex risk.'],
  'Latex-allergic patients are ideally scheduled first in the day in a latex-safe room.', `${AORN}, latex-safe environment`);
q(T, 2, 'A patient with a latex allergy says that eating certain foods makes their mouth itch. Which foods are known to cross-react with latex?',
  ['Bananas, avocados, kiwi and chestnuts', 'Rice, bread, cow’s milk and potatoes', 'Apples, pears, carrots and peas', 'Eggs, chicken, beef and pork'],
  ['These foods share proteins with natural rubber latex (latex-fruit syndrome).', 'These foods are not known latex cross-reactors.', 'These foods are not the classic latex cross-reactors.', 'These foods are not associated with latex allergy.'],
  'Banana, avocado, kiwi and chestnut allergies suggest possible latex sensitivity.', `${AORN}, latex allergy`);
q(T, 2, 'A patient who is deaf is being brought to the OR. What is the best way to support communication?',
  ['Arrange a qualified interpreter or agreed method, and keep the face visible when speaking', 'Speak loudly and slowly from behind the patient while preparing equipment', 'Rely on a family member to explain everything to the patient before and during the procedure', 'Avoid communicating, since the patient will be asleep soon anyway'],
  ['Patients have a right to effective communication; an interpreter or agreed method (and facing the patient) supports consent, safety and comfort.', 'Shouting from behind does not help; the patient cannot see the speaker’s face.', 'Family members are not professional interpreters and may not be available in the OR.', 'Communication before induction is essential for safety and reassurance.'],
  'Patients with hearing loss need an interpreter or agreed communication method and face-to-face speech.', `${F}, patient communication`);
q(T, 2, 'A patient with severe rheumatoid arthritis has limited movement in the neck and shoulders. Which precaution matters most?',
  ['Position the patient only within their normal, comfortable range of motion', 'Move the joints firmly into the standard position for the procedure', 'Position the patient after induction, when the joints are fully relaxed', 'Avoid all padding, because padding makes stiff joints harder to move into the position needed'],
  ['Joints are positioned within the range the patient can tolerate awake; forcing them can injure joints, nerves or the cervical spine.', 'Forcing stiff joints risks injury.', 'Under anesthesia the patient cannot report pain, so the safe range should be checked while awake.', 'Padding protects bony prominences and is still needed.'],
  'Patients with limited joint movement are positioned within their known, tolerated range.', `${F}, positioning – special considerations`);
q(T, 1, 'A patient does not speak English. Who should interpret during the preoperative consent discussion?',
  ['A qualified medical interpreter', 'The patient’s ten-year-old child', 'Any staff member who knows a few words', 'The surgical technologist assigned to the case'],
  ['Qualified medical interpreters make sure information is accurate and complete; this is needed for valid informed consent.', 'Children should not interpret medical information.', 'A few words are not enough for accurate medical communication.', 'The scrub is not a qualified interpreter and has other duties.'],
  'Qualified interpreters are used for medical communication, especially consent.', `${F}, legal issues – informed consent`);
q(T, 3, 'A patient with type 1 diabetes is scheduled late in the morning and has been NPO since midnight. What is the most important concern?',
  ['Hypoglycemia, so the glucose is checked and managed as ordered before surgery', 'Hyperthermia, so the room is cooled before the patient arrives', 'Hypokalemia, so potassium is given to every diabetic before surgery', 'Bleeding, because a long fast thins the blood of diabetic patients and slows clotting'],
  ['Fasting with insulin therapy can cause low blood sugar; glucose is checked and managed, and diabetics are often scheduled early.', 'Fasting does not cause hyperthermia.', 'Potassium is not routinely given; it depends on labs.', 'Fasting does not thin the blood.'],
  'Fasting diabetics are at risk of hypoglycemia; glucose is monitored and managed perioperatively.', `${F}, diabetic patient considerations`);

write('preop-b1');
