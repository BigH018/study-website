// Run from repo root: node scripts/authoring/postop-b5.mjs content-batches
// Postop batch 5 (bank doubling): I.C.8 sharps (8), I.C.9 waste (8), I.C.10 debrief (8), I.C.11 room clean-up (6),
// I.C.12 suction docking (4), I.C.13 return supplies (4), I.C.14 wipe surfaces (5), I.C.15 consoles (3), I.C.16 reset (5),
// I.C.17 sterile inventory (6), I.C.18 end-of-day restock (5).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('postop', { outDir: OUT, stateFile: 'content-batches/postop-state.json', initialKeys: [44, 45, 45, 44] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;
const OSHA = 'OSHA Bloodborne Pathogens Standard';

// ───────── I.C.8 Sharps (8)
let N = 'I.C.8';
q(N, 2, 'Where do disposable trocars and their sharp obturators go after a laparoscopic case?',
  ['Into a puncture-resistant sharps container', 'Into the regular trash with the paper wrappers', 'Into the red bag with the soiled drapes', 'Back into the instrument tray for reprocessing'],
  ['Sharp disposable obturators can cause puncture injuries and go into a sharps container.', 'Regular trash isn’t puncture-resistant.', 'Red bags aren’t puncture-resistant.', 'Disposable trocars aren’t reprocessed.'],
  'Anything that can puncture skin goes into a sharps container.', OSHA);
q(N, 2, 'After an orthopedic case, used Kirschner wires and guide wires are left. How are they disposed of?',
  ['In a sharps container, with care for their length', 'Bent in half by hand and put in the regular trash bag', 'Left on the back table for the cleaning staff', 'Wrapped in a towel and put in the linen bag'],
  ['Wires are sharps; long ones may need a larger container or careful placement.', 'Bending by hand risks injury, and trash isn’t safe.', 'Leaving sharps for others is unsafe.', 'Sharps in linen injure laundry staff.'],
  'Wires, pins and needles are sharps; dispose of them at the point of use.', OSHA);
q(N, 2, 'How are used linear cutting stapler reloads that contain a knife disposed of?',
  ['In a sharps container', 'In the regular trash bin', 'In the recycling bin', 'In the linen hamper'],
  ['Reloads with blades and staples are sharps.', 'Regular trash isn’t puncture-resistant.', 'They aren’t recyclable.', 'Linen staff could be injured.'],
  'Treat stapler cartridges and reloads with blades as sharps.', OSHA);
q(N, 2, 'Where should a disposable needle-tip electrosurgical electrode be discarded?',
  ['In the sharps container', 'In the regular trash can', 'With the reusable pencils', 'In the kick bucket liner'],
  ['Needle-tip electrodes can puncture skin, so they are sharps.', 'Regular trash risks injury.', 'Disposable tips aren’t reprocessed.', 'Kick buckets are for sponges.'],
  'Electrode tips that can puncture are disposed of as sharps.', OSHA);
q(N, 1, 'At the end of the case, how does the scrub start clearing sharps from the field?',
  ['By collecting every sharp before breaking down the setup', 'By rolling everything up together in the drapes at the same time', 'By asking the circulator to pick sharps off the field', 'By leaving the sharps until the room has been cleaned'],
  ['The scrub collects all sharps first, so none are hidden in drapes or linen.', 'Rolling sharps in drapes injures others.', 'The scrub handles field sharps.', 'Sharps are cleared first.'],
  'The person who used or managed the sharps disposes of them.', OSHA);
q(N, 1, 'What should never be done when putting sharps into a sharps container?',
  ['Reach into the container with the hand', 'Drop the sharp in, point first and carefully', 'Use an instrument to place a loose sharp', 'Check the fill line before adding the sharp'],
  ['Reaching into a sharps container risks needlesticks.', 'Dropping in carefully is correct.', 'Using an instrument is safer.', 'Checking the fill line is correct.'],
  'Never reach into a sharps container; drop sharps in carefully.', OSHA);
q(N, 2, 'How is a magnetic needle counter handled at the end of a case?',
  ['Closed securely, then placed whole into a sharps container', 'Opened and emptied by hand into the regular trash', 'Rinsed under the tap and returned to the back table', 'Left open on the Mayo stand so that the circulator can check it'],
  ['A closed counter keeps the needles contained and goes into the sharps container.', 'Emptying by hand causes needlesticks.', 'Disposable counters aren’t reused.', 'An open counter is a hazard.'],
  'Close needle counters and dispose of them as sharps.', OSHA);
