// Run from repo root: node scripts/authoring/equipment-b7.mjs content-batches
// Equipment batch 7 (bank doubling): II.B.1 troubleshooting (26), II.B.3 enzymatic cleaners (11),
// II.B.4 separating instruments (8), II.B.5 transport to decontamination (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json', initialKeys: [45, 45, 45, 45] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const ST79 = (topic) => `AAMI ST79, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── II.B.1 Troubleshooting (26)
let N = 'II.B.1';
q(N, 2, 'The bipolar forceps won’t coagulate when the surgeon presses the pedal. What should be checked?',
  ['The tips, the cord connection and that the bipolar output is set', 'The return electrode pad on the patient’s thigh for good contact', 'The suction canister level and the tubing for kinks or clots', 'The insufflator pressure and the CO₂ tank level on the cart'],
  ['Charred tips, a loose cord or a wrong output or pedal setting stop bipolar from working.', 'Bipolar doesn’t use a return pad.', 'Suction doesn’t affect bipolar.', 'Insufflation doesn’t affect bipolar.'],
  'Bipolar troubleshooting: clean tips, secure cord, correct output and pedal, power setting.', F('electrosurgery'));
q(N, 3, 'An ultrasonic (harmonic) device shows a handpiece or blade error at the start of a case. What is a common fix?',
  ['Re-tighten the blade with its torque wrench, or replace the handpiece', 'Turn the generator power to the highest level to overcome the error', 'Soak the handpiece in saline for a few minutes, then try again', 'Tape over the error light so that the case can start on time as planned'],
  ['A loose blade or faulty handpiece triggers errors; tightening with the supplied wrench or changing the handpiece usually resolves it.', 'Power level doesn’t fix a connection error.', 'Soaking can damage it.', 'Ignoring an error is unsafe.'],
  'Follow the manufacturer’s troubleshooting steps for energy devices.', F('energy devices'));
q(N, 2, 'A pneumatic drill is running weakly. What should be checked?',
  ['The gas supply pressure, regulator setting and hose', 'The battery charge level and the battery latch on the handle', 'The ESU return pad and its connection to the generator', 'The light source intensity and the fiber-optic cable'],
  ['Pneumatic tools depend on correct pressure and an intact, unkinked hose.', 'Pneumatic drills don’t use batteries.', 'The ESU isn’t related.', 'The light source isn’t related.'],
  'Pneumatic power: tank or wall supply, regulator pressure, hose integrity.', F('power equipment'));
q(N, 2, 'The drill bit wobbles as the drill runs. What is the likely cause?',
  ['The bit isn’t fully seated and locked in the chuck', 'The drill speed is set too low for that bit', 'The bone is too soft for the size of drill bit that was chosen', 'The irrigation is cooling the bit too quickly'],
  ['A bit not fully inserted and locked will wobble and can break or fly out.', 'Speed doesn’t cause wobble like this.', 'Bone density isn’t the cause.', 'Irrigation doesn’t make a bit wobble.'],
  'Seat and lock bits and blades fully; test before passing.', F('power equipment'));
q(N, 2, 'During a total joint case, the saw blade is cutting slowly and getting very hot. What should be done?',
  ['Replace the dull blade with a new one', 'Press harder on the saw to cut faster', 'Stop irrigating so the blade cuts better', 'Raise the air pressure to the maximum'],
  ['A dull blade cuts poorly and generates heat that can damage bone; it is replaced.', 'More force increases heat and risk.', 'Irrigation cools bone and blade.', 'Raising pressure above the IFU is unsafe.'],
  'Dull blades: replace; use irrigation to reduce thermal injury.', F('power equipment'));
q(N, 2, 'The laparoscopic monitor shows “no signal.” What should be checked first?',
  ['The video cable connections and the monitor’s input setting', 'The insufflator’s pressure setting and gas flow rate', 'The light cable and the brightness of the light source', 'The patient’s position and the camera port placement on the abdomen'],
  ['“No signal” means the monitor isn’t receiving video: check camera cables and the selected input.', 'Insufflation doesn’t affect the video signal.', 'A light problem gives a dark image, not “no signal.”', 'Position doesn’t cause a lost signal.'],
  'Video chain: camera head → camera control unit → cable → monitor input.', F('minimally invasive surgery'));
