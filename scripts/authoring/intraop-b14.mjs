// Run from repo root: node scripts/authoring/intraop-b14.mjs content-batches
// Intraop batch 14 (bank doubling): I.B.10 specialty equipment (30), I.B.11 retractors (12), I.B.12 second scrub (8), I.B.13 passing (15).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [202, 201, 201, 201] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────────── I.B.10 Specialty equipment (30)
let N = 'I.B.10';
q(N, 2, 'During a laparoscopy, the video image becomes very dark. What should the scrub check first?',
  ['The light cable connections and the light source intensity', 'The insufflator pressure setting and the CO₂ tank level', 'The ESU return electrode and the generator alarm display panel', 'The suction canister level and the suction tubing connections'],
  ['A dark image usually comes from a loose light cable, a low light setting or damaged fibers.', 'Insufflation affects the space, not image brightness.', 'The ESU doesn’t control the image.', 'Suction doesn’t affect brightness.'],
  'Dark image: check cable connections at both ends, light source setting, and cable fibers.', ref('minimally invasive surgery'));
q(N, 2, 'How can the scrub check a fiber-optic light cable for broken fibers before use?',
  ['Hold one end to a light and look for dark spots at the other end', 'Bend it into a tight loop and listen closely for a cracking sound', 'Soak it in sterile water and look for bubbles from the cable', 'Plug it into the camera head and check the white balance on screen'],
  ['Dark dots at the far end show broken fibers, which reduce light delivered.', 'Tight bending damages fibers.', 'Soaking doesn’t test fibers.', 'White balance doesn’t show broken fibers.'],
  'Inspect light cables for broken fibers; handle them in loose coils, never kinked.', ref('minimally invasive surgery'));
q(N, 2, 'A 5 mm instrument is passed through a 10 mm port, and gas is leaking around it. What fixes this?',
  ['A reducer cap or converter on the port', 'A higher pressure on the insufflator', 'A larger 12 mm port at the same site', 'A wet lap sponge around the port'],
  ['A reducer seals the port around the smaller instrument.', 'Raising pressure doesn’t stop a leak.', 'A bigger port makes the leak worse.', 'A sponge doesn’t seal a port valve.'],
  'Use reducers when a smaller instrument goes through a larger port.', ref('minimally invasive surgery'));
q(N, 2, 'During a laparoscopy, the insufflator alarms and shows that the CO₂ supply is empty. What should be done?',
  ['The circulator changes to a full CO₂ tank', 'The scrub opens all of the port stopcocks', 'The surgeon converts the case to an open one', 'The scrub connects room air from the wall outlet'],
  ['A full backup tank is connected; tank levels should be checked before the case.', 'Opening stopcocks lets the abdomen deflate.', 'An empty tank doesn’t require conversion.', 'Room air must never be used to insufflate.'],
  'Check CO₂ supply before laparoscopy and keep a full spare tank available.', ref('minimally invasive surgery'));
q(N, 3, 'The insufflator shows high gas flow, but the abdomen won’t stay inflated. What is the most likely cause?',
  ['A leak, such as an open stopcock or a dislodged port', 'A kinked insufflation tube between the tank and port', 'An empty CO₂ tank on the back of the insufflator', 'A preset pressure that has been set too high'],
  ['High flow with low pressure means gas is escaping, for example through an open valve or a port that has slipped out.', 'A kink causes high pressure and low flow.', 'An empty tank gives no flow.', 'A high pressure setting would distend the abdomen more.'],
  'High flow + low pressure = leak; low flow + high pressure = obstruction (closed stopcock, kink).', ref('minimally invasive surgery'));
q(N, 1, 'How is a non-sterile laparoscopic camera head prepared for use on the sterile field?',
  ['It is covered with a sterile camera sleeve', 'It is wiped with alcohol before the case', 'It is held by the circulator throughout', 'It is wrapped in a sterile towel with tape'],
  ['A sterile sleeve covers the camera head and cable so they can be used on the field.', 'Alcohol doesn’t sterilize the camera.', 'The circulator can’t hold items on the field.', 'A towel and tape isn’t a secure barrier.'],
  'Non-sterile camera heads and cords are covered with sterile sleeves.', ref('minimally invasive surgery'));
q(N, 2, 'The image on the monitor is tilted so that the surgeon’s view is off level. How is it usually corrected?',
  ['Rotate the camera head on the scope until the image is level', 'Rotate the monitor on its arm until the picture looks level', 'Rotate the light post until the picture straightens out', 'Rotate the trocar in the abdominal wall to level it'],
  ['The camera head orientation sets the horizon; keeping its buttons up usually keeps the image level.', 'Turning the monitor doesn’t fix the camera orientation.', 'The light post changes the view direction of an angled scope, not the horizon.', 'Rotating the trocar doesn’t level the image.'],
  'Camera head controls the horizon; the light post aims an angled scope.', ref('minimally invasive surgery'));
