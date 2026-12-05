// Run from repo root: node scripts/authoring/equipment-b2.mjs content-batches
// Equipment batch 2: II.B.2 decontaminate and clean instruments and equipment (34):
// point-of-use care, decontamination area, manual and mechanical cleaning, Spaulding, disinfection, room cleaning.
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const DEC = `${F}, decontamination and cleaning`;
const HLD = `${AORN}, high-level disinfection`;
const T = 'II.B.2';

// ── Spaulding and disinfection levels
q(T, 1, 'In the Spaulding classification, what is a semicritical item?',
  ['An item that contacts mucous membranes or non-intact skin', 'An item that enters sterile tissue or the vascular system', 'An item that touches only intact skin, such as a BP cuff', 'An item that never touches the patient during the case'],
  ['Semicritical items (e.g., flexible endoscopes, laryngoscope blades) contact mucous membranes and need at least high-level disinfection.', 'That defines a critical item, which must be sterile.', 'That defines a noncritical item.', 'Items that never touch the patient are environmental surfaces.'],
  'Spaulding: critical → sterilize; semicritical → at least high-level disinfection; noncritical → low/intermediate disinfection.', `${F}, Spaulding classification`);
q(T, 2, 'Which level of processing is the minimum for a flexible bronchoscope?',
  ['High-level disinfection', 'Low-level disinfection', 'Sanitization with soap', 'Intermediate-level disinfection'],
  ['A bronchoscope contacts mucous membranes (semicritical), so it needs at least high-level disinfection.', 'Low-level disinfection is for noncritical items.', 'Soap cleaning alone is not enough.', 'Intermediate level does not reliably kill all the organisms that HLD does.'],
  'Semicritical items such as bronchoscopes need high-level disinfection at minimum.', HLD);
q(T, 2, 'A laparoscope will enter the sterile peritoneal cavity. How must it be processed?',
  ['It must be sterilized', 'Low-level disinfection is enough', 'Rinsing in sterile water is enough', 'Intermediate-level disinfection is enough'],
  ['Items entering sterile tissue are critical and must be sterile.', 'Low-level disinfection is for intact skin only.', 'Rinsing does not disinfect or sterilize.', 'Disinfection does not meet the standard for critical items.'],
  'Critical items, such as laparoscopes, must be sterilized.', `${F}, Spaulding classification`);
q(T, 1, 'What does high-level disinfection kill?',
  ['All microorganisms except high numbers of bacterial spores', 'All microorganisms, including high numbers of spores', 'Only vegetative bacteria, but not viruses or fungi', 'Only the viruses, but not the bacteria or fungi on the item'],
  ['HLD destroys all vegetative organisms, mycobacteria, viruses and fungi, but not large numbers of spores.', 'Killing all spores is sterilization.', 'That describes low-level disinfection.', 'HLD kills bacteria and fungi too.'],
  'HLD kills everything except high numbers of spores; sterilization kills all, including spores.', HLD);
q(T, 2, 'What does "tuberculocidal" on a disinfectant label mean?',
  ['It kills Mycobacterium tuberculosis, which makes it at least intermediate-level', 'It kills bacterial spores, which makes it a sterilant for instruments', 'It only works when patients with tuberculosis have used the room on the same day before', 'It kills viruses but not any type of bacteria on the treated surface'],
  ['Killing M. tuberculosis is the benchmark for intermediate-level disinfection.', 'Spore killing is a property of sterilants, not tuberculocidal agents.', 'The label describes what it kills, not when to use it.', 'It kills bacteria including mycobacteria.'],
  'Tuberculocidal = intermediate-level disinfectant (kills mycobacteria).', `${AORN}, environmental cleaning`);
q(T, 3, 'After a flexible endoscope is high-level disinfected in glutaraldehyde, why is it rinsed thoroughly?',
  ['Residual chemical can injure tissue, such as causing colitis or burns', 'Rinsing completes the disinfection by killing any remaining spores', 'The rinse water lubricates the channels for the next procedure', 'Glutaraldehyde must be diluted so that the scope can be sterilized next'],
  ['Disinfectant residue can cause chemical injury to patients, so scopes are rinsed thoroughly per the instructions.', 'Rinsing does not kill spores.', 'Rinsing is for removing chemical, not lubrication.', 'The scope is not sterilized after HLD as a routine step.'],
  'Chemical residue after HLD can injure patients; rinse thoroughly as directed.', HLD);
