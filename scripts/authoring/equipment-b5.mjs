// Run from repo root: node scripts/authoring/equipment-b5.mjs content-batches
// Equipment batch 5: II.B.7 steam sterilization processes and monitoring (28).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json' });
const F = 'Fuller – Surgical Technology';
const AAMI = 'AAMI ST79, steam sterilization';
const ST = `${F}, steam sterilization`;
const T = 'II.B.7';

q(T, 1, 'How does steam sterilization kill microorganisms?',
  ['Moist heat denatures and coagulates their proteins', 'Chemical gas alkylates their DNA and proteins', 'Radiation breaks the chemical bonds in their cell walls', 'Dry heat slowly burns them up by oxidation alone'],
  ['Saturated steam under pressure transfers heat that denatures and coagulates proteins.', 'Alkylation is how ethylene oxide works.', 'Radiation is used industrially, not in steam sterilizers.', 'Oxidation by dry heat is how dry-heat sterilizers work.'],
  'Steam kills by moist heat coagulating proteins.', ST);
q(T, 1, 'What are the critical parameters of steam sterilization?',
  ['Time, temperature, pressure and saturated steam', 'Time, light, humidity and gas concentration', 'Pressure, radiation, pH and temperature', 'Temperature, alcohol level, time and the airflow'],
  ['Steam sterilization needs the right time at the right temperature, with pressure and good-quality saturated steam.', 'Gas concentration applies to EtO; light is not a factor.', 'Radiation and pH are not steam parameters.', 'Alcohol and airflow are not steam parameters.'],
  'Steam parameters: time, temperature, pressure, saturated steam (and air removal).', ST);
q(T, 1, 'Why must air be removed from a steam sterilizer chamber and packs?',
  ['Trapped air stops steam reaching every surface', 'Air makes the steam too hot for the instruments', 'Air carries spores that survive the steam cycle', 'Air makes the chamber pressure rise too much'],
  ['Air pockets block steam contact, so those surfaces may not be sterilized.', 'Air does not overheat steam.', 'The problem is lack of steam contact, not airborne spores.', 'Air removal is about steam penetration, not pressure safety.'],
  'Air removal lets steam penetrate packs; trapped air causes sterilization failure.', ST);
q(T, 2, 'What is the main difference between a gravity-displacement and a dynamic-air-removal (prevacuum) steam sterilizer?',
  ['Prevacuum pulls air out mechanically, so cycles are shorter and penetration better', 'Gravity sterilizers use gas instead of steam, so they work at lower temperature', 'Prevacuum sterilizers do not use pressure, so they are much safer for staff', 'Gravity sterilizers need no air removal at all, because steam rises to the top'],
  ['Prevacuum sterilizers remove air with a vacuum pump, giving faster, more reliable steam penetration.', 'Both use steam.', 'Both use pressure.', 'Gravity sterilizers remove air by letting steam push it down and out the drain.'],
  'Gravity: steam pushes air out the bottom drain; prevacuum: a pump pulls air out, allowing shorter cycles.', AAMI);
q(T, 2, 'In a gravity-displacement sterilizer, how is air removed?',
  ['Steam enters at the top and pushes the heavier air down and out the drain', 'A vacuum pump pulls the air out before the steam is let in', 'Air is absorbed by the wrappers and removed when packs are taken out', 'Air is burned off by the heating coils at the bottom of the sterilizer chamber'],
  ['Air is heavier than steam, so incoming steam displaces it downward through the drain.', 'That describes a prevacuum sterilizer.', 'Wrappers do not absorb air.', 'Air is not burned off.'],
  'Gravity sterilizers rely on steam displacing air downward to the drain.', ST);
q(T, 2, 'Which is a common exposure setting for wrapped instruments in a prevacuum steam sterilizer?',
  ['270 °F (132 °C) for 4 minutes', '250 °F (121 °C) for 4 minutes', '212 °F (100 °C) for 30 minutes', '320 °F (160 °C) for 2 hours'],
  ['Prevacuum cycles commonly run at 132 °C (270 °F) for 4 minutes for wrapped instruments, plus drying time.', '121 °C needs much longer exposure (about 30 minutes in gravity).', 'Boiling-point steam without pressure does not sterilize reliably.', '160 °C for 2 hours is a dry-heat cycle.'],
  'Prevacuum: 132 °C (270 °F) for 4 minutes for wrapped instruments (follow the device IFU).', AAMI);