q(N, 1, 'Where should the video monitor usually be placed for a laparoscopic case?',
  ['Opposite the surgeon, in a direct line of sight', 'Behind the surgeon, so the screen is out of the way', 'Next to the anesthesia machine, at head height', 'Anywhere, as long as the scrub can see it'],
  ['The monitor should face the surgeon across the patient so the surgeon looks straight ahead.', 'Behind the surgeon would mean turning away from the field.', 'Near anesthesia may not be in line with the surgeon.', 'The surgeon’s view matters most.'],
  'Monitors go opposite the operating surgeon, in line with the target organ.', ref('minimally invasive surgery'));
q(N, 3, 'During laparoscopy with monopolar instruments, why is the insulation on each instrument inspected and why are all-metal ports preferred over metal-plastic hybrid ports?',
  ['To prevent stray-current burns from insulation failure or capacitive coupling', 'To make sure the light cable stays cool enough at the tip of the laparoscope', 'To keep CO₂ from leaking through gaps around the instrument shafts', 'To stop the camera image from flickering whenever the ESU is activated'],
  ['Damaged insulation and capacitive coupling can send current to unseen bowel; hybrid ports trap charge that can’t dissipate.', 'Insulation isn’t about light cable heat.', 'Insulation isn’t a gas seal.', 'Image interference isn’t the reason.'],
  'Laparoscopic monopolar safety: inspect insulation, avoid hybrid trocars, use the lowest power, active electrode monitoring if available.', ref('electrosurgery'));
q(N, 2, 'The laparoscope is taken out of the abdomen to be cleaned. What should be done with the light source?',
  ['Put it on standby', 'Turn it to maximum', 'Leave it on the drape', 'Unplug it from the wall'],
  ['Standby prevents the hot cable tip from burning the drapes or patient while the scope is out.', 'Maximum makes the tip hotter.', 'A lit scope on the drape can start a fire.', 'Unplugging isn’t needed; standby is enough.'],
  'Put the light source on standby whenever the scope isn’t in the patient.', AORN('fire safety'));
q(N, 3, 'After the operating microscope is draped and its accessories are attached, why is it balanced?',
  ['So it stays where it is placed without drifting', 'So the light source cools down more quickly', 'So the eyepieces match the surgeon’s eye spacing', 'So the drape is pulled tight over the objective lens'],
  ['Adding the drape and attachments changes the weight; balancing keeps the head from drifting or falling.', 'Balancing doesn’t affect cooling.', 'Eyepieces are set separately.', 'Drape tension isn’t the reason.'],
  'Balance the microscope after draping and adding accessories, and lock the brakes.', ref('ophthalmic and microsurgery'));
q(N, 2, 'Where is the microscope foot pedal placed?',
  ['Where the surgeon’s foot can reach it', 'Under the anesthesia machine, out of the way', 'Right next to the ESU foot pedal for the team', 'Beside the scrub, near the Mayo stand'],
  ['The surgeon controls zoom and focus with the pedal, so it goes by their foot.', 'Anesthesia doesn’t use it.', 'Placing it next to the ESU pedal can cause the wrong pedal to be pressed.', 'The scrub doesn’t operate it.'],
  'Position foot pedals for the user and keep different pedals clearly separated.', ref('ophthalmic and microsurgery'));
q(N, 2, 'How should the operating microscope be moved into the room?',
  ['With the arms locked, pushed by the handles', 'Pulled along by the binocular eyepieces', 'Rolled with all of its brakes on for safety', 'Moved by one person holding the lens head'],
  ['Locking the arms and pushing by the base handles prevents damage to the optics.', 'Pulling by the eyepieces can damage them.', 'Brakes are released to move it, then locked in place.', 'Holding the lens can damage the optics.'],
  'Move the microscope with arms folded and locked, using the base handles; lock brakes when positioned.', ref('ophthalmic and microsurgery'));
q(N, 2, 'Right after the harmonic scalpel has been used, what should the scrub keep in mind?',
  ['The active blade stays hot and can burn tissue', 'The device needs a grounding pad on the patient', 'The device must be rinsed in saline after every use', 'The device can only be used on bone surfaces'],
  ['The blade can stay hot for some time after activation, so it isn’t rested on the patient or drapes.', 'Ultrasonic energy doesn’t need a dispersive pad.', 'Routine rinsing in saline isn’t required after each use.', 'It is used on soft tissue and vessels, not bone.'],
  'Ultrasonic blades stay hot after use; rest them in a safe place.', ref('energy devices'));
q(N, 2, 'Which device fragments and suctions tissue, for example for tumor removal in the brain or liver?',
  ['An ultrasonic aspirator (CUSA)', 'A harmonic scalpel with shears', 'A bipolar forceps with irrigation', 'A CO₂ laser on an articulated arm'],
  ['An ultrasonic surgical aspirator breaks up tissue with vibration and suctions it away with irrigation.', 'A harmonic scalpel cuts and coagulates but doesn’t aspirate.', 'Bipolar forceps coagulate.', 'A CO₂ laser vaporizes tissue but doesn’t aspirate it.'],
  'CUSA: ultrasonic fragmentation, irrigation and aspiration; spares vessels and nerves more than cutting.', ref('energy devices'));
