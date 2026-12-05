// Run from repo root: node scripts/authoring/postop-b3.mjs content-batches
// Postop batch 3: I.C.11 room clean-up and restock (6), I.C.12 dock suction (4), I.C.13 return unused supplies (4),
// I.C.14 wipe equipment surfaces (5), I.C.15 clean consoles (3), I.C.16 reset the OR (5),
// I.C.17 sterile inventory and expiration (6), I.C.18 end-of-day restock (5).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('postop', { outDir: OUT, stateFile: 'content-batches/postop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const TO = `${AORN}, environmental cleaning – room turnover`;

// ───────── I.C.11 Room clean-up and restock (6)
let T = 'I.C.11';
q(T, 1, 'When does room turnover cleaning start?',
  ['After the patient has left the room', 'While the patient is still asleep on the table', 'Before the dressing has been applied', 'During the final count of the case'],
  ['Cleaning begins after the patient leaves, so the patient is not exposed and the field is not disturbed.', 'Cleaning around the patient risks contamination and distraction.', 'The procedure is not finished.', 'Counts need full attention.'],
  'Turnover cleaning starts once the patient has left the room.', TO);
q(T, 2, 'During turnover, which area of the floor is always cleaned?',
  ['Around the OR table and any soiled spots', 'Only the corners of the room, where dust builds up', 'Only the doorway, where the stretcher came in', 'None; floors are cleaned only at the end of the day'],
  ['The floor near the table (the most likely to be soiled) and any spills are cleaned between cases.', 'Corners are not the priority between cases.', 'The doorway alone is not enough.', 'Soiled floors near the table are cleaned every turnover.'],
  'Between cases, clean the floor around the table and any soiled areas.', TO);
q(T, 2, 'How are kick buckets handled at turnover?',
  ['Emptied, cleaned and given a new liner', 'Emptied into the scrub sink and reused as is', 'Left full for the next case to save time', 'Moved into the corridor to be emptied later'],
  ['Kick buckets are emptied, disinfected and relined between cases.', 'Their contents are waste, not for the sink, and they need cleaning.', 'Full buckets spread contamination.', 'Waste is not left in the corridor.'],
  'Empty, clean and reline kick buckets at turnover.', TO);
q(T, 3, 'The next case is waiting, and the surgeon wants the room turned over in five minutes. What should the team do?',
  ['Work quickly but complete every required step', 'Skip wiping the surfaces near the table, since they look clean enough', 'Spray disinfectant on the table and wipe it off straight away', 'Let the next patient in while housekeeping finishes cleaning'],
  ['Turnover can be fast, but required steps and contact times are not skipped.', 'Looking clean does not mean decontaminated.', 'Wiping off before the contact time ends defeats the disinfectant.', 'The next patient enters only after cleaning is complete.'],
  'Turnover speed never justifies skipping cleaning steps or contact times.', TO);
q(T, 1, 'Who usually helps clean the OR between cases?',
  ['The OR team and environmental services', 'The patient’s family members waiting outside', 'The surgeon, while the scrub restocks the room', 'Nobody; the room cleans itself with the air system'],
  ['Turnover is a team task shared by OR staff and environmental services.', 'Families are not involved.', 'Surgeons are not usually responsible for cleaning.', 'Air handling does not clean surfaces.'],
  'Room turnover is a team effort with environmental services.', TO);
q(T, 2, 'After cleaning, what is restocked in the room?',
  ['Used supplies, back to the room’s par levels', 'Only the items the next surgeon has asked for by phone', 'Every item in the stock room, so the room never runs out', 'Nothing until the end of the day, when everything is restocked'],
  ['Rooms are restocked to standard par levels after each case.', 'Rooms are kept to standard stock, not single requests.', 'Overstocking wastes space and money.', 'Restocking during the day prevents shortages.'],
  'Restock the room to par levels after the case.', `${F}, OR supplies`);

// ───────── I.C.12 Dock suction apparatus (4)
T = 'I.C.12';
q(T, 2, 'A closed fluid-management suction system is used in the room. How is it emptied after the case?',
  ['It is drained and rinsed at its docking station', 'Its canister is opened and poured into the scrub sink', 'It is left full until it is completely full of fluid', 'It is unplugged and wiped, and the fluid is left inside'],
  ['Closed systems are docked so the fluid is drained and the unit rinsed without exposing staff.', 'Opening and pouring exposes staff to splashes.', 'It is emptied after each case, not left full.', 'The fluid must be emptied.'],
  'Closed suction systems are emptied at their docking station.', `${AORN}, waste management`);
