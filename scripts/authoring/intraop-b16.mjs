// Run from repo root: node scripts/authoring/intraop-b16.mjs content-batches
// Intraop batch 16 (bank doubling): I.B.17 hemostasis (19), I.B.18 irrigate/suction/sponge (10), I.B.19 monitor meds (8),
// I.B.20 implants (10), I.B.21 grafts (12).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [232, 232, 232, 232] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────────── I.B.17 Hemostasis (19)
let N = 'I.B.17';
q(N, 2, 'Why is the cutting (pure) waveform of the ESU less effective for coagulation than the coag waveform?',
  ['It is continuous low-voltage current that vaporizes rather than heats slowly', 'It is a pulsed high-voltage current that only works on bone surfaces', 'It sends the current back through the dispersive pad in reverse', 'It is used only with the bipolar forceps, never with the pencil'],
  ['Cut is a continuous waveform that vaporizes cells cleanly with little coagulation; coag is interrupted, high-voltage current that heats and dries tissue.', 'Pulsed high voltage describes coag, and neither is bone-specific.', 'Current doesn’t flow in reverse through the pad.', 'Cut mode is used with the monopolar pencil.'],
  'ESU waveforms: cut (continuous, low voltage) vaporizes; coag (interrupted, high voltage) desiccates and fulgurates; blend mixes both.', ref('electrosurgery'));
q(N, 2, 'What is fulguration with the ESU?',
  ['Sparking to tissue without contact to coagulate a surface', 'Pressing the electrode into tissue to cut it deeply', 'Freezing the tissue with a cold probe to stop the bleeding', 'Tying off the vessel after clamping it with a hemostat'],
  ['Fulguration uses coag current sparking across a small gap to char and seal surface ooze.', 'Contact cutting is different.', 'Freezing is cryotherapy.', 'Tying is mechanical.'],
  'Fulguration = non-contact sparking with coag current; desiccation = contact coagulation.', ref('electrosurgery'));
q(N, 3, 'A patient will need monopolar electrosurgery and has a metal hip prosthesis on the operative side. Where should the return electrode go?',
  ['On a large muscle mass with the implant not between it and the site', 'Directly over the hip prosthesis, as close to the site as possible', 'On the sole of the foot, as far from the site as possible', 'Over a bony area such as the iliac crest for firm contact'],
  ['The pad goes on well-perfused muscle, placed so current doesn’t pass through the metal implant.', 'Over the implant would route current through metal.', 'Far placements make a longer current path.', 'Bony prominences give poor contact and burns.'],
  'Return electrode: clean, dry, hair-free skin over muscle, near the site, not over bone, scar or metal implants.', ref('electrosurgery'));
q(N, 2, 'A return electrode monitoring (REM) alarm sounds during a case. What does it usually mean?',
  ['The pad has poor contact with the skin', 'The pencil tip is covered in charred eschar', 'The power setting is too low to cut tissue', 'The bipolar forceps are not connected'],
  ['REM pads detect impedance changes when the pad is peeling or has poor contact, which could cause a burn.', 'Eschar doesn’t trigger REM.', 'Power level doesn’t trigger REM.', 'Bipolar doesn’t use the return pad.'],
  'REM alarm: check pad contact before restarting; never just turn the power up.', ref('electrosurgery'));
q(N, 2, 'The surgeon keeps asking for more ESU power. What should the team check before increasing it?',
  ['The pad contact, cords and the electrode tip', 'The suction tubing and the canister level', 'The insufflator pressure and the CO₂ tank', 'The room temperature and the light setting'],
  ['Needing more power can signal a poor pad, damaged cord or charred tip, any of which can cause burns.', 'Suction doesn’t affect ESU power.', 'Insufflation doesn’t affect ESU power.', 'Room conditions don’t affect ESU power.'],
  'Rising power demand: check the return electrode, connections and tip before turning it up.', ref('electrosurgery'));
q(N, 1, 'Which method of hemostasis uses a heated wire to cauterize, with no current through the patient?',
  ['Battery-powered thermal cautery', 'Monopolar electrosurgery unit', 'Bipolar electrosurgical forceps', 'Argon beam coagulation'],
  ['A hot-wire cautery heats a filament; no current passes through tissue.', 'Monopolar sends current through the patient.', 'Bipolar passes current between the tips through tissue.', 'Argon beam uses monopolar current.'],
  'Hand-held hot-wire cautery: small vessels, eye and minor procedures; still a fire risk.', ref('hemostasis'));
