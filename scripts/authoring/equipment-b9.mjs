// Run from repo root: node scripts/authoring/equipment-b9.mjs content-batches
// Equipment batch 9 (bank doubling): II.B.7 sterilization methods, chemical and biological indicators (57).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json', initialKeys: [75, 76, 76, 76] });
const ST79 = (topic) => `AAMI ST79, ${topic}`;
const ST41 = (topic) => `AAMI ST41, ${topic}`;
const ST58 = (topic) => `AAMI ST58, ${topic}`;
const CDC = (topic) => `CDC Guideline for Disinfection and Sterilization, ${topic}`;
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const N = 'II.B.7';

// ── Steam basics and cycles
q(N, 1, 'What is another common name for a steam sterilizer?',
  ['Autoclave', 'Incubator', 'Aerator', 'Desiccator'],
  ['A steam sterilizer is often called an autoclave.', 'An incubator grows BIs.', 'An aerator removes EtO.', 'A desiccator dries materials.'],
  'Steam sterilizer = autoclave; the most common hospital sterilization method.', F('sterilization'));
q(N, 1, 'Why is steam the most widely used sterilization method in hospitals?',
  ['It is fast, cheap and leaves no toxic residue', 'It is the only method that works on all plastics', 'It needs no monitoring of any kind', 'It works at room temperature'],
  ['Steam is quick, cheap, effective and non-toxic for heat- and moisture-stable items.', 'Many plastics can’t tolerate steam.', 'It needs physical, chemical and biological monitoring.', 'It needs high temperature.'],
  'Steam: method of choice for heat- and moisture-stable items.', CDC('steam sterilization'));
q(N, 2, 'What is a typical gravity-displacement cycle for wrapped instruments?',
  ['250 °F (121 °C) for about 30 minutes', '270 °F (132 °C) for about 30 seconds', '212 °F (100 °C) for about 5 minutes', '160 °F (71 °C) for about 2 hours'],
  ['Gravity cycles at 250 °F commonly need about 30 minutes for wrapped items (plus dry time), per the IFU.', '30 seconds is far too short.', 'Boiling-point steam without pressure doesn’t sterilize.', '160 °F is a disinfection temperature, not sterilization.'],
  'Gravity cycles are longer because air removal is slower; always follow the IFU.', ST79('steam cycles'));
q(N, 3, 'What is a typical immediate-use (IUSS) gravity cycle for an unwrapped, nonporous metal instrument without lumens?',
  ['270 °F (132 °C) for 3 minutes', '250 °F (121 °C) for 1 minute', '212 °F (100 °C) for 10 minutes', '320 °F (160 °C) for 60 minutes'],
  ['Unwrapped nonporous metal items in gravity IUSS commonly use 270 °F for 3 minutes (IFU decides).', '1 minute at 250 °F isn’t adequate.', 'No pressure, no sterilization.', 'That is a dry-heat parameter.'],
  'IUSS parameters depend on item type and the sterilizer; follow the IFU and container instructions.', ST79('immediate-use steam sterilization'));
q(N, 1, 'In a steam sterilizer, what is the relationship between temperature and exposure time?',
  ['The higher the temperature, the shorter the time', 'The higher the temperature, the longer the time needed', 'Temperature and time don’t affect each other', 'Only the time matters, not the temperature reached'],
  ['Higher temperatures kill microbes faster, so exposure can be shorter.', 'That reverses the relationship.', 'Time and temperature are linked: each changes how much of the other is needed.', 'Temperature matters as much as time; both set lethality.'],
  'Steam lethality depends on time at temperature with saturated steam.', CDC('steam sterilization'));
q(N, 2, 'Why is a steam sterilizer pressurized?',
  ['Pressure lets steam get hotter than boiling', 'Pressure crushes the microbes found on the instruments', 'Pressure removes water from the instruments', 'Pressure keeps the door from leaking steam'],
  ['Under pressure, steam reaches 250–275 °F, which kills spores.', 'Pressure itself doesn’t crush microbes.', 'Drying is a separate phase.', 'Door seals do that.'],
  'Pressure is the means to reach sterilizing temperatures.', CDC('steam sterilization'));