q(T, 2, 'Why are closed suction systems preferred to open canisters that are poured out?',
  ['They reduce staff exposure to splashes', 'They hold so much fluid that they never need emptying', 'They sterilize the fluid so it can go down any drain', 'They are cheaper to buy than any other system available'],
  ['Closed systems limit contact with blood and body fluids.', 'They still need emptying.', 'They do not sterilize the fluid.', 'Cost is not the safety reason.'],
  'Closed fluid systems reduce exposure to blood and fluids.', `${AORN}, waste management`);
q(T, 1, 'What PPE is worn when handling suction canisters after a case?',
  ['Gloves and eye or face protection', 'Sterile gown and sterile gloves', 'A lead apron and thyroid shield', 'No PPE, because canisters are closed'],
  ['Gloves and eye/face protection protect against splashes of blood and fluids.', 'Sterile attire is not needed for waste handling.', 'Lead is for radiation.', 'Canisters can still splash or leak.'],
  'Wear gloves and eye protection when handling suction canisters.', `${AORN}, standard precautions`);
q(T, 3, 'After docking a suction unit, the docking station shows an error and fluid remains in the unit. What should be done?',
  ['Follow the maker’s troubleshooting steps and report the fault', 'Pour the fluid out by hand into the scrub sink to finish the job quickly', 'Leave the fluid in the unit and use it for the next case anyway', 'Turn the docking station off and on several times until it drains'],
  ['Device errors are managed per the IFU and reported; staff are not exposed by improvising.', 'Pouring out exposes staff and bypasses the closed system.', 'The unit should not be used full of the last patient’s fluid.', 'Repeated power cycling ignores the cause and may damage the equipment.'],
  'Handle docking errors by the IFU and report faults; don’t improvise.', `${AORN}, equipment safety`);

// ───────── I.C.13 Return unused supplies (4)
T = 'I.C.13';
q(T, 1, 'What happens to an unopened, undamaged supply after a case?',
  ['It is returned to storage', 'It is thrown away at once', 'It is resterilized first', 'It is given to the patient'],
  ['Unopened, intact supplies can be returned to stock (unless isolation policy says otherwise).', 'Discarding intact supplies is wasteful.', 'Intact packages do not need reprocessing.', 'Supplies are not given to patients.'],
  'Return unopened, intact supplies to storage after checking them.', `${AORN}, supply management`);
q(T, 2, 'Before returning an unused sterile package to storage, what is checked?',
  ['That it is dry, sealed and undamaged', 'That it feels warm from the room air', 'That the surgeon has signed the label', 'That it has been opened and closed again'],
  ['Integrity is checked before any sterile item goes back on the shelf.', 'Temperature is not a check.', 'Surgeons do not sign packages.', 'An opened package cannot be returned as sterile.'],
  'Check integrity before returning a sterile package.', `${AORN}, sterile storage`);
q(T, 2, 'An unopened suture packet fell on the floor during the case. Can it be returned to stock?',
  ['Follow policy; if in doubt, it is not returned', 'Yes, always, because the inner packet is still sterile', 'Yes, after it is wiped with saline and dried', 'Yes, as long as nobody stepped on the packet'],
  ['A dropped item is an event; policy decides, and any doubt means it is not returned as sterile.', 'A drop can damage seals in ways not seen.', 'Saline does not restore sterility.', 'Not being stepped on does not prove integrity.'],
  'Dropped packages follow policy: if in doubt, do not return them as sterile.', `${AORN}, event-related sterility`);
q(T, 3, 'Unopened supplies were in the room during a case with a patient on airborne precautions. What decides whether they go back to stock?',
  ['The infection-control policy', 'The scrub’s own judgment on the day', 'The color of the outer packaging', 'Whether the supplies are expensive'],
  ['Infection-control policy sets the rules for items exposed in isolation cases.', 'Personal judgment is not the standard.', 'Package color is irrelevant.', 'Cost does not decide infection risk.'],
  'Infection-control policy decides what happens to supplies from isolation cases.', `${AORN}, transmission-based precautions`);

