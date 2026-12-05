// Run from repo root: node scripts/authoring/equipment-b3.mjs content-batches
// Equipment batch 3: II.B.3 enzymatic pre-clean (12), II.B.4 separate instruments into a basin with water (8),
// II.B.5 take dirty instruments and equipment to central supply (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const ENZ = `${F}, decontamination – enzymatic cleaners`;
const TR = `${AORN}, transport of contaminated items`;

// ───────── II.B.3 Pre-clean with enzymatic cleaner (12)
let T = 'II.B.3';
q(T, 1, 'What does an enzymatic cleaner do?',
  ['Breaks down organic soil such as blood, protein and fat', 'Sterilizes instruments without any heat or steam', 'Polishes instruments to stop them from rusting in storage', 'Disinfects instruments to a high level in minutes'],
  ['Enzymes (protease, lipase, amylase) digest organic material so it can be removed.', 'Enzymatic cleaners do not sterilize.', 'They are not polishes or rust inhibitors.', 'They do not disinfect; they clean.'],
  'Enzymatic cleaners break down bioburden; they do not disinfect or sterilize.', ENZ);
q(T, 2, 'Why is an enzymatic foam or spray applied to instruments at the end of a case?',
  ['To keep soil moist and start breaking it down until cleaning begins', 'To sterilize the instruments before they leave the operating room', 'To replace the need for any cleaning in the decontamination area', 'To make the instruments safe to handle with bare hands afterwards'],
  ['Pretreatment keeps soil from drying and begins breaking it down during transport.', 'Pretreatment does not sterilize.', 'Full cleaning is still required.', 'Instruments are still contaminated and handled with PPE.'],
  'Point-of-use enzymatic pretreatment keeps soil moist; full cleaning still follows.', ENZ);
q(T, 2, 'Which enzyme in an enzymatic cleaner breaks down blood and other proteins?',
  ['Protease', 'Lipase', 'Amylase', 'Lactase'],
  ['Proteases digest proteins such as blood and tissue.', 'Lipases break down fats.', 'Amylases break down starches.', 'Lactase breaks down milk sugar and is not used in instrument cleaners.'],
  'Protease → protein; lipase → fat; amylase → starch.', ENZ);
q(T, 3, 'Why should very hot water not be used for the first rinse of bloody instruments?',
  ['Heat coagulates the protein in blood, making it stick to the instruments', 'Hot water makes the enzymes in the cleaner work far too quickly to control', 'Hot water makes stainless steel soften and bend out of shape', 'Hot water turns the blood into steam that can burn the worker'],
  ['Hot water "cooks" protein onto surfaces; cool or lukewarm water is used first.', 'Heat above the label range destroys enzymes rather than speeding them safely.', 'Water temperatures used here do not soften steel.', 'This does not happen at sink temperatures.'],
  'Use cool to lukewarm water first; heat fixes protein soil to instruments.', ENZ);
q(T, 2, 'How should enzymatic solution be prepared for soaking instruments?',
  ['At the dilution and temperature in the maker’s instructions, made fresh', 'As strong as possible, by pouring the concentrate straight in', 'In boiling water, so that the enzymes work faster on the soil', 'In saline instead of water, so that it matches the body’s own fluids'],
  ['Enzymatic cleaners work only at the correct dilution and temperature, and the solution is replaced as directed.', 'Too strong wastes product and may leave residue.', 'Boiling water destroys enzymes.', 'Saline corrodes instruments.'],
  'Follow the IFU for dilution, temperature, soak time and changing the solution.', ENZ);
q(T, 2, 'How often should enzymatic soaking solution be changed?',
  ['As the maker directs, usually after each use because it becomes soiled', 'Once a week, as long as it still looks reasonably clear', 'Only when the container is empty from evaporation', 'Never, as long as more concentrate is added to the basin each day to keep it strong'],
  ['Used solution is full of soil and spent enzymes; it is usually single-use or changed as directed.', 'Clear-looking solution may still be spent and contaminated.', 'Waiting for evaporation means reusing soiled solution.', 'Adding concentrate does not remove soil.'],
  'Enzymatic soaking solution is replaced as directed, usually after each use.', ENZ);
q(T, 1, 'What must happen after instruments are soaked in an enzymatic cleaner?',
  ['They are rinsed and then fully cleaned', 'They are dried and sent straight to the OR', 'They are wrapped while still wet with enzyme', 'They are put away in the sterile storage room'],
  ['Enzymatic soaking is a pre-clean; instruments are rinsed and cleaned before inspection and sterilization.', 'They are not sterile or clean enough for the OR.', 'Residue must be removed, and wet packs are not sterilized.', 'Instruments are not stored until processed.'],
  'Enzymatic soaking is followed by rinsing and thorough cleaning.', ENZ);
