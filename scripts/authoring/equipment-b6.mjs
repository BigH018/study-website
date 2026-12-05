// Run from repo root: node scripts/authoring/equipment-b6.mjs content-batches
// Equipment batch 6: II.B.7 chemical indicator classes, BI handling, and low-temperature / dry-heat methods (28).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json' });
const F = 'Fuller – Surgical Technology';
const AAMI = 'AAMI ST79 / ST58, sterilization monitoring';
const LT = `${F}, low-temperature sterilization`;
const T = 'II.B.7';

// ── Chemical indicators
q(T, 1, 'Indicator tape on the outside of a package is which class of chemical indicator?',
  ['Class 1 (process indicator)', 'Class 5 (integrating indicator)', 'Class 6 (emulating indicator)', 'Class 2 (specific-test indicator)'],
  ['External tape is a Class 1 process indicator: it only shows the package was processed.', 'Class 5 integrators respond to all critical variables and go inside packs.', 'Class 6 emulators are matched to specific cycles.', 'Class 2 is for specific tests such as Bowie-Dick.'],
  'Class 1 = process indicators (tape, labels) that separate processed from unprocessed items.', AAMI);
q(T, 1, 'Which class of chemical indicator is the Bowie-Dick test sheet?',
  ['Class 2', 'Class 1', 'Class 4', 'Class 6'],
  ['Bowie-Dick sheets are Class 2 indicators, made for a specific test (air removal).', 'Class 1 is process tape.', 'Class 4 is a multivariable indicator.', 'Class 6 is an emulating indicator.'],
  'Class 2 indicators are for specific tests such as Bowie-Dick.', AAMI);
q(T, 2, 'What makes a Class 5 integrating indicator different from a Class 1 indicator?',
  ['It reacts to all critical variables, matched to a BI', 'It reacts only to temperature and goes on the outside of the package', 'It contains live spores that are incubated after the cycle ends', 'It shows only that the package went into a sterilizer at some point'],
  ['Integrators respond to all critical variables (time, temperature, steam) with performance matched to a BI.', 'That describes a single-variable or process indicator, not an integrator.', 'Live spores are in biological indicators, not chemical ones.', 'That describes a Class 1 process indicator.'],
  'Class 5 integrators respond to all critical variables and correlate with BI performance.', AAMI);
q(T, 1, 'What does an internal chemical indicator inside a tray show?',
  ['That sterilizing conditions reached the inside of that package', 'That every organism in the tray has definitely been killed', 'That the outside of the package was not touched afterward', 'That the tray has not yet passed its expiration date'],
  ['Internal indicators show the sterilant reached the inside of the pack under the right conditions.', 'Only a BI (and process controls overall) relates to killing organisms; no indicator alone proves sterility.', 'Handling is not shown by the indicator.', 'Expiration is shown on the label.'],
  'Internal indicators confirm conditions inside the pack; the scrub checks them before use.', AAMI);
q(T, 1, 'Who checks the internal chemical indicator in an instrument tray in the OR?',
  ['The scrub, on opening the tray, before use', 'The circulator, before the outer wrapper is opened', 'The surgeon, during the time out with the whole team', 'The sterile processing staff, after the case is over'],
  ['The scrub checks the internal indicator on opening, before any instrument is used.', 'The internal indicator cannot be seen until the tray is opened.', 'The time out is not when trays are checked.', 'It must be checked before use, not after.'],
  'The scrub checks the internal indicator before using the tray’s contents.', `${F}, sterile setup`);
q(T, 2, 'Which class of chemical indicator responds to two or more critical variables of the cycle?',
  ['Class 4 (multivariable)', 'Class 3 (single-variable)', 'Class 1 (process)', 'Class 2 (specific test)'],
  ['Class 4 multivariable indicators react to two or more critical variables.', 'Class 3 reacts to one variable only.', 'Class 1 shows processing only.', 'Class 2 is for specific tests.'],
  'Classes: 1 process · 2 specific test · 3 single-variable · 4 multivariable · 5 integrating · 6 emulating.', AAMI);
q(T, 3, 'An internal chemical indicator in an opened tray has not changed, but the external tape has. What should the scrub do?',
  ['Not use the tray; report it and send it back for reprocessing', 'Use the tray, because the outside tape proves the tray was sterilized', 'Use only the instruments farthest from the indicator in the tray', 'Change the indicator for a new one from the supply drawer and continue'],
  ['An unchanged internal indicator means conditions inside may not have been met; the tray is not used and is reported.', 'External tape shows only exposure of the outside.', 'No part of the tray can be considered sterile.', 'Swapping the indicator hides the problem.'],
  'If the internal indicator fails, the tray is not used, whatever the external tape shows.', AAMI);

