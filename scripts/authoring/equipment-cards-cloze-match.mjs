// Run from repo root: node scripts/authoring/equipment-cards-cloze-match.mjs content-batches
// Equipment flashcards (→ ~120; EQP-F-0001..0003 exist: Bowie-Dick, G. stearothermophilus, Spaulding critical),
// cloze (37 new → 40; EQP-C-0001..0003 exist: steam BI organism, Bowie-Dick, sterile water wipe) and
// match/sort sets (4 new → 5; EQP-M-001 Spaulding exists). Writes three batch files.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'equipment', subtopic, kind, front, back, ...(extra ? { extra } : {}) });

// ── II.B.1 Troubleshooting
const T1 = 'II.B.1';
c(T1, 'fact', 'ESU return-electrode (REM) alarm', 'Check pad contact and cord connection. Never raise the power to override it.');
c(T1, 'fact', 'Surgeon keeps asking for more ESU power', 'Check the active tip for eschar, the pad and cords before raising power.');
c(T1, 'fact', 'Cleaning a coated ESU tip', 'Moist sponge. Scratch pads only on uncoated tips.');
c(T1, 'fact', 'ESU pencil activates by itself', 'Remove from the field, replace, keep and report the faulty pencil.');
c(T1, 'fact', 'Suction not working', 'Full canister (shut-off valve), kinked tubing, loose connection, regulator off.');
c(T1, 'fact', 'Dark or yellow laparoscopic image', 'Check the light cable connection and light source; test the cable for broken fibers.');
c(T1, 'fact', 'Testing a fiberoptic light cable', 'Shine light through one end: dark spots at the other end = broken fibers.');
c(T1, 'fact', 'Fogged laparoscope', 'Warm the scope; use anti-fog solution.');
c(T1, 'fact', 'Wrong colors on the monitor', 'White-balance the camera on a white surface.');
c(T1, 'fact', 'Insufflator: high pressure, low flow at start', 'Veress not free in the peritoneum, closed stopcock or kinked tubing.');
c(T1, 'fact', 'Insufflator: constant flow, pressure falling', 'Leak at a port, open stopcock or loose connection.');
c(T1, 'fact', 'Power drill won’t run', 'Battery charged and seated? Safety switch off? Attachment seated?');
c(T1, 'fact', 'Tourniquet losing pressure', 'Check cuff, tubing and connections for leaks; tell the surgeon.');
c(T1, 'term', 'Safe Medical Devices Act (SMDA)', 'Device-related deaths and serious injuries must be reported; keep the device for investigation.');
c(T1, 'fact', 'Defective equipment', 'Replace with a working unit; tag the faulty one; report to biomedical engineering.');
c(T1, 'fact', 'Failed or aborted sterilizer cycle', 'Load is not sterile: do not use; reprocess; check the sterilizer.');
c(T1, 'fact', 'Wet packs', 'Contaminated. Causes: overloading, heavy metal sets, poor drying, sterilizer faults.');

