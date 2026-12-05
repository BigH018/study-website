// Run from repo root: node scripts/authoring/intraop-b5.mjs content-batches
// Intraop batch 5: I.B.10 specialty equipment (30), I.B.11 retractors (12), I.B.12 second scrub (8), I.B.13 passing (15).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [60, 60, 61, 60] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const MIS = `${F}, minimally invasive surgery – endoscopic equipment`;

// ───────── I.B.10 Specialty equipment: microscopes, ultrasonic, endoscopic, power, robotic (30)
const E = 'I.B.10';
q(E, 2, 'Before inserting the laparoscope, the scrub is asked to "white balance" the camera. How is this done?',
  ['Aim the scope at a white sponge and press the white-balance button', 'Point the scope at the overhead light and adjust the focus ring', 'Turn the light source to its highest setting and wait a minute', 'Hold the scope against the patient’s skin while pressing the button'],
  ['White balance tells the camera what true white looks like, so colours are accurate. It is done with the light on, aimed at a white object.', 'Focusing on the room light doesn’t set the colour balance.', 'Brightness isn’t the same as colour balance.', 'Skin isn’t white and would give wrong colours.'],
  'White balance is done before insertion, and again if the camera or light changes.', MIS);
q(E, 2, 'The laparoscope keeps fogging inside the abdomen. What helps prevent this?',
  ['Warming the scope tip or using anti-fog solution', 'Cooling the scope in iced saline before insertion', 'Turning up the CO₂ flow to the maximum setting', 'Wiping the lens with a dry, unsterile gauze square'],
  ['Fogging happens when a cold lens meets warm, moist air. Warming the scope or applying anti-fog solution prevents it.', 'A cold scope fogs more.', 'High flow doesn’t stop fogging and may cool the scope.', 'Unsterile gauze contaminates the scope.'],
  'Warm the scope (warm saline or a scope warmer) or use anti-fog to prevent fogging.', MIS);
q(E, 2, 'Why must an active fiber-optic light cable never be laid on the drapes?',
  ['The cable tip gets hot enough to burn drapes or start a fire', 'Light from the cable can damage the camera if it shines on it', 'The cable cools down and loses brightness when it rests', 'It counts as a break in sterile technique to lay it down'],
  ['Light cables can reach temperatures that ignite drapes or burn the patient. The light source is put on standby when the scope is out of the patient.', 'Camera damage isn’t the reason.', 'Heat, not cooling, is the problem.', 'The cable is sterile; the risk is fire.'],
  'Put the light source on standby whenever the scope is not in the patient.', `${AORN}, fire safety`);
q(E, 1, 'Which gas is used to insufflate the abdomen during laparoscopy?',
  ['Carbon dioxide (CO₂)', 'Oxygen (O₂)', 'Nitrous oxide only', 'Compressed medical air'],
  ['CO₂ is non-flammable, cheap and absorbed quickly, so it is the standard insufflation gas.', 'Oxygen supports combustion and is dangerous in the abdomen.', 'Nitrous oxide supports combustion and isn’t standard.', 'Air is absorbed slowly and risks gas embolism.'],
  'CO₂ is used because it is non-flammable and rapidly absorbed.', MIS);
q(E, 2, 'For an adult laparoscopic cholecystectomy, what intra-abdominal pressure is usually set on the insufflator?',
  ['About 12–15 mmHg', 'About 40–50 mmHg', 'About 2–4 mmHg', 'About 80–100 mmHg'],
  ['Most adult cases use about 12–15 mmHg, which gives room to work without compromising breathing or circulation.', 'Pressures that high would compress major veins and impair breathing.', 'Too low to give working space.', 'Dangerously high.'],
  'Keep insufflation pressure in the usual range (about 12–15 mmHg for adults) and report alarms.', MIS);
q(E, 3, 'Midway through a laparoscopy, the insufflator shows high pressure with very low flow. What is a likely cause the scrub can check?',
  ['A closed stopcock or kinked insufflation tubing', 'The CO₂ tank is empty and needs to be changed now', 'The camera has lost its white balance setting', 'The light source bulb has burned out'],
  ['High pressure with little flow means gas can’t get in, often from a kinked tube or closed port stopcock (or the patient is light and straining).', 'An empty tank causes low flow with low pressure, not high pressure.', 'White balance affects colour, not pressure.', 'The light source doesn’t affect gas flow.'],
  'Troubleshoot insufflation: check tubing, stopcocks and patient relaxation first.', MIS);
q(E, 1, 'A 30° laparoscope is requested. What does the 30° refer to?',
  ['The angle of view at the scope’s tip', 'How far the scope can bend inside the body', 'The scope’s working temperature', 'The size of the trocar it fits'],
  ['The angle shows the direction of view relative to the shaft; angled scopes let the surgeon look around structures.', 'Rigid scopes don’t bend.', 'The number isn’t a temperature.', 'Diameter (e.g., 5 or 10 mm) determines trocar size.'],
  'Scope angles (0°, 30°, 45°, 70°) are viewing directions.', MIS);
