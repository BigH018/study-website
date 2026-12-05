// Run from repo root: node scripts/authoring/admin-b1.mjs content-batches
// Admin batch 1: II.A.1 revise preference card (5), II.A.2 cost containment (8), II.A.3 preference cards (5),
// II.A.4 disaster plans (8), II.A.5 safety and environmental hazards (13).
import { author } from './lib.mjs';
const OUT = process.argv[2];
// Existing ADM-Q-0001..0003 keys: B, D, A → A1 B1 C0 D1.
const { q, write } = author('admin', { outDir: OUT, stateFile: 'content-batches/admin-state.json', initialKeys: [1, 1, 0, 1] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const PC = `${F}, preference cards`;
const DIS = `${F}, emergency and disaster preparedness`;
const HAZ = `${AORN}, environmental hazards`;

// ───────── II.A.1 Revise surgeon’s preference card (5)
let T = 'II.A.1';
q(T, 2, 'A surgeon now uses a different suture for skin closure than the one on the card. What should happen?',
  ['The card is updated through the facility’s process', 'The old suture is kept on the card in case', 'The scrub crosses it out by hand on the paper card', 'Nothing, as long as the scrub remembers the change'],
  ['Cards are revised through the approved process so everyone sees the current preference.', 'Outdated items waste supplies and cause confusion.', 'Informal changes may not be approved or seen by others.', 'Memory does not help the next team.'],
  'Keep preference cards current through the approved revision process.', PC);
q(T, 1, 'Why are preference cards reviewed and revised regularly?',
  ['To keep them accurate and avoid waste', 'To make the surgeon’s list much longer', 'To give the OR staff extra work', 'To change the surgeon’s technique'],
  ['Accurate cards help setup and reduce opened-but-unused supplies.', 'Length is not the aim.', 'Workload is not the aim.', 'Cards follow the surgeon’s technique, not the reverse.'],
  'Regular review keeps preference cards accurate and cuts waste.', PC);
q(T, 2, 'Items on a preference card are opened for every case but never used. What should be done?',
  ['Raise it so the card is changed to "hold"', 'Keep opening them, because the card lists them', 'Stop opening them without telling anyone', 'Open them after the case to empty the stock'],
  ['Unused items can be moved to "hold" (available but unopened) or removed, with the surgeon’s agreement.', 'Opening unused items wastes money.', 'Silent changes cause confusion.', 'Opening items after the case is pure waste.'],
  'Move routinely unused items to "hold" or remove them, with agreement.', PC);
q(T, 3, 'Who usually approves a change to a surgeon’s preference card?',
  ['The surgeon, through the facility’s process', 'Any member of staff who notices a problem', 'The patient, during the consent discussion with the surgeon', 'The supply company representative alone'],
  ['The surgeon approves their preferences; staff may suggest and enter changes per policy.', 'Staff can suggest but do not decide alone.', 'Patients do not approve preference cards.', 'Company representatives do not control preference cards.'],
  'The surgeon approves preference card changes via the facility process.', PC);
q(T, 2, 'After a new instrument set is introduced, what should happen to the preference cards that use the old set?',
  ['Update them so they list the new set', 'Leave them, since sets rarely change', 'Delete the cards for those surgeons', 'Add both sets so either can be used'],
  ['Cards must reflect the current equipment so the right set is pulled.', 'Outdated cards cause the wrong set to be pulled.', 'Cards are updated, not deleted.', 'Listing both causes confusion and waste.'],
  'Update preference cards when equipment changes.', PC);

// ───────── II.A.2 Cost-containment processes (8)
T = 'II.A.2';
q(T, 1, 'Which practice helps control costs without risking patient safety?',
  ['Opening expensive items only when needed', 'Opening every item on the card at the start', 'Reusing single-use items between patients', 'Skipping counts to finish cases faster'],
  ['Holding costly items until they are needed avoids waste.', 'Opening everything wastes unused items.', 'Reusing single-use items between patients is unsafe.', 'Skipping counts endangers patients.'],
  'Open costly items when needed, never at the expense of safety.', `${F}, cost containment`);
q(T, 2, 'A surgeon asks for a costly hemostatic agent "just in case". What is a sensible approach?',
  ['Have it in the room unopened, and open it if needed', 'Open it at the start, so it is ready on the field', 'Refuse to bring it, because it costs too much money', 'Open two, in case the first one is not enough'],
  ['Keeping it available but unopened avoids waste while keeping it ready.', 'Opened unused items are wasted.', 'Refusing could harm the patient if it is needed.', 'Opening two doubles the waste.'],
  'Keep "just in case" items available but unopened.', `${F}, cost containment`);
q(T, 2, 'How does good instrument care help contain costs?',
  ['It reduces repairs and replacements', 'It makes instruments sterile for longer', 'It lets instruments skip cleaning', 'It allows more instruments per tray'],
  ['Correct handling, cleaning and use extend instrument life and cut repair costs.', 'Sterility is event-related, not affected this way.', 'Cleaning is never skipped.', 'Tray contents are standardized.'],
  'Proper instrument care cuts repair and replacement costs.', `${F}, instrument care`);
q(T, 3, 'A hospital wants to reprocess some single-use devices to save money. What is the acceptable way?',
  ['Use an FDA-regulated third-party reprocessor', 'Have the OR staff resterilize them in-house', 'Wipe them with alcohol and then reuse them', 'Reuse them only on the same patient later'],
  ['Single-use devices may only be reprocessed by an FDA-regulated reprocessor.', 'In-house reprocessing of single-use devices is not allowed.', 'Wiping does not reprocess a device.', 'Reuse without regulated reprocessing is not acceptable.'],
  'Single-use devices may be reprocessed only by FDA-regulated reprocessors.', `${AORN}, single-use devices`);
q(T, 1, 'Which practice reduces waste when the case is finished?',
  ['Returning unopened, intact supplies to stock', 'Throwing away every item that entered the room', 'Opening unused items to check their quality', 'Leaving leftover items in the room for later'],
  ['Unopened supplies can go back to stock after checking.', 'Discarding intact items is wasteful (unless isolation policy applies).', 'Opening them makes them waste.', 'Items are returned to proper storage.'],
  'Return unopened, intact supplies to stock.', `${F}, cost containment`);
q(T, 2, 'How does standardizing supplies across surgeons help control costs?',
  ['Buying fewer product types lowers prices and stock', 'It lets each surgeon use completely different items', 'It removes the need for any preference cards', 'It makes all procedures take the same length of time'],
  ['Standardization allows bulk pricing and less inventory.', 'Standardization reduces, not increases, variety.', 'Preference cards are still used.', 'Procedure time varies.'],
  'Standardizing supplies lowers cost and inventory.', `${F}, cost containment`);
q(T, 2, 'Why should OR staff avoid opening items "just in case" before the patient is in the room?',
  ['Opened items that are not used are wasted', 'Items must be opened only by the surgeon', 'Items opened early become heavier to lift', 'Items opened early cannot be counted later'],
  ['Unused opened items cannot be returned and are wasted.', 'Circulators open items, not only the surgeon.', 'Weight does not change.', 'Opened items can still be counted.'],
  'Avoid opening items "just in case": unused opened items are waste.', `${F}, cost containment`);
q(T, 3, 'Which cost-saving idea is NOT acceptable?',
  ['Using an expired sterile item to avoid waste', 'Turning off equipment that is not in use', 'Returning unopened supplies to stock', 'Keeping all the preference cards up to date'],
  ['Expired items may not be safe or sterile and must not be used.', 'Turning off unused equipment is a sensible saving.', 'Returning unopened supplies is appropriate.', 'Accurate cards reduce waste.'],
  'Cost containment never overrides patient safety.', `${F}, cost containment`);

// ───────── II.A.3 Create, maintain and use preference cards (5)
T = 'II.A.3';
q(T, 1, 'Which information belongs on a preference card?',
  ['Gloves, instruments, supplies and sutures', 'The patient’s allergies and lab results', 'The patient’s insurance and billing details', 'The anesthesia drugs for every case'],
  ['Cards list the surgeon’s setup needs for the procedure.', 'Allergies and labs are in the patient’s record.', 'Billing details are not on the card.', 'Anesthesia plans its own drugs.'],
  'Preference cards list the surgeon’s setup: gloves, instruments, supplies, sutures, equipment.', PC);
q(T, 2, 'How should a new preference card be created for a new surgeon?',
  ['From the surgeon’s input, refined after cases', 'By copying another surgeon’s card without asking anyone', 'By guessing from the procedure name on the OR schedule', 'By the supply company, without involving the surgeon'],
  ['New cards are built with the surgeon’s input and refined as cases are done.', 'Surgeons differ; copying may be wrong.', 'Guessing leads to errors.', 'The surgeon must be involved.'],
  'Build new preference cards with the surgeon’s input and refine them.', PC);
q(T, 2, 'Why are preference cards often kept electronically?',
  ['They are easy to update and share', 'Electronic cards never need to be reviewed again', 'Paper cards are against the law in most states', 'Electronic cards order the supplies by themselves'],
  ['Electronic cards are easy to update and everyone sees the same version.', 'They still need regular review.', 'Paper cards are not illegal.', 'Ordering is a separate process (though systems may link).'],
  'Electronic preference cards are easy to update and share.', PC);
q(T, 3, 'Two surgeons do the same procedure very differently. How should preference cards handle this?',
  ['Each surgeon has their own card for the procedure', 'One card is used, and the surgeons must agree on it', 'The card lists every possible item for both surgeons', 'No card is used, and the scrub asks on the day'],
  ['Preference cards are surgeon- and procedure-specific.', 'Surgeons do not have to share one card.', 'Listing everything causes waste.', 'Cards exist so the team can prepare in advance.'],
  'Preference cards are surgeon-specific and procedure-specific.', PC);
q(T, 1, 'Who uses the preference card to pull supplies for a case?',
  ['The OR team or case cart staff', 'The patient before admission', 'The surgeon during the case', 'The billing office after surgery'],
  ['OR staff and supply staff use cards to prepare the case.', 'Patients do not use preference cards.', 'The surgeon does not pull supplies during the case.', 'Billing does not pull supplies.'],
  'The OR and supply teams use preference cards to prepare cases.', PC);

// ───────── II.A.4 Disaster plans (8)
T = 'II.A.4';
q(T, 1, 'What is an "internal" disaster for a hospital?',
  ['A fire or power failure inside the hospital', 'A mass-casualty event in the community', 'A storm that floods the town’s roads', 'A train crash several miles away'],
  ['Internal disasters affect the facility itself (fire, flood, utility failure).', 'Community events are external disasters.', 'A storm outside is external unless it affects the building.', 'A distant crash is an external disaster.'],
  'Internal disasters happen within the facility; external ones bring many casualties from outside.', DIS);
q(T, 2, 'The hospital declares a mass-casualty event. What usually happens to elective surgery?',
  ['It is postponed to free rooms and staff', 'It continues, with trauma added at night', 'It is moved to the emergency department', 'It is done faster to clear the schedule'],
  ['Elective cases are postponed so ORs and staff are available for casualties.', 'Elective cases are usually stopped.', 'Elective surgery is not done in the ED.', 'Rushing elective cases is unsafe.'],
  'In a mass-casualty event, elective surgery is postponed.', DIS);
q(T, 2, 'In START triage, which color tag means "immediate" care is needed?',
  ['Red', 'Yellow', 'Green', 'Black'],
  ['Red = immediate (life-threatening but salvageable).', 'Yellow = delayed.', 'Green = minor ("walking wounded").', 'Black = expectant or deceased.'],
  'START triage: red immediate, yellow delayed, green minor, black expectant/deceased.', DIS);
q(T, 3, 'During a power failure mid-case, which outlets keep working from the emergency generator?',
  ['The red emergency-power outlets', 'Every outlet in the building', 'Only the outlets in the hallway', 'None until the power returns'],
  ['Red outlets are on emergency power; critical equipment should be plugged into them.', 'Not all outlets are on the generator.', 'Hallway outlets are not specifically backed up.', 'Generators start within seconds for emergency circuits.'],
  'Critical OR equipment goes into red emergency-power outlets.', DIS);
q(T, 2, 'What should each OR staff member know about the facility disaster plan?',
  ['Their role, the exits and how they are contacted', 'Only the phone number of the local news station', 'Nothing, because only managers need to know the plan', 'The names of every patient in the hospital'],
  ['Staff need to know their role, evacuation routes and call-back procedures.', 'News stations are not part of the plan.', 'Everyone has a role in a disaster.', 'Knowing every patient is not expected.'],
  'Know your disaster role, evacuation routes and call-back process.', DIS);
q(T, 2, 'Why are patients exposed to hazardous chemicals decontaminated before entering the hospital?',
  ['To protect staff and other patients', 'To make the patients feel more comfortable', 'To speed up the registration process', 'To keep the emergency department floor dry'],
  ['Decontamination outside prevents the chemical spreading inside the hospital.', 'Comfort is not the main reason.', 'Registration speed is not the reason.', 'Floor dryness is not the reason.'],
  'HAZMAT victims are decontaminated before entry to protect others.', DIS);
q(T, 1, 'In a disaster, which system organizes the hospital’s command and roles?',
  ['The incident command system', 'The surgical safety checklist', 'The preference card system', 'The sterile processing log'],
  ['An incident command system sets clear roles and communication lines in emergencies.', 'The checklist is for each surgical case.', 'Preference cards are for setups.', 'The sterile processing log tracks loads.'],
  'Hospitals use an incident command system to organize disaster response.', DIS);
q(T, 3, 'An evacuation of the OR suite is ordered during an operation. What is the priority for the scrub?',
  ['Help make the patient safe to move, as the surgeon directs', 'Leave the room immediately and wait outside for further instructions', 'Finish closing the wound fully before anyone moves the patient', 'Count every instrument before leaving, as for a routine case'],
  ['The team stabilizes the patient (e.g., packing, quick closure, covering the wound) as directed and moves together.', 'The patient cannot be abandoned.', 'Full closure may not be possible if there is immediate danger.', 'Counting may be impossible; safety comes first and is documented later.'],
  'In an OR evacuation, the team stabilizes the patient as directed and evacuates together.', DIS);

// ───────── II.A.5 Safety and environmental hazards (13)
T = 'II.A.5';
q(T, 1, 'Where can staff find information about a chemical’s hazards and first aid?',
  ['Its Safety Data Sheet (SDS)', 'The surgeon’s preference card', 'The sterilizer printout', 'The patient’s chart'],
  ['Safety Data Sheets give hazards, handling, PPE and first aid for each chemical (OSHA Hazard Communication).', 'Preference cards list setup items.', 'Printouts show cycle data.', 'Charts are about the patient.'],
  'Safety Data Sheets (SDS) describe chemical hazards and first aid.', `OSHA Hazard Communication Standard`);
q(T, 2, 'A splash of chemical gets in a staff member’s eye. What should be done first?',
  ['Flush the eye at an eyewash for about 15 minutes', 'Rub the eye with a dry towel to remove the chemical', 'Wait to see whether the eye becomes painful first', 'Cover the eye and finish the task before reporting it'],
  ['Immediate prolonged flushing (about 15 minutes) reduces injury, then the exposure is reported.', 'Rubbing spreads the chemical and causes damage.', 'Delay increases injury.', 'Flushing comes first.'],
  'Chemical in the eye: flush for about 15 minutes, then report.', HAZ);
q(T, 2, 'Why is ventilation or a closed mixing system used when preparing methyl methacrylate bone cement?',
  ['Its fumes irritate the eyes and airways', 'It sets far too fast without fresh air', 'It must be cooled by moving air', 'It is radioactive while setting'],
  ['Methyl methacrylate vapor is irritating; closed systems or evacuation reduce staff exposure.', 'Air does not control setting speed this way.', 'Cooling is not the purpose.', 'It is not radioactive.'],
  'Bone cement fumes are controlled with closed mixing systems or evacuation.', HAZ);
q(T, 2, 'What does surgical smoke (plume) from electrosurgery or lasers contain?',
  ['Toxic gases, particles and even organisms', 'Only harmless water vapor and steam', 'Pure oxygen released from the tissue', 'Clean air from the room ventilation'],
  ['Plume contains chemicals, fine particles and possibly viruses or bacteria, so it is evacuated.', 'It is not just water vapor.', 'It is not oxygen.', 'It is generated from tissue, not room air.'],
  'Surgical smoke is hazardous and should be captured with a smoke evacuator.', `${AORN}, surgical smoke safety`);
q(T, 3, 'How should a smoke evacuator be used to capture surgical plume effectively?',
  ['With the capture device close to the source', 'Placed in the corner of the room, away from the field', 'Switched on only at the end of the procedure', 'Used only during laser cases, never with an ESU'],
  ['Capture is most effective at the source, so the device is held close to the plume.', 'Far away, the plume escapes into the room.', 'Smoke is made throughout the case.', 'ESU smoke is hazardous too.'],
  'Capture smoke at the source with a smoke evacuator for laser and ESU.', `${AORN}, surgical smoke safety`);
q(T, 2, 'During a laser procedure, what eye protection is required?',
  ['Eyewear rated for that laser’s wavelength', 'Any sunglasses with dark lenses', 'Regular prescription glasses', 'No protection if you do not look at the beam'],
  ['Laser eyewear must match the specific wavelength (and optical density).', 'Sunglasses are not rated for lasers.', 'Prescription glasses do not protect.', 'Reflected beams can injure eyes without looking directly.'],
  'Laser eyewear must be rated for the laser’s wavelength.', `${AORN}, laser safety`);
q(T, 1, 'What is placed on the OR doors when a laser is in use?',
  ['A laser warning sign', 'A sterile field sign', 'A radiation sign only', 'No sign is needed'],
  ['Warning signs alert people entering that a laser is in use and eyewear is needed.', 'There is no sterile field sign for this purpose.', 'Radiation signs are for x-ray.', 'Signs are required.'],
  'Post laser warning signs on the OR doors.', `${AORN}, laser safety`);
q(T, 2, 'Why are wet towels or sponges placed around the laser treatment area?',
  ['To absorb stray energy and reduce fire risk', 'To keep the laser fiber cool between uses', 'To clean the laser beam as it passes', 'To stop the patient from feeling the heat'],
  ['Wet materials absorb stray energy and are less likely to ignite.', 'The fiber is managed separately.', 'A beam cannot be "cleaned".', 'The purpose is fire and tissue protection, not sensation.'],
  'Keep wet towels or sponges around the laser site to reduce fire risk.', `${AORN}, laser safety`);
q(T, 3, 'Which principle reduces staff exposure to ionizing radiation during fluoroscopy?',
  ['Time, distance and shielding (ALARA)', 'Standing as close to the tube as possible', 'Wearing the dosimeter under the lead apron only', 'Taking off the thyroid shield to see better'],
  ['Less time, more distance and proper shielding keep exposure As Low As Reasonably Achievable.', 'Closeness increases exposure.', 'Dosimeter placement follows policy (often at the collar outside the apron).', 'The thyroid shield protects a sensitive gland.'],
  'ALARA: minimize time, maximize distance, use shielding.', `${F}, radiation safety`);
q(T, 2, 'How far should staff stand from the x-ray source if they are not shielded?',
  ['At least 6 feet (about 2 meters)', 'At least 1 foot (about 30 cm)', 'At least 2 inches (about 5 cm)', 'Distance makes no difference at all'],
  ['Radiation falls off sharply with distance; 6 feet is a common minimum.', 'One foot is too close.', 'Two inches is far too close.', 'Distance greatly reduces dose (inverse square law).'],
  'Stand at least 6 feet from the source if not shielded.', `${F}, radiation safety`);
q(T, 2, 'What removes waste anesthetic gases from the OR?',
  ['The anesthesia scavenging system', 'The smoke evacuator on the field', 'The suction canister on the wall', 'Opening the OR doors during the case'],
  ['Scavenging systems remove waste anesthetic gases, protecting staff.', 'Smoke evacuators capture plume, not anesthetic gas.', 'Suction is for fluids.', 'Opening doors disturbs pressure and is not a gas control.'],
  'Scavenging systems remove waste anesthetic gases.', HAZ);
q(T, 1, 'Which staff hazard is reduced by using lift devices and good body mechanics?',
  ['Back and musculoskeletal injuries', 'Exposure to radiation during x-rays', 'Exposure to surgical smoke', 'Needlestick injuries'],
  ['Lifting and moving patients and equipment cause many staff injuries; lift devices reduce them.', 'Radiation needs shielding.', 'Smoke needs evacuation.', 'Needlesticks need sharps safety.'],
  'Lift devices and good body mechanics prevent musculoskeletal injuries.', `${AORN}, safe patient handling`);
q(T, 3, 'A container of formalin spills in the OR. What is the best first response?',
  ['Clear the area; follow the SDS, with a spill kit and PPE', 'Wipe it up quickly with paper towels without gloves to stop it spreading', 'Open the OR doors and leave it to evaporate on its own', 'Pour water over it to dilute it and wash it into the floor drain'],
  ['Formalin is toxic and irritating; isolate the area, use PPE and the spill kit, and follow the SDS.', 'Bare-handed cleanup causes exposure.', 'Evaporation spreads fumes.', 'Water does not neutralize it and can spread it.'],
  'Chemical spills: isolate, PPE, spill kit, follow the SDS, report.', HAZ);

write('admin-b1');
