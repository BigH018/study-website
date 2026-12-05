// Run from repo root: node scripts/authoring/intraop-b6.mjs content-batches
// Intraop batch 6: I.B.25 emergencies (25), I.B.26 preventive actions (12), I.B.24 observe intraop status (10),
// I.B.18 irrigate, suction and sponge (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [76, 77, 76, 77] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const MH = `${F}, malignant hyperthermia; MHAUS guidance`;
const FIRE = `${AORN}, fire safety`;

// ───────── I.B.25 Emergencies: MH, cardiac arrest, fire, hemorrhage (25)
const E = 'I.B.25';
q(E, 2, 'Under general anesthesia with sevoflurane, the patient’s end-tidal CO₂ rises sharply despite increased ventilation, and the heart rate climbs. What should the team suspect first?',
  ['Malignant hyperthermia', 'An anaphylactic reaction to the latex gloves in use', 'A pulmonary embolism caused by a dislodged clot', 'Light anesthesia, so the patient needs more opioid'],
  ['An unexplained rise in end-tidal CO₂ with tachycardia after a triggering agent is the classic early sign of MH. A high temperature often comes later.', 'Anaphylaxis causes hypotension, bronchospasm and rash, not a rising end-tidal CO₂.', 'A pulmonary embolism usually makes end-tidal CO₂ fall, not rise.', 'Light anesthesia doesn’t raise end-tidal CO₂ despite increased ventilation.'],
  'Earliest MH sign: unexplained rising end-tidal CO₂; also tachycardia and masseter or general rigidity. High fever is a late sign.', MH);
q(E, 1, 'Which drug is the specific treatment for malignant hyperthermia?',
  ['Dantrolene', 'Succinylcholine', 'Epinephrine', 'Naloxone'],
  ['Dantrolene stops the abnormal release of calcium inside muscle cells, which drives the MH crisis.', 'Succinylcholine is a trigger of MH.', 'Epinephrine is for anaphylaxis and cardiac arrest.', 'Naloxone reverses opioids.'],
  'Dantrolene is the only specific treatment for MH and must be available wherever triggers are used.', MH);
q(E, 2, 'Which anesthetic agents can trigger malignant hyperthermia?',
  ['Volatile inhaled anesthetics and succinylcholine', 'Local anesthetics such as lidocaine and bupivacaine', 'Opioids such as fentanyl and morphine given IV', 'Propofol and other intravenous induction agents'],
  ['Inhaled volatile agents (e.g., sevoflurane, desflurane) and succinylcholine are the known triggers.', 'Local anesthetics are safe in MH-susceptible patients.', 'Opioids are not triggers.', 'Propofol is a safe, non-triggering agent.'],
  'MH triggers: volatile anesthetics and succinylcholine. A non-triggering anesthetic is used for susceptible patients.', MH);
q(E, 3, 'During an MH crisis in an open abdominal case, how can the scrub help cool the patient?',
  ['Irrigate the open cavity with cold sterile saline as directed', 'Cover the patient with warm blankets to stop shivering', 'Leave the abdomen open and stop all irrigation until the crisis ends', 'Turn off the room air conditioning to keep the room quiet'],
  ['Cold saline lavage of an open body cavity, cold IV fluids and ice packs help lower core temperature in MH.', 'Warming worsens hyperthermia.', 'Cooling irrigation is helpful, not harmful.', 'The room should be kept cool, not warmer.'],
  'MH cooling: cold IV saline, ice to groin, axillae and neck, and cold lavage of open cavities, stopping once core temperature falls to about 100.4 °F (38 °C).', MH);
q(E, 3, 'Dantrolene (Dantrium/Revonto) is being prepared for an MH crisis. What is it reconstituted with?',
  ['Sterile water without preservatives', 'Normal saline with a small amount of added heparin', 'Lactated Ringer’s solution', 'Dextrose 5% in water'],
  ['Each 20 mg vial is mixed with 60 mL of preservative-free sterile water and shaken until clear. Many people are needed to mix enough vials quickly.', 'Saline makes the drug precipitate.', 'LR isn’t the diluent for dantrolene.', 'D5W isn’t the diluent for dantrolene.'],
  'Dantrolene: 20 mg vials, each mixed with 60 mL of preservative-free sterile water (a newer form needs only 5 mL per 250 mg).', MH);