// ───────── I.C.14 Wipe equipment surfaces housekeeping does not clean (5)
T = 'I.C.14';
q(T, 1, 'Which surfaces does the OR team usually wipe down because housekeeping may not touch them?',
  ['The ESU, warmers, monitors and keyboards', 'The ceiling tiles and the ventilation grilles', 'The scrub sinks and the corridor floors', 'The windows of the waiting room'],
  ['Clinical equipment such as the ESU, warmers and keyboards is often cleaned by OR staff.', 'Ceilings and vents are part of scheduled facility cleaning.', 'Sinks and corridors are cleaned by environmental services.', 'Waiting room windows are not OR equipment.'],
  'OR staff often clean clinical equipment that housekeeping does not handle.', TO);
q(T, 2, 'How should a computer keyboard in the OR be cleaned?',
  ['With an approved disinfectant wipe', 'By spraying disinfectant straight onto the keys until wet', 'By soaking it in an enzymatic solution after every case', 'It is never cleaned, because it does not touch patients'],
  ['Approved wipes clean without damaging electronics; liquid sprays can short them.', 'Spraying liquid can damage electronics.', 'Keyboards are not soaked.', 'Keyboards are high-touch and carry organisms.'],
  'Wipe electronics with approved disinfectant wipes; do not spray liquid into them.', TO);
q(T, 2, 'Why must the disinfectant on an ESU unit stay wet for its full contact time?',
  ['It only kills the listed organisms if it stays wet', 'It makes the ESU work better during the next case', 'It stops the ESU from overheating while it is in use', 'It removes the need to clean the ESU at the end of the day'],
  ['Disinfectants are effective only when surfaces stay wet for the label contact time.', 'It does not change ESU performance.', 'It does not affect overheating.', 'Terminal cleaning is still required.'],
  'Keep disinfectant wet for the full label contact time.', TO);
q(T, 3, 'Who usually cleans the anesthesia machine between cases?',
  ['Anesthesia staff or technicians, per policy', 'The scrub, with sterile water and a lint-free cloth', 'The patient’s nurse, after the patient leaves recovery', 'Nobody; anesthesia machines do not need cleaning'],
  ['Anesthesia equipment is cleaned between cases, usually by anesthesia staff or technicians, per policy.', 'Sterile water does not disinfect.', 'Recovery nurses do not clean OR equipment.', 'Anesthesia machines are high-touch and must be cleaned.'],
  'Anesthesia machines are cleaned between cases, usually by anesthesia staff, per policy.', TO);
q(T, 2, 'Which equipment cables and cords should be wiped at turnover?',
  ['Those that were near the patient or on the floor', 'Only cables that look visibly bloody to the team', 'None, because cords cannot carry any organisms', 'Only the cords that are plugged into the wall'],
  ['Cords near the patient or on the floor can be contaminated and are wiped.', 'Contamination is not always visible.', 'Cords can carry organisms.', 'Plug location does not decide cleaning.'],
  'Wipe cords and cables that were near the patient or floor.', TO);

// ───────── I.C.15 Clean and wipe consoles (3)
T = 'I.C.15';
q(T, 2, 'How should the surgeon’s console of a surgical robot be cleaned?',
  ['Per the maker’s instructions, with approved wipes', 'With alcohol poured over the controls and left to dry', 'With an abrasive pad to remove fingerprints from the screen', 'Not at all, because the console is not in the sterile field'],
  ['Consoles are cleaned per the IFU, paying attention to hand controls and eyepieces that are touched.', 'Pouring liquid can damage electronics.', 'Abrasives damage screens.', 'High-touch surfaces need cleaning even outside the field.'],
  'Clean robotic consoles per IFU, focusing on high-touch areas.', `${F}, robotic surgery`);
q(T, 1, 'Why are video towers and consoles wiped down between cases?',
  ['They are touched often and carry organisms', 'They look nicer for the next surgical team', 'Wiping makes the camera image brighter', 'The cleaning record says they were used'],
  ['High-touch equipment can transfer organisms between patients and staff.', 'Appearance is not the reason.', 'Wiping the housing does not change the image.', 'The aim is infection prevention, not paperwork.'],
  'High-touch equipment is wiped down between cases.', TO);
q(T, 3, 'A cleaning product is not on the list in the console maker’s instructions. What should the team do?',
  ['Use only a product the maker approves', 'Use it anyway, since all hospital disinfectants work the same way', 'Mix it with water to make it gentle enough for the console', 'Use it only on the screen, and use water on the rest'],
  ['Unapproved products can damage equipment or be ineffective; the IFU lists compatible products.', 'Disinfectants differ in compatibility.', 'Diluting can make it ineffective.', 'Mixing products and water is not a validated approach.'],
  'Use only cleaning products approved in the equipment IFU.', `${AORN}, environmental cleaning`);

