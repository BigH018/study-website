// Run from repo root: node scripts/authoring/intraop-b18.mjs content-batches
// Intraop batch 18 (bank doubling): I.B.25 emergencies (25), I.B.26 preventive actions (12), I.B.27 drains to suction (8),
// I.B.28 dressings (12), I.B.29 casts and splints (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [259, 258, 259, 259] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────────── I.B.25 Emergencies (25)
let N = 'I.B.25';
q(N, 2, 'Right after succinylcholine is given, the patient’s jaw becomes rigid and the mouth can’t be opened. What may this be an early sign of?',
  ['Malignant hyperthermia', 'Local anesthetic toxicity', 'Latex anaphylaxis reaction', 'Venous air embolism'],
  ['Masseter muscle rigidity after succinylcholine can be an early sign of MH.', 'LAST causes neurologic and cardiac signs, not jaw rigidity after succinylcholine.', 'Anaphylaxis shows hives, wheeze and hypotension.', 'Air embolism shows a drop in end-tidal CO₂ and hypotension.'],
  'MH early signs: rising ETCO₂, tachycardia, masseter rigidity, muscle rigidity. Fever is late.', ref('malignant hyperthermia'));
q(N, 2, 'Which sign of malignant hyperthermia usually appears late?',
  ['A rising body temperature', 'A rising end-tidal CO₂ level', 'A fast, rising heart rate', 'Rigid jaw (masseter) muscles'],
  ['Temperature rise is often a late sign; early signs are rising ETCO₂ and tachycardia.', 'Rising ETCO₂ is an early sign.', 'Tachycardia is early.', 'Masseter rigidity can be early.'],
  'Don’t wait for fever to suspect MH; rising ETCO₂ is often the earliest sign.', ref('malignant hyperthermia'));
q(N, 3, 'What is the usual starting dose of dantrolene for a malignant hyperthermia crisis?',
  ['2.5 mg/kg IV, repeated as needed', '25 mg/kg IV, given only once', '0.25 mg/kg IV, given only once', '2.5 mg in total, given by mouth'],
  ['The initial dose is 2.5 mg/kg IV, repeated until the signs settle.', '25 mg/kg is ten times too much as a first dose.', '0.25 mg/kg is too little.', 'Dantrolene for MH is given IV, by weight.'],
  'MH: dantrolene 2.5 mg/kg IV, repeated as needed (MHAUS guidance).', ref('malignant hyperthermia'));
q(N, 2, 'MH is suspected during a case. What is done first?',
  ['Call for help, stop trigger agents and give 100% oxygen at high flow', 'Finish the operation first, then treat the patient later in the PACU', 'Give succinylcholine to relax the rigid muscles as quickly as possible', 'Raise the room temperature to stop the patient shivering'],
  ['Stopping triggers, hyperventilating with 100% O₂ and getting dantrolene are the first steps.', 'Treatment can’t wait until after surgery.', 'Succinylcholine is a trigger.', 'The patient is overheating; the room is cooled.'],
  'MH response: call for help and the MH cart, stop triggers, 100% O₂, dantrolene, cool, treat acidosis and hyperkalemia.', ref('malignant hyperthermia'));
q(N, 1, 'Which organization runs a 24-hour hotline for help during a malignant hyperthermia crisis?',
  ['MHAUS', 'OSHA', 'AAMI', 'The CDC'],
  ['The Malignant Hyperthermia Association of the United States provides a 24-hour hotline.', 'OSHA is workplace safety.', 'AAMI sets device and sterilization standards.', 'The CDC handles infection control and public health.'],
  'MHAUS: MH hotline and guidelines; post the number on the MH cart.', ref('malignant hyperthermia'));
q(N, 2, 'MH occurs and the surgeon decides to finish quickly. What should the scrub prepare?',
  ['Supplies for a fast closure, while helping to cool if asked', 'A new full instrument set for the rest of the planned case', 'The specimen containers for the frozen section results', 'Extra drapes to cover the patient for added warmth'],
  ['The procedure is ended or shortened; the scrub gets closure ready and assists with cooling.', 'A new set isn’t needed.', 'Specimens aren’t the priority.', 'The patient needs cooling, not warming.'],
  'During MH, the operation is stopped or finished as quickly as safely possible.', ref('malignant hyperthermia'));
q(N, 1, 'During CPR on an adult, what is the chest compression rate?',
  ['100–120 per minute', '60–80 per minute', '140–160 per minute', '30–40 per minute'],
  ['Current guidelines call for 100–120 compressions per minute.', 'This is too slow.', 'This is too fast for effective filling.', 'This is far too slow.'],
  'Adult CPR: 100–120/min, at least 2 in (5 cm) deep, full recoil, minimal pauses.', 'American Heart Association, BLS guidelines');