q(N, 2, 'A safety scalpel with a retractable blade has been used. What is done before disposal?',
  ['Activate the safety feature, then put it in the sharps container', 'Remove the blade by hand and put it in the trash', 'Leave the blade extended so it can be seen clearly inside the container', 'Return it to the tray to be sharpened and reused'],
  ['Engaging the safety shield protects staff during disposal.', 'Removing by hand defeats the safety design.', 'An exposed blade is a hazard.', 'Safety scalpels are disposable.'],
  'Use and activate safety-engineered devices as designed.', OSHA);

// ───────── I.C.9 Waste and drapes (8)
N = 'I.C.9';
q(N, 2, 'Tissue that isn’t sent to pathology, such as placenta per policy, needs disposal. How is it handled?',
  ['As pathological waste, per facility policy', 'In the regular trash with the wrappers', 'Down the drain in the decontamination sink', 'In the recycling bin with the blue wrap'],
  ['Human tissue is pathological waste, usually incinerated.', 'It isn’t regular trash.', 'It isn’t put down drains.', 'It isn’t recyclable.'],
  'Pathological waste follows its own disposal stream.', 'EPA and state regulated medical waste rules');
q(N, 3, 'A partly used vial of medication is left at the end of the case. Where should it go?',
  ['Into the pharmaceutical waste container per policy', 'Down the sink, flushed with plenty of running water', 'Into the red biohazard bag with bloody sponges', 'Into the regular trash with the paper wrappers'],
  ['Unused drugs go into pharmaceutical waste so they don’t enter water or general waste.', 'Drugs shouldn’t be poured down drains.', 'Red bags are for biohazardous waste.', 'Drugs aren’t put in regular trash.'],
  'Segregate pharmaceutical waste per policy.', 'EPA hazardous pharmaceutical waste rules');
q(N, 1, 'What can often be recycled after a case, if the facility has a program?',
  ['Clean blue sterilization wrap and paper packaging', 'Blood-soaked sponges from the kick bucket liner', 'Used sharps from the needle counter', 'Specimen containers with formalin in them'],
  ['Clean wrap and packaging are often recyclable.', 'Bloody items are regulated waste.', 'Sharps go in sharps containers.', 'Formalin is a hazardous chemical.'],
  'Recycle clean packaging where programs exist.', AORN('environmental responsibility'));
q(N, 3, 'Waste from a case with a radioactive seed or tracer needs disposal. What applies?',
  ['Radiation safety procedures set by the facility', 'Normal trash, since the dose is very small', 'Red bag waste, like any other blood-stained item', 'The specimen bag, sent along to pathology'],
  ['Radioactive materials are handled and disposed of under radiation safety rules.', 'Small doses still follow rules.', 'Red bags aren’t the radiation stream.', 'Only the specimen goes to pathology, with labeling.'],
  'Follow radiation safety for seeds and tracers.', AORN('radiation safety'));
q(N, 3, 'Many facilities color-code waste containers. Which pairing is commonly used?',
  ['Red for biohazard, yellow for trace chemotherapy, black for hazardous drugs', 'Red for recycling, yellow for paper waste, black for all the regular trash', 'Blue for biohazard, red for recycling, green for sharps', 'All waste goes in one black container in every OR'],
  ['Common schemes: red (regulated medical), yellow (trace chemo), black (RCRA hazardous pharmaceutical); check local policy.', 'Red isn’t used for recycling.', 'That isn’t a common scheme.', 'Waste is segregated.'],
  'Know your facility’s waste streams and colors.', 'EPA and state regulated medical waste rules');
q(N, 1, 'What should staff do after handling and bagging waste?',
  ['Remove gloves and perform hand hygiene', 'Keep the same gloves on for the next case', 'Wipe the gloves on the scrub top and continue', 'Wash the gloved hands and keep the gloves on'],
  ['Hand hygiene after glove removal prevents spreading contamination.', 'Gloves are changed between tasks.', 'Wiping contaminates attire.', 'Gloves aren’t washed and reused.'],
  'Remove gloves and perform hand hygiene after every waste-handling task.', 'CDC, hand hygiene');