q(T, 3, 'An instrument has been soaking in enzymatic solution for many hours longer than the label allows. What is the concern?',
  ['Soil may settle back and the solution may damage or corrode the instrument', 'The instrument will be over-sterilized and cannot be used in surgery', 'The enzymes will turn into a disinfectant and leave toxic residue on the steel', 'Nothing, because longer soaking always gives cleaner instruments'],
  ['Over-soaking can let soil redeposit and some products can damage instrument finishes; label times are followed.', 'Soaking does not sterilize.', 'Enzymes do not become disinfectants.', 'Longer is not always better; the label time is used.'],
  'Soak times follow the label; over-soaking can harm instruments.', ENZ);
q(T, 2, 'Which PPE is needed when preparing enzymatic solution?',
  ['Gloves and eye or face protection against splashes', 'No PPE, because enzymes are harmless to the skin', 'A sterile gown and gloves, as in the operating room', 'A lead apron, because enzymes give off radiation'],
  ['Enzymatic concentrates can irritate skin, eyes and airways, so gloves and eye protection are worn.', 'Enzymes can irritate and sensitize skin and airways.', 'Sterile attire is not needed for this task.', 'Enzymes do not give off radiation.'],
  'Wear gloves and eye protection when handling enzymatic concentrates.', ENZ);
q(T, 2, 'Why are lumened instruments flushed with enzymatic solution during pre-cleaning?',
  ['So the solution reaches soil inside the channels, not just the outside', 'So the instrument floats in the basin and is easy to find later', 'So the channel is sealed against steam during sterilization', 'So that the instrument stays warm until it reaches the sterilizer for its cycle'],
  ['Soil inside lumens can only be treated if the solution fills the channel.', 'Floating is not a goal.', 'Channels must be open to the sterilant, not sealed.', 'Warmth is not the purpose.'],
  'Fill and flush lumens so cleaning solutions contact all inner surfaces.', ENZ);
q(T, 1, 'Does an enzymatic cleaner disinfect instruments?',
  ['No, it only helps remove soil', 'Yes, to a high level', 'Yes, to a low level', 'Yes, it sterilizes them fully'],
  ['Enzymatic cleaners help remove soil; disinfection or sterilization is a separate step.', 'They are not high-level disinfectants.', 'They are not registered disinfectants.', 'They do not sterilize.'],
  'Cleaning (including enzymatic) removes soil but does not disinfect.', ENZ);
q(T, 2, 'What is the correct order of instrument processing?',
  ['Clean → inspect → package → sterilize → store', 'Sterilize → clean → inspect → package → store', 'Package → clean → sterilize → inspect → store', 'Inspect → sterilize → clean → package → store'],
  ['Instruments are cleaned first, then inspected, packaged, sterilized and stored.', 'Sterilizing dirty instruments does not work, because soil shields organisms.', 'Packaging dirty instruments prevents cleaning.', 'Inspection is done after cleaning, and cleaning comes before sterilization.'],
  'Cleaning always comes first: you cannot sterilize what is not clean.', `${F}, instrument processing`);

// ───────── II.B.4 Separate instruments into a basin with water (8)
T = 'II.B.4';
q(T, 2, 'At the end of the case, the scrub places used instruments in a basin. What liquid is used?',
  ['Sterile water (or an enzymatic solution)', 'Normal saline from the back table', 'Povidone-iodine prep solution', 'Hydrogen peroxide from the sterile field'],
  ['Water or enzymatic solution keeps instruments moist without corroding them.', 'Saline causes pitting and corrosion.', 'Prep solutions are not for instrument soaking.', 'Peroxide can damage instruments and is not the standard.'],
  'Instruments are kept moist with water or enzymatic product, never saline.', `${F}, instrument care`);
q(T, 2, 'How should instruments be arranged when placed in a basin at the end of a case?',
  ['Heavy instruments on the bottom and delicate ones separate or on top', 'Delicate instruments on the bottom so they are covered by the water', 'All instruments tangled together so they fit into one basin', 'Sharp instruments on top so that they are easy to grab by hand'],
  ['Heavy instruments on the bottom protect delicate ones from damage; delicate items may be kept separate.', 'Heavy instruments on top would crush delicate ones.', 'Tangling causes damage and injuries.', 'Disposable sharps are removed; reusable sharp items are handled carefully, not grabbed.'],
  'Heavy instruments go on the bottom; delicate instruments are protected.', `${F}, instrument care`);