q(N, 2, 'How deep should chest compressions be for an adult?',
  ['At least 2 inches (5 cm), not over 2.4 inches (6 cm)', 'About 1 inch (2.5 cm), to avoid any rib fractures', 'About 4 inches (10 cm), for the strongest blood flow', 'As deep as possible, with no upper limit'],
  ['Adult compressions are 2–2.4 inches (5–6 cm) deep.', 'One inch is too shallow to circulate blood.', 'Four inches risks injury and isn’t recommended.', 'There is an upper limit of about 2.4 inches.'],
  'Push hard and fast: 5–6 cm, 100–120/min.', 'American Heart Association, BLS guidelines');
q(N, 3, 'During open-heart surgery, internal paddles are used to defibrillate. How does the energy compare with external defibrillation?',
  ['Much lower, because the paddles touch the heart directly', 'Much higher, because the chest is open to the room air', 'The same, because the heart always needs the same shock', 'Zero, because internal paddles don’t deliver a shock'],
  ['Applied directly to the heart, internal shocks need far less energy (e.g. 10–20 J).', 'Open chest doesn’t raise the energy needed.', 'Direct contact needs less energy.', 'Internal paddles do deliver a shock.'],
  'Internal defibrillation uses low energy; keep sterile internal paddles available in cardiac cases.', ref('cardiac surgery'));
q(N, 1, 'Before a defibrillator shock is delivered, what must everyone do?',
  ['Stand clear and not touch the patient or bed', 'Keep holding the retractors firmly in place', 'Keep the compressions going during the shock', 'Hold the patient’s arms down on the armboards'],
  ['Anyone touching the patient or table could be shocked.', 'Retractors conduct current to the holder.', 'Compressions pause for the shock.', 'Touching the patient during a shock is dangerous.'],
  'Call “clear” and confirm no one is touching the patient before each shock.', 'American Heart Association, ACLS guidelines');
q(N, 2, 'During a cardiac arrest, which drug is given every 3–5 minutes?',
  ['Epinephrine', 'Dantrolene', 'Protamine sulfate', 'Oxytocin'],
  ['Epinephrine is given every 3–5 minutes in cardiac arrest.', 'Dantrolene treats MH.', 'Protamine reverses heparin.', 'Oxytocin contracts the uterus.'],
  'Cardiac arrest: CPR, defibrillation for shockable rhythms, epinephrine every 3–5 min.', 'American Heart Association, ACLS guidelines');
q(N, 2, 'During the time-out, the fire risk is assessed. Which three factors make a case high risk?',
  ['Site above the xiphoid, open oxygen source, and an ignition source', 'Patient over 65, a long case, and general anesthesia being used', 'A laparoscopic case, CO₂ insufflation, and a camera', 'A prone patient, a thigh tourniquet, and bone cement being used'],
  ['Surgery above the xiphoid with open oxygen and an ignition source (ESU, laser) is the classic high-risk combination.', 'Age and duration aren’t the fire risk factors.', 'CO₂ doesn’t support combustion.', 'These aren’t fire triangle elements.'],
  'Fire risk assessment: surgical site above xiphoid + open O₂ source + ignition source = high risk.', AORN('fire safety'));
q(N, 3, 'For a face procedure under sedation with oxygen by nasal cannula, the surgeon will use the ESU. What reduces fire risk?',
  ['The lowest O₂ needed, or stopping O₂ about a minute before ESU use', 'Increasing the O₂ flow so that the patient stays well oxygenated', 'Placing dry towels around the face to absorb the extra oxygen', 'Using an alcohol prep right before the ESU is used'],
  ['Lowering or briefly stopping open oxygen lets it disperse before an ignition source is used.', 'More oxygen raises the fire risk.', 'Dry towels are fuel.', 'Wet alcohol is fuel and must dry fully.'],
  'Open O₂ near the face: lowest FiO₂, tent drapes to vent, stop O₂ before ESU when possible.', AORN('fire safety'));
q(N, 2, 'Which type of portable fire extinguisher is generally recommended for a fire on the patient or drapes in the OR?',
  ['Carbon dioxide (CO₂)', 'Dry chemical powder', 'Aqueous foam', 'Wet chemical agent'],
  ['CO₂ extinguishers put out fire without leaving residue in the wound.', 'Dry powder contaminates the wound and airway.', 'Foam isn’t the OR choice.', 'Wet chemical is for kitchen fires.'],
  'OR fires on the patient: water/saline or CO₂ extinguisher; avoid dry powder in wounds.', AORN('fire safety'));
