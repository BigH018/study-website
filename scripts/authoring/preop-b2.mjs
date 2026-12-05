// Run from repo root: node scripts/authoring/preop-b2.mjs content-batches
// Preop batch 2: I.A.6 OR environment (10), I.A.7 extra supplies (3), I.A.8 coordinate equipment (9),
// I.A.9 obtain and inspect instruments (6), I.A.10 PPE (7).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';

// ───────── I.A.6 Prepare the OR environment (10)
let T = 'I.A.6';
q(T, 1, 'According to AORN guidance, what temperature range is generally kept in the operating room?',
  ['68–75 °F (20–24 °C)', '55–60 °F (13–16 °C)', '78–85 °F (26–29 °C)', '60–65 °F (16–18 °C)'],
  ['AORN cites about 68–75 °F (20–24 °C), adjusted for patient needs such as infants or burn patients.', 'This is far too cold and would cause patient hypothermia.', 'This is too warm for routine cases and supports bacterial growth and staff discomfort.', 'This is below the recommended range.'],
  'OR temperature is kept around 68–75 °F (20–24 °C) and raised for patients at risk of hypothermia.', `${AORN}, environment of care`);
q(T, 1, 'What relative humidity range is recommended in the OR?',
  ['20–60%', '5–15%', '70–85%', '90–100%'],
  ['Humidity of 20–60% limits static electricity at the low end and microbial growth at the high end.', 'Very dry air increases static electricity, a fire risk around oxygen and flammable agents.', 'High humidity encourages microbial growth and can dampen sterile packages.', 'Near-saturated air would wet packages and promote microbial growth.'],
  'OR humidity is kept at 20–60%, balancing static risk against microbial growth.', `${AORN}, environment of care`);
q(T, 2, 'Why is the operating room kept at positive air pressure compared with the corridors?',
  ['So air flows out of the room, keeping corridor contaminants from drifting in', 'So air flows into the room, drawing anesthetic gases out into the corridor', 'So the doors swing closed by themselves after staff and equipment pass through them', 'So surgical smoke is pushed down toward the floor and away from the field'],
  ['Positive pressure pushes air out when doors open, so less-clean corridor air does not enter the sterile environment.', 'That describes negative pressure, which is used for airborne isolation rooms, not routine ORs.', 'Positive pressure is not a door-closing mechanism.', 'Smoke is handled by smoke evacuation, not by room pressure.'],
  'Positive pressure keeps cleaner OR air flowing outward; doors are kept closed to maintain it.', `${AORN}, environment of care – ventilation`);
q(T, 2, 'Before the first case of the day, what should be damp-dusted with a hospital-grade disinfectant?',
  ['Horizontal surfaces, furniture and the surgical lights', 'Only the floor around the operating table', 'Only the inside of the sterile supply cabinets', 'The ceiling vents and all of the walls of the room'],
  ['Dust settles overnight on horizontal surfaces, lights and furniture; damp dusting removes it before sterile supplies are opened.', 'The floor is part of cleaning, but it is not the only surface dust settles on.', 'Sterile storage is not wiped down before each first case.', 'Ceilings and walls are part of terminal cleaning, not the daily pre-case damp dust.'],
  'Damp dusting of horizontal surfaces, lights and furniture is done before the first case of the day.', `${F}, OR environment – cleaning`);
q(T, 2, 'In which area of the surgical suite must masks be worn when sterile supplies are open?',
  ['The restricted area, which includes the operating rooms', 'The unrestricted area, such as the staff lounge', 'The semi-restricted corridors outside the rooms', 'The front desk and the patient reception and waiting area'],
  ['Masks are required in restricted areas where sterile supplies are open or scrubbed staff are present.', 'Street clothes are allowed in unrestricted areas; masks are not required there.', 'Semi-restricted areas need surgical attire and head covers, but masks are required in restricted areas.', 'Reception is an unrestricted area.'],
  'Restricted areas (ORs, procedure rooms with open sterile supplies) require masks in addition to surgical attire.', `${AORN}, surgical attire and traffic patterns`);
q(T, 2, 'Why should the OR doors stay closed during a procedure?',
  ['To keep positive pressure and air exchanges and reduce airborne contamination', 'To keep the noise of the surgery from disturbing patients in the corridor', 'To stop the circulator from leaving the room during the procedure for supplies', 'To keep the anesthesia gases inside the room for the patient to breathe'],
  ['Open doors disrupt the pressure difference and air flow, letting contaminated air in; traffic and door openings are kept to a minimum.', 'Noise is not the reason doors are closed.', 'The circulator must be free to leave to get supplies.', 'Anesthesia gases are delivered through the circuit, and waste gas is scavenged.'],
  'Closed doors maintain positive pressure and air exchanges; door openings increase airborne contamination.', `${AORN}, environment of care – traffic`);