q(N, 3, 'Why does saturated steam kill microbes so effectively?',
  ['When it condenses on items it releases a lot of heat and moisture', 'It contains chemicals that react with microbial cell walls', 'It is colder than the air, so it freezes the microbes on contact', 'It dries items so quickly that microbes can’t survive'],
  ['Condensing steam gives up latent heat rapidly and the moisture helps coagulate proteins.', 'Steam has no added chemicals.', 'Steam is hot; it kills by heat, not by freezing.', 'Moist heat, not drying, is lethal.'],
  'Saturated steam + condensation = rapid heat transfer and protein coagulation.', CDC('steam sterilization'));
q(N, 1, 'How should packs be placed in a steam sterilizer?',
  ['With space around them, not touching the walls', 'Packed tightly so as many as possible fit inside the chamber', 'Stacked flat in tall piles on the top shelf', 'Pressed against the walls for faster heating'],
  ['Space lets steam circulate and air escape.', 'Overloading blocks steam.', 'Tall flat stacks trap air.', 'Contact with walls can cause wet or uneven packs.'],
  'Load for steam circulation and condensate drainage.', ST79('loading'));
q(N, 2, 'How are textile (linen) packs positioned in a mixed steam load?',
  ['On edge, on the upper shelves', 'Flat, on the lowest shelf', 'Under the heavy metal trays', 'Rolled up tightly in a wire basket'],
  ['Textiles on edge on upper shelves allow steam penetration and keep condensate from metal trays off them.', 'Flat on the bottom can catch condensate.', 'Under metal they get wet.', 'Rolling tightly blocks steam.'],
  'Mixed loads: textiles on top, metal trays below.', ST79('loading'));
q(N, 2, 'How should basins and other items that can hold water be placed in a steam load?',
  ['On edge or tilted so condensate can drain', 'Upright so they can collect the condensate', 'Upside down, stacked tightly without spacers', 'Filled with water to help the steam penetrate'],
  ['Positioning items so water drains out prevents wet packs and pooled water.', 'Collecting condensate causes wet packs.', 'Tight stacking traps air and moisture.', 'Water blocks steam contact.'],
  'Position concave items so condensate drains and air escapes.', ST79('loading'));
q(N, 2, 'Which daily care helps a steam sterilizer work properly?',
  ['Cleaning debris from the drain strainer', 'Oiling the inside of the chamber walls', 'Leaving the door open during cycles', 'Filling the chamber with water overnight to soak it'],
  ['A clogged drain screen can trap air and cause wet packs or failures.', 'Oil would contaminate loads.', 'The door must seal during cycles.', 'Standing water isn’t care.'],
  'Clean drain strainers and follow the maker’s maintenance schedule.', ST79('sterilizer maintenance'));
q(N, 3, 'Which test checks a prevacuum sterilizer chamber for air leaks, often weekly?',
  ['The vacuum (air) leak test', 'The ATP cleaning test', 'The class 1 indicator tape', 'The incubator control test'],
  ['The leak test checks that the chamber holds vacuum; leaks let air in and stop steam penetration.', 'ATP tests cleaning.', 'Tape shows exposure only.', 'The incubator control checks BIs.'],
  'Prevacuum sterilizers: daily Bowie-Dick and periodic leak tests per the maker.', ST79('sterilizer testing'));
q(N, 3, 'Why are liquids not sterilized in a standard instrument steam cycle?',
  ['Fast exhaust can make liquid boil over or burst its container', 'Liquids turn into steam and disappear completely during the cycle', 'Liquids stop the chamber from reaching any pressure', 'Liquids are always sterile when they arrive'],
  ['Liquids need special slow-exhaust cycles; standard cycles risk boiling over and bursting.', 'They don’t disappear.', 'Pressure is still reached.', 'Not all liquids are sterile.'],
  'Liquid cycles are specialized; OR solutions come commercially sterile.', ST79('steam cycles'));
