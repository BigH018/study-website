// Run from repo root: node scripts/authoring/equipment-b4.mjs content-batches
// Equipment batch 4: II.B.6 inspect, test and assemble instruments and equipment (24), II.B.8 restock (9).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('equipment', { outDir: OUT, stateFile: 'content-batches/equipment-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const INS = `${F}, instrument inspection and assembly`;
const PK = `${AORN}, packaging systems`;

// ───────── II.B.6 Inspect, test and assemble (24)
let T = 'II.B.6';
q(T, 1, 'How should instruments be inspected for cleanliness before packaging?',
  ['Under lighted magnification, checking serrations, box locks and lumens', 'Quickly by eye at arm’s length, since the washer has already cleaned every surface', 'By smelling them, since any soil left behind will have a strong odor', 'By weighing each instrument and comparing it with the count sheet'],
  ['Lighted magnification helps find soil in hard-to-clean areas.', 'Washers can miss soil; every instrument is inspected.', 'Smell is not an inspection method.', 'Weight does not show soil.'],
  'Inspect instruments under lighted magnification, especially jaws, box locks and lumens.', INS);
q(T, 2, 'How are fine scissors tested for sharpness during inspection?',
  ['By cutting the test material recommended by the maker with the distal tips', 'By cutting through a folded towel with the base of the blades only', 'By running a thumb along each blade edge to feel for any dull spots', 'By closing them on a suture needle to see whether the blades bend or chip'],
  ['Scissors are tested on the recommended test material (e.g., a special test sheet) using the tips, where cutting matters most.', 'The tips must cut too, and towels are not the standard test for fine scissors.', 'Testing an edge with a thumb risks injury and is unreliable.', 'Closing on a needle damages the blades.'],
  'Test scissors with the recommended test material at the tips.', INS);
q(T, 2, 'During inspection, a hemostat’s jaws do not meet evenly when closed. What should be done?',
  ['Remove it from service and send it for repair', 'Bend the jaws back into line by hand', 'Leave it in the set for the next case', 'Tape the jaws together so that they stay closed'],
  ['Misaligned jaws do not clamp tissue properly; the instrument is removed and repaired or replaced.', 'Bending by hand can crack the instrument.', 'A faulty instrument must not go back into a set.', 'Tape is not a repair.'],
  'Instruments with misaligned jaws are removed from service and repaired.', INS);
q(T, 3, 'A stainless steel instrument has brown spots. When rubbed with a pencil eraser, a small pit remains underneath. What does this show?',
  ['Corrosion (pitting) that needs repair or replacement of the instrument', 'Only a surface stain from water minerals that can be safely ignored', 'Leftover enzyme that will come off during the next steam cycle run', 'Normal wear that shows the instrument has been sterilized many times'],
  ['A stain rubs off; a pit that remains shows corrosion, which harbors soil and weakens the instrument.', 'A stain would rub off completely.', 'Enzyme residue is not the explanation.', 'Pitting is damage, not normal wear.'],
  'Stains rub off; pits mean corrosion, and the instrument is sent for repair or replaced.', INS);
q(T, 2, 'How should ringed instruments be placed in a tray for sterilization?',
  ['Opened (unlocked) on a stringer so steam can reach the box locks', 'Closed on the last ratchet so they do not move in the tray', 'Stacked in a pile with the heaviest ones on the very top', 'Wrapped together tightly with rubber bands into a single bundle'],
  ['Opened box locks allow sterilant to contact all surfaces; a stringer keeps them organized.', 'Locked ratchets block steam from the box lock and stress the instrument.', 'Heavy items go on the bottom, not on top.', 'Rubber bands prevent steam contact.'],
  'Instruments are sterilized open and unlocked, often on stringers.', INS);
q(T, 1, 'Where in a tray should heavy instruments be placed?',
  ['On the bottom', 'On the very top', 'Across the center', 'Outside the tray'],
  ['Heavy instruments go on the bottom so they do not damage lighter, delicate instruments.', 'On top they can crush delicate items.', 'Placement is by weight, bottom first.', 'All instruments go inside the tray.'],
  'Heavy instruments on the bottom; delicate instruments protected on top.', INS);