q(T, 3, 'An infant is scheduled for a repair of a congenital defect. How should the room temperature be managed?',
  ['Raise the room temperature before the infant arrives and keep it up until draped', 'Keep it at the usual setting, because warming blankets do all the work', 'Lower it to the bottom of the range, because infants overheat quickly', 'Raise it only after the procedure is over, when the infant is waking up from anesthesia'],
  ['Infants lose heat fast, so the room is warmed in advance (often to the upper end or above the usual range) along with other warming measures.', 'Warming devices help, but a cold room still drains heat quickly from an infant.', 'Infants are at risk of hypothermia, not overheating, in the OR.', 'Waiting until the end allows heat loss during induction, prep and surgery.'],
  'For infants, the OR is warmed before arrival, because most heat is lost during induction and prep.', `${F}, pediatric surgery – thermoregulation`);
q(T, 2, 'You are preparing a room for the next case. Which check of the surgical lights is correct?',
  ['Turn them on, check the bulbs and that they move freely and stay where positioned', 'Point them at the doorway, because the surgeon will position them during the prep', 'Leave them off and untested until the incision to save the bulbs from wear', 'Check only the light handles, because the lights are serviced by biomedical'],
  ['Lights are tested before the patient arrives (bulbs working, movement and positioning) so they work when needed.', 'Lights are checked and roughly positioned, not left pointing at the door.', 'Testing lights is part of room preparation; waiting risks finding a failure during the case.', 'Biomedical services them, but the team checks function before each case.'],
  'Surgical lights are tested and positioned during room setup.', `${F}, OR preparation`);
q(T, 3, 'Halfway through a case, the circulator notices that the room thermometer reads 82 °F (28 °C) and staff are sweating. What is the main risk to the sterile field?',
  ['Sweat dripping onto the sterile field from the scrubbed team members', 'Sterile packages becoming too hot to handle on the back table', 'Electrical equipment shutting down because the room is overheated', 'The patient becoming hypothermic because warm air rises away from the OR table'],
  ['Perspiration can drip from the face or soak through gowns (strike-through), contaminating the field; the temperature should be corrected.', 'Packages do not become unsafe at this temperature.', 'This temperature does not shut down OR equipment.', 'A warm room does not cause hypothermia.'],
  'A room that is too warm risks perspiration contaminating the sterile field.', `${AORN}, environment of care`);
q(T, 1, 'What does a negative-pressure room help to contain?',
  ['Airborne infectious organisms, such as tuberculosis', 'Sterile supplies, by stopping dust from settling', 'Anesthetic gases, by pulling them into the room', 'Body heat, by keeping warm air near the patient'],
  ['Negative pressure draws air into the room and exhausts it safely, containing airborne pathogens such as TB.', 'Negative pressure is not used to protect sterile supplies.', 'Waste anesthetic gases are removed by the scavenging system.', 'Room pressure does not keep heat near the patient.'],
  'Negative pressure contains airborne pathogens; routine ORs are positive pressure.', `${AORN}, transmission-based precautions`);

// ───────── I.A.7 Obtain extra supplies from central supply (3)
T = 'I.A.7';
q(T, 2, 'A case cart arrives from central supply for a total knee arthroplasty. What should the surgical technologist do first?',
  ['Check the cart against the preference card and pick list, and get any missing items', 'Open every package on the cart onto the back table straight away', 'Send the cart back unopened, since only the circulator is allowed to check case carts', 'Assume the cart is complete, since central supply has already checked it'],
  ['Checking the cart before the case allows missing or wrong items to be replaced before the patient arrives.', 'Items are opened when needed for the setup, not all at once without checking.', 'The scrub routinely checks the cart as part of case preparation.', 'Errors happen; checking prevents delays during the case.'],
  'Case carts are checked against the pick list and preference card before the case.', `${F}, case carts and supply`);