q(T, 2, 'Before each use of a reusable high-level disinfectant solution, what must be checked?',
  ['Its minimum effective concentration, with the test strip made for it', 'Its color, which turns dark when the solution needs replacing', 'Its temperature, which should be as hot as possible for safety', 'Its smell, which gets stronger while the solution is still active enough'],
  ['Reusable HLD solutions are tested for minimum effective concentration (MEC) before each use, and discarded when they fail or expire.', 'Color is not a reliable indicator.', 'Temperature must follow the label, not "as hot as possible".', 'Smell does not show effectiveness.'],
  'Test reusable HLD solutions for MEC before each use and log the result.', HLD);
q(T, 2, 'Which high-level disinfectant can stain skin and protein a gray-blue color?',
  ['Ortho-phthalaldehyde (OPA)', 'Glutaraldehyde', 'Hydrogen peroxide', 'Isopropyl alcohol (70%) wipes'],
  ['OPA stains proteins, including skin, gray; PPE prevents contact.', 'Glutaraldehyde is irritating and has strong fumes but does not stain this way.', 'Hydrogen peroxide does not stain.', 'Alcohol is a low/intermediate disinfectant and does not stain.'],
  'OPA is an HLD that stains skin and needs good rinsing and PPE.', HLD);
q(T, 3, 'Staff using glutaraldehyde complain of headaches and eye irritation. What is the most important control?',
  ['Proper ventilation or fume control and correct PPE when handling it', 'Using hotter solution so it evaporates and clears away faster', 'Leaving the soaking container open so fumes do not build up inside', 'Adding more glutaraldehyde so that the scopes need less soaking time'],
  ['Glutaraldehyde vapors irritate eyes and airways; covered containers, ventilation and PPE limit exposure.', 'Heating increases vapor.', 'Open containers release more fumes.', 'Changing the concentration does not reduce exposure and breaks the instructions.'],
  'Glutaraldehyde needs covered containers, ventilation and PPE.', HLD);

// ── Point-of-use care
q(T, 2, 'During a case, how should the scrub keep instruments free of blood and debris?',
  ['Wipe them with a sponge moistened with sterile water', 'Wipe them with a sponge soaked in normal saline', 'Leave them until the end so the count is not disturbed', 'Rinse them in povidone-iodine prep solution'],
  ['Prompt wiping with sterile water prevents blood drying on the instruments.', 'Saline causes corrosion and pitting of stainless steel.', 'Dried blood is hard to remove and protects organisms.', 'Prep solutions are not for instrument care and can damage them.'],
  'Point-of-use care: wipe with sterile water, not saline; flush lumens.', DEC);
q(T, 2, 'How should cannulated (lumened) instruments such as suction tips be cared for during a case?',
  ['Flush them with sterile water often so debris cannot dry inside', 'Leave them dry and clean them only after the case is over', 'Fill them with saline at the end so that they stay moist for transport', 'Plug both ends with bone wax to keep the debris safely inside'],
  ['Flushing during the case keeps blood and tissue from drying in the lumen.', 'Dried debris in lumens is very hard to remove.', 'Saline corrodes instruments.', 'Plugging lumens would trap debris and block cleaning.'],
  'Flush lumens with sterile water during the case.', DEC);
q(T, 1, 'Why should blood not be allowed to dry on instruments?',
  ['Dried soil is hard to remove and can shield organisms from sterilization', 'Dried blood makes the instruments far too heavy for the sterilizer racks', 'Dried blood changes the color of the instruments permanently', 'Dried blood makes the instruments magnetic so that they stick together'],
  ['Bioburden that dries is difficult to remove, and any left behind can protect organisms.', 'Weight is not the issue.', 'Color change is not the main concern.', 'Blood does not magnetize instruments.'],
  'Keeping instruments moist and clean at point of use makes later cleaning effective.', DEC);
q(T, 2, 'At the end of a case, what should the scrub do with hinged instruments before they leave the room?',
  ['Open them, take apart those that come apart, and keep them moist', 'Close and ratchet them tightly so they do not get damaged', 'Soak them in the leftover saline from the back table basins', 'Put them all in a sharps container together with the used blades'],
  ['Opened and disassembled instruments can be cleaned on all surfaces; keeping them moist stops soil drying.', 'Closed box locks trap soil.', 'Saline corrodes instruments.', 'Instruments go to decontamination, not into sharps containers.'],
  'Open box locks, disassemble and keep instruments moist for transport.', DEC);