q(N, 2, 'Which mechanical method uses a small plastic or titanium device closed across a vessel?',
  ['Ligating clips', 'Bone wax', 'Bipolar forceps', 'Topical thrombin'],
  ['Clips are mechanical occluders.', 'Bone wax is mechanical but is pressed into bone, not closed across a vessel.', 'Bipolar is thermal.', 'Thrombin is chemical/biologic.'],
  'Mechanical hemostasis: pressure, clamps, ties, clips, staples, bone wax, tourniquets.', ref('hemostasis'));
q(N, 3, 'Why is a pneumatic tourniquet cuff placed over padding and not directly on the skin?',
  ['To prevent skin pinching, blistering and pressure injury', 'To keep the cuff warm so that it inflates more evenly', 'To keep the cuff sterile for the whole of the case', 'To make the cuff hold more air at a lower pressure'],
  ['Smooth padding under the cuff spreads pressure and prevents wrinkles that pinch skin.', 'Warming isn’t the reason.', 'Padding doesn’t make the cuff sterile.', 'Padding doesn’t change air volume.'],
  'Tourniquet: correct size, smooth padding, prep solution kept from pooling under the cuff.', ref('hemostasis'));
q(N, 3, 'Why should prep solution not pool under a tourniquet cuff?',
  ['It can cause chemical burns under the cuff', 'It can loosen the cuff and make it deflate', 'It can make the limb too cold during surgery', 'It can soak through and wet the sterile drapes'],
  ['Trapped prep solution under pressure can burn the skin.', 'It doesn’t deflate the cuff.', 'Cooling isn’t the main risk.', 'The concern is the skin under the cuff.'],
  'Protect the skin under tourniquets from pooled prep (e.g. with a plastic barrier drape).', AORN('pneumatic tourniquet'));
q(N, 2, 'When the surgeon asks for the tourniquet to be let down, what should the team expect?',
  ['Bleeding in the field and a possible drop in blood pressure', 'A rise in blood pressure and a slower heart rate at once', 'No change, because the limb still has no blood in it', 'The patient waking up from the general anesthesia at once'],
  ['Reperfusion causes bleeding and can lower blood pressure as metabolites return to circulation.', 'BP tends to fall, not rise.', 'Blood returns as soon as the cuff deflates.', 'It doesn’t wake the patient.'],
  'Tourniquet release: prepare for bleeding; anesthesia watches for hypotension.', ref('hemostasis'));
q(N, 2, 'Which instrument is used for chemical hemostasis on the nasal mucosa?',
  ['Cottonoid pledgets soaked in a vasoconstrictor', 'A bipolar forceps set to a high power level', 'Bone wax pressed onto the nasal septum', 'A Doppler probe held on the septum'],
  ['Vasoconstrictor-soaked pledgets shrink vessels and reduce bleeding.', 'Bipolar is thermal.', 'Bone wax is mechanical, for bone.', 'Doppler detects flow.'],
  'Chemical hemostasis: vasoconstrictors (epinephrine, oxymetazoline), silver nitrate, Monsel’s.', ref('hemostasis'));
q(N, 1, 'A small bleeding vessel is clamped with a hemostat. What two methods can be used to close it?',
  ['A tie or electrocautery', 'A Doppler or a drain', 'A sponge or a retractor', 'A stapler or a cast'],
  ['A clamped vessel is tied or coagulated by touching the clamp with the ESU.', 'Doppler and drains don’t close vessels.', 'Sponges and retractors don’t seal a clamped vessel.', 'Casts have nothing to do with it.'],
  'A clamped vessel is closed by tying it or by coagulating it through the clamp.', ref('hemostasis'));
q(N, 3, 'A surgeon uses a monopolar pencil with a long, uninsulated tip extension deep in the wound. What is the risk?',
  ['Burns to tissue touched by the bare shaft', 'Faster healing of the tissue near the shaft', 'Less smoke because the tip is farther away', 'No risk, since current goes only to the tip'],
  ['Current can pass through any exposed metal, burning tissue along the way; insulated extensions are used.', 'Burns don’t heal faster.', 'Smoke isn’t reduced.', 'Exposed metal conducts current.'],
  'Use insulated extensions; inspect insulation on all monopolar electrodes.', ref('electrosurgery'));