q(N, 2, 'Compared with monopolar electrosurgery, what is an advantage of the harmonic scalpel?',
  ['No electrical current passes through the patient', 'It cuts bone faster than a sagittal saw does', 'It needs no power source or generator to work at all', 'It cools tissue, so no burns are possible with it'],
  ['Ultrasonic energy doesn’t send current through the patient, so no pad is needed and stray-current risk is avoided.', 'It isn’t used for bone.', 'It needs a generator.', 'It still produces heat and can burn.'],
  'Harmonic: mechanical vibration, coagulation at lower temperature, less lateral spread, no current through the patient.', ref('energy devices'));
q(N, 2, 'During a TKA, which power saw makes the flat bone cuts with a blade that moves side to side?',
  ['Sagittal saw', 'Reciprocating saw', 'Gigli wire saw', 'Craniotome'],
  ['The sagittal saw blade oscillates side to side in the plane of the blade for flat cuts.', 'A reciprocating saw moves in and out.', 'A Gigli saw is a manual wire saw.', 'A craniotome cuts the skull.'],
  'Sagittal: side to side (TKA cuts). Reciprocating: back and forth (sternum). Oscillating: arc-like.', ref('orthopedic instrumentation'));
q(N, 2, 'Which power saw with a foot plate guard is used to split the sternum?',
  ['Reciprocating sternal saw', 'Sagittal saw', 'Oscillating cast-removal saw', 'Pneumatic craniotome'],
  ['A reciprocating sternal saw has a guard that protects the structures behind the sternum.', 'A sagittal saw isn’t used to split the sternum.', 'A cast saw removes casts.', 'A craniotome is for the skull.'],
  'Sternotomy uses a reciprocating saw with a protective foot plate.', ref('cardiac surgery'));
q(N, 3, 'Before a split-thickness skin graft is harvested, what must be checked on the electric dermatome?',
  ['The thickness setting and the width guard', 'The battery level and the irrigation flow', 'The insulation on the cord and the pad site', 'The suction tubing and the foot pedal'],
  ['The thickness (in thousandths of an inch) and the width plate set the size of the graft.', 'Dermatomes don’t use irrigation.', 'A dermatome doesn’t use a dispersive pad.', 'Dermatomes don’t use suction.'],
  'Check the dermatome thickness and width settings with the surgeon before harvesting.', ref('plastic surgery'));
q(N, 2, 'How is a pneumatic drill’s pressure set before use?',
  ['To the pressure the manufacturer specifies', 'As high as the regulator allows, for power', 'As low as possible, to reduce noise', 'To whatever the last case was set to'],
  ['The regulator is set to the manufacturer’s recommended pressure for that tool.', 'Too high can damage the tool or cause injury.', 'Too low won’t power the tool properly.', 'Settings must be checked for each tool and case.'],
  'Set pneumatic pressure to the maker’s specification, and inspect hoses.', ref('orthopedic instrumentation'));
q(N, 2, 'During a robotic case, what should the scrub or bedside assistant watch for outside the patient?',
  ['Robot arms colliding with each other or the patient', 'The surgeon’s posture and comfort at the console', 'The room temperature shown on the wall display', 'The CO₂ tank level stored in the next room'],
  ['External arm collisions can injure the patient or cause instrument problems, so the bedside team watches for them.', 'Console posture isn’t their job.', 'Room temperature isn’t the main concern.', 'The next room’s supply isn’t relevant.'],
  'Bedside team: watch arms, patient contact points and instruments entering the body.', ref('robotic surgery'));
q(N, 3, 'During a robotic case, the bedside assistant changes an instrument. How is the new instrument safely brought back to where the old one was?',
  ['Using the system’s guided tool change, watching on the monitor', 'Pushing it in quickly while the camera is turned away', 'Inserting it fully before the surgeon looks at the screen', 'Asking the circulator to guide it in from outside the field'],
  ['Guided tool change returns the instrument to the last position, and insertion is watched on the monitor.', 'Blind fast insertion can injure organs.', 'Insertion must be under vision.', 'The circulator is unsterile.'],
  'Robotic instrument exchange: use guided tool change and insert under vision.', ref('robotic surgery'));
q(N, 2, 'Which laser is commonly used to break up urinary stones during ureteroscopy?',
  ['Holmium:YAG laser', 'Carbon dioxide laser', 'Argon gas laser', 'Excimer laser'],
  ['The holmium:YAG laser passes through a fine fiber and fragments stones.', 'The CO₂ laser can’t pass through a fiber and is absorbed by water.', 'Argon lasers are used mainly in eye and skin work.', 'Excimer lasers are used for corneal surgery.'],
  'Holmium:YAG: lithotripsy via fiber; CO₂: surface tissue; Nd:YAG: deep coagulation.', ref('laser surgery'));
q(N, 1, 'During laser use, what is done with the windows of the OR doors?',
  ['They are covered if the laser can pass through them', 'They are left open so the room is well ventilated', 'They are cleaned so staff outside can see in', 'They are taped across with a red warning stripe'],
  ['Covering windows keeps laser light from reaching people outside the room.', 'OR windows aren’t opened.', 'Visibility isn’t the concern.', 'Tape doesn’t block the beam.'],
  'Laser safety: warning signs, covered windows when needed, matched eyewear, standby when not firing.', AORN('laser safety'));