q(T, 2, 'At the end of a case, which items must be removed from the instrument trays before they go to decontamination?',
  ['Disposable sharps such as blades and needles', 'All of the ring-handled instruments', 'All of the retractors and the clamps', 'The tray liner, the filter and the count sheet'],
  ['The scrub removes disposable sharps into a sharps container so decontamination staff are not injured.', 'Reusable instruments go to decontamination.', 'Reusable instruments go to decontamination.', 'These are handled by processing staff.'],
  'Sharps are removed by the user at point of use, never left in trays.', `${AORN}, sharps safety`);

// ── Decontamination area and cleaning methods
q(T, 2, 'What PPE is worn when manually cleaning instruments in decontamination?',
  ['Fluid-resistant gown, heavy-duty gloves and face and eye protection', 'A surgical mask only, because the instruments were already wiped in the OR', 'Sterile gloves and a sterile gown, as worn in the operating room', 'No PPE, because the cleaning solution kills all organisms present'],
  ['Splashes and sharp edges require fluid-resistant attire, puncture-resistant gloves and face/eye protection.', 'Masks alone do not protect against splashes.', 'Sterile attire is not the purpose here; protection from contaminated fluid is.', 'Cleaning solutions do not make soiled instruments safe.'],
  'Decontamination requires full PPE: fluid-resistant gown, heavy gloves, face and eye protection.', DEC);
q(T, 2, 'How should the decontamination area be ventilated compared with the clean areas?',
  ['Negative pressure, so contaminated air does not flow out', 'Positive pressure, so clean air flows into the room', 'The same pressure, because airflow does not matter there', 'Open windows, so that the fumes leave the area quickly'],
  ['Decontamination is kept at negative pressure so airborne contamination stays in the room.', 'Positive pressure would push contaminated air out.', 'Airflow direction matters for infection control.', 'Open windows do not control airflow or contamination.'],
  'Decontamination areas are negative pressure; clean areas positive.', `${AORN}, sterile processing environment`);
q(T, 2, 'Why are instruments brushed below the surface of the water during manual cleaning?',
  ['To stop splashing and aerosols that could expose the worker', 'To make the detergent foam more and remove the soil better', 'To cool the instruments down before they go in the washer', 'To make the instruments sterile while they are being brushed'],
  ['Brushing under the water line prevents contaminated aerosols and splashes.', 'Foaming is not the aim.', 'Cooling is not the purpose.', 'Manual cleaning does not sterilize.'],
  'Brush instruments below the water surface to prevent aerosols.', DEC);
q(T, 1, 'Which tool should NOT be used to clean surgical instruments?',
  ['Steel wool or wire brushes', 'Soft nylon brushes', 'Lumen brushes of the right size', 'Lint-free cloths'],
  ['Abrasives scratch the protective surface and lead to corrosion.', 'Soft brushes are appropriate.', 'Correctly sized lumen brushes are appropriate.', 'Lint-free cloths are appropriate.'],
  'Avoid abrasives such as steel wool; they damage instrument surfaces.', DEC);
q(T, 2, 'How does an ultrasonic cleaner remove debris from instruments?',
  ['Sound waves create tiny bubbles that implode and dislodge soil (cavitation)', 'High heat bakes the soil until it falls off the instrument surface', 'High-pressure steam blasts the debris out of the hinges and lumens', 'Strong chemicals dissolve all of the metal oxide on the instrument surface layer'],
  ['Cavitation dislodges fine debris from serrations, box locks and crevices.', 'Ultrasonic cleaners do not work by heat.', 'Steam is used in sterilizers, not ultrasonic cleaners.', 'They do not dissolve the metal surface.'],
  'Ultrasonic cleaners use cavitation to clean hard-to-reach areas.', DEC);