q(T, 2, 'Why are instruments that come apart taken apart before sterilization?',
  ['So the sterilant can reach every surface', 'So the tray weighs less during transport', 'So that each part can be counted twice', 'So they can be sterilized faster'],
  ['Disassembly exposes all surfaces to the sterilant, as directed in the IFU.', 'Weight is not the reason.', 'Counting is not the reason.', 'Cycle time is not shortened.'],
  'Disassemble instruments as the IFU directs so the sterilant reaches all surfaces.', INS);
q(T, 3, 'Where should the internal chemical indicator be placed in an instrument tray?',
  ['Where the sterilant has most trouble reaching, usually the center', 'On the outside of the wrapper, where it can be seen without opening', 'Under the tray, between the tray and the wrapper, for protection', 'Taped to the count sheet so it can be found quickly when opened'],
  ['The internal indicator goes where sterilant penetration is most difficult, such as the geometric center of the tray.', 'External indicators go on the outside; the internal one shows conditions inside.', 'Under the tray is not the hardest-to-reach area inside.', 'The count sheet location is not chosen for penetration.'],
  'Internal chemical indicators go where the sterilant has the most trouble reaching.', `${F}, sterilization monitoring`);
q(T, 2, 'What is the recommended maximum weight of an instrument set (including its container) for steam sterilization?',
  ['25 pounds (about 11 kg)', '40 pounds (about 18 kg)', '10 pounds (about 4.5 kg)', '60 pounds (about 27 kg)'],
  ['Sets up to 25 lb help steam penetrate and dry properly and reduce lifting injuries.', '40 lb is too heavy, risking wet packs and injury.', 'There is no 10 lb limit; many sets weigh more.', '60 lb is far too heavy.'],
  'Instrument sets should weigh no more than 25 lb (11.3 kg) including the container.', PK);
q(T, 2, 'How are sharp instruments protected in a tray before sterilization?',
  ['With tip protectors made for the sterilization method', 'With tape wrapped tightly around the tips', 'With cotton balls pushed onto the tips', 'With rubber caps cut from lengths of old suction tubing'],
  ['Tip protectors must be steam-permeable and approved for the sterilization method.', 'Tape blocks sterilant and leaves residue.', 'Cotton can shed lint and block sterilant.', 'Homemade caps may block sterilant and are not approved.'],
  'Use tip protectors approved for the sterilization method.', INS);
q(T, 2, 'How are basins nested for steam sterilization?',
  ['With absorbent material between them, all facing the same way', 'Stacked tightly together without any gaps so they take up less room', 'With each basin filled with water so they do not dry out in the cycle', 'Upside down with a heavy instrument on top to keep them still'],
  ['A towel between nested basins allows steam contact and drainage, preventing wet packs.', 'Tight stacking traps air and condensate.', 'Water in basins causes wet packs and blocks steam.', 'Heavy items on top do not help steam contact.'],
  'Nest basins with absorbent material between them and the same orientation.', PK);
q(T, 1, 'How should a sterile package be labeled?',
  ['On the indicator tape or a label, not on the wrap', 'With a ballpoint pen pressed hard on the wrap', 'With a sticky note placed inside the package', 'With no label, since the tape shows it is sterile'],
  ['Labels go on the tape or a label; writing on the wrap can puncture or mark through it.', 'A ballpoint pen can puncture the wrap.', 'Notes inside the package are not visible and add unprocessed material.', 'Packages need contents, date and load information.'],
  'Label on tape or a label (with a felt-tip marker), not directly on the wrapper.', PK);
q(T, 2, 'What information is usually on a sterile package label?',
  ['Contents, load number, date and the packer’s initials', 'The patient’s name and the surgeon who will use it', 'The temperature of the cycle and the weather that day', 'Only the color of the wrapper used for the package'],
  ['Labels allow tracking: contents, load information (sterilizer, cycle), date and who packed it.', 'Patient details are not on stock packages.', 'Cycle data are recorded on the load record, and weather is irrelevant.', 'Wrapper color is not the required information.'],
  'Package labels show contents, load ID, date and preparer for traceability and recall.', PK);