q(N, 2, 'Which device freezes tissue, for example in retinal surgery or treatment of cervical lesions?',
  ['A cryotherapy unit and probe', 'A harmonic scalpel handpiece', 'An argon beam coagulator', 'A bipolar electrosurgical unit'],
  ['Cryotherapy uses very cold gas (e.g. nitrous oxide or CO₂) through a probe to freeze tissue.', 'Harmonic scalpels use vibration.', 'Argon beam uses electrical energy.', 'Bipolar uses current.'],
  'Cryotherapy: probe cooled by gas or liquid nitrogen; check the gas supply before the case.', ref('energy devices'));
q(N, 2, 'During a vascular case, the surgeon wants to check blood flow in a vessel. What should be prepared?',
  ['A Doppler probe in a sterile cover with sterile gel', 'A gamma probe in a sterile cover with saline', 'A nerve stimulator with a sterile disposable probe tip', 'A fiber-optic headlight with a sterile handle cover'],
  ['A sterile Doppler probe with sterile acoustic gel detects flow.', 'A gamma probe detects radioactivity.', 'A nerve stimulator tests nerves.', 'A headlight improves light only.'],
  'Doppler: sterile probe cover and sterile gel; the unit is set up off the field.', ref('peripheral vascular surgery'));
q(N, 2, 'What does a cell saver (intraoperative autotransfusion) device do?',
  ['Collects, washes and returns the patient’s own red cells', 'Stores donor blood at the right temperature for transfusion', 'Removes air bubbles from IV lines during the case', 'Measures blood loss by weighing the used sponges'],
  ['The cell saver suctions shed blood, washes it and returns red cells to the patient.', 'Donor blood is stored in a blood bank refrigerator.', 'Air removal isn’t its role.', 'Weighing sponges is done separately.'],
  'Cell saver: anticoagulated suction, reservoir, wash, reinfuse red cells. Keep topical hemostats out of it.', ref('blood conservation'));
q(N, 3, 'Facial or recurrent laryngeal nerve monitoring will be used. Why does anesthesia avoid long-acting muscle relaxants?',
  ['They block the muscle response the monitor depends on', 'They make the patient wake up before the end of the case', 'They interfere with the electrosurgical return electrode', 'They raise the patient’s temperature during monitoring'],
  ['The monitor detects muscle response to nerve stimulation, which paralysis would block.', 'Relaxants don’t cause early waking.', 'They don’t affect the ESU pad.', 'They don’t raise temperature.'],
  'Nerve monitoring needs a patient who isn’t paralyzed after intubation.', ref('otorhinolaryngologic surgery'));
q(N, 3, 'During an image-guided (navigation) spine or sinus case, the reference frame attached to the patient is bumped. Why does this matter?',
  ['Navigation becomes inaccurate and must be re-registered', 'The camera loses power and needs a new battery at once', 'The drape becomes unsterile and the case must be stopped', 'The patient must be repositioned and fully re-prepped'],
  ['Registration depends on the frame staying fixed; if it moves, the image no longer matches the patient.', 'Power isn’t affected.', 'A bump doesn’t necessarily break sterility.', 'Repositioning and re-prepping aren’t required.'],
  'Navigation: never bump the reference array; tell the surgeon at once if it moves.', ref('neurosurgery'));
q(N, 2, 'During knee arthroscopy with a fluid pump, what should the team watch on the fluid bags?',
  ['That they don’t run dry and let air into the joint', 'That they stay cold so the knee doesn’t swell', 'That they hang below the patient for better flow', 'That they are changed only after the case is over'],
  ['Running dry lets air into the tubing and joint, spoiling the view; bags are changed before they empty.', 'Temperature isn’t the reason to watch.', 'Pumps or gravity need bags above the joint.', 'Bags are changed as they empty during the case.'],
  'Arthroscopy fluids: hang enough, change before empty, track inflow and outflow.', ref('orthopedic surgery'));

// ───────────── I.B.11 Retractors (12)
N = 'I.B.11';
q(N, 2, 'A Bookwalter retractor is being assembled. After the post is attached to the table rail, what goes on next?',
  ['The ring (or frame), then the blades', 'The blades, then the ring (or frame)', 'The drape, then the post again', 'The wing nuts, then the rail clamp'],
  ['The ring is fixed to the post, then the blades are attached to the ring with their ratchets.', 'Blades attach to the ring, so it goes on first.', 'The drape is already in place.', 'The rail clamp is already on.'],
  'Bookwalter: rail clamp → post → crossbar/ring → blades (with moist laps under them).', ref('surgical instrumentation'));
q(N, 2, 'Which self-retaining retractor is often used for pelvic and gynecologic abdominal surgery?',
  ['O’Sullivan-O’Connor', 'Finochietto spreader', 'Weitlaner retractor', 'Gelpi retractor'],
  ['The O’Sullivan-O’Connor is an abdominal self-retainer designed for pelvic surgery.', 'Finochietto is a rib spreader.', 'Weitlaners are small, for shallow wounds.', 'Gelpis are small and pointed.'],
  'Abdominal self-retainers: Balfour, O’Sullivan-O’Connor, Bookwalter.', ref('gynecologic surgery'));