q(N, 2, 'How is leftover formalin from specimen work disposed of?',
  ['As hazardous chemical waste per policy', 'Down the scrub sink with running water', 'In the regular trash with the paper', 'In the red bag with bloody drapes'],
  ['Formalin is a hazardous chemical with specific disposal rules.', 'It isn’t poured down drains.', 'It isn’t regular trash.', 'It isn’t regulated medical waste.'],
  'Formaldehyde: chemical waste stream, spill kit available.', 'OSHA formaldehyde standard');
q(N, 2, 'Why should staff not press down on full waste bags with their hands?',
  ['Hidden sharps or fluids can injure or splash them', 'It makes the bags too heavy for the carts to move', 'It breaks the plastic, so the bags can’t be recycled', 'It is slower than tying the bags off loosely'],
  ['Compressing waste risks needlesticks and splashes.', 'Weight isn’t the main issue.', 'Recycling isn’t the issue.', 'Safety is the issue, not speed.'],
  'Never compress waste by hand; close bags without squeezing them.', OSHA);

// ───────── I.C.10 Debrief (8)
N = 'I.C.10';
q(N, 1, 'What is the main purpose of a case debrief?',
  ['To learn what went well and what could be improved', 'To decide who was to blame for any problems', 'To bill the patient for the supplies that were used', 'To plan the surgeon’s schedule for the next week'],
  ['Debriefs identify successes and problems to improve future care.', 'Debriefs aren’t for blame.', 'Billing isn’t the purpose.', 'Scheduling isn’t the purpose.'],
  'Debriefs support learning and quality improvement.', 'World Health Organization, Surgical Safety Checklist');
q(N, 2, 'Why should a debrief be non-punitive?',
  ['So team members feel safe to speak up about problems', 'So the team can finish it as quickly as possible', 'So that only the surgeon needs to say anything at all', 'So the debrief doesn’t have to be documented'],
  ['A just, blame-free culture encourages reporting of issues and near misses.', 'Speed isn’t the reason.', 'Everyone should speak.', 'Documentation still matters.'],
  'Psychological safety improves reporting and patient safety.', AORN('patient safety'));
q(N, 2, 'Who usually leads the debrief?',
  ['The surgeon or circulator, with all members taking part', 'The patient, once they are awake in the PACU', 'The newest staff member, to help them learn', 'No one, since debriefs are optional in the OR suite'],
  ['A designated leader guides it, but every team member contributes.', 'The patient isn’t involved.', 'Any member may contribute, but leadership is designated.', 'Debriefs are part of safety practice.'],
  'All team members participate in the debrief.', 'World Health Organization, Surgical Safety Checklist');
q(N, 3, 'During the case, a wrong drug was almost given but caught in time. What should happen at the debrief?',
  ['Discuss it and file a near-miss report so the cause can be fixed', 'Say nothing, since no harm actually reached the patient this time', 'Blame the person who almost gave it and move on', 'Wait to see whether it happens again before reporting'],
  ['Near misses are reported because they reveal system problems before harm occurs.', 'No-harm events still need reporting.', 'Blame discourages reporting.', 'Waiting risks a real error.'],
  'Report near misses through the facility’s event reporting system.', AORN('patient safety'));
q(N, 3, 'Which item may be confirmed at the end of the case so the record is accurate?',
  ['The surgical wound classification', 'The patient’s home phone number', 'The total cost of the instruments used', 'The surgeon’s preferred music'],
  ['Wound class is confirmed at the end, since it can change during the case and affects infection surveillance.', 'Contact details aren’t debrief items.', 'Cost isn’t a debrief item.', 'Music isn’t a debrief item.'],
  'Confirm wound classification at the end of the procedure.', AORN('perioperative documentation'));
q(N, 2, 'Why is it confirmed at the debrief that implants have been documented?',
  ['So they can be traced if there is a recall', 'So the surgeon can choose them again next time', 'So the patient can return them if unhappy', 'So the vendor can bill the hospital twice'],
  ['Implant records (type, lot, serial) allow tracking and recall.', 'Preference isn’t the reason.', 'Implants aren’t returned.', 'Billing twice isn’t a purpose.'],
  'Confirm implant documentation before the patient leaves.', AORN('implants'));