// ── Biological indicators
q(T, 2, 'Why is an unexposed "control" biological indicator from the same lot incubated along with the test BI?',
  ['To prove the spores were alive and the incubator works', 'To sterilize the incubator so that the test BI cannot be contaminated', 'To give a second sterile result in case the first one is lost or broken', 'To check that the sterilizer reached the right pressure during the cycle'],
  ['The control should turn positive; if it does, the spores were viable and incubation worked, so a negative test BI is meaningful.', 'The control does not sterilize the incubator.', 'It is not a backup of the test result.', 'Pressure is shown by physical monitors.'],
  'A positive control BI proves the spores and incubation were valid.', AAMI);
q(T, 1, 'What does a negative result on a biological indicator after a cycle mean?',
  ['The spores were killed, showing the cycle was lethal', 'The spores grew, showing the cycle failed', 'The indicator was not put in the sterilizer', 'The indicator was placed in the wrong test pack'],
  ['A negative (no growth) BI means the challenge spores were killed.', 'Growth is a positive result, meaning failure.', 'Placement is checked by procedure, not by the result.', 'Placement is not what the result shows.'],
  'BI negative = spores killed (pass); BI positive = growth (fail).', AAMI);
q(T, 1, 'Which organism is used in biological indicators for ethylene oxide sterilization?',
  ['Bacillus atrophaeus', 'Geobacillus stearothermophilus', 'Escherichia coli', 'Mycobacterium tuberculosis'],
  ['B. atrophaeus spores are the challenge organism for EtO and dry heat.', 'G. stearothermophilus is used for steam and hydrogen peroxide.', 'E. coli is not spore-forming and not used.', 'M. tuberculosis is not used as a BI.'],
  'EtO and dry heat BIs use Bacillus atrophaeus.', AAMI);

// ── Ethylene oxide
q(T, 1, 'How does ethylene oxide (EtO) kill microorganisms?',
  ['By alkylation of their proteins and DNA', 'By moist heat that coagulates proteins', 'By oxidation using a hydrogen peroxide plasma', 'By ultraviolet light breaking their DNA'],
  ['EtO alkylates proteins and nucleic acids, preventing cell function and reproduction.', 'That is how steam works.', 'That is how hydrogen peroxide systems work.', 'UV light is not used for this.'],
  'EtO sterilizes by alkylation at low temperature.', LT);
q(T, 2, 'Why must items sterilized with ethylene oxide be aerated before use?',
  ['To remove toxic EtO residues before patients or staff touch the items', 'Aeration finishes the sterilization of the items that EtO did not reach', 'Aeration dries off the water that EtO leaves on every item', 'Aeration cools the items, which come out of EtO very hot'],
  ['EtO is toxic and absorbed into some materials; aeration removes residues to safe levels.', 'Sterilization ended with the cycle.', 'EtO does not leave items wet.', 'EtO cycles run at low temperature.'],
  'EtO items need aeration (often 8–12 hours) to remove toxic residues.', LT);
q(T, 1, 'Which is a hazard of ethylene oxide gas?',
  ['It is toxic, a carcinogen and flammable', 'It is radioactive and must be shielded', 'It is too hot to use on most plastics', 'It turns stainless steel brittle quickly'],
  ['EtO is toxic, carcinogenic, mutagenic and flammable, so exposure is monitored and controlled.', 'EtO is not radioactive.', 'EtO works at low temperatures and suits heat-sensitive plastics.', 'EtO does not make steel brittle.'],
  'EtO hazards: toxic, carcinogenic, flammable; staff exposure is monitored.', LT);
q(T, 2, 'When is ethylene oxide sterilization chosen?',
  ['For heat- and moisture-sensitive items', 'For all routine stainless steel instrument sets every day', 'For items needed urgently, because its cycle is the fastest', 'For liquids and powders that steam cannot penetrate'],
  ['EtO is used for heat/moisture-sensitive items, accepting its long cycle and aeration.', 'Steam is preferred for routine heat-stable sets.', 'EtO cycles plus aeration are long, not fast.', 'Powders and oils are sterilized with dry heat.'],
  'EtO is for heat- and moisture-sensitive items; it is slow because of aeration.', LT);

