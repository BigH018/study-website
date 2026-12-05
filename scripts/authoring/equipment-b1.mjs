// Run from repo root: node scripts/authoring/equipment-b1.mjs content-batches
// Equipment batch 1: II.B.1 troubleshoot equipment malfunctions (27).
import { author } from './lib.mjs';
const OUT = process.argv[2];
// Existing EQP-Q-0001..0003 keys: C, B, A → A1 B1 C1 D0.
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json', initialKeys: [1, 1, 1, 0] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const ESU = `${F}, electrosurgery`;
const MIS = `${F}, minimally invasive surgery equipment`;
const T = 'II.B.1';

// ── Electrosurgery
q(T, 2, 'The ESU sounds a return-electrode (REM) alarm and will not activate. What should the surgical technologist do first?',
  ['Check that the dispersive pad is in full contact and its cord is connected', 'Turn up the power so that the unit can push the current through past the alarm', 'Switch the unit to bipolar mode and continue with the same settings', 'Silence the alarm and ask the surgeon to keep using the pencil as before'],
  ['A REM alarm means poor pad contact or a loose connection; fixing the pad is the safe first step.', 'Raising power does not fix a pad problem and risks burns.', 'Changing mode does not address the pad fault and may not suit the task.', 'The alarm protects the patient from burns; it is never ignored.'],
  'A return-electrode alarm means checking pad contact and connections, never raising the power.', ESU);
q(T, 2, 'The surgeon keeps asking for higher ESU settings because "it isn’t cutting". What is the safest response?',
  ['Check the active tip for eschar and the pad and cords before raising power', 'Raise the power each time so the surgeon can keep on working without any delay', 'Change to a new dispersive pad on a different site without checking first', 'Switch off the alarm so that the unit can deliver its full maximum output'],
  ['Repeated requests for more power often mean a dirty tip or a poor circuit; these are checked first.', 'Raising power hides a fault and increases burn risk.', 'Moving the pad blindly may not be the problem and wastes time.', 'Alarms are not switched off.'],
  'Needing more and more power suggests a circuit problem (dirty tip, pad, cords) that must be found first.', ESU);
q(T, 1, 'How should eschar be removed from a coated (non-stick) ESU blade during a case?',
  ['Wipe it with a moist sponge, as the maker recommends', 'Scrape it with a scalpel blade until it is shiny again', 'Rub it hard with the abrasive scratch pad', 'Dip it in hydrogen peroxide, then burn the rest off'],
  ['Coated tips are wiped with a moist sponge; abrasives damage the coating.', 'Scraping with a blade damages the tip and is a sharps hazard.', 'Abrasive pads damage non-stick coatings.', 'Burning off eschar is not a cleaning method.'],
  'Coated ESU tips are cleaned with a moist sponge; scratch pads are only for uncoated tips.', ESU);
q(T, 3, 'During a case, the ESU pencil activates on its own without the button being pressed. What should happen?',
  ['Remove it from the field, replace it and keep the faulty pencil for reporting', 'Keep it in its holster and use it only for short bursts until the end', 'Lower the power setting so that any spontaneous activation is weaker', 'Wrap the pencil buttons with sterile tape so they cannot be pressed by accident again'],
  ['A pencil that activates by itself can burn the patient or start a fire; it is replaced and reported as defective.', 'A faulty device is not kept in use.', 'Lower power does not remove the hazard.', 'Tape does not fix an internal fault.'],
  'Faulty electrosurgical devices are removed, replaced and reported.', ESU);
q(T, 2, 'A foot pedal for the ESU does not work when the surgeon presses it. What should be checked first?',
  ['That the pedal is plugged into the correct port and set to that mode', 'That the dispersive pad is placed on the opposite side of the body', 'That the patient’s blood pressure is high enough for the unit to work', 'That the ESU pencil is turned to its highest setting before using it'],
  ['Footswitch faults are usually connection or mode problems at the generator.', 'Pad position does not affect whether the pedal connects.', 'Blood pressure does not affect the ESU.', 'Pencil settings are not set on the pencil.'],
  'Check connections and mode settings first when a device does not activate.', ESU);

// ── Suction
q(T, 1, 'Suction stops working during a case. What is a common cause to check first?',
  ['A full canister, a kinked tube or a loose connection', 'A low battery in the suction tip on the field', 'A blocked line from too much irrigation fluid', 'The canister lid is labeled with the wrong date or time'],
  ['Full canisters (shut-off valve), kinks and loose connections are the most common causes.', 'Standard suction tips have no battery.', 'Irrigation does not block suction unless the tip clogs with tissue.', 'Labels do not affect suction.'],
  'When suction fails, check the canister, tubing, connections and regulator.', `${F}, suction`);