q(N, 2, 'For surgery near the head, why may the patient’s hair near the site be coated with a water-soluble gel?',
  ['To make the hair less flammable', 'To hold the drapes firmly in place', 'To improve the antiseptic skin prep', 'To keep the hair completely dry'],
  ['Hair is fuel; wetting it with gel reduces the chance it will ignite.', 'Gel isn’t for drapes.', 'It doesn’t improve prep.', 'The aim is to dampen it.'],
  'Reduce fuels: dampen hair near the site, let prep dry, tent drapes to avoid O₂ pooling.', AORN('fire safety'));
q(N, 3, 'During perianal surgery with the ESU, why may a moist sponge be placed in the rectum?',
  ['Bowel gases such as methane can ignite', 'It warms the rectum during the case', 'It stops stool from contaminating the field', 'It keeps the ESU pad from slipping off'],
  ['Intestinal gases (methane, hydrogen) are flammable; a moist sponge reduces escape of gas near the ignition source.', 'Warming isn’t the reason.', 'Contamination isn’t the main reason here.', 'The pad is elsewhere.'],
  'Bowel gas is a fuel: moist packing in the rectum during perianal ESU or laser use.', AORN('fire safety'));
q(N, 2, 'When an OR must be evacuated, which direction is usually first?',
  ['Horizontal, through fire doors to a safe area on the same floor', 'Vertical, down the stairs to the street outside at once', 'Up to the roof, where the smoke can’t reach anyone', 'Into the substerile room, closing the door behind them'],
  ['Horizontal evacuation to the next smoke compartment is quickest and safest with patients on tables.', 'Vertical evacuation is used if horizontal isn’t enough.', 'Smoke rises, so the roof isn’t a refuge.', 'The substerile room is within the same fire area.'],
  'Evacuation: horizontal first, then vertical if needed.', ref('fire safety'));
q(N, 3, 'Signs of local anesthetic systemic toxicity progress to seizures and cardiac instability. Which treatment may be given?',
  ['20% lipid emulsion IV', 'Dantrolene IV push', 'Protamine sulfate IV', 'Topical thrombin spray'],
  ['Lipid emulsion therapy binds the local anesthetic and is the specific treatment for LAST.', 'Dantrolene treats MH.', 'Protamine reverses heparin.', 'Thrombin is a topical hemostat, never IV.'],
  'LAST: stop the local, call for help, airway, seizure control, 20% lipid emulsion.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, local anesthetics');
q(N, 2, 'The OR loses main power. Which outlets keep working from the emergency generator?',
  ['The red (emergency) outlets', 'Every outlet in the room', 'The outlets on the ceiling boom', 'None until main power returns'],
  ['Red outlets are on emergency power, so critical equipment should be plugged into them.', 'Not every outlet is on the generator.', 'Location doesn’t decide it; the circuit does.', 'Emergency power comes on within seconds.'],
  'Power failure: battery backups, emergency (red) outlets, flashlights, keep the field safe.', ref('surgical environment'));
q(N, 2, 'When a patient has a cardiac arrest in the OR, who usually directs the resuscitation?',
  ['The anesthesia provider', 'The scrub technologist', 'The circulating nurse', 'The surgical resident'],
  ['Anesthesia typically leads the code in the OR, managing the airway and drugs.', 'The scrub protects the field and helps as directed.', 'The circulator gets help, the crash cart and records.', 'A resident doesn’t routinely lead it.'],
  'OR code roles: anesthesia leads, circulator calls and records, scrub protects the field and assists.', ref('emergency situations'));
q(N, 3, 'Under general anesthesia, which signs might suggest a reaction to a blood transfusion?',
  ['Hypotension, dark or red urine and new diffuse oozing', 'High blood pressure, a slow heart and pale urine', 'Rigid jaw, rising ETCO₂ and a sharp temperature rise', 'Falling ETCO₂, a mill-wheel murmur and hypotension'],
  ['Under anesthesia, a hemolytic reaction may show only as low BP, hemoglobinuria and bleeding.', 'These aren’t transfusion reaction signs.', 'These suggest MH.', 'These suggest air embolism.'],
  'Suspected transfusion reaction: stop the transfusion, tell anesthesia, keep the bag and tubing.', ref('emergency situations'));
q(N, 2, 'After a fire on the drapes is put out, what should be done with the burned items?',
  ['Keep them for the investigation', 'Throw them away straight away', 'Send them to the laundry as usual', 'Give them to the patient’s family'],
  ['Items and equipment involved are kept so the cause can be investigated and reported.', 'Discarding loses evidence.', 'They aren’t laundered.', 'They aren’t given to the patient.'],
  'After an OR fire: care for the patient, keep the materials, report the event.', AORN('fire safety'));