q(E, 2, 'How should a rigid endoscope be handled between uses?',
  ['Supported along its length and never dropped or bent', 'Held only by the light post so the lens is protected', 'Stacked under other instruments for protection', 'Placed in the basin with heavy instruments'],
  ['Rigid scopes have fragile lenses and rods. They are carried with the length supported and kept away from heavy instruments.', 'Holding by the light post can bend the post or stress the scope.', 'Weight on top can crack the lens system.', 'Heavy instruments can damage it.'],
  'Protect rigid scopes from bending, dropping and weight.', MIS);
q(E, 2, 'Why is the operating microscope draped before it is brought over the sterile field?',
  ['The microscope is unsterile, so a sterile drape lets the team touch it', 'The drape protects the lens from bright overhead light', 'The drape keeps the microscope warm during the case', 'Draping is optional and done only for long cases'],
  ['A sterile microscope drape covers the body and arms so sterile team members can position and adjust it.', 'Light isn’t the reason; sterility is.', 'Warmth isn’t the reason.', 'Draping is required whenever it is used over a sterile field.'],
  'Drape the microscope with a sterile cover before it enters the sterile field.', `${F}, microsurgery`);
q(E, 2, 'Before surgery, how should the microscope eyepieces be adjusted for the surgeon?',
  ['Set to the surgeon’s eye spacing and diopter settings', 'Set to the maximum magnification possible before draping', 'Left as they were set by the last user', 'Removed so that only the camera is used'],
  ['The interpupillary distance and diopters are set for each surgeon so the image is clear and comfortable.', 'Magnification is chosen during the case.', 'The last user’s settings may not fit this surgeon.', 'Eyepieces are needed for direct viewing.'],
  'Set the microscope for the surgeon before the case: eyepieces, diopters, balance.', `${F}, microsurgery`);
q(E, 1, 'What should be used to clean the lenses of an operating microscope?',
  ['Lens paper with the recommended lens cleaner', 'A dry gauze sponge from the sterile field, wiped gently', 'Alcohol on a towel', 'Any lint-free drape'],
  ['Lens paper and the maker’s cleaner avoid scratching the coatings.', 'Gauze can scratch lenses.', 'Alcohol may harm lens coatings, depending on the maker.', 'Drapes aren’t designed for optics.'],
  'Clean optics only with materials the manufacturer approves.', `${F}, microsurgery`);
q(E, 3, 'Before a microsurgical case, the microscope objective lens is chosen. What does the objective lens determine?',
  ['The working distance from the lens to the tissue', 'The brightness of the light source', 'How the microscope’s weight is balanced on its arm', 'How the drape is attached'],
  ['The objective’s focal length (e.g., 200–400 mm) sets the working distance between the lens and the surgical site.', 'Brightness is set at the light source.', 'Balance is adjusted separately.', 'Drape attachment isn’t set by the objective.'],
  'Objective focal length sets working distance; choose it for the procedure.', `${F}, microsurgery`);
q(E, 2, 'During cataract surgery, which instrument breaks up the lens with ultrasonic energy?',
  ['Phacoemulsification handpiece', 'Harmonic scalpel', 'Argon laser photocoagulation probe', 'Cryoprobe'],
  ['The phaco handpiece vibrates at ultrasonic frequency to emulsify the lens while irrigating and aspirating the fragments.', 'The harmonic scalpel cuts and coagulates soft tissue.', 'The argon laser treats the retina.', 'A cryoprobe freezes tissue.'],
  'Phacoemulsification uses ultrasound to emulsify the cataract.', `${F}, ophthalmic surgery`);
q(E, 3, 'The phaco handpiece is connected and the test chamber is attached. Why is the handpiece tested before entering the eye?',
  ['To prime the lines with fluid and confirm the machine is tuned', 'To sterilize the tip by running it in the air for a minute', 'To warm the irrigating solution to body temperature', 'To check that the implant lens has been measured correctly'],
  ['Testing in a fluid-filled chamber primes the tubing (removing air) and tunes the handpiece so it works safely in the eye.', 'Running in air doesn’t sterilize and can damage the tip.', 'Warming isn’t the purpose.', 'Lens measurement is done preoperatively.'],
  'Prime and tune phaco equipment before use.', `${F}, ophthalmic surgery`);
q(E, 2, 'What powers a pneumatic (air-powered) drill?',
  ['Compressed nitrogen or medical air through a hose', 'A rechargeable battery in the handpiece', 'Electricity through a cord plugged into a wall outlet', 'Hydraulic fluid pumped through the hose'],
  ['Pneumatic drills run on compressed nitrogen or medical air at a pressure set per the maker’s guidance.', 'Battery power describes battery-powered systems.', 'Corded electric systems are a separate type.', 'Pneumatic means gas-powered; no hydraulic fluid is used.'],
  'Power systems: pneumatic, electric (corded) and battery.', `${F}, power equipment`);