q(T, 2, 'The suction tip keeps clogging with clots during a craniotomy. What can the scrub do?',
  ['Clear it with the tip stylet or by suctioning saline between uses', 'Switch off the suction until the surgeon needs it again', 'Cut the end of the suction tubing to make its opening larger', 'Use a much higher regulator setting so that the clots break apart'],
  ['Frazier tips come with a stylet, and suctioning saline keeps the lumen clear.', 'Turning suction off leaves the field flooded when it is needed.', 'Cutting tubing does not clear the tip and may contaminate it.', 'Higher suction can damage brain tissue and does not clear a clot.'],
  'Clear clogged suction tips with the stylet or by flushing with saline.', `${F}, neurosurgery – suction`);

// ── Laparoscopy
q(T, 2, 'During laparoscopy the image becomes dark and yellow. Which check is most useful?',
  ['Check the light cable connection and the light source setting', 'Check the insufflation pressure on the CO₂ unit', 'Check that the patient’s blood pressure is normal', 'Check the ESU return pad on the patient’s thigh for good contact'],
  ['A dim, yellow picture usually comes from the light source or a poorly connected or damaged light cable.', 'Insufflation affects the working space, not image brightness.', 'Blood pressure does not change image color.', 'The ESU pad does not affect the image.'],
  'Dark or yellow images point to the light source or light cable.', MIS);
q(T, 2, 'How can a damaged fiberoptic light cable be detected?',
  ['Hold one end to a light and look for dark spots at the other end', 'Weigh the cable against a new one from the same maker', 'Soak it in water and look for bubbles coming from it', 'Plug it into the ESU generator and check whether it alarms'],
  ['Broken fibers show as black dots when light shines through the cable.', 'Weight does not reveal broken fibers.', 'Soaking can damage it and does not show fiber breaks.', 'Light cables do not plug into the ESU.'],
  'Broken fibers in a light cable show as dark spots and reduce light delivery.', MIS);
q(T, 1, 'The laparoscope lens fogs up as soon as it enters the abdomen. What helps?',
  ['Warming the scope and using an anti-fog solution', 'Cooling the scope in iced saline before use', 'Turning off the insufflation for a few minutes', 'Turning up the light source to its maximum output'],
  ['Fog forms when a cold lens meets warm, moist gas; warming and anti-fog solution prevent it.', 'Cooling makes fogging worse.', 'Stopping insufflation loses the working space.', 'More light does not clear fog.'],
  'Warm the scope and use anti-fog solution to prevent fogging.', MIS);
q(T, 2, 'The colors on the laparoscopic monitor look wrong at the start of the case. What should be done?',
  ['White-balance the camera on a white surface', 'Replace the CO₂ tank on the insufflator', 'Turn the video monitor off and back on again', 'Raise the insufflation flow rate'],
  ['White balancing calibrates the camera so colors display accurately.', 'The CO₂ supply has no effect on color.', 'Restarting the monitor does not calibrate the camera.', 'Flow rate does not affect color.'],
  'White-balance the camera before insertion for accurate colors.', MIS);
q(T, 3, 'The insufflator shows a high-pressure alarm and almost no flow right after the Veress needle is placed. What is the most likely problem?',
  ['The needle tip is not free in the peritoneal cavity, or the tubing is kinked or closed', 'The CO₂ tank is empty and needs to be replaced before insufflation', 'The patient’s blood pressure is too high for the insufflator to work', 'The laparoscope light source has been turned up far too high for the camera and the room'],
  ['High pressure with low flow means gas cannot flow freely: preperitoneal or tissue placement, a closed stopcock or a kink.', 'An empty tank causes low or no pressure and a supply alarm, not high pressure.', 'Blood pressure does not cause insufflator alarms.', 'Light settings do not affect insufflation.'],
  'High pressure with low flow at the start suggests the needle is not in the free peritoneal space, or a blocked line.', MIS);