q(T, 2, 'When an item is placed in a double peel pouch, how should the inner pouch fit?',
  ['Without being folded, with paper facing paper', 'Folded in half so it fits inside the outer pouch', 'With plastic facing the paper side', 'Sealed shut with tape instead of heat'],
  ['The inner pouch must fit without folding, and paper faces paper so steam can pass through.', 'Folding blocks sterilant and can break the seal.', 'Plastic against paper blocks steam passage.', 'Pouches are sealed as designed (heat or self-seal), not taped.'],
  'Double pouches: inner pouch unfolded, paper to paper.', PK);
q(T, 3, 'Why is a sequential (double) wrap used for many instrument trays?',
  ['It provides a barrier and allows aseptic opening onto the field', 'It allows the tray to be sterilized twice in the same cycle', 'It makes the tray heavy enough to stay in place on the case cart', 'It means the tray never needs a chemical indicator inside'],
  ['Two layers give a strong barrier and let the outer wrap be opened by the circulator while the inner wrap stays sterile for the scrub.', 'The tray is sterilized once.', 'Weight is not the reason.', 'Internal indicators are still needed.'],
  'Sequential wrapping gives barrier protection and aseptic presentation.', PK);
q(T, 2, 'Which item in a rigid sterilization container must be checked before every use?',
  ['The filters or valves, latches and gaskets', 'The color of the container’s outer lid', 'The weight of the empty container alone', 'The serial number stamped on the container base'],
  ['Damaged filters, valves, gaskets or latches can stop sterilization or break the barrier.', 'Lid color does not matter.', 'Weight is not the key check.', 'The serial number does not show function.'],
  'Rigid containers are checked for intact filters or valves, gaskets and latches before use.', PK);
q(T, 3, 'A laparoscopic grasper has a small break in the insulation near the tip. What is the risk if it is used with monopolar current?',
  ['Current can escape and burn tissue outside the surgeon’s view', 'The grasper will grip the tissue far too tightly and tear it', 'The camera image will become distorted during the case', 'The insufflation gas will leak out through the break'],
  ['Insulation failures let current arc to nearby tissue, causing burns that may not be seen.', 'Grip is not affected by insulation.', 'The camera is not affected.', 'Gas does not leak through instrument insulation.'],
  'Damaged insulation on laparoscopic instruments causes stray-current burns; test and remove them.', `${F}, laparoscopic instrument care`);
q(T, 1, 'What is done with an instrument found to be damaged during assembly?',
  ['It is removed, tagged and sent for repair or replacement', 'It is left in the set with a note to the surgeon', 'It is hidden at the bottom of the tray', 'It is fixed on the spot by the person assembling the tray'],
  ['Damaged instruments are taken out of service and tagged so they are repaired or replaced.', 'Faulty instruments do not go into sets.', 'Hiding them is unsafe.', 'Repairs are done by qualified services.'],
  'Remove damaged instruments from service, tag them and arrange repair or replacement.', INS);
q(T, 2, 'How is a needle holder tested during inspection?',
  ['By clamping a suitable needle and checking it does not turn', 'By cutting a suture with the jaws to check that they are sharp', 'By dropping it to check that the ratchet opens on its own', 'By heating it to check that the jaws expand evenly'],
  ['A needle holder must hold a needle firmly without it rotating.', 'Needle holders are not for cutting.', 'Dropping damages instruments.', 'Heating is not a test.'],
  'Needle holders must hold a needle securely without rotation.', INS);
q(T, 2, 'Why must lumens be checked to be clear and open before sterilization?',
  ['Blocked lumens stop the sterilant reaching all inner surfaces', 'Open lumens make the instrument lighter to carry', 'Blocked lumens make the instrument count wrong', 'Open lumens let the instrument dry more slowly after the cycle'],
  ['Sterilant must contact all surfaces, including inside lumens.', 'Weight is not the reason.', 'Counting is unrelated.', 'Open lumens dry faster, not slower.'],
  'Lumens must be clean and open for sterilization to work.', INS);