q(N, 2, 'Why does the scrub keep the bipolar forceps tips clean during use?',
  ['Charred tissue on the tips reduces coagulation and makes them stick', 'Clean tips make the bipolar forceps work like monopolar current', 'Charred tissue changes the color of the irrigation fluid used', 'Clean tips let the dispersive return pad work properly'],
  ['Eschar insulates and makes tissue stick to the tips; clean with a wet sponge, not a scratch pad.', 'Bipolar stays bipolar.', 'Color isn’t the issue.', 'Bipolar doesn’t use a pad.'],
  'Clean bipolar tips with a moist sponge; some surgeons use irrigation drip.', ref('electrosurgery'));
q(N, 2, 'The surgeon touches a silver nitrate stick to oozing tissue. Which type of hemostasis is this?',
  ['Chemical hemostasis', 'Mechanical hemostasis', 'Thermal hemostasis', 'Ultrasonic hemostasis'],
  ['Silver nitrate cauterizes tissue chemically.', 'Mechanical methods include clips, ties and pressure.', 'Thermal methods use heat, such as the ESU or a hot-wire cautery.', 'Ultrasonic devices use vibration, not chemicals.'],
  'Three types: mechanical (pressure, ties, clips), thermal (ESU, laser, ultrasonic), chemical (vasoconstrictors, silver nitrate, hemostatic agents).', ref('hemostasis'));
q(N, 2, 'Which device delivers monopolar current through a stream of inert gas to coagulate wide, oozing surfaces?',
  ['Argon beam coagulator', 'Harmonic ultrasonic scalpel', 'Holmium:YAG laser', 'Hot-wire cautery'],
  ['Argon gas carries current to the tissue surface without contact.', 'Harmonic uses ultrasonic vibration.', 'Holmium is a laser.', 'Hot-wire is thermal without current.'],
  'Argon beam: non-contact coagulation of large surfaces (liver, spleen); watch for gas embolism risk in open vessels.', ref('electrosurgery'));
q(N, 3, 'During laparoscopy with the argon beam coagulator, what extra risk must the team watch for?',
  ['Rising abdominal pressure from the added gas', 'Low abdominal pressure from gas leaving the ports', 'Freezing of the tissue around the beam tip', 'Loss of the camera image when it is fired'],
  ['Argon adds gas to the closed abdomen, which can raise pressure and the risk of gas embolism; vent as needed.', 'It adds gas, not removes it.', 'It heats rather than freezes.', 'It doesn’t cut the camera image.'],
  'Argon in laparoscopy: watch insufflation pressure and vent to avoid overpressure and embolism.', ref('minimally invasive surgery'));
q(N, 1, 'During a long case, a vessel is controlled with a temporary vascular clamp. Why is the clamp time noted?',
  ['Long ischemia times can damage the tissue downstream', 'The clamp may rust if it is left too long in place', 'Anesthesia charges are based on the total clamp time', 'The clamp must be resterilized after one hour'],
  ['Prolonged clamping can cause ischemic injury, so the team tracks the time.', 'Clamps don’t rust that fast.', 'Billing isn’t the reason.', 'Clamps aren’t resterilized during the case.'],
  'Track clamp and tourniquet times and report them to the surgeon.', ref('hemostasis'));
q(N, 2, 'Which hemostasis method controls bleeding from the scalp edges during a craniotomy?',
  ['Raney clips applied with an applier', 'Bone wax pressed onto the scalp', 'Silver nitrate on the cut scalp edges', 'An Esmarch bandage around the head'],
  ['Raney clips compress the scalp edges mechanically.', 'Bone wax is for bone.', 'Silver nitrate isn’t used for scalp edges.', 'An Esmarch is for limbs.'],
  'Scalp bleeding: Raney clips; bone bleeding: bone wax.', ref('neurosurgery'));

// ───────────── I.B.18 Irrigate, suction and sponge (10)
N = 'I.B.18';
q(N, 2, 'Why is suction connected to a filter or smoke evacuator when laser or ESU smoke is suctioned?',
  ['To capture harmful plume particles before they reach the wall line', 'To make the suction stronger for removing large blood clots', 'To warm the air so that the patient stays normothermic', 'To keep the suction tubing sterile during the whole case'],
  ['In-line filters trap plume so it doesn’t contaminate the system or the room.', 'Filters don’t strengthen suction.', 'They don’t warm air.', 'They don’t sterilize tubing.'],
  'Plume capture: smoke evacuator or in-line ULPA filter.', AORN('surgical smoke safety'));
q(N, 2, 'Before irrigation is poured into the abdomen, what should the scrub check about its temperature?',
  ['That it is warm, close to body temperature', 'That it is cold, to help slow any bleeding', 'That it is room temperature, never warmed', 'That it is hot, to sterilize the cavity'],
  ['Warm irrigation helps prevent hypothermia and is gentle on tissue.', 'Cold irrigation causes hypothermia.', 'Warmed irrigation is usually preferred for cavities.', 'Hot fluid burns tissue.'],
  'Irrigate cavities with warmed solutions (about body temperature).', ref('irrigation and suction'));