q(T, 2, 'The pneumoperitoneum keeps going down during a laparoscopy, and the insufflator is flowing constantly. What should the team check?',
  ['For a gas leak at a port, an open stopcock or a loose tubing connection', 'For an empty CO₂ tank, which makes the pressure reading rise', 'For the white balance, which controls the amount of gas used', 'For the ESU pad, which can let the gas escape out through the patient’s skin'],
  ['Continuous flow with falling pressure points to a leak: ports, stopcocks, seals or connections.', 'An empty tank stops flow; it does not cause continuous flow.', 'White balance concerns the camera.', 'The ESU pad does not affect gas.'],
  'Loss of pneumoperitoneum with high flow means a leak somewhere in the system.', MIS);
q(T, 1, 'The insufflator shows a low gas-supply alarm during a laparoscopic case. What is needed?',
  ['Change to a full CO₂ tank', 'Turn up the light source', 'Replace the camera head', 'Reset the ESU generator unit'],
  ['A low supply alarm means the CO₂ cylinder is nearly empty; a full spare should always be available.', 'Light does not supply gas.', 'The camera is unrelated.', 'The ESU is unrelated.'],
  'Keep a full spare CO₂ cylinder ready during laparoscopy.', MIS);

// ── Power, tourniquet, table and other equipment
q(T, 2, 'A battery-powered drill will not run when the surgeon presses the trigger. What should be checked first?',
  ['That the battery is charged and seated and the safety switch is off', 'That the drill has been cooled in sterile water for one minute', 'That the dispersive pad is attached to the patient’s thigh', 'That the sterile light handles are attached to both surgical lights'],
  ['Most failures come from an uncharged or poorly seated battery or the safety lock being on.', 'Cooling in water does not help and can damage the drill.', 'Drills do not use a dispersive pad.', 'Light handles are unrelated.'],
  'For power tools, check the battery, connections and safety setting.', `${F}, power equipment`);
q(T, 3, 'During a knee arthroscopy, the tourniquet pressure keeps dropping and the alarm sounds. What should be done first?',
  ['Check the cuff, tubing and connections for leaks and tell the surgeon', 'Raise the set pressure well above the usual value to make up the loss', 'Deflate the cuff fully and start again without telling the surgeon', 'Ignore the alarm because the arthroscopy pump will control the bleeding'],
  ['A falling pressure means a leak or connection problem; it is found and the surgeon is informed so they can decide.', 'Raising the pressure does not fix a leak and can injure the limb.', 'Deflation is coordinated with the surgeon.', 'Tourniquet alarms are never ignored.'],
  'Tourniquet pressure loss is investigated at once and reported to the surgeon.', `${F}, pneumatic tourniquet`);
q(T, 2, 'An electric OR table will not move when the controls are used. What should be checked?',
  ['That it is plugged in or charged and that the brakes or locks are not engaged', 'That the patient’s safety strap has been loosened completely', 'That the ESU generator is switched on in the same room', 'That the surgical lights are pointed directly down at the center of the table top'],
  ['Table movement depends on power and the control or lock settings.', 'The safety strap does not stop the table moving.', 'The ESU is unrelated to table controls.', 'Lights do not affect the table.'],
  'Check the power and control settings first when equipment does not respond.', `${F}, OR equipment`);
q(T, 2, 'A defective piece of equipment caused a patient injury during surgery. Besides removing it from service, what must happen?',
  ['It is kept, reported through the facility and to the FDA or maker as required', 'It is repaired straight away by the scrub so it can be used again', 'It is thrown away so that no one else can use it by mistake', 'It is returned to the shelf with a note attached for the next surgical team to read'],
  ['Device-related serious injuries must be reported (Safe Medical Devices Act); the device is kept for investigation.', 'Staff do not repair devices; biomedical or the maker investigates.', 'Discarding it destroys evidence for the investigation.', 'A note is not enough; it must be removed and reported.'],
  'Devices involved in serious injuries are sequestered and reported (Safe Medical Devices Act).', `${AORN}, equipment safety`);
q(T, 1, 'What is the first thing to do when a piece of OR equipment malfunctions and cannot be fixed quickly?',
  ['Replace it with a working unit and tag the faulty one', 'Keep trying to use it until the case is finished', 'Ask the patient to wait while it is fully repaired', 'Leave it running and warn the next team about it'],
  ['The case continues with working equipment; the faulty item is tagged and sent for repair.', 'Using faulty equipment endangers the patient.', 'Repairs are not done during a case.', 'Faulty equipment is removed from service.'],
  'Swap faulty equipment for a working unit; tag and report the faulty one.', `${F}, equipment safety`);