q(E, 2, 'The patient goes into cardiac arrest during an open abdominal procedure. What is the scrub’s main responsibility?',
  ['Keep the field sterile and protect the wound, while helping as directed', 'Break scrub at once to start chest compressions until the code team arrives', 'Remove all instruments from the field and break down the setup', 'Start the defibrillator and deliver the first shock themselves'],
  ['The scrub stays sterile, covers the wound with sterile towels, keeps track of instruments and sponges, and supports the team as directed.', 'Compressions are done by unscrubbed staff; the scrub keeps the field.', 'The setup and count must be preserved.', 'The defibrillator is run by the code team.'],
  'In a code, the scrub maintains sterility, protects the wound and keeps track of counted items.', `${F}, emergency situations`);
q(E, 3, 'During open-chest cardiac surgery, the patient develops ventricular fibrillation. What should the scrub have ready?',
  ['Sterile internal defibrillator paddles', 'External paddles placed over the sterile drapes', 'A sterile tourniquet for the patient’s arm', 'A cold saline basin to cool the heart'],
  ['With the chest open, sterile internal paddles are placed directly on the heart at a much lower energy.', 'External paddles over drapes don’t deliver current effectively and break sterility.', 'A tourniquet has no role here.', 'Cooling isn’t the treatment for VF.'],
  'Open chest: internal paddles at low energy directly on the heart.', `${F}, cardiac surgery`);
q(E, 1, 'What are the three elements of the fire triangle?',
  ['An ignition source, a fuel and an oxidizer', 'Heat, light and electricity', 'Oxygen, nitrogen and carbon dioxide in the room air', 'Smoke, flame and an alarm'],
  ['A fire needs an ignition source (e.g., ESU, laser, light cable), fuel (e.g., drapes, alcohol prep) and an oxidizer (O₂ or N₂O).', 'These aren’t the three fire elements.', 'Nitrogen and CO₂ don’t support fire.', 'These are effects of a fire, not its causes.'],
  'OR fire prevention means keeping ignition sources, fuels and oxidizers apart.', FIRE);
q(E, 2, 'Before the drapes are applied, what must happen with an alcohol-based skin prep?',
  ['It must dry fully and any pooled solution must be removed', 'It must be covered with drapes right away to keep it moist', 'It must be blotted with a towel so the patient isn’t cold', 'It must be warmed with the ESU so it dries faster'],
  ['Alcohol vapors under drapes are a fuel; the prep must dry completely (per the label) and pooling in hair or skin folds is removed.', 'Draping wet prep traps flammable vapors.', 'Blotting removes the antiseptic and isn’t the safety step.', 'Using the ESU to dry prep is a fire hazard.'],
  'Allow alcohol prep to dry fully before draping and before using any ignition source.', FIRE);
q(E, 3, 'A fire starts on the drapes during a procedure. What should be done first?',
  ['Stop the flow of oxygen, remove burning materials and put them out', 'Leave the room first and call for the fire department to come', 'Pour alcohol over the burning drapes to cool them quickly', 'Keep operating while the circulator goes to find the nearest extinguisher'],
  ['Stopping oxidizer flow, removing burning drapes from the patient and extinguishing them (e.g., with saline) are immediate actions; then the patient is assessed.', 'Patient rescue comes before leaving.', 'Alcohol is a fuel.', 'Surgery stops so the fire can be managed.'],
  'Surgical fire: stop the gas, remove burning items, extinguish, care for the patient.', FIRE);
q(E, 3, 'A fire occurs in the airway during a tonsillectomy. What is the correct order of actions?',
  ['Stop the gas, remove the ET tube, pour saline into the airway, then re-establish ventilation', 'Remove the ET tube, turn up the oxygen, then pour saline into the airway', 'Pour saline into the airway and leave the tube in place until the case ends', 'Continue ventilating with 100% oxygen and call for help'],
  ['Stopping gas flow removes the oxidizer, the burning tube is removed, saline puts out embers, and then the airway is re-established.', 'Increasing oxygen feeds the fire.', 'A burning tube must be removed.', '100% oxygen feeds the fire.'],
  'Airway fire: stop gas, remove tube, saline, then ventilate and assess.', FIRE);
q(E, 2, 'What does the acronym RACE stand for in fire response?',
  ['Rescue, Alarm, Confine, Extinguish', 'Run, Alert, Call, Exit', 'Respond, Activate, Contain, Evacuate', 'Report, Activate, Close, Escape'],
  ['RACE: rescue anyone in danger, raise the alarm, confine the fire (close doors), and extinguish or evacuate.', 'These are not the RACE steps.', 'These are not the RACE steps.', 'These are not the RACE steps.'],
  'RACE is the fire response sequence; PASS is how to use an extinguisher.', FIRE);