q(N, 2, 'To estimate blood loss more accurately, used sponges are weighed. How is the weight converted?',
  ['Each gram over the dry weight is counted as about 1 mL of blood', 'Each gram over the dry weight is counted as about 10 mL of blood', 'The total weight of the bag is counted as the blood loss in mL', 'The dry weight is added to the canister total to get the loss'],
  ['Blood weighs about 1 g per mL, so the weight gained by the sponges approximates the blood they hold.', 'Ten mL per gram would greatly overestimate loss.', 'The dry weight of the sponges must be subtracted first.', 'Dry weight is subtracted, not added.'],
  'Sponge weighing: (wet weight − dry weight) in grams ≈ mL of blood; add canister blood (minus irrigation).', ref('irrigation and suction'));
q(N, 1, 'Which suction tip is best for removing fluid from a small, delicate area, such as in neurosurgery?',
  ['Frazier suction tip', 'Poole suction tip', 'Yankauer suction tip', 'Large bore tubing'],
  ['A Frazier tip is fine and controllable.', 'A Poole is for large abdominal volumes.', 'A Yankauer is for the mouth and larger areas.', 'Bare tubing gives no control.'],
  'Suction tip by job: Frazier (fine), Yankauer (oral/general), Poole (abdominal pools).', ref('irrigation and suction'));
q(N, 3, 'During a case, the surgeon needs a specimen of fluid for culture from the abdomen. What should the scrub do?',
  ['Aspirate it with a syringe before irrigation starts', 'Collect it from the suction canister at the end', 'Soak a lap sponge and send the whole sponge for culture', 'Irrigate first, then suction some of the mix'],
  ['A syringe sample taken before irrigation gives an undiluted, uncontaminated specimen.', 'Canister fluid is mixed and contaminated.', 'Counted sponges aren’t sent for culture.', 'Irrigation dilutes and contaminates the sample.'],
  'Take cultures before irrigation or antibiotics are applied to the site.', ref('specimen care'));
q(N, 2, 'A suction specimen trap (e.g. Lukens tube) is placed in the suction line. What is it used for?',
  ['To collect fluid or tissue specimens from the suction', 'To filter smoke from the field before it is suctioned', 'To measure the patient’s urine output during the case', 'To stop the suction when the canister becomes full'],
  ['A trap in the line catches fluid or small tissue for pathology or culture.', 'Smoke filters are different.', 'Urine output is measured from the Foley.', 'Canisters have their own shut-off.'],
  'Specimen traps collect suctioned material for testing.', ref('specimen care'));
q(N, 2, 'Why is a sponge on a stick (sponge forceps with a Raytec) used for sponging in a deep wound?',
  ['It keeps the sponge controlled and less likely to be lost', 'It absorbs more blood than a lap sponge would', 'It is cheaper than using lap sponges inside the wound', 'It lets the surgeon cut the tissue while sponging'],
  ['Mounting the small sponge keeps it controlled and visible in a deep space.', 'Laps absorb more.', 'Cost isn’t the reason.', 'Sponge sticks don’t cut.'],
  'Small sponges in deep wounds are used mounted, never loose.', ref('irrigation and suction'));
q(N, 2, 'During a total joint arthroplasty, why is pulsatile lavage used rather than pouring saline?',
  ['It cleans debris from bone more effectively', 'It warms the joint faster than pouring saline', 'It uses less fluid than pouring saline', 'It sterilizes the bone surfaces completely'],
  ['Pulsed jets dislodge blood, fat and debris from bone for better cement bonding.', 'Warming isn’t the purpose.', 'It doesn’t necessarily use less fluid.', 'It cleans but doesn’t sterilize.'],
  'Pulsatile lavage cleans bone before cementing and removes debris.', ref('orthopedic surgery'));
q(N, 1, 'When irrigation is in the field, how should the scrub use the suction?',
  ['Remove the fluid without touching tissue', 'Press the tip firmly onto the tissue', 'Leave it running in the air near the site', 'Turn it off until the case is completely over'],
  ['The tip is held in the pooled fluid, not on tissue, to avoid injury.', 'Pressing on tissue causes injury.', 'Running in air just makes noise.', 'Suction is needed to clear irrigation.'],
  'Suction pooled fluid; avoid sucking directly on tissue.', ref('irrigation and suction'));