q(T, 2, 'A patient’s legs are large, and the SCD sleeves on the cart are standard size. What should you do?',
  ['Get correctly sized sleeves from central supply before the patient is positioned', 'Apply the standard sleeves loosely, since the fit does not affect function', 'Leave the sleeves off, since SCDs are optional for most surgical patients', 'Cut the standard sleeves lengthwise to open them up so they fit around the larger calves'],
  ['SCD sleeves must fit to compress the legs properly and safely; the correct size is obtained before induction.', 'A sleeve that does not fit compresses poorly or unevenly.', 'SCDs are ordered for DVT prevention and are not skipped for convenience.', 'Cutting the sleeves destroys them and prevents proper inflation.'],
  'SCD sleeves are sized to the patient; the right size is obtained before positioning.', `${F}, DVT prevention – sequential compression`);
q(T, 3, 'A labor and delivery unit has a patient who may need an emergency cesarean. Which preparation best reduces delay?',
  ['A cesarean pack and instrument set are kept ready in the OB OR for immediate use', 'The instruments are sent for sterilization only once the decision is made', 'The case cart is ordered from central supply after the patient is in the room', 'The scrub waits to see the surgeon’s preference card before getting any supplies at all'],
  ['Emergency cesareans must start within minutes, so OB packs and sets are kept ready in the OB suite.', 'Sterilizing after the decision would cause a dangerous delay.', 'Ordering a cart after arrival wastes critical time.', 'In an emergency, a standard emergency setup is used rather than waiting.'],
  'Emergency cesarean supplies are kept ready in the OB suite so the case can start immediately.', `${F}, obstetric surgery – cesarean section`);

// ───────── I.A.8 Coordinate additional equipment (9)
T = 'I.A.8';
q(T, 2, 'Where is the best place for an electrosurgical dispersive (return) pad?',
  ['On clean, dry skin over a large, well-vascularized muscle close to the operative site', 'Over a bony prominence such as the hip, where the pad will stay firmly in place', 'On the opposite side of the body from the incision, as far away from the site as possible', 'Over a metal hip implant, because metal conducts the current back safely'],
  ['A large, well-perfused muscle mass near the site spreads the current safely; the skin must be clean, dry and hairless.', 'Bony prominences have poor tissue contact and blood flow, which concentrates heat and causes burns.', 'The pad should be close to the site to shorten the current path.', 'Metal implants concentrate current and should be avoided under or between the pad and site.'],
  'The dispersive pad goes on clean, dry skin over well-perfused muscle near the operative site.', `${F}, electrosurgery – dispersive electrode`);
q(T, 2, 'When should the dispersive pad be applied?',
  ['After the patient is in the final surgical position', 'Before the patient is moved from the stretcher', 'After the skin prep and draping are completed', 'Before induction, while the patient is awake to help'],
  ['Moving the patient after placement can loosen or wrinkle the pad, so it is placed once the final position is set.', 'Pads placed before transfer and positioning can shift and lose contact.', 'After draping, the site is covered and cannot be checked properly.', 'Repositioning after induction can disturb the pad.'],
  'The dispersive pad is applied after final positioning and before prep and draping.', `${F}, electrosurgery – dispersive electrode`);
q(T, 3, 'The dispersive pad is slightly too large for an infant’s thigh. What should the surgical technologist do?',
  ['Get a pad made for the patient’s size, rather than altering the adult one', 'Trim the edges of the adult pad with scissors so it fits the thigh', 'Fold one edge of the adult pad underneath itself so that it fits the small thigh', 'Place the pad over the infant’s buttocks and lower back instead'],
  ['Pads are sized for patient weight; an appropriately sized (neonatal/infant) pad keeps full contact.', 'Cutting a pad changes its surface area and conductive gel and can cause burns.', 'Folding causes uneven contact and hot spots.', 'Moving to a poorly suited area does not solve the size problem and may reduce contact.'],
  'Dispersive pads are never cut or folded; the correct size for the patient is used.', `${F}, electrosurgery – dispersive electrode`);
q(T, 2, 'A pneumatic tourniquet will be used on the upper arm. How is the cuff applied?',
  ['Over smooth, wrinkle-free padding, before the skin prep', 'Directly on bare skin, after the skin prep', 'Over a loose layer of gauze, after draping', 'Over the elbow joint, so that the forearm and hand are free for the surgical prep'],
  ['Smooth padding protects the skin from pinching, and placing the cuff before prep keeps it from being soaked by prep solution.', 'Bare skin can be pinched, and applying it after prep means it can sit in pooled solution.', 'Loose gauze wrinkles under pressure, and applying after draping is impractical.', 'Cuffs go on the upper arm, away from joints and superficial nerves at the elbow.'],
  'Tourniquet cuffs go over smooth padding on the proximal limb before prep.', `${F}, pneumatic tourniquet`);