q(N, 1, 'The laparoscopic image is blurry. What is a quick first check?',
  ['Adjust the focus and clean the lens', 'Turn up the insufflation pressure to 20', 'Change the ESU power settings', 'Raise the OR table height a little'],
  ['Focus and a clean, unfogged lens usually fix blur.', 'Pressure doesn’t focus the image.', 'ESU settings don’t affect focus.', 'Table height doesn’t affect focus.'],
  'Blurry image: focus, lens cleanliness, fogging.', F('minimally invasive surgery'));
q(N, 3, 'The insufflator’s tubing filter becomes wet with fluid during a case. What should be done?',
  ['Replace the tubing and filter, since fluid may flow back toward the unit', 'Keep using it, since the filter is designed to hold fluid', 'Raise the flow rate to blow the fluid back into the abdomen', 'Disconnect the wet filter and connect the tubing straight to the port instead'],
  ['A wet filter means fluid has backed up; it is replaced to protect the patient and the insufflator.', 'A wet filter isn’t meant to keep working.', 'Blowing fluid back is unsafe.', 'Removing the filter risks contamination and damage.'],
  'Prevent backflow: keep the insufflator above the patient and replace wet filters.', F('minimally invasive surgery'));
q(N, 2, 'The light source bulb fails during a laparoscopy. What is the usual response?',
  ['Switch to the backup lamp or replace the light source', 'Continue the case using the OR overhead lights', 'Turn up the camera gain to make up for the light loss', 'Shine a headlight into the port to light the abdomen'],
  ['Many units have a backup lamp; otherwise a working unit is brought in.', 'Overhead lights can’t light the inside of the abdomen.', 'Camera gain can’t replace the light source.', 'A headlight can’t light the abdomen through a port.'],
  'Know where backup lamps and spare units are before the case.', F('minimally invasive surgery'));
q(N, 2, 'The surgeon presses the laser footswitch, but the laser won’t fire. What should be checked?',
  ['That it is in ready mode, the fiber is connected and the key is on', 'That it is in standby mode, which is needed to fire the beam', 'That the room lights are off, since bright room light stops the laser beam', 'That the smoke evacuator is off, since it blocks the beam'],
  ['Lasers fire only from ready mode with a connected fiber and enabled key; standby prevents firing.', 'Standby stops firing.', 'Room lighting doesn’t stop it.', 'The evacuator doesn’t block the beam.'],
  'Laser modes: standby (safe) and ready (fires on footswitch).', AORN('laser safety'));
q(N, 3, 'Before a holmium laser case, the fiber tip looks chipped. Why does this matter?',
  ['A damaged tip can scatter energy, damaging the scope or tissue', 'A damaged tip makes the laser fire at a much lower wavelength than set', 'A damaged tip turns the laser into a cutting ESU blade', 'A damaged tip only matters if the patient is awake'],
  ['Damaged fibers deliver energy unpredictably and can burn the scope channel or tissue; inspect, cleave or replace per the maker.', 'Wavelength doesn’t change.', 'It doesn’t become an ESU.', 'It matters in every case.'],
  'Inspect laser fibers before use; never use a damaged fiber.', AORN('laser safety'));
q(N, 2, 'During a robotic case, the system doesn’t recognize an instrument that has been inserted. What should be done?',
  ['Remove and reseat it, then follow the on-screen instructions', 'Force it further into the robotic arm until it finally clicks into place', 'Turn the whole robot off and back on during the case', 'Use the instrument anyway, since it is the right one'],
  ['Reseating usually fixes recognition; follow the system prompts and the maker’s troubleshooting.', 'Forcing can damage the arm.', 'A full restart isn’t the first step.', 'An unrecognized instrument can’t be controlled safely.'],
  'Know the robot’s basic troubleshooting and emergency undocking.', F('robotic surgery'));