q(E, 1, 'How is a fire extinguisher used (PASS)?',
  ['Pull the pin, Aim at the base, Squeeze, Sweep', 'Push the button, Aim at the flames, Spray, Stop', 'Pull the hose, Aim high, Squeeze, Step back', 'Point, Activate, Spray, Seal the door'],
  ['PASS: pull, aim at the base of the fire, squeeze the handle, sweep side to side.', 'Aiming at the flames rather than the base is less effective.', 'Aiming high misses the fuel.', 'This isn’t the PASS sequence.'],
  'PASS: pull, aim at the base, squeeze, sweep.', FIRE);
q(E, 2, 'Sudden heavy bleeding occurs during an abdominal case. What should the scrub do first?',
  ['Pass laps and suction, and be ready with vascular clamps', 'Stop and count the instruments to make sure nothing is missing', 'Open the specimen containers for the pathologist', 'Ask the circulator to call the surgeon’s office'],
  ['Laps for pressure, suction for visibility and vascular clamps or sutures to control the vessel are needed immediately.', 'Counting is not the first priority during hemorrhage.', 'Specimen handling isn’t urgent.', 'This doesn’t help control bleeding.'],
  'Hemorrhage: pressure, suction, exposure, clamps and sutures, and extra sponges counted as added.', `${F}, emergency situations`);
q(E, 3, 'During a hemorrhage, many extra lap sponges are opened quickly. How are they managed?',
  ['Count and record them as they are added, even in a rush', 'Add them without counting and sort out the count once bleeding stops', 'Leave them out of the count, since it is an emergency', 'Count them only if they are used in the wound'],
  ['Added items are counted and recorded at once, because emergencies increase the risk of retained items.', 'Uncounted items make the final count unreliable.', 'Emergencies raise, not lower, the risk.', 'All items on the field are counted.'],
  'Count added items even during emergencies; imaging may be needed if counts can’t be reconciled.', `${AORN}, retained surgical items`);
q(E, 2, 'During a sitting craniotomy, the anesthesia provider suspects a venous air embolism. What may the surgeon ask the scrub to do?',
  ['Flood the field with saline to stop more air entering', 'Increase suction at the wound to remove the air', 'Raise the patient’s head further to lower venous pressure', 'Apply bone wax to all of the scalp edges'],
  ['Flooding the field with saline (or saline-soaked sponges) seals open veins, preventing more air entry; bone edges may also be waxed.', 'Suction can draw more air in.', 'Raising the head increases the risk.', 'Bone wax applies to bone, not the scalp.'],
  'Venous air embolism: flood the field, seal open vessels, and the team positions the patient as directed.', `${F}, neurosurgery`);
q(E, 2, 'A patient develops hives, wheezing and low blood pressure soon after a latex catheter is inserted. What should be suspected?',
  ['A latex allergic reaction (anaphylaxis)', 'Malignant hyperthermia from the inserted catheter', 'A normal response to urinary catheterization', 'Fluid overload from the IV fluids given'],
  ['Hives, bronchospasm and hypotension after latex contact suggest anaphylaxis; the latex is removed and epinephrine given.', 'MH doesn’t cause hives.', 'These aren’t normal responses.', 'Fluid overload doesn’t cause hives.'],
  'Latex anaphylaxis: remove latex, give epinephrine, support airway and circulation.', `${F}, latex allergy`);
q(E, 3, 'During a strabismus repair, the surgeon pulls on an eye muscle and the heart rate drops sharply. What is the immediate action?',
  ['Ask the surgeon to release traction on the muscle', 'Increase traction to finish the step quickly', 'Ask anesthesia to give succinylcholine to relax the eye muscle', 'Start chest compressions straight away'],
  ['This is the oculocardiac reflex; releasing traction usually restores the heart rate. Atropine may be given if needed.', 'More traction worsens the reflex.', 'Succinylcholine doesn’t treat this.', 'Releasing traction comes first; compressions are only for arrest.'],
  'Oculocardiac reflex: stop traction; atropine if bradycardia persists.', `${F}, ophthalmic surgery`);
q(E, 2, 'An emergency C-section is called for fetal distress. What is the scrub’s priority?',
  ['Open the essential instruments and be ready for incision fast', 'Do a full instrument count before anything else is opened', 'Set up the entire tray exactly as it would be for an elective case', 'Wait for the surgeon to pick each instrument to open'],
  ['Speed matters: the essential instruments (knife, scissors, clamps, retractors, suction) are opened and ready, and counts are done as policy allows.', 'Counts may be done as possible, without delaying delivery.', 'A full elective setup may take too long.', 'The scrub anticipates and prepares.'],
  'Emergency C-section: prioritise the instruments needed to deliver the baby fast.', `${F}, obstetric surgery`);