q(N, 3, 'After a steam sterilizer has a major repair, what is done before it is used for patient items?',
  ['Requalification testing, such as three negative BI runs', 'Nothing, as long as the repair company signs off on the work', 'A single cycle with indicator tape on the door', 'One wet pack test using a towel and basin'],
  ['After installation, relocation or major repair, sterilizers are requalified (BI PCD runs, plus Bowie-Dick tests for prevacuum).', 'Testing is required.', 'Tape alone proves nothing.', 'That isn’t a validation test.'],
  'Requalify sterilizers after installation, relocation, major repairs or process failures.', ST79('qualification testing'));
q(N, 2, 'The sterilizer door is opened by mistake partway through a cycle. What happens to the load?',
  ['It isn’t sterile and must be reprocessed', 'It is sterile if the tape changed color', 'It is sterile if half the time had passed', 'It is used at once, before it cools'],
  ['An interrupted cycle can’t be considered sterile.', 'Tape doesn’t prove sterility.', 'Partial time doesn’t count.', 'It must be reprocessed.'],
  'Any interrupted or failed cycle: load is not sterile.', ST79('load release'));
q(N, 2, 'Why do rigid sterilization containers often need longer dry times?',
  ['Metal and dense contents hold condensate longer', 'The lids are made of paper, which soaks up water', 'The filters let in extra water from the chamber', 'The containers are lighter than wrapped trays'],
  ['Dense metal containers and contents cool and drain slowly, so more drying time may be needed per IFU.', 'Lids are metal or polymer.', 'Filters let steam in, not extra water.', 'They are often heavier.'],
  'Follow container IFUs for cycle and dry times.', ST79('rigid containers'));
q(N, 3, 'According to AAMI, what are typical maximum dimensions for a linen (textile) pack for steam?',
  ['About 12 × 12 × 20 inches and 12 pounds', 'About 24 × 24 × 36 inches and 40 pounds', 'About 6 × 6 × 6 inches and 1 pound', 'There are no size limits for linen packs'],
  ['Large, dense packs resist steam penetration, so size and weight are limited.', 'That is far too large.', 'That is much smaller than needed.', 'AAMI does set size and weight limits so steam can penetrate.'],
  'Pack size and density affect steam penetration.', ST79('packaging'));
q(N, 2, 'Why is the quality of the water used to make steam important?',
  ['Impurities can stain or corrode instruments', 'Pure water makes the steam too hot to use', 'Hard water sterilizes faster than soft water', 'Water quality only matters for the dry phase'],
  ['Contaminants in steam deposit on instruments, causing stains and corrosion.', 'Purity doesn’t make steam too hot.', 'Hardness doesn’t speed sterilization.', 'It matters throughout the cycle.'],
  'Steam and water quality affect instrument life and sterilization.', ST79('steam quality'));

// ── Monitoring
q(N, 1, 'What are the three types of sterilization monitoring?',
  ['Physical, chemical and biological', 'Visual, verbal and written', 'Daily, weekly and monthly', 'Thermal, electrical and optical checks'],
  ['Each load is monitored by physical readouts, chemical indicators and periodic biological indicators.', 'Those aren’t monitoring types.', 'Those are frequencies.', 'Those aren’t the categories.'],
  'Monitoring: physical (time, temp, pressure), chemical (indicators), biological (spores).', ST79('sterilization monitoring'));
q(N, 1, 'What should staff do with the physical cycle printout at the end of each load?',
  ['Review it to confirm the parameters, then initial it', 'Throw it away if all of the chemical indicators changed color', 'File it unread, since the machine checks itself', 'Give it to the surgeon with the instrument tray'],
  ['A qualified person reviews and verifies each cycle record before release.', 'CIs don’t replace physical monitoring.', 'Records must be reviewed.', 'The surgeon doesn’t receive it.'],
  'Verify each cycle’s physical parameters before releasing the load.', ST79('load release'));
q(N, 2, 'Which chemical indicator class responds to only one critical variable, such as temperature?',
  ['Class 3 (single-variable)', 'Class 5 (integrating)', 'Class 1 (process indicator)', 'Class 6 (emulating)'],
  ['Class 3 indicators respond to a single critical variable.', 'Class 5 responds to all critical variables.', 'Class 1 only shows exposure to the process.', 'Class 6 is cycle-specific to all variables.'],
  'CI classes 1–6: process, specific-test (BD), single-variable, multivariable, integrating, emulating.', ST79('chemical indicators'));