q(T, 3, 'Why is a dry-time phase important at the end of a steam cycle?',
  ['Wet packs wick organisms through the wrap, so they are not sterile', 'Dry time is when sterilization actually happens inside the chamber', 'Dry time cools instruments so they can go straight into the patient', 'Dry time lets the internal indicator change color more slowly'],
  ['Moisture left in packs allows strike-through; packs must leave the sterilizer dry.', 'Sterilization happens during exposure, not drying.', 'Drying does not cool instruments for use; they still cool before handling.', 'Indicator color change happens during exposure.'],
  'Adequate drying prevents wet packs, which are considered contaminated.', ST);
q(T, 2, 'Why should packs be left to cool before they are handled after a steam cycle?',
  ['Warm packs touched or set on cold surfaces form condensation', 'Warm packs are still being sterilized and need more time to finish the cycle', 'Warm packs set off the smoke detectors in the sterile storage area', 'Warm packs can melt the indicator tape so the label cannot be read'],
  ['Warm packs form condensation if touched or placed on cold surfaces, which can wick organisms in.', 'Sterilization ended with the exposure time.', 'Smoke detectors are not triggered.', 'Indicator tape does not melt.'],
  'Let packs cool on racks away from cold surfaces and air vents before handling.', AAMI);
q(T, 2, 'How should peel pouches be placed in a steam sterilizer load?',
  ['On edge, in a basket, with paper and plastic sides facing the same way', 'Flat on top of the heavy metal trays with the plastic side facing down', 'Stacked flat in a tight pile so they do not move during the cycle', 'Inside a closed rigid container together with other instrument sets'],
  ['On-edge placement with consistent orientation allows steam contact and drying.', 'Lying under or on heavy trays traps condensation, and plastic-down blocks steam.', 'Tight stacking prevents steam contact and drying.', 'Pouches are not put inside other containers unless validated.'],
  'Place peel pouches on edge, paper-to-plastic in the same direction.', AAMI);
q(T, 2, 'How should heavy instrument trays be positioned in a mixed steam load?',
  ['On the lower shelves, with lighter items and linens above', 'On the top shelf, so their heat spreads down through the load', 'Stacked directly on top of the linen packs to save space', 'Standing on end so that the instruments slide to one side'],
  ['Heavy metal trays go low so condensate does not drip onto other items.', 'Trays on top drip condensation onto items below.', 'Stacking trays on linen crushes packs and traps moisture.', 'Trays are kept flat so instruments stay in place.'],
  'In mixed loads, heavy metal goes on the bottom; textiles above.', AAMI);
q(T, 1, 'What is immediate-use steam sterilization (IUSS)?',
  ['Steam sterilizing an item for urgent use when routine processing is impossible', 'Steam sterilization of every set between cases to save on buying more instruments', 'A low-temperature method used for heat-sensitive endoscopes and cameras', 'Steam sterilization of implants so they can be stored for later use'],
  ['IUSS is for urgent, unplanned needs where routine (terminal) processing is not possible; items are used at once.', 'IUSS is not a substitute for adequate inventory.', 'IUSS uses steam, not low-temperature methods.', 'IUSS items are not stored, and implants are avoided except in documented emergencies.'],
  'IUSS is for urgent immediate use only, not for convenience or inventory shortfalls.', `${F}, immediate-use steam sterilization`);
q(T, 3, 'After an IUSS cycle, how should the item be moved to the sterile field?',
  ['In a closed container designed for IUSS, used immediately', 'In an open tray carried quickly through the corridor', 'Wrapped in a towel and stored for use later in the day', 'In a peel pouch placed on the back table to cool down first'],
  ['IUSS items are moved in a closed container made for this purpose, so they are not contaminated on the way, and used at once.', 'Open trays risk contamination during transport.', 'IUSS items are never stored.', 'Peel pouches are not the IUSS transfer method, and storage is not allowed.'],
  'IUSS items travel in closed, validated containers and are used immediately.', `${F}, immediate-use steam sterilization`);
q(T, 1, 'What does a Bowie-Dick test check?',
  ['Air removal and steam penetration in a prevacuum sterilizer', 'Whether spores are killed in a gravity sterilizer', 'The temperature of the steam inside a gravity sterilizer chamber', 'Whether the door gasket is clean enough to use today'],
  ['The Bowie-Dick (air-removal) test checks that the vacuum removes air so steam can penetrate.', 'Spore kill is measured by a biological indicator.', 'Temperature is shown by physical monitors.', 'Gaskets are inspected visually.'],
  'Bowie-Dick: daily air-removal test for prevacuum sterilizers, run in an empty chamber before the first load.', ST);