q(T, 3, 'Which statement about using an ultrasonic cleaner is correct?',
  ['Gross soil is removed first, and dissimilar metals are not processed together', 'It sterilizes instruments, so they can go straight back to the OR', 'Powered handpieces and lensed scopes should always go in it', 'The lid is left open so the operator can watch the cavitation working on the soil'],
  ['Ultrasonic cleaning follows gross cleaning; mixing metals can cause electrolytic transfer (etching).', 'It cleans but does not sterilize.', 'Many delicate or powered items are not ultrasonic-safe.', 'The lid is closed to contain aerosols.'],
  'Ultrasonic cleaning is a step after gross cleaning; follow the instructions for which items can go in.', DEC);
q(T, 2, 'What is a washer-disinfector used for?',
  ['Automated cleaning, rinsing and thermal disinfection of instruments', 'Sterilizing heat-sensitive endoscopes at a low temperature', 'Drying wet packs that came out of the steam sterilizer', 'Testing the insulation of the laparoscopic instruments for breaks'],
  ['Washer-disinfectors clean and then disinfect instruments, making them safe to handle for inspection and packaging.', 'Low-temperature sterilization uses other equipment.', 'Wet packs are reprocessed, not dried in a washer.', 'Insulation testing uses a dedicated tester.'],
  'Washer-disinfectors automate cleaning and disinfection; they do not sterilize.', DEC);
q(T, 2, 'Why is the work flow in sterile processing kept one-way, from dirty to clean?',
  ['To stop contaminated items or air from reaching clean and sterile areas', 'To make the department faster by keeping staff from talking to each other', 'To make sure each instrument is sterilized more than once each time', 'To keep heavy carts from blocking the doors of the sterilizers'],
  ['A one-way flow (decontamination → prep and pack → sterilization → storage) prevents cross-contamination.', 'Speed and talking are not the reasons.', 'Instruments are sterilized once per cycle.', 'Cart traffic is not the reason.'],
  'Sterile processing flows one way: dirty → clean → sterile.', `${AORN}, sterile processing`);
q(T, 2, 'After cleaning, why are hinged instruments treated with a water-soluble instrument lubricant ("instrument milk")?',
  ['To keep joints moving freely while still letting steam reach all surfaces', 'To seal the hinges so steam cannot reach the inside of the box lock', 'To sterilize the instruments without the need for a steam cycle', 'To polish the instruments so that they reflect less light under the OR lights'],
  ['A water-soluble lubricant keeps hinges working without blocking the sterilant; oils and silicone are not used because they block steam.', 'Lubricant must not seal surfaces from steam.', 'Lubricant does not sterilize.', 'It is not a polish.'],
  'Use water-soluble instrument lubricant, never oil or silicone, before steam sterilization.', DEC);
q(T, 3, 'A battery-powered drill handpiece needs cleaning after a case. What is correct?',
  ['Follow the maker’s instructions; most handpieces must not be immersed', 'Immerse it fully in the ultrasonic cleaner to reach all the gears', 'Soak it in glutaraldehyde for an hour and then rinse with tap water', 'Put it through the washer-disinfector together with the instrument trays'],
  ['Powered equipment is cleaned exactly as the maker directs; immersion can damage motors.', 'Ultrasonic cleaning can damage powered handpieces.', 'HLD soaking is not the standard method and can damage the device.', 'Many handpieces are not washer-safe.'],
  'Clean powered equipment per the manufacturer’s instructions for use (IFU).', DEC);
q(T, 2, 'Why must flexible endoscopes have a leak test before they are immersed for cleaning?',
  ['A leak lets fluid into the scope, damaging it and harboring organisms', 'A leak test sterilizes the internal channels before cleaning', 'A leak test removes the debris that is left inside the channels', 'A leak test checks that the light source and the camera still work properly'],
  ['Leaks allow fluid into internal parts, causing damage and areas that cannot be disinfected.', 'Leak tests do not sterilize.', 'Leak tests do not clean.', 'Light function is checked separately.'],
  'Flexible endoscopes are leak-tested before immersion.', HLD);
q(T, 3, 'Instruments were used on a patient with suspected Creutzfeldt–Jakob disease (CJD). What is correct?',
  ['They need special prion processing per policy, which standard cycles do not provide', 'They can be processed with the routine steam cycle like other instruments', 'They are disinfected with alcohol wipes, which destroy prions easily', 'They are high-level disinfected, which is enough for complete prion removal from the steel'],
  ['Prions resist routine sterilization; facilities use special protocols (often disposable items or extended cycles with chemical treatment).', 'Routine cycles do not reliably inactivate prions.', 'Alcohol does not inactivate prions and can fix them to surfaces.', 'HLD does not inactivate prions.'],
  'Prions resist standard processing; follow the facility’s CJD protocol.', `${AORN}, prion disease`);