q(N, 3, 'What is a Class 6 (emulating) chemical indicator?',
  ['An indicator designed for one specific cycle’s settings', 'An external tape that only shows a pack was processed', 'A test sheet for air removal in an empty prevacuum chamber each day', 'A vial of live spores that is incubated after the cycle'],
  ['Class 6 indicators react to all critical variables of a specified cycle.', 'That is Class 1.', 'That is the Bowie-Dick (Class 2).', 'That is a biological indicator.'],
  'Class 6 emulating indicators are cycle-specific; Class 5 integrate across a range.', ST79('chemical indicators'));
q(N, 2, 'Can chemical indicators replace biological indicators?',
  ['No; only BIs show that spores were killed', 'Yes; Class 1 tape proves the items are sterile', 'Yes; any internal indicator is a full substitute for a BI', 'No; chemical indicators are never used at all'],
  ['CIs show conditions were met; BIs show lethality to resistant spores.', 'Tape shows exposure only.', 'CIs don’t replace BIs.', 'CIs are used in every package.'],
  'Use CIs in every package, BIs routinely and with every implant load.', ST79('sterilization monitoring'));
q(N, 1, 'Which test gives the most direct proof that a cycle killed microorganisms?',
  ['A biological indicator', 'External indicator tape', 'The physical cycle printout', 'A Bowie-Dick test sheet'],
  ['Only a BI shows that highly resistant spores were killed.', 'Tape shows exposure.', 'The printout shows parameters.', 'Bowie-Dick shows air removal.'],
  'BIs are the only monitor that directly tests lethality.', ST79('biological indicators'));
q(N, 2, 'Where is a BI test pack (PCD) usually placed in a full steam load?',
  ['On the bottom shelf, near the drain', 'On the top shelf, in the middle of the chamber', 'Outside the chamber, on the loading cart', 'Inside the incubator, before the cycle has started'],
  ['The coolest, hardest-to-sterilize spot is usually low, near the drain, per the maker.', 'The top shelf isn’t the challenge location.', 'Outside the chamber it isn’t exposed.', 'BIs are incubated after the cycle.'],
  'Place the PCD in the most challenging location (often front, bottom, over the drain).', ST79('biological indicators'));
q(N, 2, 'How is a self-contained biological indicator activated after the cycle?',
  ['Its inner ampule is crushed so spores meet the medium', 'It is opened and the spore strip is rinsed in saline', 'It is placed back in the sterilizer for a second cycle', 'It is shaken hard and read at once, without any incubation'],
  ['Crushing the ampule mixes spores with medium; then the vial is incubated.', 'Self-contained BIs aren’t opened.', 'A second cycle isn’t the method.', 'It needs incubation.'],
  'Self-contained BIs: crush, incubate at the right temperature, read at the specified time.', ST79('biological indicators'));
q(N, 3, 'At about what temperature are steam BIs (Geobacillus stearothermophilus) incubated?',
  ['About 55–60 °C (131–140 °F)', 'About 35–37 °C (95–99 °F)', 'About 4 °C (39 °F) in a refrigerator', 'About 121 °C (250 °F) in a sterilizer'],
  ['G. stearothermophilus grows best at about 55–60 °C.', '35–37 °C is used for B. atrophaeus (EtO, dry heat).', 'Refrigeration stops growth.', '121 °C would kill the spores.'],
  'Incubate BIs at the temperature on the label for the organism.', ST79('biological indicators'));
q(N, 3, 'How do rapid-readout biological indicators give results in hours instead of days?',
  ['They detect a spore enzyme by fluorescence', 'They are tested directly on the patient’s skin', 'They use a much stronger sterilization cycle', 'They are read before the cycle begins'],
  ['Rapid BIs detect enzyme activity linked to surviving spores using fluorescence.', 'BIs aren’t tested on patients.', 'The cycle is the same.', 'They are read after incubation.'],
  'Rapid-readout BIs shorten time to results, helping implant load release.', ST79('biological indicators'));