q(N, 3, 'A blanket warming cabinet reads well above its usual set point. What should be done?',
  ['Don’t use the blankets, and report the cabinet for repair', 'Use the blankets, since warmer is better for the patient', 'Wrap the blankets around the patient’s head first', 'Turn the cabinet off and then use the blankets on the patient right away'],
  ['Overheated blankets can burn patients; the cabinet is taken out of service and checked.', 'Too-hot blankets cause burns.', 'The head is especially at risk.', 'The blankets may still be too hot.'],
  'Warming cabinets: set limits per policy and manufacturer, with temperature logs.', AORN('hypothermia prevention'));
q(N, 2, 'A team member feels a tingle or shock when touching a piece of equipment. What should be done?',
  ['Stop using it, unplug it, tag it and report it to biomedical engineering', 'Keep using it, but only while wearing two pairs of gloves for protection', 'Move it to a different outlet and keep using it for the case', 'Wipe it with alcohol to remove the static and carry on'],
  ['A shock suggests current leakage; the device is removed from service immediately.', 'Gloves don’t make faulty equipment safe.', 'Another outlet doesn’t fix a faulty device.', 'Alcohol is flammable and doesn’t fix a fault.'],
  'Remove any device that shocks, sparks or smells hot; tag and report it.', F('electrical safety'));
q(N, 2, 'Why are household extension cords not used in the OR?',
  ['They can overheat, cause trips and lack hospital-grade safety', 'They are too short to reach the back of the OR', 'They make the equipment work faster than intended', 'They interfere with the overhead surgical lights and the video monitors'],
  ['Non–hospital-grade cords add fire, shock and trip hazards.', 'Length isn’t the issue.', 'They don’t speed equipment.', 'Interference isn’t the main issue.'],
  'Use hospital-grade plugs and cords; avoid extension cords and cord clutter.', F('electrical safety'));
q(N, 2, 'Irrigation fluid spills onto an electrical unit during a case. What should be done?',
  ['Turn it off, unplug it and have it checked before use', 'Wipe the top dry and keep using it as before', 'Turn up its power so that it dries out more quickly inside', 'Cover it with a towel and continue the case'],
  ['Fluid can short-circuit electronics and cause shock or fire; the unit is checked first.', 'Fluid may have entered the unit.', 'More power raises the risk.', 'Covering it doesn’t remove the hazard.'],
  'Liquids and electrical devices: power off, unplug, inspect.', F('electrical safety'));
q(N, 2, 'During knee arthroscopy, the joint isn’t distending well. What should be checked?',
  ['The fluid bags, clamps, pump pressure and outflow', 'The ESU return pad on the thigh and the ESU power settings', 'The light source bulb and the white balance', 'The patient’s blood pressure cuff and its tubing'],
  ['Poor distension comes from empty bags, closed clamps, low pressure or too much outflow.', 'ESU doesn’t distend the joint.', 'Light doesn’t distend the joint.', 'The BP cuff isn’t related.'],
  'Arthroscopy fluid: bags, inflow tubing, pump settings, outflow.', F('orthopedic surgery'));
q(N, 2, 'An endoscopic stapler won’t fire. What should be checked first?',
  ['The safety lock and that the cartridge is loaded correctly', 'The insufflator pressure and the port valve settings on the trocars', 'The camera focus and the light cable connection', 'The patient’s position and the table tilt angle'],
  ['A safety lock or an improperly seated cartridge prevents firing.', 'Insufflation doesn’t affect firing.', 'Camera settings don’t affect firing.', 'Position doesn’t affect firing.'],
  'Know each stapler’s safety and reload steps.', F('stapling devices'));
q(N, 1, 'A clip applier jams with a clip in its jaws. What should be done?',
  ['Remove it from the field and reload or replace it', 'Force the handle closed to free the jammed clip', 'Hit the applier on the Mayo stand to clear it', 'Pass it to the surgeon and let them free the jammed clip'],
  ['A jammed applier is removed, cleared or replaced without forcing it in the patient.', 'Forcing can misfire or drop clips.', 'Striking it can damage it or drop the clip.', 'The scrub manages it off the field.'],
  'Never force a jammed device; replace it.', F('stapling devices'));