q(T, 2, 'Which check is done on power equipment before it goes to the OR?',
  ['Run it, and inspect its cord or battery and attachments', 'Immerse it in water to look for leaks in the motor housing', 'Remove all of the safety guards so it runs more smoothly', 'Weigh it to check that it is light enough for the surgeon to hold'],
  ['Power equipment is function-tested and its cords, batteries and attachments are inspected.', 'Immersion can damage motors.', 'Safety guards are never removed.', 'Weight is not a safety check.'],
  'Function-test power equipment and inspect cords, batteries and attachments.', INS);
q(T, 1, 'What is used to check the contents of an instrument set during assembly?',
  ['The count sheet (instrument list) for that set', 'The surgeon’s preference card for the case', 'The sterilizer’s printout from the last load', 'The patient’s chart from the last procedure done'],
  ['The set list shows which instruments go into the tray and how many.', 'Preference cards list case needs, not set contents.', 'The printout records cycle data.', 'The patient chart is unrelated to set assembly.'],
  'Assemble sets from their count sheet or instrument list.', INS);
q(T, 2, 'Why is the passivation layer on stainless steel instruments important?',
  ['It is a protective chromium oxide film that resists corrosion', 'It is a coating that makes instruments sterile on their own', 'It is the layer that gives instruments their magnetic pull', 'It is a soft outer layer that cushions tissue during surgery'],
  ['The thin chromium oxide layer protects stainless steel; abrasives and harsh chemicals damage it.', 'It does not sterilize.', 'Magnetism is not its purpose.', 'It is not a cushioning layer.'],
  'The passive chromium oxide layer protects instruments; avoid abrasives and harsh chemicals.', INS);
q(T, 3, 'A tray contains a lensed rigid endoscope and heavy retractors. How should it be assembled?',
  ['Secure the scope in its own holder or tray, away from the heavy instruments', 'Lay the scope under the retractors so it cannot roll around in the tray', 'Tape the scope to a retractor so they are kept together as one unit', 'Put the scope in a peel pouch on top of the closed rigid container lid'],
  ['Delicate optics are protected in a dedicated holder or tray to prevent damage.', 'Heavy instruments can crack the scope.', 'Tape blocks sterilant and does not protect the optics.', 'Items are not packaged on top of other containers.'],
  'Protect delicate scopes in their own holders away from heavy instruments.', INS);

// ───────── II.B.8 Restock leftover supplies and instruments (9)
T = 'II.B.8';
q(T, 1, 'After a case, a package of sterile sponges was never opened and is intact. What happens to it?',
  ['It can be returned to stock after its integrity is checked', 'It must be thrown away because it was in the room during surgery', 'It must be resterilized before it can be used again', 'It must be given to the next patient in the same room'],
  ['Unopened, intact, uncontaminated items can be returned to stock per policy.', 'Being in the room does not contaminate an intact package unless policy says otherwise (e.g., isolation).', 'An intact package does not need reprocessing.', 'Supplies go back to stock, not to a specific patient.'],
  'Unopened, intact sterile items can usually be returned to stock after inspection.', `${AORN}, supply management`);
q(T, 2, 'A single-use item was opened onto the field but not used. What should happen to it?',
  ['Discard it, or send it to an FDA-approved reprocessor if policy allows', 'Resterilize it in the department steam sterilizer for the next case', 'Put it back in its package and return it to the shelf', 'Keep it on the back table, covered, for the next patient’s case'],
  ['Opened single-use items cannot be resterilized in-house; they are discarded or reprocessed by an approved third party.', 'In-house resterilization of single-use devices is not allowed.', 'An opened item is no longer sterile.', 'Items from one case are not used for the next.'],
  'Opened single-use items are discarded or sent to an approved reprocessor, not resterilized in-house.', `${AORN}, single-use devices`);