q(E, 2, 'Before passing a power drill to the surgeon, what should the scrub do?',
  ['Check the bit is secure and set the safety', 'Run it at full speed on the drapes', 'Remove the safety so it is ready to use at once', 'Pass it with the trigger held down'],
  ['Check attachments are seated, test briefly away from the field, then set the safety so it can’t start accidentally.', 'Running it on the drapes risks tearing them or injury.', 'The safety should be on when passing.', 'Passing with the trigger held is dangerous.'],
  'Test away from the field, then pass with the safety on.', `${F}, power equipment`);
q(E, 3, 'Why is irrigation used while a power drill or saw cuts bone?',
  ['To cool the bone and prevent thermal necrosis', 'To lubricate the drill’s internal motor', 'To soften the cortical bone so the bit cuts faster', 'To keep the battery from overheating'],
  ['Friction heats bone; heat can kill bone cells and impair healing, so irrigation cools the cutting site.', 'The internal motor isn’t lubricated this way.', 'Irrigation doesn’t soften bone.', 'Battery temperature isn’t the reason.'],
  'Irrigate during drilling or sawing to prevent heat damage to bone.', `${F}, orthopedic surgery`);
q(E, 2, 'Before connecting a pneumatic drill, what should be checked on the hose?',
  ['Cracks, leaks and a secure connection', 'Its colour matches the drill', 'That its length is as short as possible', 'That it is filled with saline'],
  ['A damaged hose can leak or detach under pressure, so it is inspected before use.', 'Colour isn’t the safety issue.', 'Length must reach the field safely; integrity is the check.', 'Hoses carry gas, not fluid.'],
  'Inspect power hoses and cords for damage before use.', `${F}, power equipment`);
q(E, 3, 'A non-sterile battery is to be used in a sterile power drill. How is this done?',
  ['Using an aseptic battery transfer kit per the maker’s directions', 'Wiping the battery with alcohol before inserting it into the drill', 'Wrapping the battery in a sterile towel and taping it to the drill', 'Having the circulator hold the battery against the drill handle'],
  ['Some systems use a sterile housing and funnel so the circulator drops an unsterile battery inside without contaminating the outside.', 'Wiping doesn’t sterilize the battery.', 'A towel doesn’t seal the battery or power the drill.', 'The battery must be inside the handpiece.'],
  'Follow the manufacturer’s aseptic transfer method for unsterile batteries.', `${F}, power equipment`);
q(E, 2, 'During a robotic procedure, who is unsterile?',
  ['The surgeon at the console', 'The bedside assistant', 'The scrub at the patient', 'Anyone near the robotic arms'],
  ['The console surgeon sits away from the field and is unsterile; the bedside team is scrubbed.', 'The bedside assistant is scrubbed.', 'The scrub is sterile.', 'Being near the arms doesn’t make anyone sterile or unsterile.'],
  'In robotics, the console surgeon is unsterile; the bedside assistant and scrub are sterile.', `${F}, robotic surgery`);
q(E, 3, 'Why must the team know the emergency undocking procedure for a surgical robot?',
  ['To get the robot off the patient quickly in an emergency', 'To replace the robot’s camera during the case', 'To move the robot safely between rooms during room turnover', 'To change instruments faster during the case'],
  ['If the patient arrests or bleeds massively, the robot must be undocked quickly so the team can reach the patient or convert to open surgery.', 'Camera changes don’t need undocking.', 'Moving between rooms isn’t an emergency.', 'Instrument changes don’t require undocking.'],
  'Rehearse emergency undocking so the patient can be reached quickly.', `${F}, robotic surgery`);
q(E, 2, 'Why do robotic instruments have a limited number of uses?',
  ['The system counts uses and blocks them when life is reached', 'They are single-use and must be discarded after each case ends', 'They can be reused indefinitely if cleaned properly', 'They only work for one surgeon'],
  ['Robotic instruments have a set number of lives, tracked electronically; when used up they won’t work.', 'Many are reusable for a set number of cases.', 'They aren’t indefinitely reusable.', 'They aren’t tied to one surgeon.'],
  'Check remaining instrument lives before a robotic case.', `${F}, robotic surgery`);
q(E, 2, 'During a laser procedure, why must everyone wear eye protection?',
  ['Laser light can damage the eyes, and eyewear must match the wavelength', 'Eyewear protects against splash from the laser smoke', 'Any sunglasses protect against all types of laser', 'Only the surgeon needs protection, since only they look'],
  ['Each laser has a specific wavelength; eyewear is labeled for it and must match the laser in use.', 'Eyewear is for laser light; smoke is handled by evacuation.', 'Sunglasses don’t block laser wavelengths.', 'Reflected beams can hit anyone in the room.'],
  'Laser eyewear must be wavelength-specific and worn by all in the room.', `${AORN}, laser safety`);