// ───────── I.C.16 Reset the OR after cleaning (5)
T = 'I.C.16';
q(T, 1, 'What goes on the OR table when the room is reset for the next case?',
  ['Clean linen and standard positioning items', 'The used drapes from the last case', 'The previous patient’s safety strap', 'Nothing until the patient arrives'],
  ['The table is made up with clean linen and standard items such as the safety strap and arm boards.', 'Used drapes are never reused.', 'Straps are cleaned before reuse, and the bed is made up fresh.', 'The table is prepared before the patient arrives.'],
  'Reset the table with clean linen and standard positioning items.', TO);
q(T, 2, 'What is checked on the suction setup when resetting the room?',
  ['New canisters and tubing, and working suction', 'The old canister is still half full and connected', 'The suction is switched off and the tubing removed', 'The tubing from the last case is coiled for reuse'],
  ['Fresh canisters and tubing are set up and suction is tested before the next patient.', 'Old canisters are replaced.', 'Suction must be ready and working.', 'Tubing is single-patient use.'],
  'Set up new suction canisters and tubing and test suction.', TO);
q(T, 2, 'Why is the room set up in a standard layout at reset?',
  ['So staff find equipment quickly and work safely', 'So the room looks the same in photographs', 'So the next surgeon cannot change anything', 'So housekeeping knows where to stand'],
  ['A consistent layout speeds work and helps in emergencies.', 'Appearance is not the reason.', 'Surgeons can adjust the layout as needed.', 'It is about the clinical team, not housekeeping.'],
  'A standard room layout supports efficiency and safety.', `${F}, OR preparation`);
q(T, 3, 'The next case on the schedule is a lateral-position nephrectomy. What should the reset include?',
  ['Lateral positioning devices, such as a beanbag', 'Stirrups for lithotomy, because they are kept in every room by default', 'Only the standard arm boards, since positioning needs are decided later', 'A prone headrest and chest rolls, which cover most kinds of positioning'],
  ['Resetting for the next case means preparing the positioning equipment it needs.', 'Stirrups are not used for a nephrectomy.', 'Preparing early prevents delays.', 'Prone equipment does not suit a lateral case.'],
  'Reset the room with the positioning equipment the next case needs.', `${F}, patient positioning`);
q(T, 2, 'Before the next patient enters a reset room, what should be confirmed?',
  ['That cleaning is finished and surfaces are dry', 'That the previous patient’s chart is still in the room', 'That the lights are switched off to save energy', 'That the doors are left open to air the room'],
  ['Cleaning must be complete (contact time done, surfaces dry) before the next patient enters.', 'Previous charts must not stay in the room.', 'Lights are tested and ready, not off.', 'Doors are kept closed to maintain pressure.'],
  'Confirm cleaning is complete and surfaces are dry before the next patient.', TO);

// ───────── I.C.17 Sterile inventory and expiration dates (6)
T = 'I.C.17';
q(T, 1, 'What should be done with a sterile item that has passed its expiration date?',
  ['Remove it from stock', 'Use it before the others', 'Move it to the back', 'Cover the date with tape'],
  ['Expired items are removed and reprocessed or discarded per policy.', 'Expired items are not used.', 'Moving it does not make it usable.', 'Hiding the date is unsafe.'],
  'Remove expired items from stock for reprocessing or disposal.', `${AORN}, sterile storage`);
q(T, 2, 'How often should sterile inventory be checked for expiration dates and damage?',
  ['Regularly, during routine stock rotation', 'Only when an item is needed for a case', 'Once every few years during an inspection', 'Never, because sterile items do not expire'],
  ['Routine checks catch expired or damaged items before they reach a case.', 'Checking only at the point of need risks delays.', 'This is far too infrequent.', 'Many items have expiration dates, and packages can be damaged.'],
  'Check sterile inventory routinely during stock rotation.', `${AORN}, sterile storage`);
q(T, 2, 'Some commercially sterile items have expiration dates. What do they usually relate to?',
  ['Product stability and the maker’s testing', 'The date the hospital received the item from its supplier', 'The day the item must be used for a specific patient', 'The date the stock room was last cleaned by housekeeping'],
  ['Manufacturer expiration dates reflect product stability (e.g., materials, drug content) and testing.', 'The receipt date is not the expiration date.', 'Items are not dated for specific patients.', 'Cleaning dates are unrelated.'],
  'Manufacturer expiration dates reflect product stability and testing.', `${AORN}, sterile storage`);