q(E, 2, 'Why is a sterile towel placed over the open wound during a code?',
  ['To protect the wound from contamination during resuscitation', 'To keep the room quieter during the code', 'To absorb the blood loss and stop bleeding', 'To keep the wound warm during the resuscitation'],
  ['During resuscitation many people move around the patient; covering the wound protects it.', 'Noise isn’t the reason.', 'A towel doesn’t stop bleeding.', 'Warmth isn’t the purpose; protecting the open wound from contamination is.'],
  'Protect the open wound during emergencies.', `${F}, emergency situations`);
q(E, 1, 'Where should the emergency (crash) cart be?',
  ['Readily available, with staff knowing where it is', 'Locked in the pharmacy until needed', 'Stored in the sterile core with the other sterile supplies', 'Only in the PACU'],
  ['The crash cart must be immediately available, checked regularly and known to all.', 'Locking it away delays care.', 'It isn’t a sterile supply.', 'It is needed in the OR too.'],
  'Know where emergency equipment is and check it regularly.', `${F}, emergency situations`);
q(E, 3, 'A patient in the prone position for spine surgery goes into cardiac arrest. What should the scrub anticipate?',
  ['Covering the wound quickly so the patient can be turned supine for CPR', 'Always starting chest compressions with the patient still in the prone position', 'Removing all the spinal implants before anything else is done', 'Leaving the field to help push on the chest'],
  ['Usually the wound is covered and the patient turned supine for CPR. Prone CPR may be started if turning is delayed.', 'Prone CPR is possible, but turning is usually planned.', 'Implant removal isn’t a priority.', 'The scrub stays with the sterile field.'],
  'Prone arrest: cover the wound and prepare to turn the patient supine.', `${F}, emergency situations`);
q(E, 2, 'Massive bleeding is expected during a liver resection. Which device may be set up to return the patient’s own blood?',
  ['A cell saver (autotransfusion device)', 'A pneumatic tourniquet on the arm', 'A smoke evacuator and filter', 'A forced-air warming blanket and fluid warmer'],
  ['A cell saver collects, washes and returns the patient’s own red cells.', 'A tourniquet isn’t used on the liver.', 'Smoke evacuators remove plume.', 'Warming devices don’t return blood.'],
  'Cell salvage reduces the need for donor blood in high-blood-loss cases.', `${F}, blood salvage`);
q(E, 3, 'During a cell saver case, the surgeon wants to irrigate with an antibiotic solution. What should the scrub do?',
  ['Switch to a separate suction so the irrigant isn’t salvaged', 'Use the cell saver suction to save time', 'Mix the antibiotic into the anticoagulant', 'Stop using suction completely'],
  ['Substances such as antibiotics, topical hemostats and sterile water shouldn’t be suctioned into the cell saver; a separate waste suction is used.', 'Salvaging irrigant contaminates the blood product.', 'Drugs aren’t mixed into the anticoagulant line.', 'Suction is still needed; a separate line is used.'],
  'Keep incompatible substances out of the cell saver suction.', `${F}, blood salvage`);
q(E, 2, 'What does the scrub do if the OR must be evacuated during surgery?',
  ['Help close or cover the wound and move with the patient as directed', 'Leave the field immediately without the patient', 'Keep working until the procedure is finished', 'Break down the setup before leaving'],
  ['The surgeon decides whether to close quickly or pack the wound; the scrub helps and moves with the patient.', 'Patients aren’t abandoned.', 'Evacuation takes priority.', 'There is no time to break down.'],
  'In evacuation, protect the patient and wound and follow the plan.', `${F}, emergency situations`);

// ───────── I.B.26 Preventive actions in potentially harmful situations (12)
const P = 'I.B.26';
q(P, 2, 'The scrub notices the ESU pencil lying on the drapes, outside its holster. What should be done?',
  ['Place it in the holster at once', 'Leave it, since it is turned off', 'Tape it to the drape so it can’t fall', 'Unplug the generator'],
  ['A pencil can be activated accidentally by pressure; keeping it holstered prevents burns and fires.', 'It is only safe when holstered.', 'Taping doesn’t prevent activation.', 'Unplugging stops the case; holstering is enough.'],
  'Holster the ESU pencil whenever it is not in use.', `${AORN}, electrosurgical safety`);