q(T, 3, 'During prep of a leg with a pneumatic tourniquet in place, why must prep solution not run under the cuff?',
  ['Trapped solution under pressure can cause a chemical burn to the skin', 'The solution makes the cuff deflate by dissolving the inflation bladder', 'The solution makes the tourniquet pressure reading falsely high', 'Prep solution under the cuff makes the cuff contaminated and unsterile'],
  ['Prep solution pooled under the cuff and padding stays in contact with compressed skin and can cause chemical burns; a barrier is used.', 'Prep solution does not dissolve the cuff.', 'It does not alter the pressure reading.', 'The cuff is not sterile anyway; the problem is the skin injury.'],
  'Prep solution pooling under a tourniquet causes chemical burns; the cuff edge is protected.', `${F}, pneumatic tourniquet`);
q(T, 2, 'What is the scrub’s role when the tourniquet has been inflated for one hour?',
  ['Make sure the surgeon is told the tourniquet time, as is routine practice', 'Deflate the tourniquet straight away without telling the surgeon', 'Increase the pressure so the tourniquet stays effective for longer', 'Wait until the case ends, because tourniquet time does not matter while the limb is draped'],
  ['Tourniquet time is tracked and the surgeon informed at intervals (commonly every hour) so they can decide whether to deflate.', 'Deflation is the surgeon’s decision and must be coordinated with the team.', 'Raising pressure increases nerve and tissue injury.', 'Prolonged ischemia injures nerves and muscle, so time matters.'],
  'Tourniquet time is monitored and reported to the surgeon at regular intervals.', `${F}, pneumatic tourniquet`);
q(T, 2, 'A forced-air warming unit is set up for a long abdominal case. Which use is safe?',
  ['Connect the hose to a warming blanket placed as the maker directs', 'Slide the hose under the sheets to blow warm air directly at the patient', 'Set it to its highest heat and leave the blanket bunched under the patient', 'Use the hose alone to warm the patient’s feet when the blanket runs out'],
  ['Forced-air warmers must be used with their blanket, as directed, to spread the heat safely.', '"Free hosing" (blowing air directly from the hose) causes serious burns.', 'Bunched blankets and maximum heat concentrate warmth and can burn.', 'Using the hose without a blanket is free hosing, a burn hazard.'],
  'Forced-air warming is always used with its blanket; free hosing causes burns.', `${AORN}, hypothermia prevention`);
q(T, 1, 'Which device is used to prevent deep vein thrombosis during surgery?',
  ['Sequential compression device (SCD)', 'Forced-air warming blanket', 'Electrosurgical dispersive pad', 'Pneumatic tourniquet cuff'],
  ['SCDs squeeze the legs in cycles, moving venous blood and reducing stasis.', 'Warming prevents hypothermia, not DVT.', 'The dispersive pad completes the electrosurgical circuit.', 'A tourniquet stops blood flow to a limb for a bloodless field.'],
  'SCDs reduce venous stasis and help prevent DVT.', `${F}, DVT prevention`);
q(T, 3, 'A patient needs a pneumatic tourniquet on the right thigh and also a sequential compression device. Where should the SCD sleeve go?',
  ['On the left leg only, the limb that has no tourniquet', 'On both legs, under the tourniquet cuff on the right', 'On the right leg, just below the tourniquet cuff', 'On neither leg, because the two devices cannot be combined'],
  ['A sleeve is not placed on the operative limb with a tourniquet; the opposite leg can still have compression.', 'Placing an SCD under a tourniquet cuff causes uneven pressure and skin injury.', 'The tourniquet stops flow to the operative limb, so a sleeve there is useless and in the field.', 'The non-operative leg can still have an SCD.'],
  'With a limb tourniquet, the SCD goes on the opposite leg.', `${F}, pneumatic tourniquet and DVT prevention`);

// ───────── I.A.9 Obtain and inspect instruments and supplies (6)
T = 'I.A.9';
q(T, 2, 'When opening an instrument set, you find dried blood on a hemostat inside. What should you do?',
  ['Consider the whole set contaminated, replace it and report it to sterile processing', 'Remove that hemostat only and use the rest of the instruments in the set', 'Wipe the blood off with a sterile sponge and continue setting up the set', 'Use the set as it is, because sterilization will have killed any organisms in the dried blood'],
  ['Bioburden means the set was not properly cleaned, so sterilization cannot be assumed; the whole set is replaced and the issue reported.', 'The rest of the set was processed together and is equally in doubt.', 'Wiping does not make a set sterile.', 'Soil shields organisms from the sterilant; sterilization cannot be relied on.'],
  'Visible bioburden in a set means the whole set is treated as not sterile and is replaced.', `${F}, instrument processing`);