q(T, 2, 'A Bowie-Dick test sheet shows a pale, unchanged area in the center. What does this mean?',
  ['Air removal failed; do not use the sterilizer until it is fixed', 'The test passed, because the edges of the sheet changed fully', 'The test sheet was out of date, so the result can be ignored', 'The cycle was too long, so the center of the sheet was bleached by heat'],
  ['A uniform color change is a pass; an unchanged center shows trapped air (failed air removal).', 'A pass needs uniform color across the sheet.', 'A failed result is acted on, not ignored; retest and report.', 'Too long a cycle does not bleach the center.'],
  'Non-uniform Bowie-Dick color = air-removal failure; take the sterilizer out of service.', ST);
q(T, 2, 'When should a Bowie-Dick test be run?',
  ['Daily, in an empty chamber before the first load', 'Once a month, with a full load of instrument trays in the chamber', 'After every load that contains implants, before they are released', 'Only when a wet pack has been found in a previous load'],
  ['It is run daily, before the first processed load, in an empty chamber.', 'Monthly is too infrequent, and it is run with the chamber empty.', 'Implant loads are monitored with biological indicators.', 'It is a routine daily test, not only after problems.'],
  'Run the Bowie-Dick test daily in an empty prevacuum sterilizer before the first load.', AAMI);
q(T, 1, 'What do the physical (mechanical) monitors on a sterilizer show?',
  ['The time, temperature and pressure reached in each cycle', 'Whether bacterial spores were killed in the load', 'Whether each package is still sealed, intact and dry', 'Which staff member loaded the sterilizer and when'],
  ['Printouts and gauges record cycle time, temperature and pressure; they are checked after every cycle.', 'Spore kill is shown by biological indicators.', 'Package condition is checked by inspection.', 'Staff details go on the load record.'],
  'Physical monitors (printouts, gauges) are reviewed for every cycle.', ST);
q(T, 2, 'The sterilizer printout shows the temperature did not reach the set point during exposure. What should be done?',
  ['Do not release the load; reprocess it and report the sterilizer', 'Release the load if the indicator tape on the packs has changed color', 'Release only the items that are needed in the OR straight away', 'Run the same load again without telling anyone about the fault'],
  ['A failed physical parameter means sterility is not assured; the load is reprocessed and the sterilizer checked.', 'Tape change does not prove the cycle met the parameters.', 'Urgent need does not make the load sterile.', 'Faults must be reported so the sterilizer can be repaired.'],
  'If physical monitors show a failed cycle, the load is not released.', ST);
q(T, 1, 'Which organism is used in biological indicators for steam sterilization?',
  ['Geobacillus stearothermophilus spores', 'Bacillus atrophaeus spores', 'Staphylococcus aureus cells', 'Clostridioides (Clostridium) difficile spores'],
  ['G. stearothermophilus spores are highly heat-resistant, so they challenge steam sterilization.', 'B. atrophaeus is used for EtO and dry heat.', 'S. aureus is not spore-forming and not used as a BI.', 'C. difficile is a pathogen, not a BI organism.'],
  'Steam (and H₂O₂) BIs use G. stearothermophilus; EtO and dry heat use B. atrophaeus.', ST);
q(T, 2, 'How often should a biological indicator be run in a steam sterilizer, at minimum?',
  ['At least weekly (ideally daily) and in every implant load', 'Once a year, during the sterilizer’s routine maintenance', 'Only when a new staff member starts using the sterilizer', 'Only when the Bowie-Dick test fails for two days in a row'],
  ['AAMI recommends BI monitoring at least weekly, preferably daily, and in every load with an implant.', 'Yearly is far too infrequent.', 'Staff changes do not set BI frequency.', 'BIs are routine monitoring, not only after failures.'],
  'BIs: at least weekly (preferably daily) and in every implant load.', AAMI);
q(T, 3, 'A load containing an orthopedic implant has just finished. When can the implant be released?',
  ['When its BI is negative (early release only in a documented emergency)', 'As soon as the physical monitor printout shows the correct parameters', 'As soon as the external indicator tape on the package has changed', 'After the pack has cooled for ten minutes on the sterilizer loading cart'],
  ['Implant loads are quarantined until the BI result is negative; emergency early release needs a Class 5 integrator and documentation.', 'Physical monitors alone are not enough for implants.', 'Tape change shows exposure only.', 'Cooling time does not prove sterility.'],
  'Implants are quarantined until the BI is negative, except documented emergencies.', AAMI);
q(T, 3, 'A routine steam biological indicator comes back positive. What should happen?',
  ['Recall items back to the last negative BI; take the sterilizer out of service', 'Repeat the BI test once and ignore the first result if it is negative', 'Recall only the items from that one load, then keep using the sterilizer', 'Nothing, since the chemical indicators inside all the packs had changed color'],
  ['A positive BI means the sterilizer may have failed; items back to the last negative BI are recalled and the sterilizer is investigated per policy.', 'A positive result is acted on, not ignored.', 'Other loads since the last negative BI may also be affected.', 'Chemical indicators do not override a positive BI.'],
  'A positive BI triggers a recall to the last negative result and sterilizer investigation.', AAMI);