q(N, 3, 'An electric dermatome is cutting an uneven skin graft. What may help?',
  ['Check the blade is installed correctly and the skin is lubricated', 'Turn the thickness setting up to its very maximum setting on the dial', 'Press the dermatome very hard into the donor skin', 'Wet the dermatome motor with saline to cool it down'],
  ['A correctly seated blade, set thickness and lubricated, taut skin give an even graft.', 'Maximum thickness changes graft depth, not evenness.', 'Too much pressure gives irregular depth.', 'Wetting the motor can damage it.'],
  'Dermatome: correct blade, thickness and width settings, mineral oil, taut skin.', F('plastic surgery'));
q(N, 3, 'A hydrogen peroxide gas plasma cycle cancels. What is a common cause?',
  ['Moisture or cellulose (paper, linen) in the load', 'Too many stainless steel instruments in the load', 'Using Tyvek pouches instead of cotton wrappers', 'Loading the chamber with heat-sensitive items'],
  ['Moisture and cellulose absorb peroxide and cancel cycles; items must be dry and cellulose-free.', 'Steel isn’t the usual cause.', 'Tyvek is the correct packaging.', 'Heat-sensitive items are what this method is for.'],
  'Low-temperature H₂O₂: dry items, no cellulose (linen, paper, gauze), approved packaging.', ST79('low-temperature sterilization'));
q(N, 1, 'An intraoperative Doppler gives no signal. What is a simple first check?',
  ['Sterile gel on the probe and the unit’s volume and battery', 'The ESU power setting and the return pad placed on the patient’s leg', 'The CO₂ tank on the insufflator and its regulator', 'The microscope’s balance and its brake locks'],
  ['Doppler needs coupling gel, a charged unit and the volume turned up.', 'ESU isn’t related.', 'Insufflation isn’t related.', 'The microscope isn’t related.'],
  'Doppler: gel, battery, volume, probe angle.', F('peripheral vascular surgery'));
q(N, 1, 'A headlight is dim at the start of a case. What should be checked?',
  ['The light cable, the source intensity and the bulb', 'The surgeon’s glove size and how well it fits on the hand', 'The ESU return pad and its contact on the skin', 'The suction tubing and the canister level'],
  ['Headlights depend on the cable, source and bulb, like other fiber-optic lights.', 'Gloves aren’t related.', 'The ESU isn’t related.', 'Suction isn’t related.'],
  'Check headlights and spare bulbs before the surgeon scrubs.', F('surgical lights'));
q(N, 2, 'During a thyroidectomy, the nerve monitor suddenly shows no response. What equipment problem should be checked?',
  ['That the electrodes on the tube or skin are still connected', 'That the ESU power is high enough to stimulate the nerve', 'That the insufflator has enough gas pressure for the endotracheal tube', 'That the overhead lights aren’t shining on the monitor'],
  ['Lost signal often means a displaced tube electrode or a loose lead; the surgeon and anesthesia are told.', 'The ESU doesn’t stimulate nerves for monitoring.', 'There is no insufflation.', 'Lighting doesn’t affect the signal.'],
  'Nerve monitoring: check leads, tube position, ground and stimulator.', F('otorhinolaryngologic surgery'));
q(N, 1, 'An overhead surgical light keeps drifting out of position. What should be done?',
  ['Adjust the arm tension if allowed, or report it for repair', 'Tape the light handle up to the ceiling boom so that it stays put', 'Have the circulator hold it for the case', 'Ignore it, since lights always move'],
  ['Drifting lights need arm adjustment or biomedical repair.', 'Tape isn’t a fix.', 'Holding a light all case isn’t practical.', 'A drifting light is a fault.'],
  'Report equipment that won’t stay positioned.', F('surgical lights'));
q(N, 2, 'A water-circulating warming mattress isn’t warming. What should be checked?',
  ['The water level, the hose connections and the setting', 'The ESU return pad and the power cord leading to the ESU unit', 'The OR thermostat and the air vent in the ceiling', 'The patient’s gown and the blanket over the legs'],
  ['These units need enough water, connected hoses and the right setting.', 'The ESU isn’t related.', 'Room temperature doesn’t heat the mattress.', 'Linen doesn’t heat the mattress.'],
  'Check warming devices before the patient lies on them.', AORN('hypothermia prevention'));