q(N, 1, 'Which device is the most common ignition source in OR fires?',
  ['The electrosurgical unit', 'The suction regulator', 'The blood pressure cuff', 'The pulse oximeter probe'],
  ['ESU active electrodes cause most surgical fires.', 'Suction isn’t an ignition source.', 'BP cuffs don’t ignite.', 'Oximeters rarely cause fires.'],
  'Ignition sources: ESU, lasers, light cables, drills, defibrillators.', AORN('fire safety'));
q(N, 2, 'Besides oxygen, which anesthetic gas also supports combustion?',
  ['Nitrous oxide', 'Carbon dioxide', 'Nitrogen', 'Argon'],
  ['Nitrous oxide breaks down and releases oxygen, so it is an oxidizer.', 'CO₂ doesn’t support combustion.', 'Nitrogen is inert.', 'Argon is inert.'],
  'Oxidizers in the OR: oxygen and nitrous oxide.', AORN('fire safety'));
q(N, 1, 'What is the first-line drug for anaphylaxis during surgery?',
  ['Epinephrine', 'Diphenhydramine', 'Dantrolene', 'Lidocaine'],
  ['Epinephrine reverses the life-threatening effects of anaphylaxis.', 'Antihistamines help but aren’t first-line.', 'Dantrolene treats MH.', 'Lidocaine isn’t a treatment for anaphylaxis.'],
  'Anaphylaxis: remove the trigger, epinephrine, airway, fluids; then antihistamines and steroids.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, emergency drugs');

// ───────────── I.B.26 Preventive actions (12)
N = 'I.B.26';
q(N, 1, 'Under general anesthesia, why are the patient’s eyes taped closed?',
  ['To prevent corneal abrasion and drying', 'To keep the light out of the eyes', 'To stop the patient from waking early', 'To keep the eyelashes off the drape'],
  ['Anesthetized patients may not close their eyes fully, so the cornea can dry or be scratched.', 'Light isn’t the main reason.', 'Taping doesn’t affect anesthesia depth.', 'Eyelashes aren’t the concern.'],
  'Protect the eyes under anesthesia: tape closed, avoid pressure.', AORN('positioning the patient'));
q(N, 2, 'Why must the patient’s skin not touch metal parts of the OR table when monopolar ESU is used?',
  ['Current can exit through the contact point and cause a burn', 'Metal makes the dispersive pad stick less to the skin', 'Metal contact makes the patient far too cold during surgery', 'Metal contact stops the ESU generator from turning on at all'],
  ['Contact with grounded metal can give current an alternate path, burning the skin at that point.', 'It doesn’t affect pad adhesion.', 'Cold isn’t the main issue.', 'It doesn’t stop the generator.'],
  'Prevent alternate-site burns: no skin contact with metal; remove jewelry.', ref('electrosurgery'));
q(N, 2, 'How are the legs placed into lithotomy stirrups?',
  ['Both legs raised and lowered slowly at the same time', 'One leg at a time, quickly, by just one person', 'Both legs raised quickly to save time in the room', 'Either leg first, as long as they both end up level'],
  ['Moving both legs together slowly prevents hip strain, dislocation and back injury.', 'One at a time strains the hips and back.', 'Speed causes hemodynamic and joint problems.', 'Order and speed both matter.'],
  'Lithotomy: two people, legs up and down together, slowly.', AORN('positioning the patient'));
q(N, 2, 'In the prone position, why is it critical that the eyes are free of pressure?',
  ['Pressure on the eyes can cause blindness', 'Pressure on the eyes makes them water', 'Pressure on the eyes lowers the blood pressure', 'Pressure on the eyes speeds up healing'],
  ['Pressure on the globe can cause retinal ischemia and permanent vision loss.', 'Tearing isn’t the danger.', 'BP isn’t the main concern.', 'It doesn’t help healing.'],
  'Prone: use a head support that keeps pressure off the eyes; check them during the case.', AORN('positioning the patient'));
q(N, 3, 'During steep Trendelenburg for robotic surgery, why are shoulder braces avoided where possible?',
  ['They can compress the brachial plexus', 'They make the drapes slide off the patient', 'They interfere with the robot docking', 'They prevent the arms being tucked'],
  ['Shoulder braces can press on and stretch the brachial plexus; non-slip pads are often used instead.', 'Drape sliding isn’t the reason.', 'Docking isn’t the main reason.', 'Arms can still be tucked.'],
  'Steep Trendelenburg: prevent sliding with non-slip padding rather than shoulder braces.', AORN('positioning the patient'));
q(N, 2, 'How is the arm placed on an armboard to protect the ulnar nerve?',
  ['Palm up, with the elbow padded', 'Palm down, with the elbow on metal', 'Over 90 degrees, with the palm down', 'Hanging off the edge of the board'],
  ['Supinating the forearm and padding the elbow keep pressure off the ulnar nerve.', 'Palm down presses the ulnar groove; metal contact is unsafe.', 'Over 90° stretches the brachial plexus.', 'Hanging arms risk nerve and joint injury.'],
  'Armboards: less than 90°, palm up, elbow padded.', AORN('positioning the patient'));