q(N, 2, 'Which structured tool is often used to hand off information about the patient?',
  ['SBAR (situation, background, assessment, recommendation)', 'RACE (rescue, alarm, confine, extinguish)', 'PASS (pull, aim, squeeze, sweep)', 'ABCDE (airway, breathing, circulation, disability, exposure)'],
  ['SBAR organizes handoff communication.', 'RACE is for fire response.', 'PASS is for fire extinguishers.', 'ABCD is an emergency assessment sequence.'],
  'Use structured handoff tools such as SBAR.', 'The Joint Commission, handoff communication');
q(N, 1, 'What happens to the issues raised at debriefs?',
  ['They are used to improve processes', 'They are forgotten after the case', 'They are kept secret from managers', 'They are only told to the patient'],
  ['Debrief findings feed into quality improvement.', 'Forgetting them wastes the learning.', 'They are shared appropriately.', 'They aren’t mainly for the patient.'],
  'Issues raised at debriefs drive continuous quality improvement.', AORN('patient safety'));

// ───────── I.C.11 Room clean-up (6)
N = 'I.C.11';
q(N, 1, 'In turnover cleaning, which surface is usually cleaned last?',
  ['The floor', 'The OR table', 'The overhead lights', 'The IV poles'],
  ['Cleaning top to bottom ends with the floor, which collects what falls.', 'The table is cleaned before the floor.', 'Lights are cleaned before the floor.', 'Poles are cleaned before the floor.'],
  'Clean high to low, clean to dirty, floor last.', AORN('environmental cleaning'));
q(N, 2, 'Which parts of the OR table need cleaning at turnover?',
  ['The mattress, straps, attachments and frame', 'Only the top of the mattress pad', 'Only the parts with blood on them', 'Only the foot section of the OR table'],
  ['All surfaces of the table that may be contaminated, including straps and frame, are cleaned.', 'More than the top is contaminated.', 'Unseen contamination matters too.', 'The whole table is cleaned.'],
  'Clean the whole OR table, including straps and accessories.', AORN('environmental cleaning'));
q(N, 1, 'When are the surgical light handles and arms cleaned?',
  ['At turnover, as high-touch surfaces', 'Only once a month by engineers', 'Never, since they are above the field', 'Only when a bulb is changed'],
  ['Lights are touched often and are cleaned between cases.', 'Monthly is too rare.', 'They are touched and contaminated.', 'Bulb changes aren’t a cleaning schedule.'],
  'Clean high-touch surfaces between every case.', AORN('environmental cleaning'));
q(N, 1, 'What is removed from the room before surfaces are cleaned?',
  ['Trash, linen and soiled items', 'The OR table and the overhead lights', 'All of the clean supplies', 'The anesthesia machine'],
  ['Removing waste first lets surfaces be cleaned properly.', 'Fixed equipment stays and is cleaned.', 'Clean supplies are protected, not removed.', 'The machine stays and is cleaned.'],
  'Remove waste and linen first, then clean and disinfect surfaces.', AORN('environmental cleaning'));
q(N, 1, 'During turnover, blood is found splashed on a wall. What should be done?',
  ['Spot-clean it with a disinfectant', 'Leave it for the yearly wall wash', 'Paint over it before the next case', 'Cover it with a sterile towel'],
  ['Visible soil on walls is cleaned at once.', 'Visible blood isn’t left.', 'Painting isn’t cleaning.', 'Covering doesn’t clean it.'],
  'Spot-clean walls and doors with disinfectant whenever they are soiled.', AORN('environmental cleaning'));
q(N, 1, 'While the floor is wet after mopping, what should be done?',
  ['Put out a wet floor sign', 'Leave it to dry without warning', 'Cover it with paper drapes', 'Open the doors to dry it fast'],
  ['Warning signs prevent slips.', 'Unmarked wet floors cause falls.', 'Drapes on the floor are a slip hazard.', 'Open doors upset air pressure.'],
  'Prevent slips and falls by posting wet floor signs while floors dry.', AORN('environmental cleaning'));