q(E, 3, 'Which action reduces the fire risk when a CO₂ laser is used near the airway?',
  ['Keep sponges wet and use a laser-resistant endotracheal tube', 'Use dry sponges so they don’t reflect the laser beam', 'Increase the oxygen concentration to protect tissue', 'Use shiny instruments to reflect the beam away'],
  ['Wet sponges absorb laser energy, laser-resistant tubes resist ignition, and anesthesia keeps oxygen concentration as low as safely possible.', 'Dry sponges ignite easily.', 'More oxygen increases fire risk.', 'Shiny instruments reflect beams unpredictably; anodized (dull) instruments are used.'],
  'Laser fire prevention: wet sponges, laser-safe tubes, low O₂, non-reflective instruments.', `${AORN}, laser safety`);
q(E, 2, 'When the laser is not being fired, what mode should it be in?',
  ['Standby', 'Ready', 'Continuous', 'Pulse'],
  ['Standby prevents accidental firing when the surgeon isn’t aiming.', 'Ready mode means the laser can fire.', 'Continuous is a firing mode.', 'Pulse is a firing mode.'],
  'Laser is in standby unless the surgeon is actively using it.', `${AORN}, laser safety`);
q(E, 1, 'What should be posted on the OR door when a laser is in use?',
  ['A laser warning sign', 'A sign listing the surgical team', 'A no-visitors sign only', 'The patient’s name'],
  ['A warning sign alerts people entering that a laser is in use and eye protection is needed.', 'Team lists aren’t the safety requirement.', 'The sign must warn of the laser hazard specifically.', 'Patient names aren’t posted for privacy reasons.'],
  'Post laser warning signs and keep eyewear at the door.', `${AORN}, laser safety`);
q(E, 2, 'Why is surgical smoke from electrosurgery or laser evacuated?',
  ['It can contain harmful chemicals and particles', 'It sets off the room smoke detectors', 'It makes the room too warm', 'It blocks the light from the surgeon’s headlight and scope'],
  ['Surgical plume can carry toxic gases, viruses and particulates; smoke evacuators protect staff and patients.', 'Smoke detectors aren’t the concern.', 'Temperature isn’t the reason.', 'Visibility is a factor but not the main health reason.'],
  'Use smoke evacuation for plume-producing procedures.', `${AORN}, surgical smoke safety`);
q(E, 1, 'What is the harmonic scalpel’s energy source?',
  ['Ultrasonic vibration', 'Radiofrequency current through the patient', 'Laser light', 'Extreme cold'],
  ['The harmonic scalpel vibrates at ultrasonic frequency to cut and coagulate.', 'That is monopolar electrosurgery.', 'That is a laser.', 'That is cryosurgery.'],
  'Ultrasonic devices cut and coagulate with vibration.', `${F}, energy devices`);
q(E, 3, 'During a hysteroscopy with a fluid management system, the scrub sees large bubbles entering the uterus. Why is this a concern?',
  ['Air can enter open vessels and cause an air embolism', 'Bubbles will dilute the distension fluid too much', 'Bubbles make the fluid deficit read falsely low', 'Bubbles damage the hysteroscope lens'],
  ['Air in the uterine cavity can be forced into open venous channels, risking air embolism, so lines are primed and bubbles are removed.', 'Dilution isn’t the issue.', 'The main risk is embolism, not the reading.', 'Bubbles don’t damage the lens.'],
  'Prime fluid lines fully to avoid air embolism during hysteroscopy.', `${F}, gynecologic surgery – hysteroscopy`);
q(E, 2, 'Before using a fluoroscopy C-arm, what should the scrubbed team wear?',
  ['Lead aprons and thyroid shields under the gowns', 'Laser eyewear for each person', 'Extra gloves on each hand', 'Nothing extra, since radiation scatter is minimal'],
  ['Lead aprons and thyroid shields protect against scatter radiation and are put on before scrubbing.', 'Laser eyewear doesn’t stop x-rays.', 'Gloves don’t protect against radiation.', 'Scatter radiation is a real exposure.'],
  'Radiation protection: time, distance and shielding.', `${AORN}, radiation safety`);

// ───────── I.B.11 Assemble and maintain retractors (12)
const R = 'I.B.11';
q(R, 2, 'A Bookwalter retractor is being assembled. Where is the post attached?',
  ['To the OR table rail, over the drapes', 'To the Mayo stand, under the drapes', 'To the patient’s skin with towel clips', 'To the back table'],
  ['The post clamps to the table rail over the drapes so the ring can be fixed over the incision.', 'The Mayo stand moves and isn’t stable.', 'Skin attachment isn’t possible or safe.', 'The back table is separate from the patient.'],
  'Table-mounted retractors attach to the OR table rail.', `${F}, retractors`);
q(R, 2, 'Why are moist lap sponges often placed under the blades of a self-retaining abdominal retractor?',
  ['To protect tissue from pressure injury', 'To hold the blades open more widely apart', 'To keep the blades sterile', 'To absorb all the blood in the wound'],
  ['Moist padding spreads pressure and protects bowel and the wound edges.', 'Sponges don’t widen the blades.', 'Blades are already sterile.', 'Padding isn’t primarily for absorbing blood.'],
  'Pad retractor blades to protect tissue; padded sponges remain in the count.', `${F}, retractors`);