q(N, 2, 'The surgeon is working near nerves and vessels in a shallow wound. Which Weitlaner prongs are safer?',
  ['Blunt prongs', 'Sharp prongs', 'Single points', 'Hooked teeth'],
  ['Blunt prongs grip tissue with less risk of puncturing nearby vessels or nerves.', 'Sharp prongs can pierce vessels.', 'A single point is a Gelpi, and it is sharp.', 'Hooked teeth can catch structures.'],
  'Choose blunt retractor tips near nerves and vessels.', ref('surgical instrumentation'));
q(N, 2, 'How should a rib spreader be opened?',
  ['Gradually, turning the crank a little at a time', 'Quickly, to get exposure as soon as possible', 'Fully at once, then backed off if it is tight', 'By pulling the blades apart with both hands'],
  ['Opening slowly lets the ribs and tissues stretch and reduces fractures.', 'Fast opening can break ribs.', 'Full opening at once can fracture ribs.', 'The crank is used, not the hands.'],
  'Open rib spreaders slowly to avoid rib fractures.', ref('thoracic surgery'));
q(N, 2, 'How should a self-retaining retractor be removed at the end of its use?',
  ['Release the ratchet and close it before lifting it out', 'Lift it straight out while it is still open', 'Pull out one blade first, then the other one a little later', 'Cut the tissue around the blades to free the retractor'],
  ['Closing the arms first frees the tissue so it isn’t torn when the retractor comes out.', 'Lifting it out open can tear tissue.', 'Pulling one arm at a time can tear tissue.', 'Tissue is never cut to remove a retractor.'],
  'Release and close a self-retainer before removing it.', ref('surgical instrumentation'));
q(N, 3, 'Which retractor system uses elastic stays with hooks attached to a ring, often in anorectal or vaginal surgery?',
  ['Lone Star retractor', 'Balfour retractor', 'Bookwalter retractor', 'Finochietto retractor'],
  ['The Lone Star ring with elastic hook stays spreads the perineal or vaginal opening.', 'A Balfour is abdominal.', 'A Bookwalter is a table-mounted abdominal system.', 'Finochietto is a rib spreader.'],
  'Lone Star: ring with elastic hooked stays for perineal exposure.', ref('colorectal surgery'));
q(N, 3, 'Why may a neurosurgeon use a table-mounted brain retractor system with flexible arms?',
  ['To hold steady, gentle retraction without a person holding it', 'To spread the skull bones apart after the craniotomy is cut', 'To hold the patient’s head still with three sharp pins', 'To suction blood away from the brain while operating'],
  ['Flexible-arm systems hold brain blades steadily with low pressure, freeing hands and avoiding movement.', 'Skull bones aren’t spread.', 'Head pins are part of the Mayfield, not the retractor.', 'Suction is separate.'],
  'Brain retraction: minimal pressure, steady, often table-mounted with flexible arms.', ref('neurosurgery'));
q(N, 2, 'During a deep breast or thyroid case, the surgeon wants light at the bottom of the wound. What may be used?',
  ['A lighted retractor with a fiber-optic cable', 'A wider Balfour retractor with deep blades', 'A brighter overhead light aimed at the wall', 'A Yankauer suction held at the wound edge'],
  ['A lighted retractor carries light into the depths of a narrow wound.', 'A Balfour is for the abdomen.', 'Aiming lights away doesn’t help.', 'Suction doesn’t light the wound.'],
  'Lighted retractors improve visibility in deep, narrow fields; treat the cable like any light cable.', ref('surgical instrumentation'));
q(N, 2, 'What is an advantage of a ring-and-sleeve wound protector-retractor (e.g. Alexis)?',
  ['It retracts the wound edges and protects them from contamination', 'It drains the wound after closure into a bulb on the skin surface', 'It allows a scope to enter without any incision at all', 'It adds weight that holds the drapes down at the wound edges'],
  ['The plastic sleeve spreads the wound evenly and shields the edges from contamination and tumor spill.', 'It isn’t a drain.', 'An incision is still needed.', 'It doesn’t hold drapes.'],
  'Wound protectors retract and protect wound edges; remove them before closure.', ref('surgical instrumentation'));
q(N, 3, 'Which self-retaining retractor is commonly used to expose the hip joint during hip arthroplasty?',
  ['Charnley retractor', 'Heaney retractor', 'Finochietto retractor', 'Lone Star retractor'],
  ['The Charnley self-retaining retractor holds back muscles around the hip.', 'A Heaney is vaginal and handheld.', 'Finochietto is a rib spreader.', 'Lone Star is perineal.'],
  'Hip arthroplasty: Charnley retractor plus Hohmanns.', ref('orthopedic surgery'));