q(T, 1, 'Why are microsurgical instruments kept separate from heavy instruments after a case?',
  ['Their fine tips are easily bent or broken by heavier instruments', 'They must be sterilized at a much lower temperature than others', 'They are disposable and go straight in the trash after use', 'They contaminate the heavier instruments if they touch them'],
  ['Delicate tips are protected by keeping them in their own tray or holder.', 'Most are steam-sterilized normally; this is not the reason.', 'Many are reusable and expensive.', 'Contamination is not the reason for separating them.'],
  'Protect delicate and microsurgical instruments from damage.', `${F}, instrument care`);
q(T, 2, 'Why should instruments not be left in a basin of saline at the end of a case?',
  ['Salt corrodes and pits stainless steel', 'Saline makes instruments too slippery', 'Saline dissolves the instrument coating', 'Saline stains the instruments bright red'],
  ['Chloride in saline attacks stainless steel, causing pitting and rust.', 'Slipperiness is not the issue.', 'Corrosion of the steel is the issue.', 'Saline does not stain instruments red.'],
  'Saline corrodes instruments; use water or enzymatic product.', `${F}, instrument care`);
q(T, 3, 'At the end of a laparoscopic case, how should the laparoscope be handled when instruments are separated?',
  ['Kept apart from other instruments and protected so the lens and shaft are not damaged', 'Placed under the heavy retractors in the basin so it does not roll onto the floor', 'Coiled tightly with the light cable wrapped around the shaft to save space', 'Thrown into the basin with the rest of the instruments to save time at turnover'],
  ['Scopes are fragile; they are kept separate and protected to prevent damage to optics.', 'Heavy instruments can crack the scope.', 'Tightly coiling cables damages fibers; cables are coiled loosely.', 'Throwing it in risks damage.'],
  'Laparoscopes and cables are handled separately and gently; cables are coiled loosely.', `${F}, minimally invasive equipment care`);
q(T, 2, 'How should a fiberoptic light cable be prepared for transport after the case?',
  ['Coiled loosely in large loops', 'Coiled tightly around a basin', 'Knotted so it does not unwind', 'Folded sharply in half twice'],
  ['Loose coils protect the glass fibers inside.', 'Tight coiling breaks fibers.', 'Knots break fibers.', 'Sharp folds break fibers.'],
  'Light cables are coiled loosely to protect the fibers.', `${F}, minimally invasive equipment care`);
q(T, 2, 'Why are instruments kept moist between the end of the case and cleaning?',
  ['Moist soil is much easier to remove than dried soil', 'Moisture sterilizes the instruments during transport', 'Wet instruments are lighter and easier to carry', 'Moisture prevents the instruments from being counted twice'],
  ['Keeping soil moist stops it hardening, so cleaning is effective.', 'Moisture does not sterilize.', 'Wet instruments are not lighter.', 'Counting is unrelated.'],
  'Keep instruments moist after use so soil does not dry on them.', `${AORN}, instrument cleaning`);
q(T, 1, 'What should be done with disposable sharps before instruments are placed in the basin?',
  ['Remove them into a sharps container', 'Leave them on the knife handles', 'Bend the needles so they cannot stick', 'Wrap them in a towel with the instruments'],
  ['Disposable blades and needles go into a sharps container at point of use.', 'Blades left on handles injure processing staff.', 'Bending needles is a sharps hazard.', 'Wrapping hides sharps and causes injuries.'],
  'Remove disposable sharps at point of use; never send them with instruments.', `${AORN}, sharps safety`);

// ───────── II.B.5 Take dirty instruments and equipment to central supply (10)
T = 'II.B.5';
q(T, 1, 'How should contaminated instruments be transported to decontamination?',
  ['In a closed, leak-proof container labeled as biohazard', 'In an open basin carried by hand through the halls', 'Wrapped in the patient’s used linen from the case', 'On the case cart, uncovered so that they can dry out on the way'],
  ['A closed, leak-proof, puncture-resistant and labeled container protects staff and the environment.', 'Open basins can spill and expose others.', 'Linen does not contain fluid or sharps.', 'Uncovered transport exposes others and lets soil dry.'],
  'Transport contaminated items in closed, leak-proof, labeled containers.', TR);
q(T, 2, 'Why should contaminated instruments be sent for cleaning promptly after the case?',
  ['So soil does not dry and harden on the instruments', 'So the OR team can go on their break sooner', 'So they are counted again in the decontamination area', 'So they are sterilized before the next day begins'],
  ['Prompt transport limits drying of soil, making cleaning effective.', 'Breaks are not the reason.', 'Counting is not the purpose.', 'The goal is effective cleaning, not a fixed deadline.'],
  'Send soiled instruments to decontamination promptly so soil does not dry.', TR);