q(N, 3, 'During a laparoscopic case, the suction-irrigator is used for a long time. What effect should the team watch for?',
  ['Loss of pneumoperitoneum as gas is suctioned out', 'A rise in the CO₂ tank pressure inside the insufflator', 'Fogging of the drapes outside the patient', 'Heating of the irrigation inside the abdomen'],
  ['Suction removes CO₂ along with fluid, so the working space can collapse.', 'Tank pressure isn’t affected.', 'Drape fogging isn’t a concern.', 'Irrigation doesn’t heat inside.'],
  'Laparoscopic suction removes gas too; use it in short bursts.', ref('minimally invasive surgery'));

// ───────────── I.B.19 Monitor medication and solution use (8)
N = 'I.B.19';
q(N, 2, 'Why does the scrub keep track of how much local anesthetic has been injected?',
  ['So the total dose can be documented and kept under the safe maximum', 'So the scrub can order more from the pharmacy for the next case on the list', 'So the surgeon knows how much to bill for at the end of the case', 'So the scrub can return any leftover to the original vial'],
  ['Totals are reported for documentation and to prevent local anesthetic toxicity.', 'Restocking isn’t the reason.', 'Billing isn’t the scrub’s concern.', 'Nothing is returned to a vial.'],
  'Report medication amounts given from the field to the circulator.', AORN('medication safety'));
q(N, 3, 'During an operative hysteroscopy with a non-electrolyte fluid, the fluid deficit reaches 1,000 mL. What is the concern?',
  ['Fluid overload and low sodium from absorbed fluid', 'Dehydration because too little fluid has been used', 'Hypothermia because the fluid is warmed too much', 'Air embolism because the fluid is too dense'],
  ['Absorbed hypotonic fluid can cause fluid overload and hyponatremia; the surgeon is told and limits are followed.', 'The issue is too much absorption, not too little use.', 'Warmed fluid doesn’t cause hypothermia.', 'Density isn’t the issue.'],
  'Report fluid deficits at set intervals; stop at the limit for the fluid used.', ref('gynecologic surgery'));
q(N, 2, 'At the end of a cystoscopy, why is the irrigation used reported?',
  ['So intake and output can be calculated accurately', 'So the pharmacy can charge for each bag used', 'So the scrub can reorder the same fluid next time', 'So the surgeon can change irrigation types next time'],
  ['Large irrigation volumes affect fluid balance and output measurement.', 'Charging isn’t the main purpose.', 'Reordering isn’t the main purpose.', 'Fluid choice isn’t based on that.'],
  'Track irrigation in and out for fluid balance.', ref('genitourinary surgery'));
q(N, 2, 'During a case, the surgeon uses topical epinephrine pledgets in the nose. Why should the scrub tell anesthesia?',
  ['Absorbed epinephrine can raise heart rate and blood pressure', 'Absorbed epinephrine makes the patient sleep more deeply', 'Absorbed epinephrine lowers the body temperature very quickly', 'Absorbed epinephrine reverses the muscle relaxant drugs'],
  ['Systemic absorption can cause tachycardia, hypertension or arrhythmias.', 'It doesn’t deepen sedation.', 'It doesn’t rapidly lower temperature.', 'It doesn’t reverse relaxants.'],
  'Report vasoconstrictor use and amounts to anesthesia.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, vasoconstrictors');
q(N, 1, 'The surgeon asks how much antibiotic irrigation has been used so far. What does the scrub need to know?',
  ['The amount poured from the measured pitcher', 'The number of empty bottles on the floor so far', 'The size of the irrigation syringe used', 'The time the irrigation bottle was first opened'],
  ['A graduated pitcher lets the scrub report exact amounts.', 'Counting bottles is less accurate.', 'Syringe size doesn’t show total volume.', 'Time doesn’t show volume.'],
  'Measure and track all solutions used on the field.', ref('irrigation and suction'));
q(N, 3, 'During a liposuction case using tumescent solution with lidocaine, why is the total volume infused tracked?',
  ['To keep the total lidocaine dose within safe limits', 'To make sure the fat is fully removed by the cannula', 'To calculate how much blood the patient will need', 'To set the right temperature on the infusion warmer'],
  ['Tumescent fluid contains lidocaine, so the infused volume determines the total dose.', 'Volume doesn’t prove fat removal.', 'Transfusion isn’t calculated this way.', 'Temperature isn’t the reason.'],
  'Tumescent solutions: track volume to keep lidocaine within dose limits.', ref('plastic surgery'));