q(N, 2, 'For an obese patient’s laparotomy, which Balfour blades should be ready?',
  ['Deeper lateral blades', 'Shallower lateral blades', 'No blades, only the frame', 'Rake blades with prongs'],
  ['A thick abdominal wall needs deeper blades to reach and hold the layers.', 'Shallow blades would slip out.', 'The frame alone can’t retract.', 'Balfour blades are smooth, not rakes.'],
  'Match retractor blade depth to the patient’s body habitus.', ref('surgical instrumentation'));
q(N, 2, 'A self-retaining retractor keeps slipping during the case. What should the scrub do?',
  ['Tell the surgeon and check the locks as directed', 'Hold it in place by hand without saying anything', 'Remove it and put it back on the Mayo stand', 'Tighten it as far as possible to stop slipping'],
  ['The surgeon decides on repositioning; loose wing nuts or ratchets may need tightening.', 'Silently holding it hides the problem.', 'Removing it loses exposure without direction.', 'Over-tightening can injure tissue.'],
  'Report retractor problems to the surgeon; check locks and wing nuts.', ref('surgical instrumentation'));

// ───────────── I.B.12 Second scrub (8)
N = 'I.B.12';
q(N, 2, 'While driving the laparoscope, why should the second scrub avoid touching tissue with the scope tip?',
  ['It smears the lens and the hot tip can burn tissue', 'It makes the image far too bright for the monitor', 'It changes the insufflator’s preset pressure setting', 'It turns off the camera’s automatic focus'],
  ['Contact smears the image, and the light-carrying tip can get hot enough to burn.', 'Contact doesn’t brighten the image.', 'It doesn’t change the insufflator.', 'It doesn’t switch off focus.'],
  'Keep the scope tip off tissue: clear view and no thermal injury.', ref('minimally invasive surgery'));
q(N, 2, 'The surgeon asks the camera driver to “zoom in.” How is this usually done with a laparoscope?',
  ['Move the scope closer to the target along its axis', 'Tilt the scope sideways toward the target area', 'Rotate the light post a half turn in a clockwise direction', 'Turn up the brightness on the light source'],
  ['Advancing the scope toward the target enlarges the view (if the camera has no optical zoom).', 'Tilting moves the view, not its size.', 'The light post changes the angled view direction.', 'Brightness doesn’t magnify.'],
  'Camera driving: in/out for zoom, keep instruments centered and horizon level.', ref('minimally invasive surgery'));
q(N, 2, 'During a robotic case, the bedside assistant is asked to pass a suture into the abdomen. How is this done?',
  ['Through the assist port, under vision on the monitor', 'Through the camera port, after removing the camera', 'By dropping it into the incision from above', 'By handing it to the console surgeon directly'],
  ['The assistant passes needles and sutures through the assist port while watching on the screen.', 'The camera port isn’t used for this.', 'There is no open incision to drop it into.', 'The console surgeon is unsterile and remote.'],
  'Robotic bedside assist: suction, clips, sutures through the assist port, under vision; track every needle.', ref('robotic surgery'));
q(N, 1, 'The second scrub is holding a laparoscopic grasper to retract the gallbladder. What should they do?',
  ['Keep the retraction steady unless told to move it', 'Let go once the surgeon starts to dissect the tissue', 'Move it often to give the surgeon a better view', 'Open the jaws now and then to rest the hand'],
  ['Steady retraction gives the surgeon a stable view and exposure.', 'Letting go loses exposure.', 'Unasked movement disturbs the dissection.', 'Opening the jaws drops the tissue.'],
  'Second scrub: steady, predictable retraction as directed.', ref('minimally invasive surgery'));
q(N, 2, 'During a knee procedure, the second scrub is asked to hold the leg. What is most important?',
  ['Keep the leg in the position the surgeon sets, in the sterile area', 'Let the leg rest on the table edge so both hands are free', 'Lift the leg above the shoulder line so the surgeon sees better', 'Hold the leg only by the drape so the gloved hands stay clean'],
  ['The limb is held steadily where the surgeon wants it, without leaving the sterile field.', 'The table edge isn’t a safe or sterile support.', 'Above shoulder level is out of the sterile zone.', 'Holding only the drape gives poor control.'],
  'Limb holding: steady, in position, within the sterile field.', ref('orthopedic surgery'));
q(N, 3, 'There is a first scrub and a second scrub on a case. Who performs the counts with the circulator?',
  ['The scrub responsible for the field and its count sheet', 'The second scrub, since the first scrub is too busy', 'The surgeon, since both of the scrubs are working at once', 'Each scrub counts alone, and the totals are added'],
  ['One scrubbed person responsible for the field counts with the circulator so nothing is double counted or missed.', 'The second scrub isn’t automatically responsible.', 'The surgeon doesn’t do the count.', 'Counts are done together by two people, not separately.'],
  'Counts: the scrubbed person responsible for the field and the circulator, together.', AORN('prevention of retained surgical items'));
q(N, 2, 'Smoke from energy use fills the laparoscopic view. The surgeon asks the second scrub to vent it. What is done?',
  ['Briefly open a port stopcock connected to a smoke filter', 'Pull out one of the ports so the smoke escapes fast', 'Switch off the insufflator for the rest of the case', 'Wipe the scope lens again with warm anti-fog solution'],
  ['Briefly opening a port valve (ideally into a filter) lets the smoke out while the insufflator replaces the gas.', 'Removing a port loses access.', 'Turning off insufflation collapses the space.', 'Anti-fog doesn’t clear smoke.'],
  'Clear laparoscopic smoke through a filtered port vent, not into the room.', AORN('surgical smoke safety'));