q(T, 2, 'An instrument set was opened for a case but none of its instruments were used. What should happen?',
  ['It is reprocessed (cleaned, inspected and sterilized) before reuse', 'It is rewrapped and put back in sterile storage', 'It is left open on the back table, ready for the next case', 'It is thrown away because it can no longer be cleaned properly'],
  ['Once opened, a set is considered used and must go through full reprocessing.', 'Rewrapping without reprocessing is not acceptable.', 'Sets are not carried over between cases.', 'Reusable sets are reprocessed, not discarded.'],
  'Any opened set, used or not, is fully reprocessed.', `${AORN}, instrument processing`);
q(T, 1, 'When restocking sterile supplies on a shelf, which items go to the front?',
  ['The older items, so they are used first', 'The newest items, so they look fresh', 'The heaviest items, so they are easy to see', 'The largest items, to fill the space'],
  ['Stock is rotated first in, first out, so older items are used first.', 'Putting new items in front leaves older stock unused.', 'Heavy items go on lower shelves, not necessarily in front.', 'Size does not decide rotation.'],
  'Rotate stock first in, first out so older items are used before newer ones.', `${AORN}, sterile storage`);
q(T, 2, 'What should be checked on each sterile item when restocking it?',
  ['Package integrity and any expiration date', 'The color of the indicator inside the item', 'The weight of the item compared with the label', 'The temperature of the item from storage'],
  ['Packages are checked for damage and expiration (if dated) before they go on the shelf.', 'Internal indicators are checked by the scrub when opened.', 'Weight is not checked.', 'Temperature is not checked.'],
  'Check package integrity and expiration when restocking.', `${AORN}, sterile storage`);
q(T, 3, 'Unopened supplies were taken into the room of a patient on contact isolation, but were not used. What is the usual practice?',
  ['Follow infection-control policy, which often means discarding them', 'Always return them to the general stock room without any further checks', 'Wipe the outside with saline and give them to the next room', 'Resterilize every item in the steam sterilizer before restocking'],
  ['Items exposed in isolation settings may be contaminated on the outside; facility infection-control policy decides, often discard.', 'Returning without checking risks spreading organisms.', 'Saline does not disinfect.', 'Many items cannot be steam sterilized, and policy decides.'],
  'Follow infection-control policy for supplies exposed in isolation rooms.', `${AORN}, transmission-based precautions`);
q(T, 2, 'Why do ORs use par levels when restocking supplies?',
  ['To keep a set amount of each supply ready without overstocking', 'To make sure every room has the most expensive items', 'To limit the number of times staff may enter a room', 'To decide which surgeon gets which of the supplies first each day'],
  ['Par levels set a target quantity so supplies are available without excess or waste.', 'Cost is controlled, not maximized.', 'Par levels are not about room entries.', 'They are not about surgeon priority.'],
  'Par levels keep stock adequate while controlling cost.', `${F}, supply management`);
q(T, 2, 'Where should clean and sterile supplies NOT be stored when restocking?',
  ['Under sinks or near water pipes', 'On closed shelves away from traffic', 'On racks off the floor in storage', 'In a dry, temperature-controlled room'],
  ['Moisture from sinks and pipes can wet packages (strike-through).', 'Closed shelves away from traffic are appropriate.', 'Racks off the floor are appropriate.', 'Dry, controlled rooms are appropriate.'],
  'Never store sterile supplies under sinks or where they may get wet.', `${AORN}, sterile storage`);
q(T, 1, 'Leftover opened suture packets that were never used are found on the back table. What should happen?',
  ['Discard them', 'Return them to stock', 'Resterilize them', 'Keep them for the next case'],
  ['Opened suture is no longer sterile and cannot be resterilized, so it is discarded.', 'Opened packets are not sterile and cannot go back to stock.', 'Suture is not resterilized in-house.', 'Items opened for one case are never used for the next patient.'],
  'Opened suture is discarded, never returned to stock.', `${F}, suture handling`);

write('equipment-b4');