q(N, 2, 'After incubation, what does a positive self-contained steam BI usually show?',
  ['A color change in the medium, from growth', 'No change at all in the medium or the vial', 'A melted vial cap from the high temperature', 'A clear liquid that has turned completely solid inside'],
  ['Spore growth changes the medium’s color (e.g. purple to yellow).', 'No change means negative.', 'Melting isn’t the reading.', 'Solidifying isn’t the reading.'],
  'Positive BI → failure: quarantine and recall per policy.', ST79('biological indicators'));
q(N, 1, 'How are biological indicators stored?',
  ['As the maker directs, not used past expiry', 'In the sterilizer chamber between cycles', 'In the OR freezer to keep all the spores alive', 'On the scrub sink to keep them close by'],
  ['Storage conditions and expiry affect BI reliability.', 'Heat would kill the spores.', 'Freezing may damage them.', 'Scrub sinks are wet areas.'],
  'Store and use biological indicators as their label directs, before expiry.', ST79('biological indicators'));
q(N, 1, 'Where are BI results recorded?',
  ['In the sterilizer load records', 'On the patient’s armband', 'On the surgeon’s preference card', 'Nowhere, if the result is negative'],
  ['BI results are logged with the load for traceability.', 'Armbands don’t record this.', 'Cards don’t record this.', 'All results are recorded.'],
  'Keep sterilization records per policy and regulation.', ST79('documentation'));
q(N, 3, 'A load is recalled after a positive BI, and some items were already used on patients. What should happen?',
  ['Notify infection prevention and the surgeons', 'Do nothing more, since the items were already used', 'Resterilize the used items and close the case without notifying anyone', 'Tell only the sterile processing staff on duty'],
  ['Recall procedures include notifying infection prevention, surgeons and administration to evaluate exposed patients.', 'Follow-up is required.', 'Resterilizing doesn’t help exposed patients.', 'Others must be told.'],
  'Recall: retrieve unused items, identify patients, notify, investigate.', ST79('recalls'));
q(N, 1, 'Which microorganisms are generally the most resistant to sterilization (apart from prions)?',
  ['Bacterial spores', 'Vegetative bacteria', 'Enveloped viruses', 'Yeasts'],
  ['Bacterial spores are the hardest to kill, which is why they are used in BIs.', 'Vegetative bacteria are easier to kill.', 'Enveloped viruses are the easiest.', 'Yeasts are less resistant than spores.'],
  'Resistance (high to low): prions > spores > mycobacteria > non-enveloped viruses > fungi > vegetative bacteria > enveloped viruses.', CDC('microbial resistance'));
q(N, 3, 'What does a sterility assurance level (SAL) of 10⁻⁶ mean?',
  ['A one-in-a-million chance that an organism survives', 'Six organisms are allowed to survive on each item', 'Items must be sterilized six times before use', 'The item stays sterile for six months on the storage shelf'],
  ['SAL 10⁻⁶ is the probability standard for sterile medical devices.', 'Survivors aren’t allowed.', 'It isn’t a number of cycles.', 'It isn’t shelf life.'],
  'Sterile devices are processed to an SAL of 10⁻⁶.', CDC('sterilization'));
q(N, 3, 'Instruments used on a patient with suspected prion disease (CJD) are to be reused. Which steam approach is recommended by guidance such as CDC/WHO?',
  ['Extended high-temperature steam, e.g. 134 °C for 18 minutes', 'A standard 4-minute prevacuum cycle, the same as any other set', 'A low-temperature hydrogen peroxide cycle only', 'A standard gravity cycle repeated twice in a row'],
  ['Prions resist standard sterilization; special cleaning and extended high-temperature cycles (or disposal) are used.', 'Standard cycles aren’t enough.', 'Low-temperature methods aren’t recommended for prions.', 'Repeating standard cycles isn’t the method.'],
  'Prions: follow facility policy; often single-use or special extended cycles.', CDC('prion reprocessing'));