q(N, 2, 'At a cesarean section, the surgeon asks the second scrub for fundal pressure as the baby is delivered. What is done?',
  ['Press down on the top of the uterus toward the incision', 'Push the bladder blade down toward the pubic bone', 'Pull up on the skin edges using two rake retractors', 'Lift the baby’s head out with a hand inside the uterus'],
  ['Pressing on the fundus helps push the baby out through the uterine incision.', 'The bladder blade is removed for delivery.', 'Pulling skin doesn’t help deliver the baby.', 'The surgeon delivers the head.'],
  'Fundal pressure: from above, on the uterine fundus, as the surgeon delivers the head.', ref('obstetric surgery'));

// ───────────── I.B.13 Passing instruments and supplies (15)
N = 'I.B.13';
q(N, 2, 'The surgeon asks for a “tie on a passer.” What is passed?',
  ['A curved clamp holding the end of a tie in its tip', 'A free length of tie laid across the open palm', 'A suture needle loaded onto a needle holder', 'A ligating clip applier loaded with a medium clip'],
  ['A tie on a passer is a ligature held in the tip of a clamp to pass around a deep vessel.', 'A free tie is a hand tie, not a tie on a passer.', 'A needle and holder is a suture ligature.', 'A clip applier is a different method.'],
  'Tie on a passer (instrument tie): tie clamped in the tip of a curved clamp such as a tonsil or right-angle.', ref('passing instruments'));
q(N, 2, 'How is a free tie (hand tie) passed to the surgeon?',
  ['Held taut and laid firmly across the open palm', 'Dropped loosely into the surgeon’s open hand', 'Loaded onto a needle holder with the needle up', 'Wrapped around the surgeon’s fingers twice'],
  ['A taut tie placed firmly across the palm lets the surgeon feel and grip it at once.', 'A loose tie can fall or tangle.', 'A free tie has no needle.', 'Wrapping it slows the surgeon.'],
  'Hand ties: taut, across the palm, the length the surgeon prefers.', ref('passing instruments'));
q(N, 1, 'How should a moist lap sponge be passed to the surgeon?',
  ['Opened and wrung out, unless the surgeon wants it folded', 'Rolled tightly into a ball, still soaked with saline', 'Dry, folded small, and held by its radiopaque marker', 'Dropped straight into the open wound for the surgeon'],
  ['A lap is usually wrung out, opened and placed in the surgeon’s hand as preferred.', 'Dripping wet laps soak the drapes.', 'Dry laps can damage tissue when packing.', 'Sponges are passed, not dropped into the wound.'],
  'Pass sponges the way the surgeon uses them; keep track of every sponge in the wound.', ref('passing instruments'));
q(N, 1, 'How is a suction tip passed?',
  ['Handle first, with the tubing attached and secured', 'Tip first, so the surgeon can see where it points', 'Without tubing, which is added once it’s placed', 'Thrown across the field for speed when it’s needed'],
  ['The handle goes into the surgeon’s hand, connected and ready to work.', 'Tip-first is awkward and unsafe.', 'It should be connected and working when passed.', 'Instruments are never thrown.'],
  'Pass suction ready to use, handle first.', ref('passing instruments'));
q(N, 2, 'For a forehand stitch, how should a curved needle be loaded and passed?',
  ['Needle point up and toward the surgeon’s thumb', 'Needle point down and toward the surgeon’s palm', 'Needle point toward the scrub’s own fingers', 'Needle point pointed straight at the patient'],
  ['With the point up and facing the thumb, the surgeon can drive it with a natural wrist turn.', 'Pointing down makes forehand driving awkward.', 'Pointing it at the scrub risks a needlestick.', 'The orientation is set for the surgeon’s hand.'],
  'Load the needle about one-third from the swage, point up toward the surgeon’s thumb for forehand.', ref('passing instruments'));
q(N, 2, 'The scrub needs to pass an instrument to the assistant across the table. What must they avoid?',
  ['Passing it behind another team member’s back', 'Passing it over the sterile field at waist level', 'Saying the instrument’s name as they pass it', 'Using a firm slap into the assistant’s palm'],
  ['The back of the gown is unsterile, so instruments are never passed behind someone.', 'Passing over the field at field level is acceptable.', 'Naming the instrument is good practice.', 'A firm pass is correct.'],
  'Pass across the field, never behind a team member’s back.', AORN('sterile technique'));
q(N, 1, 'How should a heavy instrument, such as a mallet or large retractor, be passed?',
  ['Firmly, with control, so the weight is felt before letting go', 'Quickly, by letting it drop into the surgeon’s open hand', 'Slowly, by sliding it across the drapes to the surgeon', 'Upside down, with its heavy working end facing upward'],
  ['Passing heavy items with control ensures the surgeon has a grip before the scrub lets go.', 'Dropping it can injure the hand or patient.', 'Sliding it across the drapes is uncontrolled.', 'Orientation must be correct for use.'],
  'Heavy instruments: pass with control; confirm the grip before release.', ref('passing instruments'));