q(N, 1, 'Before the patient is moved from the stretcher to the OR table, what must be done?',
  ['Lock both the stretcher and the table', 'Raise the table higher than the stretcher', 'Remove the safety strap from the table', 'Ask the patient to move over alone'],
  ['Locked wheels stop the surfaces separating during transfer.', 'Surfaces should be level.', 'The strap is applied after transfer.', 'Enough staff assist; the patient isn’t left to move alone.'],
  'Safe transfer: lock both, level surfaces, enough staff.', AORN('patient safety'));
q(N, 3, 'The line isolation monitor (LIM) alarms after a piece of equipment is plugged in. What does this suggest?',
  ['That device may be faulty and leaking current', 'The room’s main power supply is about to fail', 'The ESU power setting is set too high', 'The patient has just been connected to the pad'],
  ['A LIM alarm after a device is plugged in suggests a fault in that device; unplug it and have it checked.', 'It doesn’t predict power failure.', 'It isn’t an ESU setting alarm.', 'Pad connection doesn’t trigger the LIM.'],
  'LIM alarm: unplug the last device connected and take it out of service for checking.', ref('electrical safety'));
q(N, 1, 'Before using electrical equipment, what should be checked on it?',
  ['A current biomedical safety inspection sticker', 'The brand name and model number shown on the front', 'The date the equipment was first bought', 'The color of the power cord and its plug'],
  ['A current inspection label shows the device has been safety-tested.', 'Brand doesn’t show safety.', 'Purchase date doesn’t show safety.', 'Cord color isn’t a safety check.'],
  'Use only inspected equipment; remove damaged or uninspected items.', ref('electrical safety'));
q(N, 2, 'During fluoroscopy, what is the simplest way for staff to reduce their radiation dose?',
  ['Increase their distance from the beam', 'Stand closer to watch the images', 'Wear a mask under the lead apron', 'Look away from the C-arm while it fires'],
  ['Dose falls sharply with distance (inverse square law), along with time and shielding.', 'Closer means more dose.', 'A mask doesn’t shield radiation.', 'Looking away doesn’t reduce dose.'],
  'Radiation safety: time, distance, shielding.', ref('diagnostic imaging in surgery'));
q(N, 2, 'Why shouldn’t warmed bags of IV fluid be placed against the patient’s skin to warm them?',
  ['They can cause burns', 'They cool too quickly', 'They might burst open', 'They make noise'],
  ['Warmed fluid bags against the skin can cause burns, especially in anesthetized patients.', 'Cooling speed isn’t the danger.', 'Bursting isn’t the main concern.', 'Noise isn’t a concern.'],
  'Use approved warming devices; never improvise with warmed fluid bags.', AORN('patient safety'));
q(N, 2, 'Why is unnecessary conversation limited during counts and the time-out?',
  ['Distractions cause errors at critical moments', 'The patient may hear it and become upset', 'Talking uses up the oxygen in the room air', 'Conversation spreads infection by direct touch'],
  ['A “quiet” or sterile-cockpit approach reduces mistakes during critical tasks.', 'The patient is usually asleep; errors are the concern.', 'Talking doesn’t use up oxygen.', 'Conversation isn’t spread by touch.'],
  'Limit noise and distraction during counts, time-outs and critical steps.', AORN('patient safety'));

// ───────────── I.B.27 Connect and activate drains (8)
N = 'I.B.27';
q(N, 2, 'When should a Hemovac or JP drain be emptied?',
  ['When it is about half full, as suction weakens', 'Only when it is completely full to the top', 'Only once, at the end of each day on the unit', 'Never; the drain is removed when it is full'],
  ['As the reservoir fills, suction decreases, so it is emptied and recompressed at about half full or as ordered.', 'A full drain has no suction.', 'Emptying depends on volume, not time alone.', 'Drains are emptied and recorded.'],
  'Empty closed-suction drains when about half full, record output, recompress.', ref('drains'));
q(N, 3, 'A negative-pressure wound therapy unit is set up. What is a typical continuous pressure setting?',
  ['About −125 mmHg, as ordered', 'About −20 mmHg, as ordered', 'About −500 mmHg, as ordered', 'About +125 mmHg, as ordered'],
  ['Wound vac pressure is commonly around −125 mmHg.', '−20 is a chest tube suction level (in cm H₂O).', '−500 mmHg is far too high.', 'Positive pressure isn’t used.'],
  'NPWT: commonly −125 mmHg continuous, sealed dressing, check for leaks.', ref('wound management'));