// ── Hydrogen peroxide gas plasma / vaporized H2O2
q(T, 2, 'Which packaging must NOT be used for hydrogen peroxide gas plasma sterilization?',
  ['Cellulose materials such as paper, linen and cotton towels', 'Polypropylene wraps made for low-temperature systems', 'Tyvek-type (polyethylene) pouches made for the system', 'Validated trays and containers sold for use with that system'],
  ['Cellulose absorbs hydrogen peroxide and can abort the cycle, so paper and linen are not used.', 'Polypropylene wrap is compatible.', 'Tyvek-type pouches are compatible.', 'Validated trays are compatible.'],
  'No cellulose (paper, linen) in hydrogen peroxide systems; use compatible wraps and pouches.', LT);
q(T, 1, 'What are the by-products of hydrogen peroxide gas plasma sterilization?',
  ['Water vapor and oxygen', 'Ethylene glycol and chlorine', 'Formaldehyde and ozone', 'Carbon monoxide and soot'],
  ['Hydrogen peroxide breaks down into water and oxygen, so no aeration is needed.', 'These are not its by-products.', 'These are not its by-products.', 'These are not its by-products.'],
  'H₂O₂ plasma leaves water and oxygen, so no aeration is needed.', LT);
q(T, 3, 'A long, narrow-lumened flexible scope needs low-temperature sterilization. What must be checked before using hydrogen peroxide plasma?',
  ['That the lumen length and diameter fall within the sterilizer’s validated limits', 'That the scope has been soaked in saline to protect its lumen during the whole cycle', 'That the scope has been wrapped in a cotton towel to absorb the excess peroxide', 'That the scope is still wet from cleaning, so the peroxide can spread evenly'],
  ['H₂O₂ systems have limits on lumen length and diameter; devices outside them cannot be processed this way.', 'Saline corrodes and blocks sterilant.', 'Cotton is cellulose and absorbs the sterilant.', 'Items must be dry; moisture can cancel the cycle.'],
  'Check lumen limits and dryness; follow both the device and sterilizer IFUs.', LT);
q(T, 2, 'Why must items be completely dry before hydrogen peroxide sterilization?',
  ['Moisture can cause the cycle to abort and reduce sterilant contact', 'Water reacts with peroxide to make a toxic gas that harms staff', 'Wet items become too hot and melt inside the chamber', 'Dry items cost much less to sterilize than wet ones do'],
  ['Moisture interferes with the vacuum and peroxide, often cancelling the cycle.', 'Water does not create a toxic gas here.', 'The process is low temperature.', 'Cost is not the reason.'],
  'Items must be clean and dry for hydrogen peroxide sterilization.', LT);
q(T, 1, 'Which biological indicator organism is used for hydrogen peroxide sterilization?',
  ['Geobacillus stearothermophilus', 'Bacillus atrophaeus', 'Staphylococcus epidermidis spores', 'Pseudomonas aeruginosa'],
  ['G. stearothermophilus spores are used to monitor hydrogen peroxide systems (as for steam).', 'B. atrophaeus is used for EtO and dry heat.', 'S. epidermidis is not a BI organism.', 'P. aeruginosa is not a BI organism.'],
  'Steam and hydrogen peroxide use G. stearothermophilus BIs.', LT);

// ── Peracetic acid, dry heat, others
q(T, 2, 'What is a feature of liquid peracetic acid sterilization systems?',
  ['Immersible devices are processed just in time and used at once', 'Processed items are wrapped and stored on the shelf for months', 'The process uses very high heat to sterilize metal instruments', 'The process needs a long aeration time before items can be used'],
  ['Peracetic acid systems process immersible devices just in time; items are wet and used immediately.', 'Items are not wrapped for storage.', 'It works at low temperature (about 50–56 °C).', 'It leaves no toxic residue needing aeration; it breaks down into acetic acid, water and oxygen.'],
  'Peracetic acid: low-temperature liquid sterilization for immediate use.', LT);
q(T, 1, 'Which items are best sterilized by dry heat?',
  ['Oils, powders and petroleum jelly', 'Rubber and plastic tubing', 'Flexible fiberoptic scopes', 'Linen packs and gowns'],
  ['Dry heat penetrates substances that steam cannot, such as oils and powders.', 'Dry heat temperatures damage rubber and plastics.', 'Scopes cannot tolerate dry heat.', 'Linen is steam sterilized and can scorch in dry heat.'],
  'Dry heat (e.g., 160 °C/320 °F for 2 hours) suits oils, powders and glass.', `${F}, dry heat sterilization`);