q(N, 2, 'At the end of a case, the circulator asks the scrub how much heparinized saline was used. Why?',
  ['Heparin is a drug, so the amount given is documented', 'Heparinized saline is costly and must be charged for', 'Leftover heparin is returned to the pharmacy', 'The volume is used to estimate the patient’s urine output'],
  ['Any medication given, including heparin in irrigation, is documented.', 'Cost isn’t the reason.', 'Field drugs aren’t returned.', 'It isn’t used to estimate urine.'],
  'Document medications given from the field, including those in irrigation.', AORN('medication safety'));
q(N, 2, 'Antibiotic powder is mixed into bone cement on the field. What should be reported to the circulator?',
  ['The antibiotic’s name and the amount added', 'Only the brand name of the bone cement used', 'Nothing, since bone cement isn’t a medication', 'Only the time the cement was mixed'],
  ['An antibiotic added to cement is a medication given to the patient, so the drug and amount are documented.', 'The added drug must be recorded too.', 'The antibiotic in it is a medication.', 'The mixing time alone isn’t enough.'],
  'Medications added on the field (to cement, irrigation or grafts) are reported and documented.', AORN('medication safety'));
// ───────────── I.B.20 Implants (10)
N = 'I.B.20';
q(N, 2, 'Who should handle implants such as total joint components on the field?',
  ['As few people as possible, with fresh gloves if needed', 'Everyone on the team, so all can check the size', 'Only the circulator, using clean but bare hands', 'The surgeon only, even after it has been dropped'],
  ['Minimal handling reduces contamination; some surgeons change gloves before handling implants.', 'More handling adds contamination risk.', 'Bare hands never touch sterile implants.', 'A dropped implant isn’t used.'],
  'Handle implants minimally and keep them covered until use.', AORN('implants'));
q(N, 2, 'A sterile implant is dropped on the floor. What should be done?',
  ['Do not use it; open a replacement and keep the dropped one for records', 'Rinse it in saline and use it, since it was only briefly on the floor', 'Flash sterilize it and use it, since it is the only size', 'Wipe it with alcohol and then give it to the surgeon'],
  ['A dropped implant is contaminated and isn’t used; it is kept and documented per policy.', 'Rinsing doesn’t sterilize.', 'Immediate-use sterilization of implants is avoided except in documented emergencies.', 'Alcohol doesn’t sterilize.'],
  'Contaminated implants are replaced, and the event is documented.', AORN('implants'));
q(N, 2, 'Before a hernia mesh is opened, what should the scrub confirm with the surgeon?',
  ['The type and size of mesh wanted', 'The colour of the mesh packaging', 'The name of the mesh sales rep', 'The price of the mesh on the card'],
  ['Mesh comes in many types and sizes; opening the wrong one wastes an implant.', 'Packaging colour isn’t a check.', 'The rep isn’t a verification.', 'Price isn’t a check.'],
  'Verify implant type and size with the surgeon before opening.', AORN('implants'));
q(N, 3, 'During a TKA, the femoral component is labeled “right” and the patient is having a left knee replaced. What should the scrub do?',
  ['Stop and tell the surgeon before it is opened', 'Open it, since femoral components fit both sides', 'Open it and let the surgeon decide on the field', 'Swap the label so it matches the correct side'],
  ['Many knee components are side-specific; a mismatch is raised before opening.', 'Side-specific parts don’t fit both knees.', 'Opening the wrong implant wastes it and risks error.', 'Labels must never be altered.'],
  'Check side, size and type on implants against the plan.', AORN('implants'));
q(N, 2, 'Where is implant information recorded after the case?',
  ['In the intraop record and implant log', 'On a sticky note on the instrument tray', 'On the count sheet with the sponges', 'In the surgeon’s private office notes'],
  ['Implant stickers with lot and serial numbers go in the record and implant log for tracking.', 'Notes on trays get lost.', 'The count sheet isn’t the implant record.', 'The official record is the hospital chart.'],
  'Document implants (manufacturer, type, size, lot, serial) in the patient’s record.', AORN('implants'));
q(N, 2, 'An orthopedic screw has been taken out of the patient during a revision. Can it be put back in?',
  ['No; an explanted device isn’t reimplanted', 'Yes, if it is rinsed in saline first', 'Yes, if it is flash sterilized right away', 'Yes, if the surgeon says it looks fine'],
  ['Explanted devices aren’t reused; they are handled per policy (pathology, return, or disposal).', 'Rinsing doesn’t make it safe.', 'Explants aren’t resterilized for reuse.', 'Looks don’t make it safe.'],
  'Explants are never reimplanted; handle them per facility policy.', AORN('implants'));