q(N, 2, 'The surgeon orders a chest tube “to water seal.” What does this mean?',
  ['It drains by gravity with no wall suction', 'It is clamped off until the next morning', 'It is connected to high continuous wall suction', 'It is removed from the drainage unit entirely'],
  ['Water seal means the unit is connected but suction is off; drainage is by gravity and breathing.', 'It isn’t clamped.', 'No wall suction is applied.', 'It stays connected.'],
  'Chest drain orders: suction (e.g. −20 cm H₂O) or water seal (no suction).', ref('thoracic surgery'));
q(N, 2, 'Why might drain tubing be “stripped” or “milked”?',
  ['To clear clots so the drain keeps flowing, as ordered', 'To remove the drain without any pain to the patient', 'To check the drain for holes along all of the tubing', 'To make the drain longer so it reaches the bed'],
  ['Stripping moves clots along so the tubing doesn’t block; it is done only as ordered.', 'It isn’t a removal technique.', 'It isn’t a leak test.', 'It doesn’t lengthen tubing.'],
  'Keep drains patent; strip only as ordered and per policy.', ref('drains'));
q(N, 1, 'Before a drain is connected to wall suction, what is checked?',
  ['That the regulator is set to the ordered level', 'That the canister is already completely full', 'That the patient has already been extubated', 'That the drain has been removed from the wound'],
  ['Suction is set to the level the surgeon ordered before connecting.', 'A full canister won’t work.', 'Extubation isn’t related.', 'The drain must be in place.'],
  'Set wall suction to the ordered level before connecting drains.', ref('drains'));
q(N, 2, 'A patient has two drains from different sites. What should be done?',
  ['Label each drain by site so outputs are recorded separately', 'Join them with a Y-connector into one single bulb reservoir', 'Leave them unlabeled, since the nursing staff can trace them', 'Record only the larger of the two drain outputs on the chart'],
  ['Labeling lets each site’s output be tracked separately.', 'Combining hides which site is draining.', 'Unlabeled drains cause errors.', 'Both outputs matter.'],
  'Label multiple drains by site and record each separately.', ref('drains'));
q(N, 1, 'Where should a drain bulb be secured after the case?',
  ['Below the wound, pinned so it doesn’t pull', 'Above the wound, hanging from the IV pole', 'Loose in the bed right beside the patient', 'Taped over the dressing at the incision'],
  ['Securing it below the wound helps drainage and prevents traction on the drain.', 'Above the wound hinders drainage.', 'A loose bulb can pull the drain out.', 'Taping on the dressing hides the incision and can pull.'],
  'Secure drains to prevent dislodgement and keep reservoirs below the wound.', ref('drains'));
q(N, 3, 'Why must an external ventricular drain never be connected to wall suction?',
  ['Suction would drain CSF too fast and can collapse the ventricles', 'Suction would make the drain fill up with air bubbles quickly', 'Suction would push the CSF back into the patient’s brain tissue', 'Suction would make the drain collection bag burst open'],
  ['CSF drainage is controlled by height only; suction can over-drain and cause brain injury or bleeding.', 'Air isn’t the main danger.', 'Suction pulls, it doesn’t push.', 'Bursting isn’t the concern.'],
  'EVDs drain by gravity at a set height, never to suction.', ref('neurosurgery'));

// ───────────── I.B.28 Dressings (12)
N = 'I.B.28';
q(N, 1, 'What are the three layers of a standard surgical dressing?',
  ['Contact, absorbent and securing layers', 'Skin, fat and deep fascia layers', 'Sterile, clean and dirty outer layers', 'Inner, middle and outer drape layers'],
  ['A dressing has a contact (primary) layer, an absorbent (intermediate) layer and an outer securing layer.', 'These are tissue layers.', 'These aren’t dressing layers.', 'Drapes aren’t part of the dressing.'],
  'Dressing layers: contact (non-adherent), absorbent, securing (tape, binder, wrap).', ref('wound dressings'));
q(N, 2, 'Why might a pressure dressing be applied after surgery?',
  ['To reduce dead space and prevent a hematoma', 'To keep the wound dry by letting air in', 'To let the patient move the area freely afterward', 'To make the incision easy to inspect often'],
  ['Even pressure limits bleeding and fluid build-up in the wound.', 'Pressure dressings don’t aerate the wound.', 'They often restrict movement.', 'They make inspection harder.'],
  'Pressure dressings: hematoma and seroma prevention, e.g. after breast or neck surgery.', ref('wound dressings'));
q(N, 1, 'After eye surgery, what is commonly placed over the eye?',
  ['An eye pad and a protective shield', 'An ABD pad and an elastic wrap', 'A pressure bolster with sutures', 'A transparent film with no padding'],
  ['An eye pad with a rigid shield protects the eye from pressure and rubbing.', 'An ABD pad is too large and heavy.', 'A bolster is for skin grafts.', 'Film alone doesn’t protect the eye.'],
  'Eye dressings: eye pad + shield, taped from forehead to cheek.', ref('ophthalmic surgery'));