q(T, 2, 'Which check of laparoscopic instruments matters most before use?',
  ['Inspect the insulation for cracks or breaks along the shaft', 'Check that the shaft is long enough to reach the ceiling', 'Polish the instruments so that they reflect the light', 'Confirm the instruments are cold to the touch'],
  ['Damaged insulation lets electrosurgical current escape and burn tissue out of the camera’s view.', 'Shaft length is set by the instrument model.', 'Polish has no clinical value.', 'Temperature is not a meaningful safety check.'],
  'Insulated laparoscopic instruments are inspected for insulation damage before use.', `${F}, minimally invasive instruments – electrosurgical safety`);
q(T, 1, 'How should a needle holder be inspected for correct function?',
  ['Check that the jaws meet evenly and the ratchet holds and releases', 'Check that the tips touch only when fully closed past the last ratchet', 'Check that the box lock is tight enough to stop it opening fully', 'Check the handles flex freely, with no tension when the jaws close'],
  ['Even jaw closure and a working ratchet are needed to hold needles securely.', 'Jaws should meet properly when closed normally, not only past the ratchet.', 'A box lock that stops full opening is faulty.', 'Spring tension in the handles is part of how ratchets work.'],
  'Ratcheted instruments are checked for jaw alignment and a working ratchet.', `${F}, instrument inspection`);
q(T, 2, 'You find a pair of Metzenbaum scissors that do not cut cleanly. What should you do?',
  ['Remove them from the set, tag them for repair and use a working pair', 'Keep them on the Mayo stand and warn the surgeon that they are dull', 'Use them only for cutting sutures, since tissue scissors are expensive', 'Sharpen them on the back table using a sterile emery board or file'],
  ['Faulty instruments are removed from use and tagged for repair; a working replacement is opened.', 'Dull tissue scissors crush tissue and should not be used.', 'Using tissue scissors on suture dulls them further.', 'Instruments are repaired by trained services, not sharpened in the field.'],
  'Damaged or dull instruments are taken out of service and replaced.', `${F}, instrument care`);
q(T, 2, 'What does the count sheet inside an instrument set help the team do?',
  ['Confirm all instruments are present for the initial and closing counts', 'Show the date the set expires so that it can be returned to stock', 'Record which surgeon used the set last and which procedure was performed with it', 'List the sterilization cycle time used by sterile processing'],
  ['The set list shows what should be in the tray; the scrub and circulator use it to count and check for missing items.', 'Expiration or event-related sterility is shown on the outside label, not the count sheet.', 'Surgeon history is not recorded on the count sheet.', 'Cycle data are kept by sterile processing records.'],
  'The instrument count sheet lists the set’s contents for counting and checking.', `${F}, counts`);
q(T, 3, 'A retractor in the orthopedic set has a small crack at its hinge. What is the main risk if it is used?',
  ['It could break during use and leave a fragment in the patient', 'It could become magnetized and attract the other instruments', 'It could make the electrosurgical unit stop working entirely', 'It could leak sterilant into the wound from inside the crack'],
  ['Cracked instruments can fracture under load, leaving fragments in the wound or causing injury.', 'Cracks do not magnetize instruments.', 'A cracked retractor does not stop the ESU.', 'Sterilant is not stored in cracks.'],
  'Cracked instruments can break in the patient; they are removed from service.', `${F}, instrument inspection`);

// ───────── I.A.10 Don PPE (7)
T = 'I.A.10';
q(T, 1, 'How should a surgical mask be worn in the OR?',
  ['Covering the nose and mouth fully, tied securely, and changed when wet or soiled', 'Hanging around the neck between cases so it is ready for the next procedure', 'Covering the mouth only, so the wearer can breathe more easily through the nose', 'Kept on all day, because a mask keeps protecting while it looks clean'],
  ['A mask works only if it fits over the nose and mouth; it is discarded when wet, soiled or between cases.', 'Dangling masks are contaminated and must be discarded, not reused.', 'Leaving the nose uncovered lets droplets escape.', 'A damp mask loses its filtering ability and must be changed.'],
  'Masks cover the nose and mouth, are tied securely and are changed when wet, soiled or between cases.', `${AORN}, surgical attire`);