q(R, 2, 'A Balfour retractor is set up. Which part is used to retract the bladder in a lower abdominal case?',
  ['The center (bladder) blade', 'The side wing blades only', 'The ratchet bar', 'A Weitlaner attached to it'],
  ['The Balfour’s detachable center blade retracts the bladder or another structure at one end of the wound.', 'The side blades retract the wound edges.', 'The bar sets the spread.', 'A Weitlaner isn’t part of the Balfour.'],
  'Balfour: side blades plus a removable center blade.', `${F}, retractors`);
q(R, 1, 'Which small self-retaining retractor is used in a lumbar laminectomy?',
  ['Gelpi retractor', 'Balfour retractor', 'Bookwalter retractor', 'Deaver retractor'],
  ['The Gelpi has sharp single-point tips and is used for spine and orthopedic soft tissue.', 'The Balfour is abdominal.', 'The Bookwalter is a large table-mounted retractor.', 'The Deaver is handheld.'],
  'Gelpi and Weitlaner are small self-retaining retractors.', `${F}, retractors`);
q(R, 3, 'During a long case, a self-retaining retractor has been in place for hours. What should the scrub anticipate?',
  ['The surgeon may release it at intervals to restore blood flow', 'The blades should be tightened a little further every hour', 'The retractor should be left until the end without checks', 'The circulator should disinfect the retractor'],
  ['Prolonged pressure can cause tissue ischemia and nerve injury, so retractors may be released periodically.', 'Tightening increases pressure and harm.', 'Checking and releasing is safer.', 'The retractor is sterile; disinfection isn’t relevant.'],
  'Prolonged retraction can injure tissue and nerves; periodic release may be needed.', `${F}, retractors`);
q(R, 2, 'Before passing a self-retaining retractor, what should the scrub check?',
  ['All parts are present, screws and locks are tight, and it moves freely', 'Only that the blades are clean and shiny', 'That it has been warmed in saline', 'That it is the lightest available'],
  ['Missing or loose parts can fall into the wound or fail during use, so it is checked before being passed.', 'Cleanliness isn’t the only check.', 'Warming isn’t needed.', 'Function, not weight, is the check.'],
  'Inspect retractors for completeness and function before use.', `${F}, retractors`);
q(R, 2, 'Why are the detachable parts of a retractor system counted?',
  ['They can be lost in the wound', 'They are expensive and may be stolen', 'They are counted only for billing', 'They must be returned to the vendor'],
  ['Blades, wing nuts and screws can fall into the wound, so they are counted like other instruments.', 'Theft isn’t the reason.', 'Counting is for patient safety.', 'They are part of the instrument count, not vendor returns.'],
  'Every detachable retractor part (blades, wing nuts, screws) is counted, because any of them can be left in the wound.', `${AORN}, retained surgical items`);
q(R, 1, 'Which retractor is used to hold back the brain during a craniotomy?',
  ['Malleable brain retractor', 'Richardson retractor', 'Balfour retractor', 'Finochietto rib-spreading retractor'],
  ['Malleable (ribbon) brain retractors can be shaped and are often held by a self-retaining arm.', 'The Richardson is abdominal.', 'The Balfour is abdominal.', 'The Finochietto spreads ribs.'],
  'Brain retractors are malleable and often mounted on flexible arms.', `${F}, neurosurgery`);
q(R, 3, 'A table-mounted retractor post is being attached. Who attaches the clamp to the table rail?',
  ['The circulator attaches the rail clamp, and the scrub places the sterile post', 'The scrub attaches the rail clamp under the drapes', 'The surgeon attaches both the clamp and the post', 'The anesthesia provider attaches the clamp'],
  ['The rail clamp is unsterile and attached under or through the drapes by the circulator; the sterile post is placed by the scrub.', 'The scrub can’t reach under the drapes.', 'The surgeon is sterile and can’t touch the rail clamp.', 'This isn’t the anesthesia provider’s job.'],
  'Unsterile parts are handled by the circulator; sterile parts by the scrub.', `${F}, retractors`);
q(R, 2, 'Which retractor is self-retaining for the abdomen?',
  ['Balfour', 'Richardson', 'Deaver', 'Harrington'],
  ['The Balfour has a frame and blades that hold the incision open without help.', 'The Richardson is handheld.', 'The Deaver is handheld.', 'The Harrington is handheld.'],
  'Abdominal self-retaining retractors: Balfour, O’Sullivan-O’Connor, Bookwalter.', `${F}, retractors`);