q(N, 1, 'Which item must be checked on an implant package before it is opened?',
  ['The expiration date', 'The weight of the box', 'The colour of the label', 'The country of shipping'],
  ['An expired implant isn’t used.', 'Weight isn’t a safety check.', 'Label colour isn’t a check.', 'Shipping origin isn’t a check.'],
  'Check implant type, size, side, expiration and package integrity.', AORN('implants'));
q(N, 3, 'Before a breast implant is opened, why does the scrub confirm both size and profile?',
  ['Implants come in many sizes and shapes and the wrong one is wasted', 'Implants come in one size, and only the shell colour changes', 'Implants are reusable, so any size can be opened first', 'Implants are stored loose and need sorting first by the scrub'],
  ['Volume, profile and shape vary, so both are confirmed against sizers or the plan.', 'They come in many sizes.', 'Implants are single-use.', 'They come individually packaged.'],
  'Confirm all implant variables (size, profile, shape, fill) before opening.', ref('plastic surgery'));
q(N, 2, 'During an ORIF, the surgeon wants a 3.5 mm cortical screw. The scrub hands a 4.0 mm cancellous screw by mistake. Why does this matter?',
  ['Screw types and sizes are designed for different bone and holes', 'All screws are the same, so it doesn’t matter at all which is used', 'Only the screw’s color is different between the two of them', 'The screw length is the only thing that really matters'],
  ['Cortical and cancellous screws have different threads and diameters for their bone type and drilled hole.', 'They differ in design.', 'Color isn’t the difference.', 'Diameter and thread matter too.'],
  'Verify screw type, diameter and length before passing.', ref('orthopedic surgery'));
q(N, 2, 'An implant is opened, but the surgeon decides not to use it. What should happen?',
  ['Document it as opened and handle it per policy', 'Rewrap it and return it to the supply shelf', 'Give it to another patient later that same day', 'Throw it away without recording it'],
  ['Opened implants can’t be returned to stock and are documented as wasted or returned per policy.', 'Once opened it is no longer sterile stock.', 'It can’t be used for another patient.', 'Implant waste is recorded.'],
  'Opened, unused implants are documented and handled by policy.', AORN('implants'));

// ───────────── I.B.21 Grafts (12)
N = 'I.B.21';
q(N, 1, 'Which graft type is tissue from an identical twin?',
  ['Isograft', 'Allograft', 'Xenograft', 'Autograft'],
  ['An isograft comes from a genetically identical twin.', 'An allograft is from another, non-identical human.', 'A xenograft is from another species.', 'An autograft is from the same person.'],
  'Graft types: autograft (self), isograft (identical twin), allograft (same species), xenograft (other species).', ref('grafts'));
q(N, 2, 'How should a harvested autograft vein be kept until it is used?',
  ['In a labeled basin with an appropriate solution', 'Dry on the Mayo stand, ready for the surgeon to use', 'In formalin, so that it doesn’t break down', 'Wrapped in a dry lap sponge on the back table'],
  ['The graft is kept moist in the solution the surgeon chooses, labeled so it isn’t discarded.', 'Drying damages the tissue.', 'Formalin kills tissue; it is for specimens.', 'A dry sponge dries the graft.'],
  'Autografts: keep moist, labeled, and clearly separate from specimens.', ref('grafts'));
q(N, 3, 'An autograft bone and a pathology specimen are both on the back table. What is the main risk, and how is it prevented?',
  ['Mixing them up; label each and keep them apart', 'Losing heat; cover both of them with warm towels', 'Drying out; soak both in the same saline', 'Counting errors; add both to the sponge count'],
  ['A graft sent to pathology, or a specimen put back in the patient, is a serious error; clear labels and separation prevent it.', 'Warmth isn’t the main issue.', 'Soaking together increases mix-up risk.', 'They aren’t counted as sponges.'],
  'Separate and label grafts and specimens on the field.', ref('grafts'));
q(N, 2, 'What is the purpose of a tissue bank record for an allograft?',
  ['It links the graft to its donor for tracing', 'It shows the price of the graft for billing', 'It shows which surgeon ordered the graft', 'It lists the sterilizer load the graft was in'],
  ['Traceability lets problems be linked back to the donor and other recipients.', 'Billing isn’t the purpose.', 'Ordering surgeon isn’t the key purpose.', 'Allografts are processed by the tissue bank, not hospital sterilizers.'],
  'Allograft records: tissue ID, expiration, storage, and recipient documentation.', AORN('tissue handling'));