q(P, 2, 'A team member is leaning on the patient’s arm during a long case. Why should the scrub speak up?',
  ['Sustained pressure can cause nerve or pressure injury', 'It may tip the armboard and pull on the patient’s IV line', 'It slows the surgeon down', 'It breaks the sterile field'],
  ['Leaning on a patient can compress nerves and vessels or cause pressure injury.', 'Armboard stability isn’t the main concern; nerve and pressure injury are.', 'Speed isn’t the concern.', 'The concern is injury, not sterility.'],
  'Watch for and stop pressure on the patient from team members or equipment.', `${F}, positioning`);
q(P, 1, 'Why are warmed irrigation and a forced-air warmer used during long cases?',
  ['To prevent hypothermia', 'To dry the patient’s skin', 'To make the anesthesia work faster', 'To keep the instruments warm'],
  ['Long cases, open cavities and cold rooms cause heat loss; hypothermia increases bleeding, infection and cardiac risk.', 'Drying skin isn’t the purpose.', 'Warming doesn’t speed anesthesia.', 'Instruments aren’t warmed for this.'],
  'Prevent hypothermia with warmed fluids and active warming.', `${AORN}, hypothermia prevention`);
q(P, 3, 'During the time-out, the scrub notices the consent says "right" but the site marking is on the left. What should the scrub do?',
  ['Speak up and stop the process until it is resolved', 'Stay quiet, since the surgeon is responsible for the side', 'Assume the consent has a typing error and continue', 'Mention it after the incision is made'],
  ['Every team member is responsible for raising a discrepancy; the process stops until the correct site is confirmed.', 'All team members share responsibility for the time-out.', 'Assumptions cause wrong-site surgery.', 'It must be resolved before incision.'],
  'Anyone can and must stop the line for a discrepancy.', 'The Joint Commission Universal Protocol');
q(P, 2, 'The scrub sees a frayed ESU cord before the case. What should be done?',
  ['Take it out of service and get a replacement', 'Wrap tape around the damaged area and use it', 'Use it only at low power settings', 'Use it and report it after the case'],
  ['Damaged cords can cause shocks or burns; they are removed from service and reported.', 'Tape isn’t a safe repair.', 'Any use is unsafe.', 'Reporting after use still risks injury.'],
  'Remove damaged equipment from service before use.', `${AORN}, electrical safety`);
q(P, 2, 'Why are sequential compression devices (SCDs) placed on the legs before long cases?',
  ['To reduce the risk of deep vein thrombosis', 'To raise the patient’s blood pressure during induction', 'To keep the legs warm', 'To hold the legs in position'],
  ['SCDs squeeze the legs in cycles to promote venous return and prevent DVT.', 'BP control isn’t their purpose.', 'Warming isn’t their purpose.', 'They don’t position the legs.'],
  'Sequential compression devices squeeze the legs in cycles, preventing venous stasis and deep vein thrombosis.', `${F}, positioning`);
q(P, 3, 'The scrub notices that the dispersive pad’s edge has lifted after the patient was repositioned. What should happen?',
  ['Tell the circulator so the pad can be checked or replaced', 'Push the edge down through the drapes with a hand', 'Increase the ESU power setting to make up for the poor contact', 'Ignore it, since most of the pad is still attached'],
  ['Partial contact concentrates current and can cause burns at the pad site, so the pad is reassessed.', 'The scrub can’t reach under the drapes.', 'More power increases burn risk.', 'Partial contact is dangerous.'],
  'After repositioning, recheck the dispersive pad.', `${AORN}, electrosurgical safety`);
q(P, 1, 'Fluid has spilled on the floor near the OR table. What should be done?',
  ['Have it cleaned up promptly to prevent slips', 'Leave it until the end of the case', 'Cover it with a towel and carry on until the case ends', 'Ask everyone to step around it'],
  ['Spills are slip hazards and, if blood, exposure hazards; they are cleaned promptly.', 'Delaying cleanup risks falls.', 'A towel may not prevent slips.', 'Stepping around it isn’t reliable.'],
  'Clean spills promptly to prevent falls and exposure.', `${AORN}, environmental safety`);
q(P, 2, 'Why are the patient’s arms secured on armboards at less than 90°?',
  ['To prevent stretch injury to the brachial plexus', 'To make room for the anesthesia cart', 'To keep the IV lines from kinking', 'To let the surgeon stand closer'],
  ['Abducting the arm more than 90° stretches the brachial plexus and can cause nerve injury.', 'Space isn’t the reason.', 'Line care isn’t the main reason.', 'Surgeon positioning isn’t the reason.'],
  'Keep arm abduction below 90° to protect the brachial plexus.', `${F}, positioning`);