// ───────── I.C.12 Dock suction (4)
N = 'I.C.12';
q(N, 1, 'Before a portable fluid collection unit is docked, what is done with its tubing?',
  ['It is disconnected and the ports are capped', 'It is left open and dripping onto the floor', 'It is rinsed in the scrub sink first', 'It is cut off close to the unit'],
  ['Capping closed ports stops leaks during transport and docking.', 'Open tubing leaks.', 'Tubing isn’t rinsed in scrub sinks.', 'Tubing is disconnected, not cut.'],
  'Close and cap the suction system before moving or docking it.', 'Manufacturer instructions, fluid management systems');
q(N, 2, 'What does the docking station usually do for the unit?',
  ['Empties it into the drain and runs a cleaning cycle', 'Sterilizes it so it can be used on the sterile field', 'Weighs the fluid to calculate the surgeon’s fee', 'Freezes the fluid so it can be thrown away as ice'],
  ['Docking stations drain the fluid and clean the unit, limiting staff exposure.', 'Docking doesn’t sterilize.', 'It doesn’t calculate fees.', 'It doesn’t freeze fluid.'],
  'Closed suction docking: drain, rinse, ready for the next case.', 'Manufacturer instructions, fluid management systems');
q(N, 1, 'When is the portable suction unit docked?',
  ['After each case, per the maker’s instructions', 'Only once a week, when it is completely full', 'Only when the unit starts to leak fluid', 'Before the case, while the patient is in the room'],
  ['Units are docked after each case so they are empty and clean.', 'Weekly is too rare.', 'Waiting for leaks is unsafe.', 'Docking happens after the case.'],
  'Dock the portable suction unit after each case, per the IFU.', 'Manufacturer instructions, fluid management systems');
q(N, 2, 'How are the filters of a closed suction unit managed?',
  ['Changed as the maker directs', 'Never changed, as they last forever', 'Washed in the sink after each case', 'Removed so suction is stronger'],
  ['Filters protect the unit and are replaced per the IFU.', 'Filters wear out.', 'Washing isn’t the method.', 'Removing filters risks damage and contamination.'],
  'Follow the manufacturer’s IFU for suction filter replacement.', 'Manufacturer instructions, fluid management systems');

// ───────── I.C.13 Return unused supplies (4)
N = 'I.C.13';
q(N, 2, 'An implant was brought into the room but not opened. What happens to it?',
  ['It is returned to implant inventory and the record updated', 'It is opened and used in the next case to save time and waste', 'It is thrown away, since it has been in the OR', 'It is given to the patient to keep after surgery'],
  ['Unopened, intact implants are returned to inventory with tracking updated.', 'Opening it wastes it.', 'Intact implants aren’t discarded.', 'Implants aren’t given to patients.'],
  'Track implants in and out of inventory with lot and serial numbers.', AORN('implants'));
q(N, 2, 'Unused medications are left in the room after the case. What happens to them?',
  ['They are returned to the pharmacy or medication system per policy', 'They are put on the supply shelf alongside the sterile supply items', 'They are kept in the scrub’s locker for the next case', 'They are poured down the sink at the end of the day'],
  ['Medications are returned through pharmacy processes for control and tracking.', 'Supply shelves aren’t for drugs.', 'Personal storage isn’t allowed.', 'Unopened drugs are returned, not wasted.'],
  'Medications follow pharmacy return processes.', AORN('medication safety'));
q(N, 3, 'A unit of blood was brought to the OR but not used. What should happen?',
  ['Return it to the blood bank within its time limit', 'Keep it in the OR fridge for the next patient who needs it', 'Hang it anyway so it isn’t wasted at all', 'Throw it away with the red bag waste'],
  ['Unused blood is returned promptly so the blood bank can keep it if it was stored correctly.', 'OR fridges aren’t approved blood storage.', 'Blood is only given when needed.', 'It may be usable if returned in time.'],
  'Return unused blood products to the blood bank promptly.', 'AABB, blood product handling');
q(N, 2, 'Specialty equipment such as a laser is no longer needed. How is it returned?',
  ['Cleaned, cords coiled loosely, and stored in its place', 'Pushed into the corridor with the cords trailing on the floor', 'Left in the room until it is needed again', 'Stored with its cords wrapped tightly around it'],
  ['Clean, stored equipment with loosely coiled cords is ready and undamaged.', 'Corridors aren’t storage, and cords are a trip hazard.', 'Leaving it clutters the room.', 'Tight wrapping damages cords and fibers.'],
  'Clean and store specialty equipment properly.', F('equipment care'));