q(T, 2, 'Which route should a soiled case cart take back to sterile processing?',
  ['A route or elevator kept for soiled items, away from clean supplies', 'Any route, as long as the cart is pushed quickly through it', 'The same elevator as the clean sterile supplies, to save time at turnover', 'Through the patient waiting area, where there is more room'],
  ['Separating soiled and clean traffic prevents cross-contamination.', 'Speed does not replace separation.', 'Mixing clean and soiled traffic risks contamination.', 'Soiled items are kept away from patients and the public.'],
  'Soiled items travel separately from clean and sterile supplies.', TR);
q(T, 3, 'A soiled instrument tray is sent to decontamination with a scalpel blade still on its handle. What is the main risk?',
  ['A sharps injury to processing staff, with exposure to bloodborne pathogens', 'The blade will become dull before it can be sterilized for reuse', 'The blade will set off the metal detector at the door of sterile processing', 'The blade will be counted twice during the next case setup'],
  ['Hidden sharps injure decontamination staff and expose them to blood; users must remove them.', 'Blades are disposable and not reused.', 'Metal detectors are not the issue.', 'Counting is not the concern.'],
  'The user removes all disposable sharps before sending instruments for processing.', `${AORN}, sharps safety`);
q(T, 2, 'How should reusable equipment such as a power drill be sent to sterile processing after a case?',
  ['Contained and labeled as contaminated, with its parts kept together', 'Wiped with saline and placed straight back on the shelf', 'Left in the OR for the next case if it looks clean', 'Mixed in loose with the used linen in the soiled linen hamper at the door'],
  ['All used reusable items are contained and sent for processing, with components kept together.', 'Saline wiping is not processing.', 'Looks are not a measure of cleanliness.', 'Linen hampers are for linen only.'],
  'All used reusable items, including power equipment, go to sterile processing contained and labeled.', TR);
q(T, 1, 'What label is used on a container of contaminated instruments?',
  ['A biohazard label', 'A sterile label', 'A fragile label', 'A flammable label'],
  ['OSHA requires a biohazard label (or red container) for contaminated items.', 'The contents are not sterile.', 'Fragile labels may be added but are not the required label.', 'Instruments are not flammable.'],
  'Contaminated items are labeled with the biohazard symbol.', TR);
q(T, 2, 'Why are contaminated instruments covered with a towel moistened with water (or an enzymatic product) for transport?',
  ['To keep soil moist until cleaning begins', 'To sterilize them while they are moved', 'To hide them from patients in the hall', 'To stop them being counted by mistake'],
  ['A moist towel or pretreatment product keeps soil from drying.', 'It does not sterilize.', 'Closed containers already shield them.', 'Counting is unrelated.'],
  'Keep instruments moist during transport.', TR);
q(T, 3, 'A circulator wants to carry a basin of bloody instruments through the corridor because the transport container is missing. What is best?',
  ['Get a proper closed container before moving them', 'Carry the basin quickly, holding it with both hands', 'Cover the basin with a sterile towel and carry it', 'Leave the basin in the corridor for collection later'],
  ['Contaminated items must be contained to prevent spills and exposure; a proper container is obtained.', 'Speed does not stop spills.', 'A towel is not leak-proof containment.', 'Leaving contaminated items in the corridor exposes others.'],
  'Never transport contaminated items in open basins; use a closed container.', TR);
q(T, 2, 'What happens to a case cart after it has been used to return soiled instruments?',
  ['It is cleaned and disinfected before it is used for clean supplies again', 'It is sent back to the OR at once for the next scheduled case', 'It is wiped with a dry cloth and then used for sterile supplies', 'It is left in the corridor until the end of the week, when all carts are cleaned'],
  ['Carts that carried soiled items are cleaned (often in a cart washer) before reuse.', 'An uncleaned cart would contaminate clean supplies.', 'Dry wiping does not disinfect.', 'Carts are cleaned promptly, not left out.'],
  'Soiled case carts are cleaned and disinfected before reuse.', TR);
q(T, 1, 'Who sends used instruments from the OR to decontamination?',
  ['The OR team (scrub or circulator) at the end of the case', 'The patient’s family after discharge', 'The surgeon, after writing the operative note', 'The anesthesia provider, after the patient is extubated'],
  ['The OR team prepares and sends used instruments, usually the scrub with the circulator.', 'Families are not involved.', 'The surgeon is not responsible for this.', 'Anesthesia handles its own equipment.'],
  'The OR team prepares and sends used instruments for processing.', TR);

write('equipment-b3');