q(N, 2, 'Which agency clears sterilizers, indicators and packaging for sale in the US?',
  ['The FDA', 'The CDC', 'OSHA', 'The Joint Commission'],
  ['The FDA regulates sterilizers and indicators as medical devices.', 'The CDC issues guidelines.', 'OSHA protects workers.', 'The Joint Commission accredits facilities.'],
  'FDA (devices), EPA (chemicals and emissions), OSHA (workers), CDC (guidelines), AAMI (standards).', ST79('regulation'));
q(N, 1, 'Which organization publishes the ST79 standard for steam sterilization in health care?',
  ['AAMI', 'AORN', 'AST', 'EPA'],
  ['The Association for the Advancement of Medical Instrumentation publishes ST79.', 'AORN publishes perioperative guidelines.', 'AST publishes standards for surgical technologists.', 'The EPA regulates chemicals.'],
  'AAMI ST79 is the main US steam sterilization standard.', ST79('scope'));
q(N, 2, 'What should be documented each time IUSS is used?',
  ['The item, cycle, monitor results, patient and reason', 'Only the time of day that the cycle was started', 'Only the name of the scrub who carried the item', 'Nothing, since IUSS items are always used at once'],
  ['IUSS records link the load to the patient for traceability.', 'More detail is needed.', 'More detail is needed.', 'Documentation is required.'],
  'IUSS: document cycle details, monitors and the patient.', ST79('immediate-use steam sterilization'));
q(N, 2, 'Why shouldn’t IUSS be used to make up for a lack of instrument inventory?',
  ['It is for urgent needs, not routine processing', 'It is too slow to use for a busy operating room schedule', 'It always damages instruments after a single cycle', 'It is not allowed by any guideline in any situation'],
  ['IUSS is for urgent situations; using it for convenience or short inventory raises risk.', 'It is fast, which is the temptation.', 'It doesn’t always damage instruments.', 'It is allowed when appropriate.'],
  'Buy enough instruments; reserve IUSS for urgent needs.', ST79('immediate-use steam sterilization'));
q(N, 1, 'Sterility of an item depends on several factors. Which list is correct?',
  ['Cleaning, packaging, the cycle, storage and handling', 'The surgeon, the room and the time of day that it is used', 'The color of the wrap and the weight of the tray', 'Only the length of the sterilization cycle'],
  ['Every step from cleaning to handling affects whether an item is sterile.', 'These aren’t the factors.', 'These aren’t the factors.', 'The cycle alone isn’t enough.'],
  'Event-related sterility relies on correct processing, storage and handling.', ST79('sterilization process'));

// ── Ethylene oxide
q(N, 3, 'What is a typical ethylene oxide aeration time at 122 °F (50 °C)?',
  ['About 12 hours', 'About 12 minutes', 'About 1 hour', 'About 7 days'],
  ['Common aeration is about 12 hours at 50 °C (or 8 hours at 60 °C), per the item’s IFU.', '12 minutes is far too short.', '1 hour is too short for most items.', '7 days is longer than typical mechanical aeration.'],
  'EtO aeration times depend on materials and temperature; follow the IFU.', ST41('aeration'));
q(N, 3, 'Why must items be dry (no water droplets) before ethylene oxide sterilization?',
  ['Water reacts with EtO to form ethylene glycol', 'Water makes EtO freeze inside the sterilizer chamber', 'Water turns the EtO into steam that damages the items', 'Water is needed, so items must actually be wet'],
  ['Free water reacts with EtO, forming toxic residue and reducing effectiveness (though the cycle adds controlled humidity).', 'EtO doesn’t freeze from water.', 'It doesn’t turn into steam.', 'Items must be dry; humidity is added by the cycle.'],
  'EtO needs controlled humidity but no free water on items.', ST41('preparation'));
q(N, 3, 'Which material absorbs ethylene oxide and usually needs a long aeration time?',
  ['Polyvinyl chloride (PVC)', 'Stainless steel', 'Borosilicate glass', 'Anodized aluminum'],
  ['PVC and some rubbers absorb EtO and release it slowly.', 'Metal doesn’t absorb EtO.', 'Glass doesn’t absorb EtO.', 'Aluminum doesn’t absorb EtO.'],
  'Plastics such as PVC need longer aeration.', ST41('aeration'));