// ───────── I.C.14 Wipe surfaces (5)
N = 'I.C.14';
q(N, 2, 'How should anesthesia and monitor screens be cleaned?',
  ['With a product the screen maker approves', 'With any spray cleaner, soaked onto the screen', 'With bleach poured over the surface', 'With a dry paper towel rubbed hard'],
  ['Some products damage screens; use the approved disinfectant.', 'Spraying soaks into electronics.', 'Bleach can damage screens.', 'Dry rubbing doesn’t disinfect and can scratch.'],
  'Clean electronics with compatible products, per the IFU.', AORN('environmental cleaning'));
q(N, 1, 'Which item is a high-touch surface wiped between cases?',
  ['IV poles', 'Ceiling vents', 'Window glass', 'Floor drains'],
  ['IV poles are touched often by staff.', 'Vents are cleaned on a schedule.', 'Windows aren’t high-touch.', 'Drains aren’t high-touch.'],
  'Focus turnover cleaning on high-touch surfaces.', AORN('environmental cleaning'));
q(N, 1, 'Which items in the room are often missed but should be wiped?',
  ['Phones, door handles and light switches', 'Ceiling tiles and the air supply ducts above', 'The outside of the building', 'The OR scheduling board'],
  ['Phones, handles and switches are touched often and carry organisms.', 'Ceiling tiles are cleaned on schedule.', 'Outside isn’t part of the OR.', 'Boards are wiped but aren’t the most missed patient-area items.'],
  'Include phones, handles and switches in cleaning.', AORN('environmental cleaning'));
q(N, 2, 'How are the eyepieces and handles of the operating microscope cleaned?',
  ['With an approved wipe for those surfaces, per the IFU', 'With a wet towel that is dripping with disinfectant', 'With alcohol poured over the lenses', 'With a scrub brush and enzymatic soap'],
  ['Microscope parts need specific products; lenses use lens cleaner.', 'Dripping fluid can enter optics.', 'Alcohol can damage some lens coatings.', 'Brushes scratch.'],
  'Follow the microscope manufacturer’s IFU for cleaning its parts.', F('equipment care'));
q(N, 1, 'What should staff wear when wiping surfaces with disinfectant?',
  ['Gloves, as the product label directs', 'A sterile gown and a pair of sterile gloves', 'No PPE, since wipes are gentle', 'A lead apron and thyroid shield'],
  ['Disinfectants can irritate skin; the label lists required PPE.', 'Sterile attire isn’t needed.', 'Some products need gloves.', 'Lead isn’t needed.'],
  'Wear PPE listed on the disinfectant label.', AORN('environmental cleaning'));

// ───────── I.C.15 Consoles (3)
N = 'I.C.15';
q(N, 2, 'Why is the headrest of a robotic surgeon’s console wiped between cases?',
  ['The surgeon’s face touches it throughout the case', 'It is part of the sterile field over the patient’s body', 'It is used as a shelf for the instruments', 'It collects the smoke from the surgical site'],
  ['Face-contact surfaces are wiped with an approved product.', 'The console is outside the sterile field.', 'It isn’t a shelf.', 'It doesn’t collect smoke.'],
  'Clean console contact points (headrest, hand controls) per IFU.', F('robotic surgery'));
q(N, 2, 'Before wiping a console’s touchscreen, what is often done?',
  ['Lock it or use cleaning mode, so nothing is pressed by mistake', 'Turn the whole robot off and unplug it from the wall outlet first', 'Spray the disinfectant straight onto the screen', 'Cover the screen with a sterile drape first'],
  ['Locking the screen prevents unintended commands while cleaning.', 'Full shutdown isn’t usually required.', 'Spraying can enter the device.', 'A drape isn’t part of cleaning.'],
  'Use cleaning modes on touchscreens, per the IFU.', F('robotic surgery'));