q(T, 3, 'A fluid warmer’s display shows a temperature far higher than its set point during a case. What should the circulator do?',
  ['Stop using it, take fluids out of it and get a replacement', 'Keep using it and give the fluid more slowly to the patient through the IV line', 'Turn down the room temperature to cool the fluid warmer', 'Cover the display so it does not alarm the surgical team'],
  ['An overheating warmer can deliver dangerously hot fluid; it is taken out of use.', 'Slower infusion does not make overheated fluid safe.', 'Room temperature does not control the device.', 'Hiding a fault is unsafe.'],
  'Warming devices that overheat are removed from use immediately.', `${AORN}, equipment safety`);
q(T, 2, 'The smoke evacuator is not clearing the plume during a laser case. What should be checked?',
  ['That the filter is not saturated and the tubing is open and connected', 'That the laser is set to continuous mode instead of standby mode', 'That the room humidity is above 80% to trap the smoke particles', 'That the ESU pad has been placed close to the laser treatment site'],
  ['Saturated filters and blocked or disconnected tubing are common causes of poor evacuation.', 'Laser mode does not fix the evacuator.', 'High humidity is not a smoke control method.', 'The ESU pad is unrelated to the evacuator.'],
  'Smoke evacuators need unsaturated filters and open, connected tubing.', `${AORN}, surgical smoke safety`);
q(T, 2, 'A sterilizer cycle ends with a failed or aborted cycle message. What should be done with the load?',
  ['Consider it not sterile, do not use it, and reprocess after checking the sterilizer', 'Use it if the external indicator tape on each package has changed color', 'Use the items if they are needed urgently, since most of the cycle ran at full temperature', 'Dry the packs with a towel and release them to storage as usual'],
  ['A failed cycle means sterilization cannot be assured; the load is reprocessed and the sterilizer checked.', 'Tape change shows exposure, not that conditions were met.', 'Partial cycles do not sterilize.', 'Drying does not make the load sterile.'],
  'Loads from failed or aborted cycles are not used and are reprocessed.', `${F}, sterilization`);
q(T, 1, 'Wet packs are found after a steam cycle. What should be done?',
  ['Consider them contaminated and reprocess them', 'Let them dry on the shelf and then use them', 'Use them straight away before they cool down', 'Wipe them dry and send them to the OR'],
  ['Moisture can wick organisms through the wrap, so wet packs are not sterile.', 'Drying does not restore sterility.', 'Wet packs are not used.', 'Wiping does not make them sterile.'],
  'Wet packs are considered contaminated and are reprocessed; the cause is investigated.', `${F}, sterilization`);
q(T, 3, 'Wet packs keep appearing in the same steam sterilizer. Which cause is most likely and should be checked?',
  ['Overloaded or tightly packed loads, or heavy metal sets without enough drying time', 'Too much air removal at the start of the cycle by the vacuum pump', 'Using a biological indicator in the first load of every day', 'Packs that were wrapped too loosely for the wrapper to be sealed properly with indicator tape'],
  ['Poor loading, dense metal mass and short or skipped drying commonly cause wet packs; the sterilizer may also need service.', 'Good air removal does not cause wet packs.', 'Biological indicators do not cause wet packs.', 'Loose wrapping causes other problems, not typically wet packs.'],
  'Wet packs usually come from loading, heavy sets, drying time or sterilizer faults.', `${F}, sterilization`);
q(T, 2, 'The operating microscope light suddenly fails during a procedure. What is the usual quick fix?',
  ['Switch to the backup bulb built into the unit', 'Move the microscope farther from the patient', 'Increase the zoom to make up for the lost light', 'Replace the sterile drape with a fresh one'],
  ['Many microscopes have a backup lamp that can be switched in quickly.', 'Distance does not fix a failed bulb.', 'Zoom makes the image darker, not brighter.', 'The drape is not the cause.'],
  'Know where backup lamps and spare bulbs are for lights and microscopes.', `${F}, operating microscope`);
q(T, 2, 'A forced-air warmer blows cold air during a case. What should be done?',
  ['Check the settings and connections, and replace the unit if it still fails', 'Remove the blanket and blow the air straight onto the patient', 'Turn the room temperature down so the unit works harder', 'Ignore it, because the patient will warm up again quickly in recovery after the case'],
  ['The settings and connections are checked; a faulty unit is replaced and tagged.', 'Free hosing causes burns.', 'A colder room makes hypothermia worse.', 'Hypothermia during surgery causes complications.'],
  'Faulty warming units are checked, then replaced; never free-hose.', `${AORN}, hypothermia prevention`);

write('equipment-b1');