// ── II.B.2 Decontamination, cleaning, disinfection
const T2 = 'II.B.2';
c(T2, 'term', 'Spaulding: semicritical item', 'Contacts mucous membranes or non-intact skin → at least high-level disinfection (e.g. flexible endoscopes).');
c(T2, 'term', 'Spaulding: noncritical item', 'Contacts intact skin only → low- or intermediate-level disinfection (BP cuffs, positioning devices).');
c(T2, 'term', 'High-level disinfection (HLD)', 'Kills all microorganisms except high numbers of bacterial spores.');
c(T2, 'term', 'Intermediate-level disinfectant', 'Tuberculocidal: kills mycobacteria, vegetative bacteria, most viruses and fungi.');
c(T2, 'term', 'Low-level disinfectant', 'Kills vegetative bacteria and some viruses and fungi; not mycobacteria or spores.');
c(T2, 'drug', 'Glutaraldehyde', 'HLD (sterilant only with ~10 h immersion). Irritating fumes: covered container, ventilation, PPE; test MEC before each use.');
c(T2, 'drug', 'Ortho-phthalaldehyde (OPA)', 'HLD that stains skin and protein gray; rinse devices thoroughly.');
c(T2, 'term', 'Minimum effective concentration (MEC)', 'Test-strip check of a reusable HLD before each use; discard if it fails.');
c(T2, 'fact', 'Point-of-use care', 'Wipe instruments with sterile water (not saline); flush lumens; keep soil moist.');
c(T2, 'fact', 'Saline and instruments', 'Saline corrodes and pits stainless steel.');
c(T2, 'fact', 'Decontamination PPE', 'Fluid-resistant gown, heavy-duty gloves, face and eye protection.');
c(T2, 'fact', 'Decontamination room pressure', 'Negative pressure; one-way flow dirty → clean → sterile.');
c(T2, 'fact', 'Manual cleaning', 'Brush below the water surface (no aerosols); soft brushes; never steel wool.');
c(T2, 'term', 'Ultrasonic cleaner', 'Cavitation removes fine debris from serrations and box locks; after gross cleaning; lid closed; don’t mix dissimilar metals.');
c(T2, 'term', 'Washer-disinfector', 'Automated cleaning + thermal disinfection; does not sterilize.');
c(T2, 'term', 'Instrument milk', 'Water-soluble lubricant for hinges; never oil or silicone (blocks steam).');
c(T2, 'fact', 'Flexible endoscope before immersion', 'Leak test.');
c(T2, 'fact', 'Prions (CJD)', 'Resist standard processing; follow the facility CJD protocol (disposables or special cycles).');
c(T2, 'fact', 'Disinfectant contact time', 'Surface must stay wet for the label time to kill the listed organisms.');
c(T2, 'fact', 'C. difficile room cleaning', 'Sporicidal disinfectant (often bleach-based).');
c(T2, 'fact', 'Terminal cleaning', 'At the end of each day the room is used.');
c(T2, 'fact', 'Between-case cleaning', 'Same for every patient (standard precautions): patient-zone surfaces and spills with a registered disinfectant.');

// ── II.B.3 – II.B.5
c('II.B.3', 'term', 'Enzymatic cleaner', 'Breaks down organic soil: protease (protein, blood), lipase (fat), amylase (starch). Does not disinfect.');
c('II.B.3', 'fact', 'Water temperature for the first rinse', 'Cool to lukewarm: hot water coagulates protein onto instruments.');
c('II.B.3', 'fact', 'Enzymatic solution', 'Dilution, temperature and soak time per IFU; changed after each use.');
c('II.B.3', 'fact', 'Order of processing', 'Clean → inspect → package → sterilize → store.');
c('II.B.4', 'fact', 'Instruments into a basin at the end of a case', 'Sterile water or enzymatic product, never saline; heavy on the bottom, delicate separate.');
c('II.B.4', 'fact', 'Light cables after a case', 'Coil loosely in large loops.');
c('II.B.4', 'fact', 'Disposable sharps', 'Removed into a sharps container by the user at point of use.');
c('II.B.5', 'fact', 'Transporting contaminated items', 'Closed, leak-proof, puncture-resistant container with a biohazard label; soiled route.');
c('II.B.5', 'fact', 'Keeping soil moist in transport', 'Towel moistened with water or an enzymatic foam or spray.');
c('II.B.5', 'fact', 'Soiled case carts', 'Cleaned and disinfected before reuse for clean supplies.');

// ── II.B.6 Inspect, test, assemble, package
const T6 = 'II.B.6';
c(T6, 'fact', 'Inspecting instruments', 'Lighted magnification; check serrations, box locks, lumens, tips, alignment, ratchets.');
c(T6, 'fact', 'Testing scissors', 'Cut the maker’s recommended test material with the tips.');
c(T6, 'fact', 'Testing a needle holder', 'Clamp a suitable needle: it must not rotate.');
c(T6, 'fact', 'Stain or corrosion?', 'Rub with an eraser: a stain rubs off; a remaining pit = corrosion (repair or replace).');
c(T6, 'term', 'Passivation layer', 'Protective chromium-oxide film on stainless steel; damaged by abrasives and harsh chemicals.');
c(T6, 'fact', 'Assembling ringed instruments', 'Open and unlocked on a stringer.');
c(T6, 'fact', 'Tray weight limit', '≤ 25 lb (11.3 kg) including the container.');
c(T6, 'fact', 'Internal chemical indicator placement', 'Where the sterilant has most trouble reaching, usually the center of the tray.');
c(T6, 'fact', 'Nesting basins', 'Absorbent material between them, all facing the same way.');
c(T6, 'fact', 'Labeling packages', 'On tape or a label with a felt-tip marker: contents, load number, date, initials. Never on the wrap.');
c(T6, 'fact', 'Double peel pouch', 'Inner pouch unfolded; paper faces paper.');
c(T6, 'fact', 'Sequential (double) wrap', 'Barrier + aseptic opening: circulator opens the outer wrap, the inner stays sterile.');
c(T6, 'fact', 'Rigid container checks', 'Filters or valves, gaskets, latches, tamper-evident locks.');
c(T6, 'fact', 'Laparoscopic insulation damage', 'Stray monopolar current burns outside the view; test insulation and remove damaged items.');