q(N, 1, 'When wiping a console, what should be avoided?',
  ['Letting liquid run into vents or seams', 'Using any disinfectant wipe on it at all', 'Cleaning the hand controls', 'Wearing gloves while cleaning'],
  ['Liquid entering vents can damage electronics.', 'Disinfectant wipes are used.', 'Hand controls must be cleaned.', 'Gloves are appropriate.'],
  'Wipe, never soak, electronic equipment such as consoles and screens.', F('equipment care'));

// ───────── I.C.16 Reset the room (5)
N = 'I.C.16';
q(N, 1, 'When resetting the room, what is checked on the ESU?',
  ['That it is in place, plugged in and passes its self-test', 'That it is turned to its maximum power setting', 'That the used pencil from the last case is still attached to it', 'That the return pad is already on the OR table'],
  ['Equipment is placed, connected and checked for the next case.', 'Settings are set for the case, not maximum.', 'Used pencils are discarded.', 'Pads are placed on the patient during the case.'],
  'Reset and test equipment before the next patient.', F('case preparation'));
q(N, 1, 'Which items are put back on the OR table at reset?',
  ['Arm boards and clean padding', 'Used drapes from the last case', 'The previous patient’s chart', 'Opened sterile instrument trays'],
  ['Clean positioning items are placed for the next case.', 'Used drapes are removed.', 'Charts leave with the patient.', 'Sterile trays are opened only for the next case.'],
  'Reset the OR table with clean arm boards and positioning equipment.', F('case preparation'));
q(N, 2, 'The next case is an infant. What might be done when resetting the room?',
  ['Raise the room temperature and prepare warming devices', 'Lower the room temperature to keep the staff cool and comfortable', 'Remove all warming devices from the room', 'Set up adult-sized equipment only'],
  ['Infants lose heat quickly, so the room is warmed in advance.', 'A cold room harms infants.', 'Warming devices are needed.', 'Pediatric equipment is needed.'],
  'Reset the environment for the next patient’s needs.', F('pediatric surgery'));
q(N, 1, 'What is placed in the kick buckets during reset?',
  ['New liners', 'Old sponges', 'Clean linen', 'Sterile water'],
  ['Kick buckets get fresh liners for the next case.', 'Old sponges are removed.', 'Linen isn’t placed in kick buckets.', 'Water isn’t placed in them.'],
  'Fresh kick bucket liners at every reset.', F('case preparation'));
q(N, 2, 'How does the team know how to set up the room for the next case?',
  ['By checking the next case’s preference card and schedule', 'By copying the setup from the case that just finished', 'By asking the next patient what they would like to have in the room', 'By leaving the room empty until the surgeon arrives'],
  ['The schedule and preference card guide the equipment and supplies needed.', 'The next case may be very different.', 'Patients don’t choose equipment.', 'Waiting delays the case.'],
  'Reset the room for the next scheduled procedure and surgeon.', F('case preparation'));

// ───────── I.C.17 Sterile inventory (6)
N = 'I.C.17';
q(N, 2, 'During an inventory check of implants, what is verified?',
  ['Lot numbers, sizes and expiration dates', 'The color of the implant packaging', 'The name of the sales representative who sold it', 'The surgeon’s favorite brand'],
  ['Implants are checked for expiry and tracked by lot for recalls.', 'Packaging color isn’t a check.', 'Rep names aren’t part of inventory.', 'Preference isn’t inventory.'],
  'Implant inventory: lot, size, expiry, recalls.', AORN('implants'));
q(N, 3, 'A manufacturer recalls a certain lot of a sterile product. What should staff do?',
  ['Find and remove that lot from all storage areas', 'Use up that lot quickly before the recall date', 'Remove only the items in the main storeroom', 'Wait until an item from the lot fails in a case'],
  ['All units of the recalled lot are located and removed from use.', 'Recalled items aren’t used.', 'Every location must be checked.', 'Waiting risks patient harm.'],
  'Act on product recalls promptly, checking every storage location.', AORN('product recalls'));
q(N, 1, 'How do many departments track sterile inventory?',
  ['With barcode or software tracking systems', 'By memory, as long as staff are experienced', 'By counting only once a year', 'By guessing from empty shelves'],
  ['Electronic systems track stock levels, expiry and use.', 'Memory isn’t reliable.', 'Yearly counts are too rare.', 'Guessing isn’t inventory.'],
  'Use systems to track inventory and par levels.', AORN('sterile storage'));