q(T, 1, 'When stock is rotated, where are the newest items placed?',
  ['Behind the older items', 'In front of the older items', 'On the floor below the shelf', 'In the dirty utility room'],
  ['New stock goes behind older stock so older items are used first.', 'In front, the older items would expire.', 'Sterile items are never stored on the floor.', 'The dirty utility room is not for sterile stock.'],
  'Place new stock behind older stock (first in, first out).', `${AORN}, sterile storage`);
q(T, 3, 'During an inventory check, several trays in sterile storage have torn wrappers. What should happen?',
  ['Send them for reprocessing and report the cause', 'Tape the tears closed and leave the trays on the shelf for use', 'Use them first, before the tears get any bigger', 'Leave them, since the inner wrap is probably still intact'],
  ['Torn wrappers mean the trays are not sterile; they are reprocessed, and the cause (handling or storage) is addressed.', 'Tape does not restore sterility.', 'Torn packages must not be used.', 'Sterility cannot be assumed after a tear.'],
  'Torn packages are reprocessed and the cause investigated.', `${AORN}, sterile storage`);
q(T, 2, 'Why is it important to report low stock of an item during an inventory check?',
  ['So it can be ordered before a case needs it', 'So the item can be removed from the catalog', 'So staff can stop using that item at all', 'So the surgeon can choose a different career'],
  ['Reporting shortages early prevents case delays.', 'Removing items from the catalog is not the aim.', 'The goal is to keep the item available.', 'This option is unrelated.'],
  'Report low stock early so supplies are reordered in time.', `${F}, supply management`);

// ───────── I.C.18 Restock and organise each OR at the end of the day (5)
T = 'I.C.18';
q(T, 1, 'What is done to each OR at the end of the day, after terminal cleaning?',
  ['It is restocked and organized for the next day', 'It is locked with all the used supplies left inside', 'It is emptied of all equipment for the night', 'It is left untouched until the first case starts'],
  ['Rooms are restocked and organized so the next day starts smoothly.', 'Used supplies are removed at turnover and terminal cleaning.', 'Standard equipment stays in the room.', 'Preparing in advance avoids delays.'],
  'Restock and organize each OR at the end of the day.', `${F}, OR preparation`);
q(T, 2, 'Why are rooms stocked to the same standard (par) levels every evening?',
  ['So each case starts with the supplies it needs', 'So the hospital can charge each room the same price', 'So the night staff have something to do during their shift', 'So each surgeon gets exactly the same instruments'],
  ['Standard par levels keep rooms ready and reduce delays and waste.', 'Charging is not the reason.', 'Workload is not the reason.', 'Instruments are set per case, not per room par.'],
  'Standard par levels keep each room ready for the next day.', `${F}, supply management`);
q(T, 2, 'While restocking at the end of the day, the scrub finds several suture boxes past their date. What should be done?',
  ['Remove them and replace them with in-date stock', 'Leave them, as sutures never lose their strength', 'Move them to the front so they are used next', 'Tape over the date so the team will not worry'],
  ['Expired items are removed and replaced.', 'Expired sutures are not used.', 'Expired items are not used first; they are removed.', 'Hiding dates is unsafe.'],
  'Remove expired items when restocking and replace them with in-date stock.', `${AORN}, sterile storage`);
q(T, 3, 'At the end of the day, the scrub notices that a room is always short of one type of sponge by midday. What is the best action?',
  ['Report it so the par level is reviewed', 'Take sponges from the room next door each day', 'Hide extra sponges in a drawer for emergencies', 'Ask the surgeons to use fewer sponges in future'],
  ['Repeated shortages suggest the par level is too low and should be reviewed.', 'Taking from other rooms creates shortages there.', 'Hidden stock is not tracked and causes waste.', 'Clinical use should not be limited to fit stock levels.'],
  'Report repeated shortages so par levels are adjusted.', `${F}, supply management`);
q(T, 1, 'Where should heavy supplies be stored when restocking a room?',
  ['On lower shelves', 'On the highest shelves', 'On top of the cabinets', 'On the floor by the door'],
  ['Heavy items on lower shelves reduce lifting injuries and falling hazards.', 'High shelves increase lifting risk.', 'Items on top of cabinets can fall.', 'Supplies are not stored on the floor.'],
  'Store heavy supplies on lower shelves to prevent lifting injuries.', `${F}, safe work practices`);

write('postop-b3');