q(R, 2, 'Why should retractors be placed with care around the femoral nerve during pelvic surgery?',
  ['Deep blades can compress the nerve and cause weakness', 'The femoral nerve can’t be injured by pressure', 'Self-retaining retractors are never placed in the pelvis', 'Nerve injury only happens with power tools'],
  ['Deep self-retaining blades pressing on the psoas can injure the femoral nerve, causing leg weakness.', 'Nerves can be injured by pressure.', 'Retractors are commonly used in pelvic surgery.', 'Retractor pressure is a known cause of nerve injury.'],
  'Retractor placement can injure nerves; blades are positioned and checked carefully.', `${F}, gynecologic surgery`);
q(R, 1, 'Which handheld retractor is a double-ended retractor with right-angle blades, used for superficial and moderate depths?',
  ['Army-Navy', 'Deaver', 'Malleable', 'Harrington'],
  ['The Army-Navy has two short right-angle blades of different lengths.', 'The Deaver is large and curved.', 'The malleable is a flat bendable ribbon.', 'The Harrington is a large deep retractor.'],
  'The Army-Navy is a double-ended handheld retractor for superficial and moderately deep layers.', `${F}, retractors`);

// ───────── I.B.12 Second-scrub role (8)
const C = 'I.B.12';
q(C, 2, 'While driving the laparoscope camera, what is the second scrub’s main goal?',
  ['Keep the surgeon’s instrument in the centre, with the horizon level', 'Zoom in as close as possible at all times', 'Move the camera constantly to show the whole abdomen', 'Follow the assistant’s instruments rather than the operating surgeon’s'],
  ['A stable, centred, level picture that follows the surgeon’s working instruments makes the surgeon’s work safe and efficient.', 'Too close loses context and fogs the lens.', 'Constant movement makes it hard to work.', 'The camera follows the surgeon’s working instruments.'],
  'Camera driving: steady, centred, level and anticipating.', MIS);
q(C, 2, 'The second scrub is asked to hold a retractor. What is correct?',
  ['Hold it steadily with the tension the surgeon sets', 'Pull as hard as possible for the best view', 'Release tension briefly whenever the arm gets tired', 'Move it to see better without being asked'],
  ['Steady, appropriate tension gives exposure without injuring tissue; changes are made only when the surgeon asks.', 'Too much pull injures tissue.', 'Release without warning can endanger tissue; ask to switch if tired.', 'Moving unasked changes the field without warning.'],
  'Holding retractors: steady, gentle, and only moved when asked.', `${F}, second scrub role`);
q(C, 1, 'What does the second scrub do when the surgeon says "suction"?',
  ['Suction the site without disturbing tissue or the view', 'Hand the suction to the surgeon', 'Suction the drapes around the wound', 'Turn off the suction to save time'],
  ['The second scrub keeps the field clear, aiming suction at fluid, not tissue.', 'The surgeon may want it handed, but the second scrub usually suctions.', 'Drapes aren’t the target.', 'The surgeon asked for suction.'],
  'Second scrub tasks: retract, suction, sponge, cut suture and drive the camera.', `${F}, second scrub role`);
q(C, 3, 'During a laparoscopy, the camera lens becomes smeared with blood. What should the second scrub do?',
  ['Remove the scope, clean the lens, and reinsert it', 'Keep the camera still and hope it clears', 'Wipe the lens against a gauze sponge inside the abdomen', 'Increase the light so the view is brighter'],
  ['The scope is withdrawn, cleaned with warm saline or anti-fog, then reinserted to the same view.', 'Waiting rarely clears a smear.', 'Gauze inside the abdomen is unsafe and ineffective.', 'Brightness doesn’t clear a smeared lens.'],
  'Clean a soiled lens outside the patient and return to the same view.', MIS);
q(C, 2, 'The second scrub holds a malleable retractor over bowel. The surgeon asks to see deeper. What is the safest response?',
  ['Ask how the surgeon wants it moved, then adjust gently', 'Pull hard toward the wound edge', 'Remove the retractor completely', 'Bend the retractor into a deeper curve with the other hand'],
  ['Confirming direction avoids injuring bowel; small adjustments are made gently.', 'Pulling hard can injure bowel.', 'Removing it loses exposure.', 'Reshaping in place can injure tissue.'],
  'Communicate and adjust retractors gently.', `${F}, second scrub role`);
q(C, 1, 'When the second scrub cuts suture, what tail length is used?',
  ['The length the surgeon specifies, using suture scissors', 'As short as possible, always cut flush with the top of the knot', 'As long as possible, to be safe', 'Any length, as long as it is cut fast'],
  ['Tail length depends on suture and site, and the surgeon may specify it.', 'Cutting flush risks the knot.', 'Long tails act as foreign bodies.', 'Accuracy matters more than speed.'],
  'Cut to the requested length with the scissors tips in view.', `${F}, second scrub role`);
q(C, 2, 'Who may act as second scrub on a case?',
  ['A qualified scrubbed team member working under the surgeon’s direction', 'Anyone in the room, scrubbed or not', 'Only the surgeon’s partner', 'The circulator, after changing gloves'],
  ['A second scrub (often a CST) assists with tasks within their scope while sterile and under the surgeon’s direction.', 'Only scrubbed team members can touch the field.', 'Other qualified personnel can fill the role.', 'The circulator remains unsterile.'],
  'The second scrub works within scope of practice and facility policy.', `${F}, second scrub role`);