q(N, 2, 'How should a laparoscopic instrument be passed to the surgeon?',
  ['Tips closed, handle into the hand, ready to insert into the port', 'Tips open, so the surgeon can see that the jaws work properly', 'Tips first, so the surgeon can line them up with the port', 'Without its insulation sleeve, to make it easier to insert in the port'],
  ['Closed tips pass safely through the port; the handle goes into the surgeon’s hand.', 'Open tips can catch on the port valve or tissue.', 'Handle first lets the surgeon grip and insert it.', 'Insulation is part of the instrument and must be intact.'],
  'Laparoscopic instruments: inspected, tips closed, handle first.', ref('minimally invasive surgery'));
q(N, 1, 'The surgeon holds out a palm-up hand and makes a cutting motion with two fingers. What is being asked for?',
  ['Scissors', 'A hemostat', 'A needle holder', 'A scalpel'],
  ['A scissoring motion of the index and middle fingers is the signal for scissors.', 'A cutting motion of two fingers doesn’t signal a clamp.', 'A cutting motion of two fingers doesn’t signal a needle holder.', 'A scalpel isn’t signalled by a two-finger scissoring motion.'],
  'Know common hand signals so instruments can be passed without words.', ref('passing instruments'));
q(N, 2, 'How should a clip applier be passed for ligating a vessel?',
  ['Loaded, with the clip seated in the jaws, handle into the hand', 'Empty, so the surgeon can load whichever clip size they want', 'Loaded and closed, so the clip can’t fall out on the way', 'Tip first, so the surgeon can clearly see which clip is loaded'],
  ['The clip is fully seated and the applier passed ready to fire.', 'The scrub loads the clip; the surgeon shouldn’t have to.', 'Closing it would crush the clip.', 'Handle first lets the surgeon use it immediately.'],
  'Clip appliers: load fully, check the clip is seated, pass ready to use; reload promptly.', ref('passing instruments'));
q(N, 2, 'The surgeon is looking through the microscope and asks for micro scissors. How should they be passed?',
  ['Placed in the hand in the position for use, as the surgeon can’t look away', 'Laid on the drape near the hand so the surgeon can pick them up when ready', 'Held in front of the microscope so the surgeon can see them', 'Passed to the assistant first, who then hands them to the surgeon'],
  ['The surgeon’s eyes stay on the eyepieces, so the instrument goes into the hand ready to use.', 'Leaving it on the drape forces the surgeon to look away.', 'The surgeon is looking through the scope, not at the scrub.', 'An extra handoff adds delay and risk.'],
  'Microsurgery: place instruments in the hand oriented for use, gently, without bumping the scope.', ref('ophthalmic and microsurgery'));
q(N, 1, 'Why are the instruments on the Mayo stand arranged in the order they will be used?',
  ['So the scrub can pass them quickly without searching', 'So the circulator can count them with greater ease', 'So they look neat when the surgeon arrives in the room', 'So the tray can be returned in the same order'],
  ['A setup that follows the case lets the scrub anticipate and pass quickly.', 'Counting isn’t the reason for the order.', 'Looks aren’t the purpose.', 'Return order isn’t the purpose.'],
  'Set up the Mayo for the procedure, with the first instruments needed closest.', ref('passing instruments'));
q(N, 2, 'Blood is drying on instruments returned to the Mayo stand. What should the scrub wipe them with?',
  ['A sponge moistened with sterile water', 'A sponge soaked in normal saline', 'A dry towel rubbed hard on the jaws', 'A sponge with povidone-iodine'],
  ['Sterile water removes blood without the corrosion and pitting saline can cause.', 'Saline can corrode and pit stainless steel.', 'Rubbing dry doesn’t remove dried blood well and can damage tips.', 'Antiseptic isn’t used to clean instruments.'],
  'Wipe instruments during the case with sterile water, not saline; keep them free of gross soil.', ref('surgical instrumentation'));
q(N, 1, 'When the surgeon is about to suture skin, what is usually passed along with the loaded needle holder?',
  ['Tissue forceps', 'A Deaver retractor', 'A Kerrison rongeur', 'A Yankauer suction'],
  ['The surgeon holds the tissue with forceps while placing the stitch.', 'A Deaver is a deep abdominal retractor.', 'A Kerrison removes bone.', 'A Yankauer clears the throat.'],
  'Suturing set: needle holder plus suitable tissue forceps (e.g. Adson for skin).', ref('passing instruments'));
q(N, 1, 'During deep pelvic surgery, what kind of instruments should be passed?',
  ['Longer versions that reach the deep field', 'The shortest ones to keep good control', 'Only handheld retractors with no clamps', 'Ophthalmic instruments for fine work'],
  ['Longer instruments reach the depths without the hand blocking the view.', 'Short instruments can’t reach.', 'Clamps are still needed.', 'Eye instruments are too small and short.'],
  'Match instrument length to the depth of the wound.', ref('passing instruments'));

write('intraop-b14');