// ── II.B.7 Sterilization and monitoring
const T7 = 'II.B.7';
c(T7, 'fact', 'Steam parameters', 'Time, temperature, pressure, saturated steam (plus air removal).');
c(T7, 'term', 'Gravity-displacement sterilizer', 'Steam enters at the top and pushes air down and out the drain.');
c(T7, 'term', 'Prevacuum (dynamic air removal) sterilizer', 'Vacuum pump removes air → faster, better steam penetration.');
c(T7, 'fact', 'Common prevacuum cycle', '132 °C (270 °F) for 4 minutes for wrapped instruments, plus drying (follow the IFU).');
c(T7, 'fact', 'Steam cycle phases', 'Conditioning (air removal) → exposure → exhaust → drying.');
c(T7, 'term', 'IUSS', 'Immediate-use steam sterilization: urgent need only; closed IUSS container; used at once; not for implants (except documented emergency).');
c(T7, 'fact', 'Loading a steam sterilizer', 'Heavy trays low, linen above; peel pouches on edge, paper-to-plastic; basins tilted; no overloading.');
c(T7, 'fact', 'After a steam cycle', 'Let packs cool on racks away from cold surfaces and vents before handling.');
c(T7, 'fact', 'Biological indicator frequency (steam)', 'At least weekly (preferably daily) and in every implant load.');
c(T7, 'fact', 'Implant loads', 'Quarantined until the BI is negative (early release only in a documented emergency with a Class 5 integrator).');
c(T7, 'fact', 'Positive BI', 'Recall items back to the last negative BI; take the sterilizer out of service; investigate.');
c(T7, 'term', 'Control BI', 'Unexposed BI from the same lot: must grow, proving spores and incubation were valid.');
c(T7, 'term', 'Process challenge device (PCD)', 'Test pack that challenges the cycle and holds the indicator.');
c(T7, 'term', 'Physical monitors', 'Printouts and gauges: time, temperature, pressure for every cycle.');
c(T7, 'fact', 'Chemical indicator classes', '1 process · 2 specific test (Bowie-Dick) · 3 single-variable · 4 multivariable · 5 integrating · 6 emulating.');
c(T7, 'fact', 'Internal indicator not changed', 'Do not use the tray; report it; return for reprocessing.');
c(T7, 'term', 'Bacillus atrophaeus', 'BI organism for ethylene oxide and dry heat.');
c(T7, 'term', 'Ethylene oxide (EtO)', 'Low-temp alkylating gas for heat/moisture-sensitive items. Toxic, carcinogenic, flammable. Needs aeration.');
c(T7, 'term', 'Hydrogen peroxide gas plasma', 'Low temp, short cycle, leaves water and oxygen. No cellulose, no liquids; lumen limits; items dry.');
c(T7, 'term', 'Peracetic acid system', 'Low-temp liquid sterilant for immersible devices; used immediately, not stored.');
c(T7, 'term', 'Dry heat', 'About 160 °C (320 °F) for 2 h; oils, powders, glass. Slow heat transfer.');
c(T7, 'fact', 'Load records', 'Sterilizer, cycle number, date, contents, operator: allow recalls.');

// ── II.B.8 Restocking
c('II.B.8', 'fact', 'Unopened, intact supplies after a case', 'Inspect and return to stock (unless isolation policy says discard).');
c('II.B.8', 'fact', 'Opened but unused single-use item', 'Discard or send to an FDA-approved reprocessor; never resterilize in-house.');
c('II.B.8', 'fact', 'Opened but unused instrument set', 'Fully reprocessed before reuse.');
c('II.B.8', 'term', 'Par level', 'Set quantity of each supply kept on hand without overstocking.');
c('II.B.8', 'fact', 'Where not to store sterile supplies', 'Under sinks or near water pipes.');