q(C, 3, 'While driving an angled 30° scope, the surgeon says, "Look up toward the liver." What should the second scrub do?',
  ['Rotate the light post so the angle points upward, keeping the camera level', 'Rotate the camera head and the scope together', 'Pull the scope out of the port', 'Push the scope deeper without rotating'],
  ['With an angled scope, turning the light post changes the view direction; holding the camera head steady keeps the horizon level.', 'Rotating both tilts the horizon.', 'Withdrawing loses the view.', 'Advancing doesn’t change the direction of view.'],
  'Angled scopes: rotate the light post to look around, keep the camera head level.', MIS);

// ───────── I.B.13 Pass instruments and supplies (15)
const P = 'I.B.13';
q(P, 1, 'How should a ring-handled instrument, such as a hemostat, be passed?',
  ['Handles firmly into the surgeon’s palm, curve matching the hand', 'Tips first so the surgeon can see them', 'Handles into the palm, curve opposite to the hand', 'Laid on the drapes near the surgeon'],
  ['Placing the handles firmly in the palm, oriented to the surgeon’s grip, lets them use it without adjusting.', 'Tips first is backwards and unsafe.', 'A reversed curve means the surgeon must turn the instrument before using it.', 'Laying on the drapes slows the case and risks loss.'],
  'Pass ring-handled instruments handle first, firmly, in the position of use.', `${F}, passing instruments`);
q(P, 2, 'How should a scalpel be passed to reduce the risk of injury?',
  ['Through a neutral zone, or handle first with the blade down and away', 'Blade first, held by the scrub’s fingertips', 'With the blade pointing toward the surgeon’s palm', 'With the blade facing up toward the surgeon’s fingers'],
  ['A neutral zone (hands-free) or handle-first with the blade turned down and away keeps hands off the edge.', 'Blade first exposes hands.', 'Pointing the blade at the palm risks cutting it.', 'Blade up risks cutting fingers.'],
  'Use a neutral zone for sharps whenever possible.', `${AORN}, sharps safety`);
q(P, 2, 'Why should the scrub keep watching the surgical field during a case?',
  ['To anticipate what the surgeon will need next', 'To be ready to take over the surgeon’s role', 'To report the surgeon’s technique to others', 'To make sure the surgeon is not becoming too tired'],
  ['Watching the field lets the scrub anticipate the next instrument, suture or supply.', 'The scrub doesn’t take over the surgeon’s role.', 'Reporting technique isn’t the purpose.', 'Fatigue isn’t the scrub’s focus.'],
  'Anticipation comes from watching the field and knowing the procedure.', `${F}, passing instruments`);
q(P, 2, 'How should scissors be passed?',
  ['Closed, handles into the palm, curve matching the hand', 'Slightly open, handles into the palm, so the surgeon can cut at once', 'Tips first, with the curve facing down', 'Held by the blades, handles toward the surgeon'],
  ['Scissors are passed closed with the handles placed in the palm and the curve oriented for use.', 'Open blades can cut someone.', 'Tips first is unsafe.', 'Holding by the blades risks cuts.'],
  'Pass scissors closed, handle first, curve in the right direction.', `${F}, passing instruments`);
q(P, 1, 'How are tissue forceps passed?',
  ['Tips closed and down, handle toward the surgeon’s fingers', 'Tips open and pointing up', 'Tips first, held by the handles', 'Tips closed and up, with the handle placed into the surgeon’s palm'],
  ['Forceps are held near the tips (closed) so the surgeon grips them like a pencil.', 'Open tips can catch on gloves.', 'Tips first is unsafe.', 'Forceps are used in a pencil grip, not held in the palm, so the surgeon would have to reposition them.'],
  'Pass forceps so the surgeon can take them in a pencil grip.', `${F}, passing instruments`);
q(P, 2, 'After the surgeon uses an instrument, what should the scrub do with it?',
  ['Retrieve it, wipe it clean and return it to the Mayo', 'Leave it on the field until the end', 'Hand it straight to the circulator to be cleaned and returned', 'Leave it in the wound for the next step'],
  ['Prompt retrieval keeps the field clear, prevents loss and keeps instruments free of blood and tissue.', 'Instruments left on the field can be lost or fall.', 'The circulator is unsterile, and the instrument may be needed again on the field.', 'Instruments aren’t left in the wound.'],
  'Retrieve, clean (moist sponge) and return used instruments.', `${F}, passing instruments`);
q(P, 3, 'The surgeon is left-handed. How does this change passing?',
  ['Pass to the left hand, with instruments oriented for left-handed use', 'No changes are needed, since instruments are universal', 'The surgeon should switch to the right hand', 'Pass instruments only through the circulator'],
  ['Instruments are passed to the surgeon’s dominant hand, with curves and needles oriented for that hand.', 'Orientation matters for curved instruments and needles.', 'The surgeon’s dominant hand determines passing.', 'The circulator doesn’t pass sterile instruments.'],
  'Adapt passing to the surgeon’s handedness and the needed orientation.', `${F}, passing instruments`);