q(P, 2, 'Sharps are building up on the Mayo stand. What should the scrub do?',
  ['Put used sharps in the needle counter or sharps container', 'Leave them loose so they can be counted later', 'Pass them back to the surgeon for reuse', 'Put them in the kick bucket'],
  ['Used sharps go in a needle counter or sharps container, which keeps them contained and countable.', 'Loose sharps cause injuries.', 'Used needles aren’t reused.', 'Sharps in the kick bucket are a hazard.'],
  'Used sharps are kept in a needle counter or sharps container on the field, never left loose.', `${AORN}, sharps safety`);
q(P, 3, 'The scrub notices the patient’s heels are resting directly on the hard table during a long case. What preventive action is appropriate?',
  ['Ask the circulator to pad or float the heels', 'Leave them, since the case is half over', 'Move the drapes to cover the heels', 'Lower the table so that less weight rests on the heels'],
  ['Heels are prone to pressure injury; padding or floating them prevents ulcers.', 'Pressure injury risk rises with time.', 'Drapes don’t relieve pressure.', 'Table height doesn’t affect heel pressure.'],
  'Pad bony prominences to prevent pressure injury.', `${F}, positioning`);
q(P, 2, 'Why should the scrub tell the team when using an instrument that is hot, such as an ultrasonic blade?',
  ['So it isn’t set on the patient or drapes before cooling', 'So it can be counted as a sharp', 'So the circulator can record the time', 'So the circulator can lower the device’s power settings'],
  ['Hot tips can burn tissue or drapes; awareness prevents injury.', 'It isn’t a sharp.', 'Time isn’t recorded for this.', 'A lower setting doesn’t cool a blade that is already hot.'],
  'Communicate hazards so the team can prevent injury.', `${F}, energy devices`);

// ───────── I.B.24 Observe intraoperative status: blood colour, blood loss, position (10)
const O = 'I.B.24';
q(O, 2, 'The scrub notices the blood in the wound has become very dark. What might this indicate?',
  ['Low oxygen saturation in the patient', 'A good response to anesthesia', 'Normal venous blood only', 'That the irrigation fluid being used is too warm'],
  ['Dark blood can signal poor oxygenation; the scrub tells the surgeon and anesthesia.', 'It isn’t a sign of good response.', 'Arterial bleeding should be bright; a change is significant.', 'Irrigation doesn’t change blood colour like this.'],
  'Report changes in blood colour; dark blood may signal hypoxia.', `${F}, intraoperative monitoring`);
q(O, 2, 'How is blood loss estimated from used sponges?',
  ['Weighing them and subtracting their dry weight (1 g ≈ 1 mL)', 'Counting them and multiplying by 500 mL', 'Asking the surgeon to estimate by looking', 'Measuring the length of the incision'],
  ['Weighing sponges and subtracting dry weight gives a reasonable estimate; 1 g of blood ≈ 1 mL.', 'This would wildly overestimate.', 'Visual estimates are often inaccurate.', 'Incision length isn’t related.'],
  'Weigh sponges for accurate blood-loss estimation.', `${F}, intraoperative blood loss`);
q(O, 3, 'The scrub notices diffuse oozing from all cut surfaces and needle holes late in a long case with large blood loss. What could this suggest?',
  ['A clotting problem, such as dilution of clotting factors', 'That the sutures and needles are too large for the tissue being closed', 'Normal bleeding at the end of a case', 'That the ESU setting is too low'],
  ['Diffuse oozing after massive bleeding suggests coagulopathy (e.g., dilution or DIC); the surgeon and anesthesia should be told.', 'Suture size doesn’t cause diffuse oozing.', 'This isn’t normal.', 'ESU settings don’t cause diffuse oozing.'],
  'Report diffuse oozing; it may signal coagulopathy.', `${F}, intraoperative monitoring`);
q(O, 1, 'Why should the scrub watch the patient’s position under the drapes during the case?',
  ['To spot slipping or pressure that could injure the patient', 'To make sure the drapes look neat', 'To check the patient is comfortable', 'To keep the patient from moving the drapes'],
  ['Limbs can slip off armboards or press on equipment; spotting this early prevents injury.', 'Appearance isn’t the reason.', 'The patient is anesthetized.', 'The concern is injury.'],
  'Observe and report changes in patient position.', `${F}, positioning`);