// ── Room and equipment cleaning
q(T, 2, 'How should the OR be cleaned between cases?',
  ['Clean and disinfect surfaces near the patient and spills with an EPA-registered disinfectant', 'Mop the floor of the whole room and leave the furniture until the end of the day', 'Spray the room with alcohol and then leave the room without wiping any of the surfaces', 'Only clean it if the previous patient had a known and documented infectious disease'],
  ['Between cases, high-touch and patient-zone surfaces and any soiled areas are cleaned with a registered disinfectant.', 'Furniture near the patient is cleaned between cases.', 'Spraying without wiping and contact time is not effective cleaning.', 'Every patient is treated as potentially infectious (standard precautions).'],
  'Between cases: disinfect surfaces in the patient zone and any soiled area; every room is treated the same.', `${AORN}, environmental cleaning`);
q(T, 2, 'Why must a disinfectant stay wet on a surface for the time on its label?',
  ['It needs that contact time to kill the organisms listed on the label', 'The surface needs to stay wet so that dust does not settle on it', 'The label time is how long until the room may be used again', 'Wet surfaces are easier to see, so that the staff do not touch them by mistake'],
  ['Disinfectants work only if they stay in contact for the label contact time.', 'Dust control is not the reason.', 'Contact time is about killing organisms, not room booking.', 'Visibility is not the reason.'],
  'Disinfectants must stay wet for their label contact (dwell) time.', `${AORN}, environmental cleaning`);
q(T, 2, 'A patient with C. difficile had surgery in the room. What does the room cleaning need?',
  ['A sporicidal disinfectant, such as a bleach-based product', 'An alcohol-based disinfectant, applied twice', 'Only soap and water on the floor around the table', 'No change, because routine disinfectants kill all spores'],
  ['C. difficile spores resist many disinfectants; a sporicidal product (often bleach) is used.', 'Alcohol does not kill spores.', 'Soap and water alone does not disinfect surfaces.', 'Routine quaternary disinfectants do not reliably kill spores.'],
  'C. difficile spores need a sporicidal disinfectant.', `${AORN}, environmental cleaning`);
q(T, 1, 'When is terminal cleaning of an OR done?',
  ['At the end of each day the room is used', 'Only after cases with known infections', 'Before the first case of every day', 'Once a month, by the maintenance staff'],
  ['Terminal cleaning is done at the end of each day of use (every 24 hours when in use).', 'All rooms used that day are terminally cleaned.', 'Damp dusting happens before the first case; terminal cleaning is at the end of the day.', 'Monthly cleaning is not enough.'],
  'Terminal cleaning: at the end of each day the room is used.', `${AORN}, environmental cleaning`);
q(T, 2, 'Where should linen saturated with blood go after a case?',
  ['A leak-proof bag labeled or colored for biohazardous linen', 'The regular trash bag beside the back table', 'The sharps container with the used blades', 'The kick bucket until the next case has been set up in the room'],
  ['Blood-soaked linen goes in leak-proof, labeled bags per OSHA and facility policy.', 'Regular trash is not for blood-saturated items.', 'Sharps containers are only for sharps.', 'Kick buckets are emptied after each case.'],
  'Blood-saturated items go in leak-proof biohazard bags.', `${AORN}, standard precautions`);
q(T, 3, 'Why is every OR cleaned the same way between cases, regardless of the patient’s diagnosis?',
  ['Any patient may carry an undiagnosed infection (standard precautions)', 'Infectious cases are always booked last, so they need no special care', 'Cleaning rules apply only when the surgeon requests it on the card', 'Disinfectants only work when used the same way on every surface'],
  ['Under standard precautions, all patients are treated as potentially infectious, so cleaning is consistent.', 'Scheduling is not the reason, and cleaning is still needed.', 'Cleaning is a standard practice, not a surgeon preference.', 'Consistency is about risk, not how disinfectants work.'],
  'Standard precautions mean every room gets the same thorough cleaning; extra steps only for specific organisms (e.g., C. difficile).', `${AORN}, environmental cleaning`);

write('equipment-b2');