const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'equipment', subtopic, text, answers, explanation });
z('II.B.1', 'A return-electrode alarm on the ESU means checking the dispersive ___ and its connection.', ['pad', 'electrode'], 'Never raise the power to override the alarm.');
z('II.B.1', 'Before insertion, the laparoscopic camera is ___ balanced.', ['white'], 'This makes the colors accurate.');
z('II.B.1', 'Device-related serious injuries must be reported under the Safe Medical ___ Act.', ['Devices'], 'Keep the device for investigation.');
z('II.B.1', 'Packs that come out of a steam cycle damp are called ___ packs and are not used.', ['wet'], 'Moisture allows strike-through.');
z('II.B.2', 'Instruments are wiped during a case and stored moist, but never with ___, which pits steel.', ['saline', 'normal saline'], 'Use sterile water.');
z('II.B.2', 'Items that contact mucous membranes are called ___ items in the Spaulding classification.', ['semicritical', 'semi-critical'], 'They need at least high-level disinfection.');
z('II.B.2', 'A disinfectant that kills M. tuberculosis is called ___.', ['tuberculocidal'], 'That makes it at least intermediate-level.');
z('II.B.2', 'Reusable HLD solutions are tested for their minimum effective ___ before each use.', ['concentration'], 'Use the matching test strip.');
z('II.B.2', 'Ultrasonic cleaners remove debris by ___.', ['cavitation'], 'Tiny bubbles implode and dislodge soil.');
z('II.B.2', 'The decontamination area is kept at ___ air pressure.', ['negative'], 'Contaminated air stays in the room.');
z('II.B.2', 'Flexible endoscopes have a ___ test before they are immersed.', ['leak'], 'Leaks let fluid in and damage the scope.');
z('II.B.2', 'Rooms used for C. difficile patients are cleaned with a ___ disinfectant.', ['sporicidal'], 'Often bleach-based.');
z('II.B.3', 'The enzyme ___ breaks down blood and other proteins.', ['protease'], 'Lipase breaks down fats; amylase starches.');
z('II.B.3', 'Very hot water ___ protein soil onto instruments.', ['coagulates', 'cooks', 'fixes', 'bakes'], 'Use cool to lukewarm water first.');
z('II.B.4', 'Fiberoptic light cables are coiled ___ to protect the fibers.', ['loosely'], 'Tight coils and kinks break fibers.');
z('II.B.5', 'Contaminated instruments are transported in closed, leak-proof containers labeled with the ___ symbol.', ['biohazard'], 'They travel by the soiled route.');
z('II.B.6', 'Ringed instruments are sterilized open, often on a ___.', ['stringer'], 'Locked box locks block steam.');
z('II.B.6', 'An instrument set should weigh no more than ___ pounds including its container.', ['25', 'twenty-five'], 'About 11.3 kg.');
z('II.B.6', 'A protective chromium oxide film on stainless steel is called the ___ layer.', ['passivation', 'passive'], 'Abrasives damage it.');
z('II.B.6', 'In a double peel pouch, paper faces ___.', ['paper'], 'And the inner pouch is not folded.');
z('II.B.6', 'Hinged instruments are lubricated with a water-soluble instrument ___ before steam.', ['milk', 'lubricant'], 'Oil or silicone would block steam.');
z('II.B.7', 'Steam sterilization kills by moist heat that ___ proteins.', ['coagulates', 'denatures'], 'Saturated steam is essential.');
z('II.B.7', 'A common prevacuum cycle for wrapped instruments is 270 °F (132 °C) for ___ minutes.', ['4', 'four'], 'Follow the device IFU.');
z('II.B.7', 'In a gravity sterilizer, steam pushes air down and out through the ___.', ['drain'], 'Air is heavier than steam.');
z('II.B.7', 'IUSS stands for immediate-use ___ sterilization.', ['steam'], 'For urgent need only.');
z('II.B.7', 'Implant loads are quarantined until the biological indicator is ___.', ['negative'], 'Except documented emergencies.');
z('II.B.7', 'Ethylene oxide kills microorganisms by ___.', ['alkylation'], 'It works at low temperature.');
z('II.B.7', 'Items sterilized with ethylene oxide must be ___ before use.', ['aerated'], 'To remove toxic residues.');
z('II.B.7', 'The BI organism for ethylene oxide is Bacillus ___.', ['atrophaeus'], 'Also used for dry heat.');
z('II.B.7', 'Hydrogen peroxide plasma cannot process ___ materials such as paper and linen.', ['cellulose'], 'Cellulose absorbs the peroxide.');
z('II.B.7', 'Hydrogen peroxide plasma leaves only water and ___.', ['oxygen'], 'So no aeration is needed.');
z('II.B.7', 'Oils and powders are sterilized with ___ heat.', ['dry'], 'About 160 °C for 2 hours.');
z('II.B.7', 'External indicator tape is a Class ___ chemical indicator.', ['1', 'one'], 'It shows the item was processed.');
z('II.B.7', 'A Class ___ integrating indicator reacts to all critical variables.', ['5', 'five'], 'Its performance is matched to a BI.');
z('II.B.7', 'A test pack holding an indicator is called a process challenge ___.', ['device'], 'Abbreviated PCD.');
z('II.B.8', 'Sterile stock is rotated first in, first ___.', ['out'], 'Older items are used first.');
z('II.B.8', 'Opened single-use devices are not ___ in-house.', ['resterilized', 're-sterilized', 'reprocessed'], 'They are discarded or sent to an approved reprocessor.');