// ───────── II.B.3 Enzymatic cleaners (11)
N = 'II.B.3';
q(N, 2, 'Which enzymes in an enzymatic cleaner break down fats and starches?',
  ['Lipase (fats) and amylase (starches)', 'Protease (fats) and lipase (starches)', 'Amylase (fats) and protease (starches)', 'Catalase (fats) and pepsin (starches)'],
  ['Lipase digests fats; amylase digests starches; protease digests proteins.', 'Protease digests protein.', 'This mixes them up.', 'These aren’t typical cleaner enzymes for these soils.'],
  'Enzymes: protease (protein/blood), lipase (fat), amylase (starch).', ST79('cleaning agents'));
q(N, 2, 'Why are enzymatic detergents for instruments usually close to neutral pH?',
  ['To clean without corroding or staining instruments', 'To sterilize the instruments while they soak', 'To make the solution foam up as much as it possibly can', 'To dissolve any rust that is on the instruments'],
  ['Neutral pH protects instrument metal and finishes while enzymes work.', 'Cleaners don’t sterilize.', 'High foam isn’t wanted.', 'They aren’t rust removers.'],
  'Use cleaning agents compatible with instrument materials, per the IFU.', ST79('cleaning agents'));
q(N, 2, 'Why are low-foaming detergents preferred for manual cleaning?',
  ['So instruments can be seen under the water while brushing', 'So that more of the solution clings to the instrument surface', 'So the solution lasts for several days in the sink', 'So the detergent also disinfects as it foams up'],
  ['Foam hides instruments and sharps and reduces brushing effectiveness.', 'Foam isn’t needed for contact.', 'Solutions are changed per the IFU.', 'Foam doesn’t disinfect.'],
  'Low-foam detergents improve visibility and safety in the sink.', ST79('manual cleaning'));
q(N, 3, 'Why shouldn’t an enzymatic solution be mixed with very hot water?',
  ['High heat can deactivate the enzymes', 'High heat makes the enzymes sterilize', 'High heat makes the solution too foamy', 'High heat makes it safe to skip rinsing'],
  ['Enzymes are proteins and lose activity above their recommended temperature range.', 'Heat doesn’t make them sterilize.', 'Foaming isn’t the main issue.', 'Rinsing is always needed.'],
  'Use enzymatic solutions at the temperature on the label.', ST79('cleaning agents'));
q(N, 3, 'After cleaning with detergent, what water is often recommended for the final rinse of instruments?',
  ['Treated (critical) water, such as deionized or RO water', 'Tap water that has been left standing in the sink basin overnight', 'Normal saline, to match the patient’s tissue fluids', 'Hydrogen peroxide, to remove the last of the detergent'],
  ['Treated water avoids leaving minerals or residues that spot and stain instruments.', 'Standing water may grow microbes.', 'Saline corrodes instruments.', 'Peroxide isn’t a rinse.'],
  'Water quality matters at each stage of processing (AAMI guidance).', ST79('water quality'));
q(N, 2, 'Right after a flexible endoscope is used, what pre-cleaning is done at the bedside?',
  ['Wipe the outside and suction enzymatic solution through the channels', 'Soak the whole scope in a basin of normal saline until it reaches decontamination', 'Coil the scope tightly and leave it dry until the next morning', 'Put the scope straight into the steam sterilizer as it is'],
  ['Immediate pre-cleaning keeps soil from drying in the channels.', 'Saline isn’t used and can damage it.', 'Drying soil is the problem to avoid.', 'Most flexible scopes can’t be steam sterilized, and must be cleaned first.'],
  'Flexible endoscopes: bedside pre-clean, leak test, manual clean, HLD or sterilization per IFU.', ST79('flexible endoscope processing'));
q(N, 2, 'What happens if an enzymatic cleaner is mixed too weak or too strong?',
  ['Too weak cleans poorly; too strong can leave residue', 'Too weak sterilizes; too strong disinfects only', 'Both strengths work equally well in all cases', 'Too weak foams very heavily; too strong never foams at all'],
  ['Incorrect dilution reduces cleaning or leaves residue on instruments.', 'Neither strength sterilizes.', 'Dilution matters.', 'Foaming isn’t the main effect.'],
  'Measure detergents accurately per the IFU.', ST79('cleaning agents'));