q(O, 2, 'The scrub notices the patient moving slightly during a general anesthetic. What should be done?',
  ['Tell the surgeon and anesthesia provider at once', 'Keep working, since slight movement is normal under anesthesia', 'Ignore it, since anesthesia handles it', 'Ask the circulator to restrain the arms'],
  ['Movement may mean light anesthesia; it must be reported so it can be managed safely.', 'Movement under general anesthesia isn’t normal and must be reported.', 'All team members report observations.', 'Restraint doesn’t address the cause.'],
  'Report patient movement during general anesthesia.', `${F}, intraoperative monitoring`);
q(O, 2, 'During a long case, the scrub sees the urine in the catheter bag turn red. What should be done?',
  ['Report it to the surgeon and anesthesia', 'Empty the bag so it looks normal', 'Ignore it, since urine colour varies during long cases', 'Increase the irrigation'],
  ['Blood in urine may mean bladder or ureter injury, or a reaction; it must be reported.', 'Emptying hides the finding.', 'A sudden change is significant.', 'Irrigation doesn’t address it.'],
  'Report blood in the urine during surgery.', `${F}, intraoperative monitoring`);
q(O, 3, 'The scrub notices bright red, pulsing blood from deep in the wound. What does this suggest?',
  ['Arterial bleeding', 'Venous oozing', 'Capillary bleeding', 'Fluid from the irrigation'],
  ['Bright red, pulsatile flow is arterial and needs immediate control.', 'Venous blood is darker and flows steadily.', 'Capillary bleeding is a slow ooze.', 'Irrigation doesn’t pulse or look like this.'],
  'Bright red, pulsatile bleeding is arterial; dark, steady flow is venous; a slow ooze is capillary.', `${F}, hemostasis`);
q(O, 2, 'A fully soaked lap sponge holds approximately how much blood?',
  ['About 100 mL', 'About 5 mL', 'About 500 mL', 'About 1,000 mL'],
  ['A saturated lap sponge holds roughly 100 mL (a 4×4 about 10 mL); weighing is more accurate.', 'About 5 mL is far less than a soaked lap holds; even a 4×4 holds about 10 mL.', 'About 500 mL is roughly five times what a soaked lap holds.', 'A lap sponge can’t hold anywhere near 1,000 mL; that would be a massive loss.'],
  'Estimates: saturated lap ~100 mL; 4×4 ~10 mL.', `${F}, intraoperative blood loss`);
q(O, 1, 'Who should the scrub tell about rising blood loss?',
  ['The surgeon, anesthesia provider and circulator', 'Only the circulator at the end of the case', 'Nobody, since anesthesia already knows', 'Only the anesthesia provider, at the next pause in the case'],
  ['Blood loss affects fluid and transfusion decisions; the whole team needs to know.', 'Waiting until the end is too late.', 'Anesthesia relies on the team for sponge and suction data.', 'The surgeon and circulator also need to know, and waiting delays decisions.'],
  'Communicate blood loss promptly to the team.', `${F}, intraoperative blood loss`);
q(O, 2, 'During a laparoscopy, the scrub sees blood pooling on the floor below the patient. What should be done?',
  ['Alert the team, since there may be unseen bleeding', 'Clean it up quietly', 'Assume it is irrigation', 'Wait for the end of the case'],
  ['Blood pooling may mean bleeding that isn’t visible on camera or from a port site; the team must know.', 'Quiet cleanup hides important information.', 'It may be blood, not irrigation.', 'Delay may endanger the patient.'],
  'Report unexpected blood anywhere around the patient.', `${F}, intraoperative monitoring`);

// ───────── I.B.18 Irrigate, suction and sponge the site (10)
const S = 'I.B.18';
q(S, 2, 'How should a sponge be used to clear blood from tissue?',
  ['Dab or blot it gently', 'Wipe it firmly across the tissue in one direction to clear the field', 'Rub it in circles', 'Press and twist it'],
  ['Blotting removes blood without damaging tissue or dislodging clots.', 'Wiping can damage tissue and pull off clots.', 'Rubbing damages tissue.', 'Twisting damages tissue.'],
  'Sponge by blotting, not wiping, to protect tissue and leave clots in place.', `${F}, sponges`);
q(S, 2, 'Why are lap sponges moistened with warm saline before packing bowel aside?',
  ['To protect the bowel surface from drying and injury', 'To stop the sponges sticking to the surgeon’s gloves', 'To count them more easily', 'To make them radiopaque'],
  ['Moist, warm laps keep the bowel from drying and protect it from damage.', 'Glove sticking isn’t the reason; protecting the bowel is.', 'Counting isn’t affected.', 'Radiopacity is built in.'],
  'Warm, moist lap sponges protect exposed organs such as bowel from drying and injury.', `${F}, sponges`);
