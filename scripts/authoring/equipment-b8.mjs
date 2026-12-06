// Run from repo root: node scripts/authoring/equipment-b8.mjs content-batches
// Equipment batch 8 (bank doubling): II.B.2 decontaminate and clean (34), II.B.6 inspect/test/assemble (25), II.B.8 restock (9).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json', initialKeys: [59, 59, 58, 59] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const ST79 = (topic) => `AAMI ST79, ${topic}`;
const CDC = (topic) => `CDC Guideline for Disinfection and Sterilization, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── II.B.2 Decontaminate and clean (34)
let N = 'II.B.2';
q(N, 1, 'In the Spaulding classification, which items are “critical” and must be sterilized?',
  ['Items that enter sterile tissue or the bloodstream', 'Items that touch only intact skin, such as BP cuffs', 'Items that touch mucous membranes, such as vaginal specula', 'Items that never touch the patient, such as IV poles'],
  ['Critical items (e.g. surgical instruments, implants) enter sterile tissue and need sterilization.', 'Intact-skin items are noncritical.', 'Mucous membrane items are semicritical.', 'Environmental items aren’t patient-care critical items.'],
  'Spaulding: critical → sterilize; semicritical → HLD minimum; noncritical → low-level disinfection.', CDC('Spaulding classification'));
q(N, 1, 'What level of processing does a noncritical item such as a blood pressure cuff need?',
  ['Low-level disinfection', 'Sterilization', 'High-level disinfection', 'No cleaning at all'],
  ['Noncritical items touch only intact skin and need cleaning and low-level disinfection.', 'Sterilization isn’t required.', 'HLD is for semicritical items.', 'They still need cleaning and disinfection.'],
  'Noncritical items: low-level (or intermediate) disinfection.', CDC('Spaulding classification'));
q(N, 1, 'What is the difference between sterilization and disinfection?',
  ['Sterilization kills all microbes, including spores', 'Disinfection kills all microbes, including spores', 'They are the same process, just with two different names', 'Sterilization only removes dirt from surfaces'],
  ['Sterilization destroys all forms of microbial life, including spores; disinfection doesn’t reliably kill spores.', 'Disinfection doesn’t reliably kill spores.', 'They are different processes with different results.', 'Removing dirt is cleaning, not sterilization.'],
  'Cleaning → disinfection (levels) → sterilization (all life, including spores).', CDC('definitions'));
q(N, 2, 'A liquid chemical sterilant system using peracetic acid is used for an immersible scope. How is the scope handled afterward?',
  ['It is used right away, since it can’t be stored sterile', 'It is wrapped and stored on the shelf for up to a month', 'It is placed in a peel pouch and steam sterilized again', 'It is left in the solution until the next morning'],
  ['Items processed in liquid chemical sterilant systems are wet and unwrapped, so they are used immediately.', 'They can’t be stored as sterile.', 'Re-sterilizing in steam would damage heat-sensitive scopes.', 'Prolonged soaking isn’t the process.'],
  'Liquid chemical sterilization: point of use, immediate use, no storage.', ST79('liquid chemical sterilization'));
q(N, 2, 'An automated endoscope reprocessor (AER) is used for flexible scopes. What must still be done first?',
  ['Manual cleaning of the scope and its channels', 'Steam sterilization of the scope’s light cable', 'Drying of the scope with a cloth towel only', 'Nothing, the AER does every step by itself'],
  ['AERs disinfect but don’t replace manual brushing and cleaning, unless validated to do so.', 'Light cables aren’t the step.', 'Drying comes after disinfection.', 'Manual cleaning is still required.'],
  'Endoscope processing: pre-clean, leak test, manual clean, HLD (AER), rinse, dry, store.', ST79('flexible endoscope processing'));
q(N, 2, 'After high-level disinfection, how are flexible endoscopes dried and stored?',
  ['Channels dried with air, then hung in a ventilated cabinet', 'Coiled tightly in their carrying case while still damp inside', 'Laid flat on a towel on the counter overnight to dry by itself', 'Wrapped wet in a sterile drape and placed in the warming cabinet'],
  ['Moisture lets bacteria grow; scopes are dried with forced air and stored hanging, per the IFU.', 'Damp, coiled storage breeds organisms.', 'Open counters aren’t a proper storage area.', 'Wet wrapping traps moisture.'],
  'Drying and proper storage are critical to prevent scope-related infections.', ST79('flexible endoscope processing'));
q(N, 1, 'Why is cleaning the most important step before sterilization?',
  ['Leftover soil can shield microbes from the sterilant', 'Cleaning makes the instruments look shiny for the surgeon', 'Cleaning shortens the time needed for sterilization', 'Cleaning lets the instruments be used without sterilizing'],
  ['Organic soil and bioburden can protect organisms, so an item that isn’t clean can’t be sterilized.', 'Appearance isn’t the reason.', 'Cycle times aren’t shortened.', 'Sterilization is still required.'],
  '“If it isn’t clean, it can’t be sterile.”', ST79('cleaning'));
q(N, 3, 'How can a sterile processing department check that its cleaning is working?',
  ['With cleaning verification tests, such as ATP tests', 'With a biological indicator placed in the washer basket', 'By smelling the instruments for detergent after washing', 'By weighing each tray carefully before and after it is washed'],
  ['ATP and protein tests detect organic residue left after cleaning.', 'BIs test sterilization, not cleaning.', 'Smell isn’t a valid test.', 'Weight doesn’t show cleanliness.'],
  'Verify cleaning (visual inspection with magnification, ATP, protein tests); verify sterilization with indicators.', ST79('quality control'));
q(N, 2, 'How are case carts usually cleaned after use?',
  ['In a cart washer or by manual disinfection', 'With a dry cloth, since they only held trays', 'Not at all, as long as they look clean', 'By steam sterilizing the whole cart'],
  ['Carts that carried soiled items are washed and disinfected before they hold clean supplies again.', 'A dry cloth doesn’t disinfect.', 'Looking clean isn’t enough.', 'Carts aren’t steam sterilized.'],
  'Clean and disinfect case carts between soiled and clean use.', ST79('transport'));
q(N, 2, 'In a three-compartment decontamination sink, what is each compartment used for?',
  ['Washing, rinsing and a final rinse', 'Soaking, sterilizing and drying', 'Sorting, wrapping and labeling', 'Pre-cleaning, packaging and storage'],
  ['The sinks separate washing, rinsing and final rinsing so clean water isn’t contaminated.', 'Sinks don’t sterilize or dry.', 'Wrapping happens in the clean area.', 'Packaging and storage are elsewhere.'],
  'Manual cleaning: wash under water, rinse, final rinse with treated water.', ST79('manual cleaning'));
q(N, 2, 'How is a lumened instrument cleaned manually after a case?',
  ['Brushed through its full length with a fitted brush and flushed', 'Rinsed on the outside only, since the inside can’t be reached by hand', 'Blown out with air and wrapped without any brushing at all', 'Soaked in saline overnight to soften the soil inside it'],
  ['Brushing the full lumen and flushing removes soil inside.', 'The inside must be cleaned.', 'Air alone doesn’t remove soil.', 'Saline corrodes; soaking alone doesn’t clean.'],
  'Lumens: correct-size brush, full length, flush with water, per IFU.', ST79('manual cleaning'));
q(N, 2, 'Why must instruments be completely dry before they are packaged?',
  ['Moisture can cause wet packs and corrosion', 'Dry instruments weigh less in the tray', 'Wet instruments sterilize faster than dry ones', 'Moisture makes the indicators change too early'],
  ['Residual water can lead to wet packs, staining and corrosion.', 'Weight isn’t the reason.', 'Wetness doesn’t speed sterilization.', 'Indicators aren’t the main concern.'],
  'Dry instruments thoroughly before inspection and packaging.', ST79('preparation and packaging'));
q(N, 2, 'How should OR floors be wet-mopped between rooms?',
  ['With a clean mop head and fresh solution for each room', 'With the same mop head and solution for the whole day', 'With a dry dust mop only, so no liquid is left', 'With plain water, since floors aren’t touched by patients'],
  ['Fresh mop heads and solution prevent spreading contamination from room to room.', 'Reusing them spreads organisms.', 'Dry dust mopping stirs up dust.', 'Floors are disinfected with an EPA-registered product.'],
  'Use fresh mop heads and disinfectant per room; wet vacuum when possible.', AORN('environmental cleaning'));
q(N, 2, 'Which type of disinfectant is commonly used for OR surfaces and furniture?',
  ['An EPA-registered hospital disinfectant, such as a quat', 'A high-level disinfectant such as glutaraldehyde in open trays', 'A liquid chemical sterilant such as peracetic acid in open buckets', 'Plain soap and water, since surfaces don’t need disinfecting'],
  ['Surfaces need an EPA-registered hospital disinfectant (low or intermediate level).', 'HLDs are for semicritical devices and are toxic in open use.', 'Sterilants aren’t used for surfaces.', 'Surfaces need disinfection.'],
  'Environmental surfaces: EPA-registered hospital disinfectants used per the label.', AORN('environmental cleaning'));
q(N, 3, 'Why are phenolic disinfectants not used to clean infant bassinets and incubators?',
  ['Residue has been linked to high bilirubin in infants', 'They don’t kill any of the bacteria found on plastic surfaces', 'They turn the plastic bright yellow within days', 'They are too expensive for the nursery to use'],
  ['Phenolic residue has been associated with hyperbilirubinemia in newborns.', 'They are effective disinfectants.', 'Color change isn’t the reason.', 'Cost isn’t the reason.'],
  'Avoid phenolics on infant surfaces; follow product labels.', CDC('phenolics'));
q(N, 2, 'For cleaning a large blood spill, what bleach dilution does the CDC commonly recommend?',
  ['About 1:10, after the blood is soaked up', 'About 1:1000, since bleach is very strong', 'Undiluted bleach poured straight onto the pooled blood', 'About 1:2, mixed in a closed spray bottle'],
  ['A 1:10 dilution of household bleach is commonly used for large blood spills (after absorbing the bulk).', '1:1000 is too weak for large spills.', 'Undiluted bleach is hazardous and unnecessary.', '1:2 is stronger than needed and hazardous.'],
  'Blood spills: absorb, clean, disinfect (e.g. 1:10 bleach or an EPA-registered product).', CDC('disinfection of spills'));
q(N, 2, 'Why isn’t bleach used to soak surgical instruments?',
  ['It corrodes and pits stainless steel', 'It doesn’t kill any blood-borne virus', 'It makes the instruments too sharp', 'It leaves no smell on the instruments'],
  ['Chlorine is corrosive to metals.', 'Bleach does kill bloodborne viruses.', 'It doesn’t sharpen instruments.', 'Smell isn’t the issue.'],
  'Chlorine and saline both damage stainless steel; use instrument-compatible products.', CDC('chlorine'));
q(N, 2, 'What is true of 70% alcohol as a disinfectant?',
  ['It works fast, dries quickly and is flammable', 'It is a sterilant that kills all spores in about one minute', 'It is the best cleaner for removing dried blood', 'It is safe to pool near an ignition source'],
  ['Alcohol is intermediate-level, evaporates fast (short contact) and is a fire risk.', 'It doesn’t kill spores reliably.', 'It fixes protein and isn’t a cleaner for dried blood.', 'Pooled alcohol near ignition is a fire hazard.'],
  'Alcohol: intermediate-level, quick, flammable; not a sterilant.', CDC('alcohol'));
q(N, 1, 'Between cases, which anesthesia equipment surfaces are cleaned?',
  ['High-touch surfaces such as the machine and carts', 'Only the floor directly under the anesthesia machine', 'Nothing, since anesthesia equipment isn’t sterile', 'Only the parts that look visibly dirty at the end of the case'],
  ['Anesthesia work surfaces are high-touch and cleaned between patients.', 'The floor alone isn’t enough.', 'Unsterile doesn’t mean uncleaned.', 'Clean all high-touch surfaces, soiled or not.'],
  'Clean and disinfect all high-touch surfaces, including anesthesia equipment, between cases.', AORN('environmental cleaning'));
q(N, 2, 'While cleaning, a crack is found in the OR table mattress cover. Why does this matter?',
  ['Fluid can get inside, where it can’t be disinfected', 'The mattress becomes much too firm for the patient’s comfort', 'The crack makes the table move more slowly on its base', 'The crack lets the mattress become electrically live'],
  ['A damaged cover lets fluid and organisms into the foam, which can’t be cleaned; it is replaced.', 'Comfort isn’t the main issue.', 'Table movement isn’t affected.', 'It doesn’t become live.'],
  'Inspect and replace damaged mattress and positioning-device covers.', AORN('environmental cleaning'));
q(N, 2, 'How are suction canister contents usually handled at the end of a case?',
  ['Sealed, often solidified, and disposed of as regulated waste', 'Poured down the scrub sink drain with running water', 'Emptied into the regular trash can along with the paper waste', 'Rinsed out and reused for the next case in the room'],
  ['Canisters of blood and fluid are closed (often solidified) and disposed of per regulated waste policy.', 'Pouring at the scrub sink spreads contamination.', 'Fluid waste isn’t general trash.', 'Disposable canisters aren’t reused.'],
  'Handle suction contents as regulated medical waste per policy.', 'OSHA Bloodborne Pathogens Standard');
q(N, 3, 'A UV disinfection robot is used in the OR. How does it fit into cleaning?',
  ['It is an extra step after manual cleaning', 'It replaces all manual cleaning of surfaces in the room', 'It is used while the patient is still in the room', 'It sterilizes the instruments left on the back table'],
  ['UV devices add disinfection after surfaces are physically cleaned; they can’t remove soil.', 'Soil must still be removed manually.', 'UV is used in an empty room.', 'It doesn’t sterilize instruments.'],
  'No-touch technologies supplement, not replace, manual cleaning.', AORN('environmental cleaning'));
q(N, 2, 'Instruments were used on a patient with active tuberculosis. How are they processed?',
  ['With the standard cleaning and sterilization', 'With double sterilization in two separate cycles', 'By discarding them, since TB can’t be removed', 'By soaking them in strong bleach for 24 hours first'],
  ['Standard Precautions and normal processing are effective; TB doesn’t need special instrument handling (unlike prions).', 'Two cycles aren’t needed.', 'They aren’t discarded.', 'Bleach soaking damages instruments.'],
  'Process all instruments the same way; prions are the exception.', CDC('reprocessing'));
q(N, 2, 'How are reusable cleaning brushes managed in decontamination?',
  ['Single-use, or cleaned and disinfected at least daily', 'Used for months without cleaning, as long as they work', 'Shared between decon and the clean assembly area', 'Rinsed in the scrub sink between different trays'],
  ['Brushes collect soil and microbes, so they are disposable or disinfected per policy.', 'Dirty brushes spread contamination.', 'Decon tools stay in decon.', 'Scrub sinks aren’t for cleaning tools.'],
  'Cleaning tools must be clean themselves.', ST79('manual cleaning'));
q(N, 2, 'What are the main phases of a washer-disinfector cycle?',
  ['Prewash, wash, rinse, thermal disinfection, dry', 'Prevacuum, sterilization, exhaust and drying', 'Soaking, scrubbing by hand, wrapping and then storage', 'Sorting, counting, labeling and sterilizing'],
  ['The washer runs prewash, detergent wash, rinses, a thermal disinfection rinse and drying.', 'Those are steam sterilizer phases.', 'Hand scrubbing and wrapping aren’t washer phases.', 'Those are assembly and sterilization tasks.'],
  'Washer-disinfectors clean and thermally disinfect; they don’t sterilize.', ST79('mechanical cleaning'));
q(N, 2, 'What is recorded when a semicritical item is high-level disinfected?',
  ['The solution test result, date, item and operator', 'Only the brand of disinfectant used for the item', 'The patient’s blood type and the surgeon’s name', 'Nothing, since HLD isn’t as strict as a full sterilization'],
  ['HLD logs track concentration test results, the item, time and operator for traceability.', 'Brand alone isn’t enough.', 'Blood type isn’t relevant.', 'HLD requires documentation.'],
  'Document HLD processes, including MEC test results.', CDC('high-level disinfection'));
q(N, 2, 'When must a reusable high-level disinfectant be discarded?',
  ['When it fails its concentration test or reaches its reuse limit', 'Only when its color changes to a darker shade', 'After one full year, whatever the daily test results show', 'Never, as long as it is kept in a covered tray between uses'],
  ['HLD solutions are discarded when below the minimum effective concentration or past the labeled reuse period.', 'Color isn’t a reliable measure.', 'Reuse limits are usually days or weeks.', 'Solutions don’t last forever.'],
  'HLD solutions: test before each use, discard at MEC failure or reuse expiry.', CDC('high-level disinfection'));
q(N, 2, 'Which is an example of a semicritical item?',
  ['A laryngoscope blade', 'A surgical scalpel', 'A blood pressure cuff', 'A bed rail'],
  ['Laryngoscope blades contact mucous membranes: semicritical.', 'A scalpel enters tissue: critical.', 'A BP cuff touches intact skin: noncritical.', 'A bed rail is noncritical.'],
  'Semicritical: endoscopes, laryngoscope blades, vaginal specula, some probes.', CDC('Spaulding classification'));
q(N, 1, 'Whose instructions decide how a reusable device is cleaned?',
  ['The maker’s instructions for use', 'The surgeon’s personal preference', 'Whatever the busiest staff member happens to prefer', 'The patient’s insurance company'],
  ['Manufacturers validate cleaning methods, so the IFU must be followed.', 'Surgeon preference doesn’t validate cleaning.', 'Convenience doesn’t decide.', 'Insurers don’t decide processing.'],
  'Follow the device IFU for cleaning, disinfection and sterilization.', ST79('manufacturer instructions'));
q(N, 2, 'How are pneumatic drill hoses cleaned?',
  ['Wiped, with connectors kept dry, never immersed', 'Soaked in the instrument basin with the drill', 'Run through the washer-disinfector with the trays', 'Cut off and replaced after every single case'],
  ['Hoses are wiped per IFU; water inside the connectors damages them.', 'Immersion damages hoses.', 'Washers can damage them unless the IFU allows.', 'They are reusable.'],
  'Power equipment and hoses: follow IFU, usually wipe-only.', ST79('power equipment'));
q(N, 2, 'How is a laparoscopic camera head and cable usually cleaned after a case?',
  ['Following the IFU, often a careful wipe with an approved product', 'Soaked overnight in saline in the instrument basin', 'Scrubbed with a wire brush to remove any residue', 'Put in the ultrasonic cleaner along with all the steel instruments'],
  ['Cameras and cables have specific IFUs; many can’t be immersed or ultrasonically cleaned.', 'Saline damages them.', 'Wire brushes scratch.', 'Ultrasonic cleaning can damage electronics and optics.'],
  'Delicate electronic and optical equipment: always follow the IFU.', ST79('manufacturer instructions'));
q(N, 3, 'An intracavitary (e.g. transvaginal) ultrasound probe is used under a cover. What processing does it still need?',
  ['High-level disinfection after cleaning, as covers can fail', 'Only a dry wipe, because the cover kept it clean', 'Nothing, because the probe never touched the patient', 'Steam sterilization at 270 °F after every single patient'],
  ['Probe covers can tear, so intracavitary probes are semicritical and need HLD.', 'A wipe isn’t enough.', 'Covers aren’t a guaranteed barrier.', 'Most probes can’t be steam sterilized.'],
  'Semicritical probes: clean then HLD (or sterilize per IFU), even with covers.', CDC('high-level disinfection'));
q(N, 3, 'Why are eye surgery instruments rinsed especially thoroughly after cleaning?',
  ['Residue can cause toxic anterior segment syndrome (TASS)', 'Eye instruments must be stored wet until the next case', 'Eye instruments are sterilized in water, not steam', 'Eye instruments can’t be inspected at all, so rinsing replaces inspection'],
  ['Residues on intraocular instruments can cause TASS, a sterile inflammation of the eye.', 'They aren’t stored wet.', 'They are sterilized normally per IFU.', 'They are inspected too.'],
  'Ophthalmic instruments: thorough rinsing with appropriate water to prevent TASS.', ST79('ophthalmic instruments'));
q(N, 2, 'How are rigid sterilization containers handled after use?',
  ['Washed, inspected and given new filters as directed', 'Wiped on the outside only and reused at once', 'Thrown away after each use, since they are disposable', 'Left soiled until the end of the week to save time'],
  ['Reusable containers are cleaned, inspected (gaskets, latches) and fitted with new filters per IFU.', 'The inside is contaminated too.', 'Rigid containers are reusable.', 'Soil must not dry.'],
  'Rigid containers: clean, inspect, replace filters, check gaskets and latches.', ST79('rigid containers'));

// ───────── II.B.6 Inspect, test and assemble (25)
N = 'II.B.6';
q(N, 2, 'Color identification tape on an instrument is peeling. What should be done?',
  ['Remove and replace it, since peeling tape traps soil', 'Leave it, since the color still shows the tray it belongs to', 'Press it back down firmly with the thumb and wrap it', 'Paint over it with nail polish to seal the edges'],
  ['Damaged tape harbors debris and moisture and can’t be cleaned properly.', 'The trapped soil is the problem.', 'Pressing it back doesn’t fix it.', 'Nail polish isn’t an approved material.'],
  'Inspect ID tape; replace damaged tape or use laser etching.', ST79('instrument inspection'));
q(N, 1, 'When inspecting a self-retaining retractor, what is checked?',
  ['That it opens, locks and releases', 'That it is the shiniest one in the tray', 'That it is heavy enough to stay in place in the wound', 'That its color matches the tray label'],
  ['Self-retainers must lock and release smoothly to work safely.', 'Shine isn’t a function check.', 'Weight isn’t the check.', 'Color isn’t the check.'],
  'Function-test instruments with moving parts during assembly.', ST79('instrument inspection'));
q(N, 2, 'Which fold is often used to wrap a small package?',
  ['The envelope fold', 'The stringer fold', 'The fan fold', 'The roll fold'],
  ['The envelope (diagonal) fold is common for small items; larger items may use a square fold.', 'Stringers hold instruments.', 'Fan folding is used for drapes, not wrapping.', 'Roll folding isn’t a standard wrap.'],
  'Wrapping: envelope or square fold, snug but not tight, with the correct wrap size.', ST79('packaging'));
q(N, 2, 'Where should information be written on a peel pouch?',
  ['On the plastic side or outside the seal area', 'On the paper side, directly over where the item sits inside', 'Inside the pouch, on a slip placed with the item', 'Nowhere, since peel pouches don’t need labels'],
  ['Ink on the paper can bleed through or damage it; label the plastic side or outside the seal area.', 'Writing on the paper over the item can damage the barrier.', 'Slips inside can contaminate or block sterilant.', 'Pouches need labels.'],
  'Label pouches with a non-bleeding marker on the plastic side or label area.', ST79('packaging'));
q(N, 2, 'Why should instruments not be wrapped too tightly?',
  ['The sterilant may not penetrate the pack', 'The wrap will look untidy on the shelf', 'The pack will weigh much more after sterilizing', 'The indicator tape will not stick to it'],
  ['Very tight wrapping can stop steam or gas reaching every surface and can tear the wrap.', 'Looks aren’t the concern.', 'Weight isn’t the concern.', 'Tape adhesion isn’t the main concern.'],
  'Wrap snugly but not tightly, using the correct size of wrap.', ST79('packaging'));
q(N, 1, 'What is the purpose of a silicone mat in an instrument tray?',
  ['To hold instruments in place and protect them', 'To absorb the steam during the sterilization', 'To sterilize instruments by itself in the tray', 'To mark which tray belongs to which surgeon'],
  ['Mats stop instruments sliding and protect delicate tips.', 'Mats don’t absorb steam.', 'Mats don’t sterilize.', 'They aren’t ID markers.'],
  'Use tray accessories that are compatible with the sterilization method.', ST79('packaging'));
q(N, 1, 'How are ringed instruments placed on a stringer?',
  ['Opened, with curves facing the same way', 'Locked closed, with tips facing all ways', 'Stacked loose under the heavy retractors', 'Wrapped one by one in separate towels'],
  ['Open instruments on a stringer, oriented alike, let steam reach the box locks and keep the tray organized.', 'Locked closed blocks steam from the box lock.', 'Loose under heavy items risks damage.', 'Separate towels aren’t needed.'],
  'Stringer: open ratchets, consistent orientation.', ST79('packaging'));
q(N, 2, 'Why must woven (textile) wraps be laundered between uses?',
  ['Laundering rehydrates the fibers and removes soil', 'Laundering makes them sterile without the sterilizer', 'Laundering makes them lighter for the instrument trays', 'Laundering changes them into a single-use wrap'],
  ['Reusable textiles need laundering (and inspection for holes) before each reuse; dry fibers can cause superheating.', 'Laundering doesn’t sterilize.', 'Weight isn’t the reason.', 'They remain reusable.'],
  'Reusable wraps: launder, inspect over a light table, track uses.', ST79('packaging'));
q(N, 2, 'Before a peel pouch is sealed, what is done?',
  ['Remove excess air without crushing it', 'Blow into the pouch so that it inflates fully', 'Add a few drops of water for the steam', 'Leave it open so steam can get in easily'],
  ['Excess air can make the pouch burst in the sterilizer.', 'Breath contaminates it and adds air.', 'Water causes wet packs.', 'An open pouch can’t keep items sterile.'],
  'Pouches: right size, excess air removed, sealed fully.', ST79('packaging'));
q(N, 3, 'How can the insulation of laparoscopic monopolar instruments be checked during assembly?',
  ['With an insulation tester that detects breaks along the shaft', 'With a biological indicator placed inside the instrument shaft', 'With a magnet held near the instrument to feel for metal', 'By running the instrument under hot water to see bubbles'],
  ['Active electrode insulation testers find breaks not visible to the eye.', 'BIs test sterilization.', 'Magnets don’t test insulation.', 'Water bubbles don’t test insulation reliably.'],
  'Test insulation of laparoscopic electrosurgical instruments before use.', ST79('instrument inspection'));
q(N, 2, 'How is a loaner instrument set checked in by sterile processing?',
  ['Against the vendor’s list, then processed per the IFU', 'Only by counting the trays, and not the instruments inside them', 'By the surgeon, who checks it in the OR before the case', 'Not at all, since the vendor has already sterilized it'],
  ['Loaners are inventoried against the vendor list and fully processed, with IFUs available.', 'Instrument-level checks are needed.', 'Checking happens in SPD before the case.', 'Vendors’ sterilization isn’t accepted; the facility processes them.'],
  'Loaner sets: inventory, IFUs, full processing on arrival.', AORN('instrument processing'));
q(N, 1, 'After assembling an instrument set, what does the assembler do on the count sheet?',
  ['Sign or initial it', 'Throw it away', 'Write the patient’s name', 'Leave it blank'],
  ['The assembler’s initials show who prepared the set for tracking.', 'The count sheet goes in the set.', 'Patient names aren’t added at assembly.', 'It must be completed.'],
  'Count sheets record contents and who assembled the set.', ST79('packaging'));
q(N, 2, 'How is a Kerrison rongeur tested during inspection?',
  ['By biting test material to check it cuts cleanly', 'By opening it as wide as it will go and closing it fast', 'By weighing it against a new one of the same size', 'By checking its color under the inspection light'],
  ['A clean, complete bite through test material shows the cutting edges are sharp.', 'Opening and closing doesn’t test the cut.', 'Weight isn’t a test.', 'Color isn’t a test.'],
  'Test cutting instruments (scissors, rongeurs) with the maker’s test material.', ST79('instrument inspection'));
q(N, 1, 'What is checked on an osteotome during inspection?',
  ['The cutting edge for nicks or dullness', 'The handle color for any fading', 'The weight of it on a scale', 'The overall length with a ruler'],
  ['Nicked or dull edges don’t cut cleanly and are sent for repair.', 'Color isn’t a function check.', 'Weight isn’t checked.', 'Length isn’t the function check.'],
  'Inspect cutting edges for nicks, burrs and dullness.', ST79('instrument inspection'));
q(N, 2, 'What is checked on bipolar forceps during inspection?',
  ['That the tips align and insulation is intact', 'That the tips are bent apart for wider grasp', 'That the cord is soaked so it conducts better', 'That the forceps are magnetic enough to hold needles'],
  ['Aligned tips and intact insulation are needed for safe, effective coagulation.', 'Bent tips don’t work properly.', 'Cords aren’t soaked.', 'Magnetism isn’t a feature.'],
  'Bipolar forceps: tip alignment, insulation, connector.', ST79('instrument inspection'));
q(N, 1, 'How are delicate microsurgical instruments kept in the tray?',
  ['In a dedicated holder that protects the tips', 'Loose at the bottom, under the heavier instruments', 'Bundled tightly together with rubber bands to save space', 'Mixed in with the large retractors for balance'],
  ['Protective cases or racks prevent tip damage.', 'Heavy items crush them.', 'Rubber bands can trap soil and block sterilant.', 'Large retractors damage them.'],
  'Protect delicate instruments with holders and tip guards.', ST79('packaging'));
q(N, 3, 'How can the inside of a narrow lumen be checked for cleanliness during inspection?',
  ['With a lighted borescope', 'With a biological indicator placed in it', 'By looking through it at the room lights', 'By shaking it to listen for loose debris'],
  ['Borescopes let staff see residue inside lumens that can’t otherwise be inspected.', 'BIs don’t inspect cleanliness.', 'Room light shows little inside.', 'Shaking doesn’t reliably detect soil.'],
  'Use magnification and borescopes to inspect hard-to-see areas.', ST79('instrument inspection'));
q(N, 1, 'Why are instruments not stacked tightly together in a tray?',
  ['So the sterilant can reach every surface', 'So the tray looks emptier to the surgeon', 'So the instruments stay cold in the tray', 'So more trays fit on each storage shelf'],
  ['Spacing allows steam or gas contact with all surfaces.', 'Looks aren’t the point.', 'Temperature isn’t the reason.', 'Shelf space isn’t the reason.'],
  'Arrange trays for sterilant contact, protection and drainage.', ST79('packaging'));
q(N, 1, 'What is a nonwoven sterilization wrap?',
  ['A single-use wrap made from bonded fibers', 'A reusable cotton wrap that is laundered', 'A metal container with a gasketed lid', 'A paper-plastic pouch closed with a heat seal'],
  ['Nonwoven wraps (e.g. SMS polypropylene) are disposable.', 'That is a woven textile wrap.', 'That is a rigid container.', 'That is a peel pouch.'],
  'Packaging types: woven, nonwoven, pouches, rigid containers.', ST79('packaging'));
q(N, 2, 'How is an instrument placed in a peel pouch so it is easy to take out aseptically?',
  ['With the handle toward the end that is peeled open', 'With the tip toward the end that is peeled open', 'Folded in half so that it fits in a smaller pouch', 'Sideways so that it fills the full width of the pouch'],
  ['Handle-first presentation lets the scrub grasp the handle when the pouch is opened.', 'Tip-first presents the sharp or working end.', 'Folding damages the item or pouch.', 'Orientation should allow aseptic removal.'],
  'Place items so they are presented handle-first when opened.', ST79('packaging'));
q(N, 1, 'How are instruments usually arranged within a set?',
  ['In the order listed on the count sheet', 'Randomly, so the count is more careful', 'By color of the instrument handles', 'By how recently each was purchased'],
  ['Matching the count sheet order speeds counting and assembly.', 'Random placement slows counting.', 'Handle color isn’t the system.', 'Purchase date isn’t relevant.'],
  'Standardize set layout to match the count sheet.', ST79('packaging'));
q(N, 2, 'Why are tamper-evident locks placed on rigid containers?',
  ['To show whether the container has been opened', 'To keep the filters from falling out in transit', 'To lower the weight of the container', 'To mark the date the set was assembled'],
  ['Intact locks show the container hasn’t been opened since processing.', 'Filters are held by retention plates.', 'Locks don’t lower weight.', 'Dates go on the label.'],
  'Check tamper-evident locks and external indicators before opening containers.', ST79('rigid containers'));
q(N, 3, 'With event-related sterility, what is put on a sterile package label instead of an expiration date?',
  ['The processing date and a note that it is sterile unless damaged', 'An expiration date exactly 30 days after it was processed', 'Nothing at all, since dates are no longer used on sterile packages', 'The surgeon’s name and the date the case is scheduled'],
  ['Event-related labels show the date and load info; sterility lasts until an event compromises it.', 'Time-based 30-day dating isn’t used with event-related sterility.', 'Labels still carry load and date information.', 'Surgeon names aren’t routine on labels.'],
  'Labels: contents, date, load/sterilizer, assembler; event-related statement per policy.', ST79('packaging'));
q(N, 2, 'Before woven wraps are used, how are they inspected?',
  ['Over a light table for holes and wear', 'By smelling them for detergent residue', 'By weighing them to check thickness', 'By soaking them to test for leaks'],
  ['A light table shows pinholes and thin spots.', 'Smell isn’t an inspection method.', 'Weight isn’t the check.', 'Soaking isn’t the method.'],
  'Inspect reusable wraps over a light table and patch or discard per policy.', ST79('packaging'));
q(N, 1, 'Detachable retractor blades belong with a retractor frame. How are they kept?',
  ['In the same set, listed on the count sheet', 'In a separate drawer in the OR core', 'Wherever there is space on the shelf', 'In a different set from the frame'],
  ['Keeping all parts together and listed prevents missing parts in surgery.', 'Separating parts risks them being unavailable.', 'Random storage loses parts.', 'They belong with the frame.'],
  'Keep all parts of multi-part instruments together and counted.', ST79('packaging'));

// ───────── II.B.8 Restock (9)
N = 'II.B.8';
q(N, 2, 'Why are external shipping cartons kept out of the semi-restricted and restricted areas?',
  ['They carry dust, debris and possibly pests', 'They are too heavy for the OR shelves', 'They make the supply room look untidy', 'They can’t be opened with sterile scissors'],
  ['Outside shipping boxes collect contamination in transit, so items are removed in a breakdown area.', 'Weight isn’t the reason.', 'Appearance isn’t the reason.', 'Opening method isn’t the reason.'],
  'Remove items from shipping cartons before bringing them into clean areas.', AORN('sterile storage'));
q(N, 2, 'After a malignant hyperthermia drill or crisis, what must happen to the MH cart?',
  ['It is restocked and checked so it is ready', 'It is left as it is until the next annual check is due', 'It is moved into storage away from the OR suite', 'It is emptied and its contents are thrown away'],
  ['Emergency carts are restocked and checked right after use.', 'An incomplete cart risks the next patient.', 'It must stay accessible.', 'Unused, in-date items are restocked, not discarded.'],
  'Emergency carts (MH, crash, airway): restock and check after every use and per schedule.', AORN('malignant hyperthermia preparedness'));
q(N, 1, 'Before handling sterile supplies for restocking, what should staff do?',
  ['Perform hand hygiene', 'Put on a sterile gown', 'Open each package first', 'Wear surgical gloves'],
  ['Clean hands protect packages from soil.', 'A sterile gown isn’t needed.', 'Packages stay closed.', 'Sterile gloves aren’t needed.'],
  'Handle sterile items with clean hands, minimally.', AORN('sterile storage'));
q(N, 2, 'When is the OR usually restocked with supplies?',
  ['Between cases or at the end of the day', 'During the case, while the surgeon is working', 'Only once a month, when the stock runs out', 'Only when the surgeon asks for an item that has run out'],
  ['Restocking outside cases limits traffic and door openings during surgery.', 'Restocking during cases adds traffic.', 'Monthly is too rare.', 'Waiting for requests causes delays.'],
  'Restock outside of procedures to reduce traffic.', AORN('sterile storage'));
q(N, 1, 'How should suture be restocked in the OR?',
  ['Sorted by type and size in labeled bins', 'Mixed together in one large deep drawer', 'Stacked loose on top of the storage cabinets', 'Kept in the surgeon’s own locker room'],
  ['Organized, labeled storage makes the right suture easy to find.', 'Mixing slows finding the right one.', 'Loose stacks get damaged.', 'Suture stays in the OR storage areas.'],
  'Organize supplies so they are easy to find and rotate.', F('supplies'));
q(N, 1, 'Outdated supplies are found while restocking. What should be done?',
  ['Remove them per policy', 'Move them to the back', 'Use them up first', 'Relabel them with new dates'],
  ['Expired items are removed from stock.', 'Moving them doesn’t solve the problem.', 'Expired items aren’t used.', 'Labels must not be changed.'],
  'Check expiration dates and remove expired stock.', AORN('sterile storage'));
q(N, 2, 'A pack of counted sponges was opened onto the field but not used. What happens to it?',
  ['It stays in the room until the case ends, then is discarded', 'It is returned to the shelf for the next case', 'It is rewrapped and sent for sterilization', 'It is given to anesthesia to use on the patient after the case'],
  ['Opened sponges are part of the count, stay in the room until the case is over, then are discarded.', 'Opened items can’t be returned to stock.', 'Disposable sponges aren’t resterilized.', 'They aren’t passed to anesthesia.'],
  'Opened sterile items are never returned to stock.', AORN('prevention of retained surgical items'));
q(N, 2, 'Why are sterile supplies in the OR often stored in closed cabinets?',
  ['To protect them from dust and moisture', 'To keep them out of sight of the patient as they come in', 'To make them harder for staff to reach', 'To keep them warm for the next case'],
  ['Closed storage protects packages from environmental contamination.', 'Concealment isn’t the reason.', 'Access isn’t the aim.', 'Warmth isn’t the reason.'],
  'Store sterile supplies in clean, dry, protected areas.', AORN('sterile storage'));
q(N, 1, 'Where should heavier items be placed on storage shelves?',
  ['On the lower shelves', 'On the top shelves', 'On the floor under the shelves', 'Stacked on lighter items'],
  ['Heavy items low are safer and avoid crushing lighter packages.', 'Heavy items up high can fall.', 'Sterile items never go on the floor.', 'Stacking on lighter items crushes them.'],
  'Store heavy items low and never crush packages.', AORN('sterile storage'));

write('equipment-b8');