const match = [];
match.push({ id: 'auto', category: 'equipment', subtopic: 'II.B.7', kind: 'match', title: 'Sterilization methods and their BI organisms',
  instructions: 'Match each sterilization method to its biological indicator organism or key fact.',
  pairs: [
    { id: 'p1', left: 'Steam', right: 'Geobacillus stearothermophilus' },
    { id: 'p2', left: 'Ethylene oxide', right: 'Bacillus atrophaeus (plus aeration)' },
    { id: 'p3', left: 'Hydrogen peroxide gas plasma', right: 'No cellulose; leaves water and oxygen' },
    { id: 'p4', left: 'Dry heat', right: 'Oils and powders' },
    { id: 'p5', left: 'Peracetic acid (liquid)', right: 'Immersible devices, used immediately' },
  ] });
match.push({ id: 'auto', category: 'equipment', subtopic: 'II.B.7', kind: 'match', title: 'Chemical indicator classes',
  instructions: 'Match each class to what it is.',
  pairs: [
    { id: 'p1', left: 'Class 1', right: 'Process indicator (tape)' },
    { id: 'p2', left: 'Class 2', right: 'Specific test (Bowie-Dick)' },
    { id: 'p3', left: 'Class 4', right: 'Multivariable' },
    { id: 'p4', left: 'Class 5', right: 'Integrating (all critical variables)' },
    { id: 'p5', left: 'Class 6', right: 'Emulating (specific cycle)' },
  ] });
match.push({ id: 'auto', category: 'equipment', subtopic: 'II.B.1', kind: 'match', title: 'Equipment problems and first checks',
  instructions: 'Match each problem to the first thing to check.',
  pairs: [
    { id: 'p1', left: 'ESU return-electrode alarm', right: 'Pad contact and cord' },
    { id: 'p2', left: 'Dark, yellow laparoscopic image', right: 'Light cable and light source' },
    { id: 'p3', left: 'Suction stops working', right: 'Full canister or kinked tubing' },
    { id: 'p4', left: 'Pneumoperitoneum keeps falling', right: 'Leak at a port or stopcock' },
    { id: 'p5', left: 'Drill won’t run', right: 'Battery and safety switch' },
  ] });
match.push({ id: 'auto', category: 'equipment', subtopic: 'II.B.2', kind: 'sort', title: 'Clean or harmful for instruments?',
  instructions: 'Sort each practice: good for instruments, or harmful.',
  buckets: [{ id: 'ok', label: 'Good practice' }, { id: 'bad', label: 'Harmful' }],
  items: [
    { id: 'i1', label: 'Wiping with sterile water during the case', bucket: 'ok' },
    { id: 'i2', label: 'Water-soluble instrument lubricant', bucket: 'ok' },
    { id: 'i3', label: 'Soft brushes below the water line', bucket: 'ok' },
    { id: 'i4', label: 'Soaking in saline', bucket: 'bad' },
    { id: 'i5', label: 'Steel wool on stains', bucket: 'bad' },
    { id: 'i6', label: 'Very hot first rinse of bloody instruments', bucket: 'bad' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'equipment-cards.json'), JSON.stringify(cards, null, 2));
writeFileSync(join(OUT, 'equipment-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'equipment-match.json'), JSON.stringify(match, null, 2));
console.log(`${cards.length} cards, ${cloze.length} cloze, ${match.length} match/sort sets`);