q(N, 3, 'What is OSHA’s permissible exposure limit for ethylene oxide as an 8-hour time-weighted average?',
  ['1 part per million (ppm)', '100 parts per million', '50 parts per million', 'There is no limit for EtO'],
  ['OSHA’s PEL for EtO is 1 ppm (8-hour TWA), with an excursion limit.', '100 ppm is far too high.', '50 ppm is far too high.', 'EtO is regulated.'],
  'EtO: carcinogen; monitored with badges and room ventilation.', 'OSHA Ethylene Oxide Standard');
q(N, 2, 'Which safety measures are used in an ethylene oxide sterilization area?',
  ['Dedicated exhaust and exposure monitoring', 'Open windows and a desk fan near the sterilizer', 'Wearing a surgical mask only when opening the sterilizer door', 'No special measures, since the gas is odorless'],
  ['Local exhaust, alarms and personal badge monitoring protect staff.', 'Fans don’t provide safe ventilation.', 'Surgical masks don’t filter EtO.', 'Lack of odor makes monitoring more important.'],
  'EtO: ventilation, monitoring, training, PPE per policy.', 'OSHA Ethylene Oxide Standard');
q(N, 1, 'Which packaging is suitable for ethylene oxide sterilization?',
  ['Gas-permeable materials, such as pouches', 'Sealed glass jars with screw-on metal lids on them', 'Aluminum foil wrapped tightly around the item', 'Closed plastic bags with no gas-permeable side'],
  ['EtO must pass through the packaging, so it must be gas-permeable.', 'Sealed glass blocks gas.', 'Foil blocks gas.', 'Impermeable plastic blocks gas.'],
  'Packaging must be compatible with the sterilant.', ST41('packaging'));
q(N, 3, 'Why are combination sterilizer-aerators preferred for ethylene oxide?',
  ['Loads aren’t moved between sterilizing and aeration', 'They sterilize items with both steam and EtO at the same time', 'They remove the need for any aeration of the items', 'They let items be used straight out of the chamber'],
  ['Aerating in the same chamber avoids moving gassed loads and exposing staff.', 'They don’t use steam.', 'Aeration still happens.', 'Items still need full aeration.'],
  'Minimize handling of un-aerated EtO loads.', ST41('equipment'));
q(N, 2, 'At about what temperature range does ethylene oxide sterilization work?',
  ['About 99–145 °F (37–63 °C)', 'About 250–275 °F (121–135 °C)', 'About 320–340 °F (160–170 °C)', 'Below 32 °F (0 °C)'],
  ['EtO is a low-temperature process, suited to heat-sensitive items.', 'That is steam temperature.', 'That is dry heat.', 'It doesn’t work below freezing.'],
  'EtO: low temperature, long cycle, toxic; for heat- and moisture-sensitive items.', CDC('ethylene oxide'));
q(N, 3, 'What are the main phases of an ethylene oxide cycle?',
  ['Preconditioning, gas exposure, evacuation, air washes, aeration', 'Prewash, wash, thermal rinse and drying', 'Prevacuum pulses, steam exposure, exhaust and drying', 'Soaking, rinsing, air drying and then storage'],
  ['EtO cycles condition the load (humidity and heat), expose it to gas, remove gas, wash with air and aerate.', 'Those are washer phases.', 'Those are steam phases.', 'Those are manual HLD steps.'],
  'Know the phases of each sterilization method.', ST41('cycle phases'));
q(N, 2, 'How should ethylene oxide cartridges be stored?',
  ['In a ventilated, approved flammable storage area', 'Next to the steam sterilizer to keep them warm', 'In the OR supply room along with the sterile drapes', 'In a staff break room refrigerator'],
  ['EtO is flammable and toxic, so cartridges are stored per fire and safety codes.', 'Heat sources are a hazard.', 'Not with clinical supplies.', 'Never with food.'],
  'Store sterilant chemicals per the SDS and fire codes.', 'OSHA Ethylene Oxide Standard');