q(P, 2, 'What is the advantage of a neutral zone for passing sharps?',
  ['No two hands touch the sharp at the same time', 'It speeds up the passing of sharps during an emergency', 'It keeps the sharps sterile longer', 'It makes counting unnecessary'],
  ['A designated area where sharps are set down and picked up prevents hand-to-hand passing injuries.', 'It may be slightly slower.', 'Sterility isn’t the reason.', 'Sharps are still counted.'],
  'A neutral (hands-free) zone means sharps are never handed hand-to-hand, which reduces injuries.', `${AORN}, sharps safety`);
q(P, 1, 'How is a retractor passed?',
  ['Handle first, with the blade turned away from the surgeon', 'Blade first, held by the handle', 'Handle first, with the blade turned to face the surgeon’s body', 'Placed in the wound by the scrub'],
  ['Retractors are passed by the handle, blade oriented for placement.', 'Blade first is unsafe and awkward.', 'A blade facing the surgeon has to be turned before placement and can catch the glove.', 'The surgeon places the retractor.'],
  'Pass retractors handle first, blade ready to place.', `${F}, passing instruments`);
q(P, 2, 'The surgeon asks for a sponge on a stick. What is passed?',
  ['Sponge forceps holding a folded Raytec sponge', 'A moist lap sponge draped over the surgeon’s wrist', 'A cottonoid patty on a bayonet', 'A peanut on a hemostat'],
  ['A sponge stick is a folded 4×4 Raytec clamped in sponge (ring) forceps.', 'A lap sponge isn’t a sponge stick.', 'Cottonoids are for neurosurgery.', 'A peanut is a small dissector.'],
  'Sponge stick = folded 4×4 on sponge forceps.', `${F}, sponges`);
q(P, 3, 'Two surgeons are working at the same time and both ask for instruments. How should the scrub manage passing?',
  ['Prioritise the primary surgeon’s request while staying aware of both', 'Ignore the assistant until the primary surgeon finishes', 'Pass both instruments at once with one hand', 'Ask the circulator to pass sterile instruments'],
  ['The scrub prioritises the operating surgeon’s needs, anticipates both and passes safely one at a time.', 'Both surgeons may need instruments for safety.', 'Passing two at once risks dropping them.', 'The circulator can’t pass sterile instruments.'],
  'Prioritise and anticipate when more than one surgeon is working.', `${F}, passing instruments`);
q(P, 2, 'How should the scrub pass a loaded needle holder to avoid needlestick injury?',
  ['Control the needle and suture, keeping the point away from hands', 'Pass the suture first and then the needle', 'Hold the needle with fingers while passing', 'Pass it with the needle unloaded'],
  ['Keeping control of the needle and strand, with the point turned away, protects both people.', 'Suture first isn’t how loaded needles are passed.', 'Holding the needle with fingers risks a stick.', 'The surgeon needs it loaded.'],
  'Pass sharps with control, point away from hands.', `${AORN}, sharps safety`);
q(P, 1, 'What is the purpose of the Mayo stand?',
  ['To hold the instruments needed most during the case', 'To store dirty instruments until the end', 'To hold the sterile drapes until they are needed for draping', 'To serve as a second back table'],
  ['The Mayo holds the instruments and supplies in immediate use, close to the field.', 'Dirty instruments are cleaned and returned or removed.', 'Drapes are opened on the back table and used at the start; the Mayo holds instruments in use.', 'The back table is separate and larger.'],
  'The Mayo stand holds immediate-use instruments.', `${F}, passing instruments`);
q(P, 2, 'Why should instruments be placed firmly into the surgeon’s hand when passed?',
  ['So the surgeon feels it and can grip it without looking', 'To show the surgeon that the instrument is ready for use now', 'To remove blood from the instrument', 'To announce the instrument by sound'],
  ['A firm placement lets the surgeon grip the instrument while watching the field.', 'Readiness is shown by passing at the right time.', 'Firm placement doesn’t clean the instrument; it is wiped separately.', 'Sound isn’t the purpose.'],
  'Pass instruments firmly so the surgeon can take them without looking away.', `${F}, passing instruments`);
q(P, 2, 'During a case, the surgeon holds out a hand without asking for anything. What should the scrub do?',
  ['Anticipate the likely instrument based on the step', 'Wait until the surgeon names it', 'Pass any instrument from the Mayo', 'Ask the circulator what to pass'],
  ['Knowing the procedure lets the scrub anticipate the instrument needed at each step.', 'Waiting slows the case.', 'A random instrument isn’t helpful.', 'The circulator isn’t following the instruments as closely.'],
  'Anticipation depends on knowing the procedure.', `${F}, passing instruments`);

write('intraop-b5');