q(N, 3, 'During inventory, sterile packs are found stored on top of a cabinet near the ceiling. What should be done?',
  ['Check their integrity and move them to approved storage', 'Leave them there, since they are safely out of everyone’s way', 'Throw them all away without checking them', 'Push them back further on top of the cabinet'],
  ['Sterile items belong in approved storage away from ceilings and sprinklers; damaged ones are reprocessed.', 'That location is unsuitable.', 'Intact items may be relocated, not discarded.', 'Moving them further back doesn’t help.'],
  'Store sterile items only in approved locations.', AORN('sterile storage'));
q(N, 2, 'Why is temperature and humidity monitored in sterile storage areas?',
  ['Extremes can damage packaging and sterility', 'It keeps staff comfortable while restocking', 'It is needed for the barcode scanners to work', 'It controls the expiration date printed on items'],
  ['Moisture and heat can compromise packaging and support microbial growth.', 'Comfort isn’t the main reason.', 'Scanners aren’t the reason.', 'Printed dates don’t change.'],
  'Monitor sterile storage conditions per policy.', AORN('sterile storage'));
q(N, 2, 'A sterile single-use item is found with a damaged package. What happens to it?',
  ['It is discarded or returned per policy, not reprocessed in-house', 'It is rewrapped and steam sterilized in the department for reuse', 'It is used carefully in the next case on the list', 'It is taped closed and put back on the shelf'],
  ['Single-use items aren’t resterilized in-house; damaged ones are discarded or returned to the vendor.', 'In-house reprocessing isn’t allowed.', 'Compromised items aren’t used.', 'Tape doesn’t restore sterility.'],
  'Damaged single-use items: discard or return; never in-house reprocessing.', AORN('sterile storage'));

// ───────── I.C.18 End-of-day restock (5)
N = 'I.C.18';
q(N, 3, 'Why are certain ORs stocked and ready at the end of the day for emergencies?',
  ['So urgent cases at night can start without delay', 'So day staff don’t need to restock the next morning', 'So the rooms look full for visitors and managers', 'So supplies can be counted only once a week'],
  ['Ready rooms allow emergency cases to start quickly after hours.', 'Morning restocking still happens.', 'Looks aren’t the reason.', 'Counting frequency isn’t the reason.'],
  'Keep emergency-ready rooms stocked at all times.', F('case preparation'));
q(N, 1, 'What helps make sure every room is restocked the same way?',
  ['A standard restock checklist', 'Each person’s own memory', 'Whatever supplies happen to be left', 'The surgeon’s instructions'],
  ['Checklists standardize restocking.', 'Memory varies.', 'Leftovers aren’t a standard.', 'Surgeons don’t direct general restocking.'],
  'Standardize restocking with checklists and par levels.', F('supplies'));
q(N, 2, 'At the end of the day, which equipment should be checked so the room is safe for an emergency?',
  ['Suction and oxygen sources are working', 'The surgical lights are turned off at the wall', 'The OR table is locked in its lowest position', 'The music system is turned to low volume'],
  ['Working suction and oxygen are essential for any emergency case.', 'Lights must work but aren’t the key check here.', 'Table position isn’t the safety check.', 'Music isn’t relevant.'],
  'Verify suction and oxygen readiness in every room.', F('case preparation'));
q(N, 1, 'After the room is cleaned and restocked at the end of the day, what is often done with the doors?',
  ['They are kept closed', 'They are propped open', 'They are taped shut', 'They are removed'],
  ['Closed doors keep the room clean and protect positive pressure.', 'Open doors let in dust and traffic.', 'Taping isn’t needed.', 'Doors aren’t removed.'],
  'Keep clean, ready rooms closed to protect them from dust and traffic.', F('surgical environment'));
q(N, 2, 'How can end-of-day restocking be planned for the next day?',
  ['By checking the next day’s schedule for special supplies', 'By ordering the same items every day, whatever the cases', 'By leaving restocking to the first case of the morning', 'By stocking only the items that are cheapest'],
  ['The schedule shows which special items (e.g. warming blankets, implants) will be needed.', 'Needs vary by case.', 'Morning restocking delays cases.', 'Cost isn’t the planning basis.'],
  'Use the next day’s schedule to plan special supplies and equipment.', F('supplies'));

write('postop-b5');