q(N, 1, 'After nasal surgery, what is taped under the nose to catch drainage?',
  ['A drip pad (mustache dressing)', 'A Montgomery strap dressing', 'A transparent film dressing', 'An elastic compression bandage wrap'],
  ['A folded gauze drip pad under the nostrils catches blood and mucus.', 'Montgomery straps are for abdominal wounds.', 'Film isn’t absorbent.', 'Elastic wraps go around limbs.'],
  'Nasal surgery: drip pad, changed as needed.', ref('otorhinolaryngologic surgery'));
q(N, 2, 'Which item holds perineal pads in place after perineal surgery?',
  ['Mesh underpants or a T-binder', 'An elastic abdominal binder', 'A sling and swathe for the arm', 'A tubular elastic head net'],
  ['Mesh pants or a T-binder keep perineal dressings in place.', 'An abdominal binder supports the abdomen.', 'A sling and swathe support the arm.', 'A head net holds a head dressing.'],
  'Choose the securing layer for the body area.', ref('wound dressings'));
q(N, 3, 'Before negative-pressure wound therapy foam is applied, what is done?',
  ['The foam is cut to fit inside the wound, not over intact skin', 'The foam is soaked in saline first so it fills every space', 'The foam is placed over the whole area, including skin', 'The foam is folded over several times to fit under the dressing'],
  ['Foam goes only in the wound; skin around it is protected so it isn’t macerated.', 'Foam isn’t soaked before applying.', 'Foam on intact skin can damage it.', 'Folding isn’t the method; it is cut to shape.'],
  'NPWT: cut foam to the wound, protect the edges, seal with drape, connect and check the seal.', ref('wound management'));
q(N, 2, 'Which dressing forms a gel when it absorbs wound fluid?',
  ['Hydrocolloid', 'Dry gauze sponge', 'Xeroform gauze', 'Paper tape'],
  ['Hydrocolloids absorb exudate and form a moist gel over the wound.', 'Dry gauze doesn’t form a gel.', 'Xeroform is petrolatum gauze.', 'Tape is a securing layer.'],
  'Hydrocolloid: moist healing, gel formation, low to moderate exudate.', ref('wound dressings'));
q(N, 2, 'Why might a silver-impregnated dressing be chosen?',
  ['For its antimicrobial effect on the wound', 'For its ability to show up clearly on an x-ray', 'For its strength in holding the edges', 'For its cooling effect on a fresh burn'],
  ['Silver dressings release silver ions that reduce bacteria in the wound.', 'X-ray visibility isn’t the purpose.', 'They don’t hold wound edges.', 'Cooling isn’t their main purpose.'],
  'Silver-impregnated dressings release silver ions that are antimicrobial.', ref('wound dressings'));
q(N, 2, 'Which tape is gentlest on fragile skin, such as an older adult’s?',
  ['Paper tape', 'Cloth tape', 'Waterproof plastic tape', 'Elastic adhesive tape'],
  ['Paper tape is less adhesive and less likely to tear fragile skin.', 'Cloth tape is strong and harder to remove.', 'Plastic tape is strongly adhesive.', 'Elastic adhesive tape can tear thin skin.'],
  'Choose tape for the skin: paper for fragile skin, avoid tension.', ref('wound dressings'));
q(N, 2, 'How should tape be applied over a dressing?',
  ['Laid on without stretching it', 'Pulled tight to hold firmly', 'Wrapped fully around the body', 'Placed along the incision line'],
  ['Stretched tape pulls on the skin and causes blisters.', 'Pulling it tight causes skin tears and blisters.', 'Circumferential tape can constrict.', 'Tape isn’t placed along the incision.'],
  'Apply tape without tension, across the dressing.', ref('wound dressings'));
q(N, 1, 'After breast surgery, what is often placed to support the chest and dressings?',
  ['A surgical bra or compression garment', 'A rigid back brace with straps', 'A cervical collar and a chest strap', 'A pressure cuff inflated to 200 mmHg around it'],
  ['A surgical bra supports the breasts, holds dressings and gives gentle compression.', 'Back braces aren’t used.', 'Collars are for the neck.', 'Pressure cuffs aren’t dressings.'],
  'Breast surgery: surgical bra or binder over the dressings.', ref('breast surgery'));
q(N, 1, 'After a laparotomy, what wide elastic band may be wrapped around the abdomen?',
  ['An abdominal binder', 'A sling and swathe', 'A perineal T-binder', 'A Montgomery strap'],
  ['An abdominal binder supports the incision and holds dressings.', 'A sling and swathe immobilize the arm.', 'A T-binder holds perineal dressings.', 'Montgomery straps tie over a dressing for frequent changes.'],
  'Abdominal binder: support and comfort after abdominal surgery.', ref('wound dressings'));