q(N, 2, 'Which brushes are used to clean instrument lumens?',
  ['Soft brushes sized to fit the lumen', 'Wire brushes that scrape out the lumen firmly', 'Any brush at all, as long as it is stiff', 'Toothbrushes bought from the gift shop'],
  ['Brushes must be the right size and material to reach the whole lumen without damage.', 'Wire brushes damage instruments.', 'Wrong-size brushes miss soil.', 'Household brushes aren’t appropriate.'],
  'Match brush diameter and length to the lumen; clean or replace brushes per policy.', ST79('manual cleaning'));
q(N, 2, 'Why must detergent be rinsed thoroughly off instruments?',
  ['Residue can cause tissue reactions and staining', 'Residue makes instruments sterile for longer', 'Residue makes the box locks open more easily', 'Residue helps steam reach the instrument faster'],
  ['Leftover detergent can react with tissue or interfere with sterilization.', 'Residue doesn’t extend sterility.', 'Lubricant, not detergent, helps hinges.', 'Residue can block steam contact.'],
  'Rinse thoroughly after cleaning to remove all detergent.', ST79('manual cleaning'));
q(N, 1, 'What should be checked on an enzymatic product before it is used?',
  ['The expiration date and the storage conditions', 'The color of the bottle and the brand logo', 'Whether it smells strong enough to work', 'Whether it is the cheapest one available on the shelf'],
  ['Expired or poorly stored enzymes may not work.', 'Color and branding don’t show effectiveness.', 'Smell isn’t a quality check.', 'Price isn’t a check.'],
  'Follow product expiry and storage instructions for cleaning agents.', ST79('cleaning agents'));
q(N, 2, 'Why are household dish detergents not used on surgical instruments?',
  ['They may foam too much and aren’t made for instrument materials', 'They sterilize the instruments too quickly to be safe for the staff', 'They are too gentle to remove any kind of soil at all', 'They are only approved for use on glassware in the lab'],
  ['Medical detergents are formulated for instrument materials and low foam; household products aren’t validated.', 'They don’t sterilize.', 'Effectiveness on medical soil isn’t validated.', 'That isn’t the reason.'],
  'Use detergents validated for medical devices and compatible with the instruments.', ST79('cleaning agents'));

// ───────── II.B.4 Separating instruments into a basin (8)
N = 'II.B.4';
q(N, 2, 'At the end of a case, what should be done with multi-part instruments before they go into the basin?',
  ['Take them apart so all surfaces can be cleaned', 'Keep them fully assembled to avoid losing parts', 'Tape the parts together so they stay in one set', 'Leave them on the back table to be sorted later'],
  ['Disassembly exposes all surfaces for cleaning, per the IFU.', 'Assembled parts hide soil.', 'Tape traps soil.', 'They go to decontamination with the set.'],
  'Disassemble instruments as far as the IFU directs; keep parts together in the set.', ST79('point-of-use treatment'));
q(N, 2, 'How should a power drill handpiece be handled at the end of a case?',
  ['Wiped clean, not immersed, and kept with its set', 'Soaked in the instrument basin along with all of the others', 'Rinsed under running water at the scrub sink', 'Thrown away, since power tools are single-use'],
  ['Most powered handpieces must not be immersed; wipe and send per the IFU.', 'Immersion damages motors.', 'Running water can enter the motor.', 'Most are reusable.'],
  'Powered equipment: follow the IFU; usually no immersion.', ST79('point-of-use treatment'));
q(N, 1, 'How should sharp instruments such as scissors and osteotomes be placed after the case?',
  ['Placed so their edges are protected from damage', 'Piled on top with the heavy retractors', 'Mixed in loosely with the sponges', 'Stood upright in the water basin'],
  ['Protecting cutting edges preserves them and prevents injury.', 'Heavy items damage edges.', 'Sponges don’t go with instruments.', 'Standing them upright is unstable and risky.'],
  'Protect sharp edges and delicate tips when sorting instruments.', ST79('point-of-use treatment'));