q(N, 2, 'Where are frozen allografts kept until they are used?',
  ['In a monitored freezer at the temperature the bank specifies', 'On a shelf in the OR core at room temperature until needed', 'In the blanket warmer so that they are ready to use', 'In a refrigerator with the medications for the day'],
  ['Tissue must be stored at the specified temperature with monitoring and logs.', 'Room temperature storage spoils frozen tissue.', 'Warming before use is done per instructions, not in a blanket warmer.', 'Medication refrigerators aren’t for tissue.'],
  'Store tissue per the tissue bank instructions with temperature monitoring.', AORN('tissue handling'));
q(N, 2, 'A bone graft is harvested from the patient’s iliac crest. What type of graft is this?',
  ['Autograft', 'Allograft', 'Xenograft', 'Synthetic'],
  ['Tissue from the patient’s own body is an autograft.', 'Allograft is from another person.', 'Xenograft is from another species.', 'Synthetic grafts are man-made.'],
  'Iliac crest bone graft is a common autograft.', ref('grafts'));
q(N, 3, 'For a full-thickness skin graft, how is the donor site usually managed?',
  ['It is closed primarily with sutures', 'It is left open to heal on its own', 'It is covered with a split-thickness graft', 'It is packed with gauze for weeks'],
  ['Full-thickness donor sites (e.g. groin, behind the ear) are small and closed directly.', 'Leaving it open heals slowly; it is closed.', 'Usually a direct closure is enough.', 'Packing isn’t used.'],
  'FTSG donor sites are closed primarily; STSG donor sites heal by re-epithelialization.', ref('plastic surgery'));
q(N, 2, 'Which graft is an example of a synthetic bone graft substitute?',
  ['Calcium phosphate granules', 'Iliac crest bone graft', 'Freeze-dried donor bone graft', 'Porcine skin dressing'],
  ['Calcium phosphate or calcium sulfate products are man-made bone substitutes.', 'Iliac crest bone is autograft.', 'Freeze-dried donor bone is allograft.', 'Porcine skin is a xenograft.'],
  'Synthetic bone substitutes: calcium phosphate, calcium sulfate, bioactive glass.', ref('grafts'));
q(N, 2, 'Which graft is often used as a temporary biologic dressing for burns?',
  ['Porcine xenograft', 'Calcium sulfate pellets', 'Saphenous vein graft', 'Dacron tube graft'],
  ['Pig skin can cover a burn temporarily until autograft is possible.', 'Calcium sulfate is a bone substitute.', 'Saphenous vein is a vascular autograft.', 'Dacron is a synthetic vascular graft.'],
  'Temporary burn coverage: porcine xenograft or cadaver allograft.', ref('plastic surgery'));
q(N, 3, 'During a CABG, the left internal mammary artery is used as a graft. What kind of graft is it?',
  ['An arterial autograft', 'A venous allograft', 'A synthetic tube graft', 'A porcine xenograft'],
  ['The LIMA is the patient’s own artery, an autograft, often left attached at its origin.', 'It is arterial and from the patient.', 'It isn’t synthetic.', 'It isn’t animal tissue.'],
  'CABG conduits: LIMA (arterial autograft), saphenous vein, radial artery.', ref('cardiac surgery'));
q(N, 2, 'An allograft tendon is thawed for an ACL reconstruction. What should be checked before it is opened?',
  ['Package integrity, expiration and tissue ID', 'Its weight compared with the patient’s tendon', 'The surgeon’s signature on the outer box', 'The color of the tissue through the package'],
  ['As with implants, package, expiry and identification are verified and documented.', 'Weight isn’t a check.', 'A signature isn’t required on the box.', 'Color isn’t the standard check.'],
  'Verify allografts like implants: ID, expiry, package and storage record.', AORN('tissue handling'));
q(N, 2, 'Why is a harvested skin graft kept moist until it is applied?',
  ['Drying kills the cells and the graft fails', 'Moisture makes the graft larger to cover more', 'Moisture keeps the graft sterile on the field', 'Drying makes the graft too heavy to handle'],
  ['Desiccation damages graft cells and prevents take.', 'Moisture doesn’t enlarge it; meshing does.', 'Moisture doesn’t sterilize it.', 'Drying doesn’t make it heavier.'],
  'Keep grafts moist (saline-moistened sponge) and labeled until use.', ref('plastic surgery'));

write('intraop-b16');