q(T, 2, 'Why do dry-heat cycles take much longer than steam cycles?',
  ['Dry air transfers heat to items much more slowly than moist steam', 'Dry heat must also aerate the toxic residues from the items', 'Dry heat needs extra time to remove the gas used in the chamber', 'Dry heat cycles include a long vacuum stage to remove air'],
  ['Without moisture, heat penetrates slowly, so higher temperatures and long times are needed.', 'Dry heat leaves no toxic residues.', 'No gas is used in dry heat.', 'Dry heat does not use a vacuum air-removal stage.'],
  'Dry heat is slow because air transfers heat poorly.', `${F}, dry heat sterilization`);
q(T, 1, 'How are many single-use items such as sutures sterilized by their manufacturers?',
  ['Ionizing (gamma) radiation', 'Immediate-use steam', 'Boiling water', 'Glutaraldehyde soaking overnight'],
  ['Industrial gamma radiation sterilizes many prepackaged disposables.', 'IUSS is a hospital method for urgent items.', 'Boiling water does not sterilize.', 'Glutaraldehyde is mainly an HLD.'],
  'Manufacturers often use ionizing radiation; hospitals do not.', `${F}, sterilization methods`);
q(T, 2, 'How long must items soak in 2% glutaraldehyde to be sterilized rather than high-level disinfected?',
  ['About 10 hours, as stated on the label', 'About 20 minutes, the same as for HLD', 'About 2 minutes, after a quick rinse', 'It can never sterilize at any soak time'],
  ['Glutaraldehyde can sterilize with prolonged immersion (about 10 hours, per label); shorter times give HLD.', 'Around 20–45 minutes gives HLD, not sterilization.', 'Two minutes is far too short.', 'With long enough contact it is a sterilant.'],
  'Glutaraldehyde: HLD in minutes, sterilization only with prolonged (~10 h) immersion.', `${F}, chemical sterilization`);
q(T, 3, 'A heat-sensitive camera head is labeled by its maker for low-temperature sterilization only. A staff member suggests steam to save time. What is correct?',
  ['Follow the maker’s instructions; steam could destroy it', 'Use steam, because it is the most reliable method for every device', 'Use IUSS, since immediate-use cycles are gentler on electronics', 'Use the steam cycle but shorten it so the camera does not overheat'],
  ['Devices are processed only by methods their manufacturer has validated; steam can destroy heat-sensitive electronics.', 'Steam is best only for items that can tolerate it.', 'IUSS is still steam and still damaging.', 'Shortened cycles do not sterilize reliably.'],
  'Always use a sterilization method validated in the device IFU.', `${AAMI}`);
q(T, 3, 'Why should a sterilization method be matched to both the device and its packaging?',
  ['The sterilant must be able to pass through the packaging', 'The packaging color shows the staff which method was used on the item', 'The packaging always melts unless it matches the device inside it', 'The method only works if the device and packaging are the same weight'],
  ['Packaging must let the specific sterilant penetrate (e.g., no cellulose in H₂O₂ systems; steam-permeable wraps for steam).', 'Color is not how methods are chosen.', 'Not all mismatches melt; the problem is sterilant penetration.', 'Weight is not the matching criterion.'],
  'Use packaging validated for the sterilization method so the sterilant reaches the device.', AAMI);
q(T, 1, 'What is the "shelf life" of a sterile item under event-related sterility?',
  ['It stays sterile until an event compromises its packaging', 'It always expires 30 days after it was sterilized', 'It expires on the date stamped by the sterilizer', 'It is sterile for exactly one year if kept in the dark'],
  ['Event-related sterility means time alone does not make an intact package unsterile; events do.', 'There is no universal 30-day limit.', 'Some items carry dates, but sterility is event-related.', 'Light is not the deciding factor.'],
  'Sterility is event-related: it lasts until an event compromises the package.', AAMI);
q(T, 2, 'Which low-temperature sterilization method has the longest total turnaround time?',
  ['Ethylene oxide, because of its long cycle and aeration', 'Hydrogen peroxide gas plasma, because of its vacuum stage', 'Peracetic acid, because items must dry for a day', 'Immediate-use steam, because items must cool slowly'],
  ['EtO cycles take hours, and aeration adds many more.', 'H₂O₂ plasma cycles are short (under about 75 minutes).', 'Peracetic acid items are used wet, immediately.', 'IUSS is quick and is not low temperature.'],
  'EtO has the longest turnaround (cycle plus aeration).', LT);

write('equipment-b6');