q(N, 2, 'Instruments from a vendor’s loaner set were used. How are they handled after the case?',
  ['Kept with their own set and sent for full decontamination', 'Mixed into the facility’s trays so nothing is lost', 'Given straight back to the vendor without cleaning', 'Wiped on the back table and left there ready for the next case'],
  ['Loaner sets stay intact and are decontaminated before they leave the facility.', 'Mixing loses track of instruments.', 'Contaminated items aren’t handed to vendors.', 'They must be processed.'],
  'Loaner sets: decontaminate before return; keep counts and inventory.', AORN('instrument processing'));
q(N, 2, 'Some instruments were opened but never used during the case. How are they handled?',
  ['They go to decontamination with the used instruments', 'They are returned to the sterile supply shelf as they are', 'They are rewrapped in the OR and used the next day', 'They are wiped down and left on the back table'],
  ['Opened instruments are considered contaminated and reprocessed.', 'Opened items aren’t sterile.', 'Rewrapping doesn’t sterilize.', 'They must be reprocessed.'],
  'Everything opened on the field goes for reprocessing.', AORN('instrument processing'));
q(N, 2, 'Why are instruments counted back into their set before leaving the room?',
  ['To make sure none are lost or left behind', 'To make the tray heavier for transport', 'To check whether they are still sterile', 'To decide which ones can be thrown away'],
  ['Checking the set against its list catches missing instruments before transport.', 'Weight isn’t the purpose.', 'Used instruments aren’t sterile.', 'It isn’t a disposal check.'],
  'Reassemble sets and check them against the count sheet after the case.', F('instrument handling'));
q(N, 1, 'What happens to single-use items at the end of a case?',
  ['They are discarded, not mixed with reusable instruments', 'They are put in the basin with the reusable instruments', 'They are sent to decontamination to be reprocessed', 'They are saved in a drawer for the next case'],
  ['Single-use items are discarded properly so they don’t enter reprocessing.', 'They don’t belong in the reusable set.', 'They aren’t reprocessed in-house.', 'They aren’t reused.'],
  'Separate disposables from reusables at the point of use.', ST79('point-of-use treatment'));
q(N, 3, 'An instrument’s IFU says it must not be soaked. How should it be handled at the end of the case?',
  ['Follow the IFU, such as wiping it and keeping it moist another way', 'Soak it anyway, since soaking is best for every instrument', 'Leave it to dry fully so that the soil can be brushed off more easily later', 'Rinse it in saline at the sink and wrap it straight away'],
  ['The manufacturer’s instructions override general practice for that device.', 'Soaking can damage some devices.', 'Dry soil is harder to remove.', 'Saline corrodes, and items aren’t wrapped before decontamination.'],
  'Always follow the device IFU for point-of-use care.', ST79('point-of-use treatment'));

// ───────── II.B.5 Transport to decontamination (10)
N = 'II.B.5';
q(N, 2, 'Before pushing a closed cart of soiled instruments, what should staff do with their gloves?',
  ['Remove them and perform hand hygiene, so they don’t contaminate surfaces', 'Keep the same soiled gloves on so the bare hands don’t touch the soiled cart handle', 'Put a second pair on top of the first pair for extra protection', 'Wash the gloved hands at the scrub sink and keep them on'],
  ['Clean hands on the cart handle and elevator buttons prevent spreading contamination.', 'Soiled gloves contaminate everything touched.', 'Extra gloves don’t prevent spreading soil.', 'Washing gloves isn’t appropriate.'],
  'Transport: closed container, then clean hands for handles and buttons.', AORN('instrument processing'));
q(N, 1, 'Should specimens be sent to decontamination with the instruments?',
  ['No, specimens go to pathology separately', 'Yes, to keep them with the case items', 'Yes, if they fit in the same container', 'No, specimens are thrown away after the case'],
  ['Specimens are labeled and sent to pathology, never with instruments.', 'Mixing risks losing the specimen.', 'Containers aren’t shared.', 'Specimens are sent, not discarded.'],
  'Specimens and instruments follow separate routes.', AORN('specimen management'));
q(N, 3, 'A vendor wants to take a used loaner set straight from the OR. What should happen?',
  ['The set is decontaminated by the facility before it is released', 'The vendor takes it away as it is, since the set belongs to the vendor', 'The scrub rinses it in the sink and hands it over', 'The vendor wipes it in the corridor and takes it'],
  ['Contaminated loaners are processed (at least decontaminated) before leaving.', 'Soiled sets pose a hazard to others.', 'A rinse isn’t decontamination.', 'Wiping in the corridor spreads contamination.'],
  'Loaner instrument policies require decontamination before return.', AORN('instrument processing'));