q(S, 1, 'Where should the suction tip be aimed?',
  ['At the pooled fluid, not directly on tissue', 'Directly on the delicate tissue', 'At the drapes around the wound', 'Along the wound edges, sweeping back and forth'],
  ['Aiming at fluid clears the field without sucking in and damaging tissue.', 'Direct suction can injure tissue.', 'Drapes aren’t the target.', 'Sweeping across the wound edges catches tissue and can injure it.'],
  'Aim the suction tip at pooled fluid, not at tissue, to avoid injuring it.', `${F}, suction`);
q(S, 2, 'The suction tip clogs with clots during a case. What should the scrub do?',
  ['Suction saline through it or use the stylet', 'Throw it away and stop suctioning', 'Remove the tip and suction with the bare tubing', 'Ask the circulator to unblock it'],
  ['Clearing with saline or the stylet restores suction quickly.', 'Suction is still needed.', 'Bare tubing is more traumatic and doesn’t clear the clogged tip.', 'The scrub manages sterile equipment.'],
  'Keep suction patent with irrigation or the stylet.', `${F}, suction`);
q(S, 2, 'Which device is used to wash debris out of a joint during a total joint arthroplasty?',
  ['Pulsatile lavage', 'An Asepto bulb syringe only', 'A Frazier suction', 'A dry lap sponge'],
  ['Pulsatile lavage delivers pressurized irrigation to remove debris and bone fragments.', 'A bulb syringe gives limited pressure.', 'The Frazier is a fine suction tip.', 'Dry laps don’t wash debris away.'],
  'Pulsatile lavage cleans bone surfaces before cementing.', `${F}, orthopedic surgery`);
q(S, 1, 'Which device is commonly used to irrigate a wound by hand?',
  ['A bulb syringe (Asepto)', 'A Poole suction with sheath', 'A Yankauer', 'A Frazier'],
  ['A bulb (Asepto) syringe delivers controlled irrigation by hand.', 'The Poole is suction.', 'The Yankauer is suction.', 'The Frazier is suction.'],
  'Bulb syringes are used for hand irrigation.', `${F}, irrigation`);
q(S, 3, 'During a laparoscopy, the surgeon asks for irrigation. Why should the scrub check the irrigation source before use?',
  ['To make sure it is the correct, warmed fluid', 'To make sure the bag is full', 'To check the colour of the bag', 'To make sure it is cold'],
  ['The wrong fluid (e.g., sterile water instead of saline) or cold fluid can harm the patient.', 'Volume matters, but the type is the key check.', 'Colour isn’t a check.', 'Cold fluid causes hypothermia.'],
  'Verify irrigation type and temperature before use.', `${F}, irrigation`);
q(S, 2, 'When sponging a wound, which sponge size is used for small, superficial areas?',
  ['4×4 Raytec sponge', 'Lap sponge', 'Cottonoid patty on a string', 'Peanut'],
  ['A 4×4 Raytec is used for small areas; laps are for larger cavities.', 'Laps are for large areas.', 'Cottonoids are for neuro.', 'Peanuts are for dissection.'],
  'Use 4×4 sponges for small superficial areas and lap sponges for large cavities.', `${F}, sponges`);
q(S, 3, 'The surgeon is about to irrigate the abdomen before closure. What should the scrub do with the counted sponges in the wound?',
  ['Remind the surgeon so they are removed before irrigation and counted', 'Leave them, since irrigation cleans them', 'Cut them into smaller pieces', 'Add more sponges'],
  ['Sponges should be removed and accounted for; irrigation may hide them.', 'Sponges left in can be retained.', 'Sponges aren’t cut.', 'Adding more increases risk.'],
  'Account for sponges before final irrigation and closure.', `${AORN}, retained surgical items`);
q(S, 2, 'Why should a Raytec sponge never be used loose in a deep cavity?',
  ['It could be lost; it is used on a sponge stick or replaced by a lap', 'It absorbs too little blood to help', 'It is too large for deep work', 'It can’t be weighed accurately once it is wet'],
  ['Small sponges can be lost in deep cavities; they are mounted on sponge forceps or laps are used.', 'Absorption isn’t the reason.', 'Size isn’t the main reason; loss is.', 'Weighing isn’t the reason; the risk of losing it in the cavity is.'],
  'Mount small sponges on sponge sticks in deep cavities.', `${AORN}, retained surgical items`);

write('intraop-b6');