// ── Hydrogen peroxide, dry heat, other
q(N, 1, 'What is an advantage of hydrogen peroxide gas plasma compared with ethylene oxide?',
  ['No aeration time is needed', 'It works on paper and linen', 'It can sterilize liquids', 'It needs no packaging at all'],
  ['H₂O₂ plasma leaves water and oxygen, so items can be used without aeration.', 'Cellulose is incompatible.', 'Liquids can’t be processed.', 'Items are packaged in compatible materials.'],
  'H₂O₂ plasma: short cycle, no aeration, but material and lumen limits.', ST58('hydrogen peroxide'));
q(N, 2, 'Why are gloves worn when handling hydrogen peroxide sterilant cassettes?',
  ['Concentrated hydrogen peroxide can burn the skin', 'The cassette is sterile and must be kept sterile', 'The cassette is radioactive until it is used', 'The gloves stop the cassette from leaking gas'],
  ['Leaking concentrated peroxide is corrosive to skin and eyes.', 'Cassettes aren’t sterile items.', 'They aren’t radioactive.', 'Gloves protect the user, not the seal.'],
  'Handle sterilant cassettes per the SDS with PPE.', ST58('hydrogen peroxide'));
q(N, 2, 'Can liquids or powders be processed in a hydrogen peroxide gas plasma sterilizer?',
  ['No; they aren’t compatible with it', 'Yes, if they are in sealed glass bottles first', 'Yes, if the cycle time is doubled', 'Only if they are wrapped in linen'],
  ['Liquids and powders can’t be sterilized by H₂O₂ gas plasma.', 'Sealing prevents penetration anyway.', 'Doubling time doesn’t make them compatible.', 'Linen is incompatible.'],
  'Hydrogen peroxide sterilization: no liquids, powders or cellulose materials.', ST58('hydrogen peroxide'));
q(N, 1, 'Which packaging is typically used for hydrogen peroxide gas plasma?',
  ['Tyvek pouches or polypropylene wrap', 'Cotton muslin wrap', 'Paper-plastic pouches', 'Folded linen towels'],
  ['Non-cellulose materials such as Tyvek and polypropylene wrap are compatible.', 'Cotton is cellulose.', 'Paper is cellulose.', 'Linen is cellulose.'],
  'Low-temperature H₂O₂: non-cellulose packaging.', ST58('packaging'));
q(N, 3, 'What are typical dry-heat sterilization settings?',
  ['About 320 °F (160 °C) for 2 hours', 'About 250 °F (121 °C) for 30 minutes', 'About 270 °F (132 °C) for 4 minutes', 'About 140 °F (60 °C) for 12 hours in all'],
  ['Dry heat needs high temperatures for long times, e.g. 320 °F for 2 hours or 340 °F for 1 hour.', 'That is a gravity steam cycle.', 'That is a prevacuum steam cycle.', 'That resembles EtO aeration.'],
  'Dry heat: high temperature, long exposure, for oils and powders.', CDC('dry heat'));
q(N, 3, 'Which organism is used in biological indicators for dry-heat sterilization?',
  ['Bacillus atrophaeus', 'Geobacillus stearothermophilus', 'Clostridium difficile', 'Staphylococcus aureus'],
  ['B. atrophaeus spores are the challenge organism for dry heat (and EtO).', 'G. stearothermophilus is for steam and H₂O₂.', 'C. diff isn’t a BI organism.', 'Staph isn’t a spore former.'],
  'BI organisms: steam and H₂O₂ → G. stearothermophilus; EtO and dry heat → B. atrophaeus.', ST79('biological indicators'));
q(N, 2, 'What is an advantage of dry heat for some instruments?',
  ['It doesn’t corrode or dull edges', 'It is the fastest method available to SPD', 'It works at room temperature', 'It needs no monitoring at all'],
  ['Without moisture, dry heat doesn’t cause rust or dull edges.', 'Dry heat is slow compared with steam.', 'Dry heat needs very high temperatures.', 'Dry heat cycles still need monitoring.'],
  'Dry heat: no corrosion, but slow and very hot.', CDC('dry heat'));

write('equipment-b9');