q(N, 1, 'How should linen and trash be transported compared with soiled instruments?',
  ['Separately, in their own bags or carts', 'In the same container as instruments', 'On top of the instrument tray', 'Inside the instrument basin'],
  ['Each waste stream is contained and transported separately.', 'Mixing loses instruments and spreads contamination.', 'Linen on trays isn’t contained.', 'Basins are for instruments.'],
  'Separate instruments, linen, regular trash and regulated waste.', AORN('environmental cleaning'));
q(N, 3, 'After a flexible endoscope is pre-cleaned, why is the time until full reprocessing watched?',
  ['Soil can dry in the channels if reprocessing is delayed beyond the IFU limit', 'The scope becomes sterile on its own after an hour', 'The enzymatic solution turns slowly into a high-level disinfectant over time', 'The scope must be used again on the same patient'],
  ['If manual cleaning is delayed past the manufacturer’s limit, extended soaking or special steps are needed.', 'Scopes don’t self-sterilize.', 'Enzymes don’t become disinfectants.', 'It isn’t reused on the same patient.'],
  'Follow endoscope IFU time limits between use and cleaning.', ST79('flexible endoscope processing'));
q(N, 1, 'Why should a transport cart not be overloaded?',
  ['Items can fall, crush or damage instruments', 'It makes the cart look untidy to the visitors', 'It uses up too much space in the soiled elevator', 'It slows down the room’s turnover cleaning'],
  ['Overloading damages instruments and risks spills.', 'Looks aren’t the issue.', 'Space isn’t the main issue.', 'Turnover isn’t the main issue.'],
  'Load carts so items are secure and protected.', F('instrument handling'));
q(N, 2, 'Why are instrument trays often scanned when they leave the OR and arrive in decontamination?',
  ['To track sets and link them to the patient and their processing', 'To weigh the trays for shipping, inventory and billing purposes', 'To sterilize them with the light of the scanner', 'To show the surgeon which trays were most used'],
  ['Tracking systems record each tray’s path and support recalls and investigations.', 'Scanning isn’t weighing.', 'Scanners don’t sterilize.', 'It isn’t for the surgeon’s preference data.'],
  'Instrument tracking links sets, patients and sterilization loads.', ST79('quality control'));
q(N, 2, 'A container of soiled instruments spills in the corridor. What should be done?',
  ['Contain it with a spill kit and PPE, then report it', 'Pick up the instruments by hand and carry on', 'Mop the area with water and leave it to dry', 'Leave it for environmental services staff to find and clean up later'],
  ['Spills of contaminated material are contained and cleaned with PPE, and reported.', 'Bare-handed pickup risks injury and exposure.', 'Water alone doesn’t disinfect.', 'Leaving it exposes others.'],
  'Biohazard spills: PPE, contain, disinfect, report.', 'OSHA Bloodborne Pathogens Standard');
q(N, 2, 'While waiting for pickup, where should soiled case carts be kept?',
  ['Closed, in the soiled holding area, away from clean supplies', 'Open, in the clean core so they are easy to reach', 'In the corridor beside the door to the sterile storage room', 'Inside the next OR until that case is finished'],
  ['Soiled items stay contained in designated soiled areas, apart from clean and sterile items.', 'Soiled carts never go in the clean core.', 'Next to sterile storage risks contamination.', 'Soiled carts don’t go into another OR.'],
  'Keep clean and soiled flows separate at all times.', AORN('instrument processing'));
q(N, 1, 'What should be done with a full sharps container before it is moved?',
  ['Close and lock it securely', 'Push the sharps down further', 'Empty it into another bin', 'Carry it open with care'],
  ['A closed, locked lid keeps sharps contained.', 'Pushing sharps down causes injuries.', 'Emptying causes injuries.', 'An open container risks spills.'],
  'Seal sharps containers before moving them.', 'OSHA Bloodborne Pathogens Standard');

write('equipment-b7');