q(T, 2, 'Which team members need eye protection during a total hip arthroplasty?',
  ['All scrubbed team members, since splashes and debris are likely', 'Only the surgeon, because the surgeon is closest to the wound', 'Only staff who wear contact lenses, since lenses trap fluid', 'Only the circulator, who handles specimens and fluids'],
  ['Eye protection is required whenever splashes, sprays or debris are possible, which applies to the whole scrubbed team.', 'Everyone near the field is at risk, not just the surgeon.', 'Normal glasses and lenses are not protective; anyone can be splashed.', 'Scrubbed team members are closest to the splash risk.'],
  'Eye protection is worn by everyone at risk of splashes, including the whole scrubbed team.', `${AORN}, standard precautions – PPE`);
q(T, 2, 'A patient with active pulmonary tuberculosis needs emergency surgery. Which respiratory protection should staff wear?',
  ['A fit-tested N95 respirator (or higher)', 'A standard surgical mask tied loosely', 'A face shield without any mask beneath', 'A laser mask worn over the surgical cap'],
  ['TB spreads by airborne droplet nuclei; staff need a fit-tested N95 or higher respirator.', 'Surgical masks do not protect the wearer from airborne particles.', 'Face shields block splashes, not airborne particles.', 'Laser masks filter plume particles but are not respirators for TB.'],
  'Airborne precautions for TB require a fit-tested N95 respirator or higher.', `${AORN}, transmission-based precautions`);
q(T, 2, 'Fluoroscopy will be used during an ORIF. Which PPE protects the scrubbed staff?',
  ['A lead apron and thyroid shield worn under the sterile gown', 'A second sterile gown worn over the usual gown', 'A face shield and an N95 respirator worn together', 'Two pairs of sterile gloves worn with a perforation indicator system'],
  ['Lead aprons and thyroid shields block scatter radiation; they are put on before scrubbing, under the gown.', 'Gowns do not stop radiation.', 'Face shields and respirators do not protect against x-rays.', 'Gloves do not protect against radiation.'],
  'Lead aprons and thyroid shields are worn under the gown when radiation is used.', `${F}, radiation safety`);
q(T, 1, 'What is the purpose of a head cover in the OR?',
  ['To contain hair and scalp skin cells so they do not fall onto the sterile field', 'To keep the head warm in the cool OR during long surgical procedures', 'To identify team roles by color so that staff can be found quickly in an emergency', 'To protect the wearer from radiation during fluoroscopy procedures'],
  ['Hair and skin shed microorganisms, so head covers contain them and keep them off the field.', 'Warmth is not the purpose.', 'Color coding is a local practice, not the reason for wearing one.', 'Fabric caps do not stop radiation.'],
  'Head covers contain hair and skin particles that carry microorganisms.', `${AORN}, surgical attire`);
q(T, 3, 'A team member is removing PPE after a case with heavy blood splashing. In what order is PPE usually removed to limit self-contamination?',
  ['Gloves first, then eye protection, then gown, then mask, then hand hygiene', 'Mask first, then gown, then gloves, then eye protection, then hand hygiene', 'Gown first, then mask, then gloves, then eye protection, then hand hygiene', 'Eye protection first, then mask, then gloves, then gown, then hand hygiene'],
  ['The most contaminated items (gloves) come off first; the mask, touched only by its ties, comes off last, then hand hygiene.', 'Removing the mask first means touching the face with contaminated gloves.', 'Removing the gown first spreads contamination with soiled gloves still on.', 'Touching the eyes and face first with contaminated gloves risks self-contamination.'],
  'PPE is removed from most to least contaminated, mask last, followed by hand hygiene.', `${AORN}, standard precautions – PPE removal`);
q(T, 2, 'Why are scrubbed team members encouraged to wear two pairs of sterile gloves?',
  ['It reduces exposure to blood when the outer glove is punctured', 'It keeps the hands warmer during long cases in a cold OR', 'It means the scrub never needs to change gloves during a case', 'It replaces the need for a surgical scrub before gowning'],
  ['Double gloving lowers the risk of blood reaching the skin through perforations; indicator systems make holes easier to see.', 'Warmth is not the reason for double gloving.', 'Gloves are still changed when contaminated or torn.', 'Gloves never replace surgical hand antisepsis.'],
  'Double gloving reduces blood exposure from glove perforations.', `${AORN}, sharps safety and double gloving`);

write('preop-b2');