q(T, 2, 'Why are sterilizer load records (sterilizer, cycle number, date, contents) kept?',
  ['So items can be traced and recalled if a problem is found', 'So the OR can bill the patient for each instrument used', 'So staff can see which surgeon prefers which of the instruments', 'So the sterilizer can choose its own cycle next time'],
  ['Load records allow recalls and quality tracking.', 'Billing is not the purpose.', 'Preference cards handle surgeon preferences.', 'Sterilizers do not use records to choose cycles.'],
  'Load records (sterilizer, cycle, date, contents) make recalls possible.', AAMI);
q(T, 1, 'What is a process challenge device (PCD)?',
  ['A test pack that is hard to sterilize, holding an indicator', 'A tool that removes the air from the sterilizer chamber', 'A box that cools the packs quickly after the cycle ends', 'A device that seals peel pouches before sterilizing'],
  ['A PCD (test pack) creates a challenge at least as hard as the load, with a BI and/or chemical indicator inside.', 'Air removal is done by the sterilizer.', 'Packs cool on racks, not in a box.', 'Pouch sealers are separate equipment.'],
  'A PCD is a test pack that challenges the cycle and holds the indicator.', AAMI);
q(T, 2, 'Why is saline or tap water never used to fill basins put into a steam sterilizer?',
  ['Liquid blocks steam contact and causes wet packs', 'Saline turns into a gas that damages the sterilizer chamber', 'Tap water makes the steam too pure to sterilize properly', 'Water raises the temperature too high inside the basins'],
  ['Basins are sterilized empty and on edge or with absorbent material; liquid prevents steam contact and drying.', 'Saline does not become a damaging gas.', 'Water purity is not the issue here.', 'Water does not raise the temperature too high.'],
  'Basins and containers are sterilized empty so steam can contact all surfaces and drain.', AAMI);
q(T, 1, 'Which items are suitable for steam sterilization?',
  ['Heat- and moisture-stable stainless steel instruments', 'Heat-sensitive items such as flexible endoscopes', 'Powders and oils that block moisture', 'Electronic items that cannot get wet at all'],
  ['Steam is the first choice for items that tolerate heat and moisture.', 'Heat-sensitive scopes need low-temperature methods.', 'Powders and oils need dry heat.', 'Moisture-sensitive electronics need low-temperature methods.'],
  'Steam is the method of choice for heat- and moisture-stable items.', ST);
q(T, 2, 'What happens to the steam sterilization cycle if the steam is "superheated" (too dry)?',
  ['It sterilizes less well, because drier steam transfers less heat', 'It sterilizes faster, because superheated steam is hotter than normal steam', 'It makes the packs wetter, because the extra heat condenses inside them', 'It has no effect, since only the cycle time matters in steam sterilization'],
  ['Superheated steam behaves more like dry heat, transferring heat poorly and reducing effectiveness.', 'Hotter but drier steam is less effective, not faster.', 'Superheated steam causes dryness and can scorch textiles, not wet packs.', 'Steam quality is one of the critical parameters.'],
  'Saturated steam is needed; superheated steam sterilizes poorly.', ST);
q(T, 3, 'An instrument set’s IFU calls for a 10-minute exposure, but the department’s standard prevacuum cycle is 4 minutes. What should be done?',
  ['Use a cycle that meets the instrument maker’s instructions', 'Use the standard 4-minute cycle, since all prevacuum cycles are equal', 'Run the 4-minute cycle twice in a row to add up the time', 'Sterilize it by IUSS instead, which shortens the time'],
  ['The device IFU defines the validated cycle; the department must use a cycle that meets it.', 'A shorter cycle than validated may not sterilize the device.', 'Two short cycles are not equivalent to one validated cycle.', 'IUSS is not a way around IFU requirements.'],
  'Always follow the device manufacturer’s validated sterilization parameters.', AAMI);
q(T, 2, 'What is the purpose of the exhaust phase at the end of a steam cycle?',
  ['To remove the steam and lower chamber pressure safely before drying', 'To sterilize the outside of the packs after the inside has been done', 'To cool the instruments enough to use on the patient at once', 'To add extra moisture to the packs so that the wrap stays soft'],
  ['Exhaust removes steam and returns the chamber toward atmospheric pressure, followed by drying.', 'Sterilization occurs during exposure.', 'Instruments still need to cool before use.', 'Extra moisture would cause wet packs.'],
  'Steam cycle phases: conditioning (air removal) → exposure → exhaust → drying.', ST);

write('equipment-b5');