// ───────────── I.B.29 Casts and splints (8)
N = 'I.B.29';
q(N, 2, 'How is cast padding applied?',
  ['Rolled on smoothly, overlapping each turn by about half', 'Rolled on tightly, with no overlap between the turns', 'Laid on in single strips along the whole length of the limb', 'Applied only over the bony points and nowhere else'],
  ['Even, smooth padding overlapped by about 50% protects the skin evenly.', 'Tight padding constricts and gaps leave unprotected skin.', 'Strips leave gaps.', 'The whole area under the cast is padded, with extra over bony points.'],
  'Cast padding: smooth, even, ~50% overlap, extra over bony prominences.', ref('orthopedic surgery'));
q(N, 2, 'Why isn’t a freshly applied plaster cast covered with blankets?',
  ['It gives off heat as it sets and needs air to dry', 'It gets too cold and cracks if it is covered up', 'It needs light to harden properly all the way through', 'It must be seen by the surgeon for the whole day'],
  ['Setting plaster releases heat; covering it can trap heat and slow drying.', 'Cold isn’t the issue.', 'Light doesn’t harden plaster.', 'Visibility isn’t the reason.'],
  'Fresh plaster: exothermic, leave uncovered, handle with palms, elevate on pillows.', ref('orthopedic surgery'));
q(N, 1, 'After a cast is applied, how is swelling reduced?',
  ['Elevating the limb', 'Lowering the limb', 'Warming the cast', 'Wrapping it tightly'],
  ['Raising the limb above heart level reduces swelling.', 'Lowering increases swelling.', 'Heat doesn’t reduce swelling.', 'Tight wrapping can cause constriction.'],
  'Elevate casted limbs and check circulation, sensation and movement.', ref('orthopedic surgery'));
q(N, 3, 'A cast is too tight because the limb has swollen. What may the surgeon do?',
  ['Bivalve (split) the cast and padding', 'Add another layer of plaster over it', 'Wrap an elastic bandage over the cast', 'Wait until the next clinic visit to check'],
  ['Splitting the cast and padding on both sides relieves pressure and prevents compartment syndrome.', 'More plaster adds pressure.', 'Elastic wrap adds pressure.', 'Waiting risks serious injury.'],
  'Tight cast: bivalve to relieve pressure; watch for compartment syndrome.', ref('orthopedic surgery'));
q(N, 2, 'Why is the stockinette folded back over the edge of the cast?',
  ['To make a smooth edge that won’t rub the skin', 'To make the cast lighter for the patient to carry', 'To make the cast set faster at its edges', 'To mark the side of the body that was cast'],
  ['Folding the stockinette back gives a padded, smooth edge.', 'It doesn’t reduce weight.', 'It doesn’t speed setting.', 'It isn’t a side marker.'],
  'Finish cast edges smoothly to prevent skin irritation.', ref('orthopedic surgery'));
q(N, 3, 'Which splint wraps from the hand, around the elbow and back, to control forearm rotation after a wrist fracture?',
  ['Sugar-tong splint', 'Thumb spica splint', 'Volar finger splint', 'Posterior ankle splint'],
  ['A sugar-tong splint runs along both sides of the forearm around the elbow, limiting rotation.', 'A thumb spica immobilizes the thumb.', 'A finger splint is for fingers.', 'A posterior ankle splint is for the lower leg.'],
  'Sugar-tong: forearm/wrist fractures, limits pronation and supination.', ref('orthopedic surgery'));
q(N, 1, 'After shoulder surgery, which device may support and immobilize the arm against the body?',
  ['Sling and swathe', 'Knee immobilizer', 'Cervical collar', 'Abduction pillow'],
  ['A sling supports the arm and the swathe holds it against the body.', 'A knee immobilizer is for the knee.', 'A collar is for the neck.', 'An abduction pillow is used between the legs after hip surgery.'],
  'Shoulder: sling (and swathe or shoulder immobilizer).', ref('orthopedic surgery'));
q(N, 2, 'How does an oscillating cast saw cut the cast without cutting the skin?',
  ['The blade vibrates back and forth rather than spinning', 'The blade spins far too slowly to cut through skin', 'The blade is made of plastic that only cuts plaster', 'The blade is cooled with water as it cuts through the cast'],
  ['The oscillating blade cuts rigid material, while soft skin moves with it; care is still needed to avoid burns and cuts.', 'It doesn’t spin.', 'The blade is metal.', 'It isn’t water-cooled.'],
  'Cast saws oscillate; they can still burn or cut if misused.', ref('orthopedic surgery'));

write('intraop-b18');
