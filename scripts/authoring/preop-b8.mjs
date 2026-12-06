// Run from repo root: node scripts/authoring/preop-b8.mjs content-batches
// Preop batch 8 (bank doubling): I.A.10 PPE (7), I.A.11 package integrity (10), I.A.12 opening sterile supplies (10),
// I.A.13 surgical scrub (9), I.A.14 gown and glove (9), I.A.15 drape Mayo/back table (6), I.A.16 secondary Mayo (4),
// I.A.17 assemble setup (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json', initialKeys: [65, 66, 66, 65] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── I.A.10 PPE (7)
let N = 'I.A.10';
q(N, 3, 'Why might a scrub wear fluid-resistant shoe covers or boots for a case with heavy irrigation?',
  ['To protect the feet from blood and fluid as PPE', 'To lower the patient’s surgical site infection risk', 'To keep the floor clean so the room needs less cleaning', 'To meet the dress code for entering restricted areas'],
  ['Shoe covers are worn as personal protection when splashes or spills are likely; they haven’t been shown to reduce SSI.', 'Shoe covers aren’t an SSI prevention measure.', 'Room cleaning is still needed.', 'Dedicated clean shoes, not covers, meet attire policy.'],
  'Shoe covers/boots are PPE against fluid exposure, removed before leaving the area.', AORN('surgical attire'));
q(N, 1, 'Which eye and face protection gives the widest coverage against splashes?',
  ['A full face shield worn with a mask', 'Personal eyeglasses with no side shields', 'A surgical mask worn with a head cover', 'Contact lenses worn under the surgical mask'],
  ['A face shield covers the eyes, nose, mouth and much of the face.', 'Glasses without side shields leave gaps.', 'A mask and cap don’t protect the eyes.', 'Contacts give no protection.'],
  'Choose eye/face protection for the expected splash risk; face shields give the widest coverage.', 'OSHA Bloodborne Pathogens Standard');
q(N, 2, 'How often must staff who wear N95 respirators be fit-tested under OSHA?',
  ['At least once a year, and when the model changes', 'Only once, when they are first hired by the facility', 'Every five years, at the time of the license renewal', 'Only after they have had an exposure to tuberculosis'],
  ['OSHA requires fit testing before first use, at least annually, and when the respirator model or face changes.', 'One test at hire isn’t enough.', 'Five years is too long.', 'Fit testing is preventive, not after exposure.'],
  'N95 respirators: fit test before use and annually; user seal check each time it is put on.', 'OSHA Respiratory Protection Standard');
q(N, 2, 'How should a lead apron be stored after use?',
  ['Hung on a rack, not folded', 'Folded tightly in a drawer', 'Rolled up in the linen bin', 'Laid over the back of a chair'],
  ['Folding or creasing can crack the lead lining and leave unprotected areas.', 'Tight folds crack the lining.', 'Linen bins risk damage and loss.', 'Draping it over a chair can crease it.'],
  'Hang lead aprons; inspect them regularly for cracks.', ref('diagnostic imaging in surgery'));
q(N, 1, 'What should be done with earrings and necklaces before entering the restricted area?',
  ['Remove them, or contain them completely under attire', 'Wear them outside the scrub top so they are visible', 'Wipe them with alcohol and then leave them as they are', 'Nothing, as jewelry has no effect in the OR'],
  ['Jewelry can harbor microbes and fall onto the field, so it is removed or fully contained.', 'Exposed jewelry can contaminate the field.', 'Alcohol doesn’t make jewelry acceptable.', 'Jewelry does carry contamination risk.'],
  'Remove or contain jewelry in the semi-restricted and restricted areas.', AORN('surgical attire'));
q(N, 2, 'According to AORN, why do nonscrubbed staff often wear a long-sleeved jacket in the restricted area?',
  ['To contain skin cells shed from the arms', 'To keep the arms warm in a cold OR', 'To show who is the circulating nurse on the case', 'To protect the arms from stray laser burns'],
  ['Covering the arms helps contain shed skin squames that carry bacteria.', 'Warmth may be a side benefit, not the reason.', 'It isn’t a role marker.', 'Jackets aren’t laser protection.'],
  'Nonscrubbed personnel: cover the arms to contain skin shedding (per AORN attire guidance).', AORN('surgical attire'));
q(N, 1, 'A team member has a beard. Which head cover is appropriate?',
  ['A hood-style cover that also covers the facial hair', 'A small skull cap that leaves the beard fully uncovered', 'No cover, since the surgical mask covers the beard', 'A sterile towel wrapped around the lower face'],
  ['A hood covers all head and facial hair to stop hair and skin cells shedding.', 'A skull cap leaves the beard exposed.', 'A mask doesn’t cover a full beard.', 'Towels aren’t head covers.'],
  'All head and facial hair must be covered in semi-restricted and restricted areas.', AORN('surgical attire'));

// ───────── I.A.11 Package integrity (10)
N = 'I.A.11';
q(N, 2, 'Why are instrument trays wrapped in two layers (or a two-layer wrap)?',
  ['To give a barrier and allow aseptic opening', 'To make the tray heavier so it doesn’t slide', 'To keep the tray warm after sterilization', 'To hide the instruments from the patient’s view'],
  ['Two layers add protection and let the outer layer be opened without contaminating the inner one.', 'Weight isn’t the purpose.', 'Warmth isn’t the purpose.', 'Concealment isn’t the purpose.'],
  'Sequential or simultaneous double wrapping provides a barrier and aseptic presentation.', AORN('packaging systems'));
q(N, 3, 'A sterile pack is found crushed under heavy items on a shelf. What should be done?',
  ['Consider it compromised and do not use it', 'Smooth it out and use it, since the seal held', 'Use it, as long as it is opened very carefully', 'Tape the creases and return it to the shelf'],
  ['Compression can force air and contaminants through the wrap or tear it, so the pack is treated as unsterile.', 'An intact seal doesn’t rule out damage to the wrap.', 'Careful opening doesn’t restore sterility.', 'Tape doesn’t restore sterility.'],
  'Sterile items must not be crushed or overloaded on shelves; damaged packs are reprocessed.', AORN('sterile storage'));
q(N, 3, 'On storage shelving, how high above the floor should the lowest shelf holding sterile items be?',
  ['About 8 to 10 inches', 'About 1 to 2 inches', 'About 3 to 4 feet', 'Directly on the floor'],
  ['Keeping sterile items 8–10 in off the floor protects them from floor cleaning splashes and dust.', '1–2 inches is too close to the floor.', '3–4 feet isn’t the standard.', 'Sterile items never sit on the floor.'],
  'Sterile storage: 8–10 in above the floor, 18 in below the ceiling/sprinklers, 2 in from outside walls.', AORN('sterile storage'));
q(N, 2, 'Why might a sterile wrapped item be placed in a plastic dust cover after it cools?',
  ['To protect it from dust and moisture during storage', 'To make it sterile for a longer fixed number of days', 'To show that it has passed the biological indicator', 'To keep it warm until it is used in the next case'],
  ['Dust covers protect cooled sterile packages during storage and handling.', 'Sterility is event-related, not extended by days.', 'Covers aren’t a sign of BI results.', 'Warmth isn’t the aim; items must be cool before covering.'],
  'Dust covers go on only after items have fully cooled and dried.', AORN('sterile storage'));
q(N, 1, 'Why should sterile supplies never be stored under sinks?',
  ['Water and splashes could wet and contaminate them', 'The area is too cold for sterile packages to stay sterile', 'The pipes make too much noise for staff working nearby', 'The space is reserved for surgical hand antiseptics only'],
  ['Moisture from sinks and pipes can cause strike-through contamination.', 'Temperature isn’t the reason.', 'Noise isn’t the reason.', 'That isn’t the rule.'],
  'Keep sterile items away from sinks, water sources and moisture.', AORN('sterile storage'));
q(N, 3, 'An item was processed by immediate-use steam sterilization (IUSS). How is it handled?',
  ['Taken directly to the field and used, not stored for later', 'Stored on the shelf for up to a week before it is finally used', 'Wrapped and kept in the sterile core for the next scheduled case', 'Cooled overnight and then placed back on the shelf'],
  ['IUSS items are moved aseptically to the point of use and used right away; they aren’t stored.', 'They can’t be stored.', 'They aren’t kept for later cases.', 'They aren’t returned to storage.'],
  'IUSS: only when needed urgently, used immediately, documented; never stored.', AORN('sterilization'));
q(N, 1, 'A commercially packaged item says “Sterile unless package is opened or damaged.” What does this mean?',
  ['It stays sterile until something compromises the package', 'It is only sterile for 30 days after it is delivered to the facility', 'It must be resterilized before it can be used', 'It can still be used even if the package is torn open'],
  ['This is event-related sterility: the item is sterile as long as the package is intact.', 'There is no fixed 30-day limit.', 'It doesn’t need resterilizing.', 'A torn package means it is no longer sterile.'],
  'Event-related sterility applies to both commercial and facility-processed items.', AORN('sterile storage'));
q(N, 2, 'When checking a peel pouch before opening it, what should the seal look like?',
  ['Continuous and intact, with no gaps or channels', 'Wrinkled and puckered, which shows it sealed well', 'Partly open at one end, so it is easier to peel', 'Taped shut over the seal with indicator tape'],
  ['A complete seal with no channels or gaps keeps contaminants out.', 'Wrinkles and channels can let microbes in.', 'Any opening means it isn’t sterile.', 'Tape over a seal suggests it was resealed or damaged.'],
  'Inspect peel pouches for intact seals, no punctures and a changed indicator.', AORN('packaging systems'));
q(N, 2, 'A wrapped pack has no external chemical indicator and no processing label. What should be done?',
  ['Don’t use it, since there is no evidence it was processed', 'Use it, since the wrap looks clean, dry and completely undamaged', 'Open it and check the instruments inside for signs of steam', 'Add indicator tape and send it to the OR for use'],
  ['Without indicators or labeling, there is no proof the pack went through sterilization.', 'Looking clean isn’t proof of processing.', 'Instruments don’t show signs of sterilization.', 'Adding tape afterward proves nothing.'],
  'Every package needs an external indicator and identifying label.', AORN('sterilization'));
q(N, 1, 'An item is labeled “single use only” and has been opened but not used. What should happen?',
  ['It isn’t resterilized in-house; follow policy to discard it', 'It is rewrapped and sterilized for use in the next case', 'It is wiped down with alcohol and returned to the supply shelf', 'It is kept in the room in case it is needed later'],
  ['Single-use items aren’t reprocessed by the facility; they are discarded or handled per policy.', 'In-house resterilization isn’t allowed for single-use items.', 'Alcohol doesn’t restore sterility.', 'An opened item is no longer sterile stock.'],
  'Single-use devices are not resterilized in-house.', AORN('sterilization'));

// ───────── I.A.12 Opening sterile supplies (10)
N = 'I.A.12';
q(N, 2, 'A large, heavy instrument tray needs to be opened. How is this usually done?',
  ['Opened on a separate surface, then the scrub lifts out the inner tray', 'Held up in the air by the circulator while the scrub reaches across to it', 'Dropped onto the back table from about a foot above the drape', 'Opened on the floor on a clean towel so that it can’t fall off the table'],
  ['Heavy items are opened on a flat surface; the scrub removes the contents without contacting unsterile parts.', 'Holding heavy trays in the air risks contamination and drops.', 'Dropping heavy items can tear the drape or bounce off.', 'Sterile items never go on the floor.'],
  'Open heavy items on a separate surface; never drop them onto the field.', AORN('sterile technique'));
q(N, 2, 'Where should the scrub’s gown and gloves be opened during setup?',
  ['On a separate surface, away from the back table', 'In the center of the back table on the instruments', 'On the scrub sink ledge next to the brush dispenser', 'On the OR table, before the patient is brought in'],
  ['Opening the gown pack separately lets the scrub gown without dripping onto the main field.', 'Dripping wet hands over the back table can contaminate it.', 'The scrub sink is unsterile.', 'The OR table is for the patient.'],
  'Open the gown and gloves on a separate surface (e.g. Mayo stand or small table).', ref('case preparation'));
q(N, 2, 'In what general order are sterile items opened during setup?',
  ['The back table pack first, then larger items, then smaller ones', 'The smallest items first, so that they are on the field nice and early', 'The suture first, since it is needed before anything else on the field', 'The gown and gloves last, after all other items are open'],
  ['The back table pack creates the field, then larger items and basins, then small items are added.', 'Small items first would have nowhere sterile to land.', 'Suture isn’t opened first.', 'The scrub’s gown and gloves are opened early so the scrub can set up.'],
  'Opening order: back table pack → basin set → gown/gloves → instrument trays → small items.', ref('case preparation'));
q(N, 3, 'After the room has been set up, the case is cancelled. What happens to the opened sterile supplies?',
  ['They are no longer sterile; reprocess or discard them', 'Cover them with a sterile drape for tomorrow morning’s case', 'Keep them open for the next case in the same room', 'Rewrap them in their own wrappers and put them back on the shelf'],
  ['Once opened, items can’t be saved; instruments are reprocessed and disposables discarded per policy.', 'A covered field isn’t kept for the next day.', 'An opened field isn’t kept for another patient.', 'Rewrapping doesn’t restore sterility.'],
  'Opened sterile items are not saved for another case.', AORN('sterile technique'));
q(N, 2, 'Where should sterile supplies be opened?',
  ['Only in the room where they will be used', 'In the corridor, to save time in the OR', 'In the substerile room, then carried in', 'In the scrub area, before the scrub starts'],
  ['Opening in the room of use limits exposure and lets the field be watched.', 'Corridors have more traffic and dust.', 'Carrying open items risks contamination.', 'Scrub areas aren’t for opening sterile supplies.'],
  'Open sterile items in the room of use, as close to the start as possible.', AORN('sterile technique'));
q(N, 1, 'The circulator presents an opened peel pack. What does the scrub take hold of?',
  ['The sterile item only, without touching the wrapper edges', 'The whole package, wrapper and all, to lift it clear of the table', 'The circulator’s fingers, to help steady the package first', 'The outer edges, since they are the cleanest part'],
  ['The scrub lifts out the item straight up, touching nothing but the sterile contents.', 'The outer wrapper is unsterile.', 'The circulator’s hands are unsterile.', 'The outer edges are unsterile.'],
  'Scrub takes only the sterile item from a presented package.', AORN('sterile technique'));
q(N, 1, 'When opening items onto the field, how should the circulator stand?',
  ['Facing the sterile field', 'With their back turned to it', 'Sideways, with arms crossed', 'Leaning over the back table'],
  ['Facing the field lets the circulator see and avoid contact.', 'With the back turned they can’t watch the field.', 'Crossed arms can’t open items.', 'Leaning over contaminates it.'],
  'Unsterile staff face the sterile field and never reach or lean over it.', AORN('sterile technique'));
q(N, 2, 'A commercially packaged item comes in a double peel pouch. How is it usually opened?',
  ['The circulator opens the outer pouch; the scrub takes the inner pouch', 'The circulator opens both pouches at once and flips the item onto the field', 'The scrub opens both of the pouches with sterile scissors on the field', 'The circulator cuts the pouches open with clean scissors'],
  ['The sterile inner pouch is presented to the scrub, who opens it on the field.', 'Opening both at once loses the benefit of the inner barrier.', 'The outer pouch is unsterile and opened by the circulator.', 'Cutting pouches can contaminate contents.'],
  'Double pouches: outer opened by the circulator, inner opened by the scrub.', AORN('packaging systems'));
q(N, 1, 'Why should sterile items not be opened “just in case”?',
  ['It wastes supplies and adds items to manage and keep sterile', 'It keeps the scrub from being able to count anything at all', 'It makes the room temperature drop below the recommended safe range', 'It is required that all items be opened only by the surgeon'],
  ['Unneeded opened items are wasted and add clutter and contamination risk.', 'Counts still happen, but extra items complicate them.', 'Opening items doesn’t affect room temperature.', 'The circulator opens items, not the surgeon.'],
  'Open what is needed; keep PRN items unopened in the room.', ref('case preparation'));
q(N, 2, 'During setup, many people are walking in and out of the room. Why does this matter?',
  ['Traffic stirs up air and raises the risk of contaminating the field', 'Traffic makes the circulator lose count of all the opened sterile items', 'Traffic makes the room much too warm for the open sterile supplies', 'Traffic has no effect once the sterile field is covered'],
  ['Door openings and movement increase airborne particles and contamination.', 'Counting isn’t the main concern.', 'Temperature isn’t the main concern.', 'Traffic affects open and covered fields alike.'],
  'Limit traffic and door openings once sterile supplies are open.', AORN('sterile technique'));

// ───────── I.A.13 Surgical scrub (9)
N = 'I.A.13';
q(N, 2, 'How long should a timed surgical scrub with an antiseptic soap last?',
  ['As long as the antiseptic maker’s instructions state', 'About 20 seconds, the same as for a routine hand wash', 'At least 15 minutes for every scrub of the day', 'Until the skin on both hands feels completely dry'],
  ['The product’s instructions set the scrub time (often 2–5 minutes).', '20 seconds is a basic hand wash.', '15 minutes is excessive and damages skin.', 'Drying isn’t a timer for scrubbing.'],
  'Surgical scrub: follow the antiseptic manufacturer’s instructions for time or method.', AORN('hand hygiene'));
q(N, 2, 'In the counted brush-stroke method, how is the scrub measured?',
  ['By a set number of strokes on each surface of the fingers, hands and arms', 'By the number of times the hands are rinsed under the running water', 'By the amount of antiseptic used, measured in pumps from the dispenser', 'By the number of minutes shown on the wall clock above the scrub sink'],
  ['Each surface (each side of each finger, hand and arm) gets a set number of strokes.', 'Rinses aren’t the measure.', 'Pumps aren’t the measure.', 'Minutes describe the timed method.'],
  'Two methods: timed scrub or counted brush-stroke scrub.', ref('surgical scrub'));
q(N, 1, 'In what order are the areas scrubbed in a surgical scrub?',
  ['Nails and fingers, then hands, then arms to above the elbows', 'Elbows first, then the forearms, then the hands and fingers', 'Arms first, then the fingers, then the backs of both hands', 'The order doesn’t matter as long as all areas are done'],
  ['The scrub moves from the cleanest (fingertips) to less clean areas (elbows).', 'Starting at the elbow moves dirt toward the hands.', 'Arms before hands breaks the clean-to-less-clean order.', 'Order matters.'],
  'Scrub from fingertips to 2 in above the elbows.', ref('surgical scrub'));
q(N, 1, 'What is done with a scrub brush or sponge after the surgical scrub?',
  ['It is discarded', 'It is rinsed for reuse', 'It is kept for the next case', 'It is passed to the next scrub'],
  ['Disposable scrub brushes are single-use.', 'They aren’t reused.', 'They aren’t kept.', 'They aren’t shared.'],
  'Scrub brushes/sponges are single-use and discarded.', ref('surgical scrub'));
q(N, 2, 'How are the arms rinsed after the surgical scrub?',
  ['From the fingertips toward the elbows, in one direction', 'Back and forth along the arms several times each', 'From the elbows toward the fingertips, then shaken dry', 'With the hands held below the elbows to let water drain'],
  ['Water flows from the cleanest area (hands) to the elbows and off, without running back.', 'Back-and-forth movement brings water back to the hands.', 'Elbow-to-fingertip moves contamination to the hands.', 'Hands below elbows lets water run onto the hands.'],
  'Rinse fingertips to elbows with hands held up; don’t let water run back down.', ref('surgical scrub'));
q(N, 3, 'Between two cases, the scrub removes the gown and gloves. What is needed before gowning again?',
  ['Surgical hand antisepsis again, by scrub or approved rub', 'Nothing, since the hands were covered by gloves throughout', 'A basic hand wash with plain soap for about 10 seconds', 'Hand lotion, then new gloves, without another scrub'],
  ['Hands must have surgical antisepsis before every new gowning and gloving.', 'Gloves can have holes, and organisms grow under gloves.', 'Plain soap isn’t surgical antisepsis.', 'Lotion isn’t antisepsis.'],
  'Perform surgical hand antisepsis before each new case.', AORN('hand hygiene'));
q(N, 1, 'After scrubbing, how does the scrub enter the OR?',
  ['Backing through the door with hands up', 'Pushing the door open with the hands', 'Waiting for the circulator to carry them', 'Turning the door handle with an elbow'],
  ['The scrub backs in so the hands touch nothing.', 'Hands would be contaminated.', 'The scrub isn’t carried.', 'Elbows are part of the scrubbed area.'],
  'Enter the room back first, hands held up and away from the body.', ref('surgical scrub'));
q(N, 2, 'Why is chlorhexidine gluconate (CHG) often chosen as a surgical scrub agent?',
  ['It has persistent activity that keeps working on the skin', 'It works only on visibly soiled hands and nowhere else', 'It is the only scrub agent that reliably kills bacterial spores', 'It needs no rinsing and no friction to be effective'],
  ['CHG binds to the skin and has residual (persistent) antimicrobial activity under gloves.', 'It isn’t limited to soiled hands.', 'CHG doesn’t reliably kill spores.', 'CHG scrubs need friction and rinsing per instructions.'],
  'CHG: broad-spectrum, persistent activity; iodophors are another option.', ref('surgical scrub'));
q(N, 1, 'How is antiseptic usually dispensed at the scrub sink?',
  ['By a foot, knee or elbow pump, without using the hands', 'By pouring it from an open bottle with the clean hands', 'By a dispenser that must be pressed with the fingertips', 'By the circulator, who squeezes it into the scrub’s hands'],
  ['Hands-free dispensers avoid contaminating the hands during the scrub.', 'Pouring touches the bottle.', 'Fingertip pumps contaminate the hands.', 'The circulator doesn’t dispense for the scrub.'],
  'Scrub sinks use hands-free water and antiseptic controls.', ref('surgical scrub'));

// ───────── I.A.14 Gown and glove (9)
N = 'I.A.14';
q(N, 1, 'When the scrub lifts a sterile gown to put it on, how is it allowed to unfold?',
  ['Held away from the body, letting it unfold with the inside facing the scrub', 'Shaken out firmly so that every one of the folds opens up at the same time', 'Spread out flat on the back table first, then picked up again by the hem', 'Held close against the chest so it doesn’t touch anything else'],
  ['Holding it at arm’s length lets it unfold freely without touching anything unsterile.', 'Shaking creates air currents and risks contact.', 'Laying it on the back table and grabbing the hem isn’t the technique.', 'Holding it against the chest touches the scrub attire.'],
  'Gowning: lift at the neckline, step back, let it unfold inside toward you, insert arms.', ref('gowning and gloving'));
q(N, 1, 'Who ties the neck and inside waist ties of the scrub’s gown?',
  ['The circulator, touching only the back of the gown', 'The scrub, reaching behind with the gloved hands', 'The surgeon, after they have finished their own gowning', 'No one, because these ties are left untied'],
  ['The circulator secures the back ties, touching only the inside and back of the gown.', 'Reaching behind contaminates the gloves.', 'The surgeon doesn’t tie the scrub’s gown.', 'The ties are secured.'],
  'Circulator ties the back of the gown; the wraparound tie is done with a card or sterile helper.', ref('gowning and gloving'));
q(N, 2, 'During closed gloving, how is the first glove placed on the sleeve?',
  ['Palm-down on the sleeve, with the fingers pointing toward the elbow', 'Palm-up on the hand, with the fingers pointing at the fingertips', 'Inside out, with the cuff pulled over the hand right away by the scrub', 'Held by the cuff with the bare fingers to line it up first'],
  ['The glove lies palm to palm on the sleeve, fingers toward the elbow, and is flipped over the cuff.', 'That isn’t the closed-glove placement.', 'Inside-out placement isn’t the method.', 'In closed gloving the bare fingers never touch the glove.'],
  'Closed glove: palm-down, fingers toward elbow, cuff grasped through the sleeve and flipped over the hand.', ref('gowning and gloving'));
q(N, 2, 'Once the gloves are on, what should be true of the gown’s knitted cuffs?',
  ['They are completely covered by the gloves', 'They are pulled down over the glove cuffs', 'They are rolled up above the wrist line', 'They are left partly showing at the wrist'],
  ['The cuffs are considered unsterile once the hands pass through, so they must be covered by the gloves.', 'Cuffs over gloves would be exposed.', 'Rolling them up exposes them.', 'Any exposed cuff is a contamination risk.'],
  'Gown cuffs must stay covered by glove cuffs.', ref('gowning and gloving'));
q(N, 2, 'For which task is open gloving used without a sterile gown?',
  ['Inserting a urinary catheter', 'Scrubbing in for a laparotomy', 'Draping the back table', 'Gowning for a cesarean'],
  ['Open gloving gives sterile hands for procedures that don’t need a gown, such as catheterization.', 'Scrubbing in for a laparotomy uses gown and closed gloving.', 'Draping the back table is done gowned and gloved.', 'A cesarean scrub wears a gown.'],
  'Open gloving: sterile tasks without a gown, or when gloves are changed per policy.', ref('gowning and gloving'));
q(N, 2, 'When double gloving, which glove size is often chosen for the inner pair?',
  ['A half size larger than usual', 'Two full sizes smaller than usual', 'Exactly the same as the outer pair', 'Whatever size is open on the table'],
  ['A slightly larger inner glove can be more comfortable and reduce constriction (per manufacturer or user preference).', 'Much smaller gloves restrict circulation and dexterity.', 'Same size works for some but is often tighter.', 'Size shouldn’t be random.'],
  'Double gloving improves protection; choose sizes for comfort and dexterity.', AORN('sharps safety'));
q(N, 2, 'Why are powdered surgical gloves no longer used in the US?',
  ['The FDA banned them because powder can cause harm', 'They tear much more easily than powder-free gloves', 'They cost more than powder-free gloves to buy', 'They can’t be sterilized by the normal factory process'],
  ['The FDA banned powdered surgical gloves (2017) due to risks such as adhesions, inflammation and allergic reactions.', 'Tearing isn’t the reason.', 'Cost isn’t the reason.', 'They could be sterilized.'],
  'Powdered surgical gloves are banned in the US; use powder-free gloves.', 'FDA, ban on powdered medical gloves');
q(N, 1, 'A team member has a latex allergy. Which gloves should they use?',
  ['Latex-free gloves, such as synthetic ones', 'Latex gloves worn over a cotton glove liner', 'Latex gloves rinsed well in sterile water', 'Any gloves, with extra hand lotion underneath'],
  ['Synthetic latex-free gloves (e.g. nitrile, polyisoprene) avoid the allergen.', 'Liners don’t prevent latex exposure.', 'Rinsing doesn’t remove the allergen.', 'Lotion doesn’t block latex proteins.'],
  'Latex allergy (staff or patient): latex-free gloves and supplies.', AORN('latex safety'));
q(N, 1, 'While the scrub is gowning, the gown brushes an unsterile surface. What should happen?',
  ['Discard it and put on a new gown', 'Continue, since the gown isn’t gloved yet', 'Wipe that spot with a sterile towel', 'Cover the spot with a sterile sleeve'],
  ['A gown that touches an unsterile surface is contaminated and is replaced.', 'Gloving doesn’t make the gown sterile again.', 'Wiping doesn’t restore sterility.', 'During gowning, a fresh gown is the correct action.'],
  'If contamination occurs while gowning, start again with a new gown.', ref('gowning and gloving'));

// ───────── I.A.15 Drape Mayo and back table (6)
N = 'I.A.15';
q(N, 2, 'How is the Mayo stand steadied while the scrub drapes it?',
  ['The scrub places a foot on its base', 'The circulator holds the top tray steady', 'It is taped to the floor first with tape', 'It is leaned against the back table'],
  ['A foot on the base keeps the stand from tipping or rolling while the cover is slid on.', 'The circulator shouldn’t touch the tray being draped.', 'Taping to the floor isn’t standard.', 'Leaning it risks contamination.'],
  'Drape the Mayo with the folded cuff over the hands, foot on the base.', ref('draping'));
q(N, 2, 'A standard back table pack is opened by the circulator. What does the inner wrapper usually become?',
  ['The sterile cover for the back table', 'The scrub’s own sterile hand towel', 'The sleeve cover for the Mayo stand', 'The first large drape for the patient'],
  ['In many packs, the inner wrapper opens out to become the table cover.', 'Hand towels are separate.', 'The Mayo has its own cover.', 'Patient drapes are inside the pack.'],
  'Back table pack: circulator opens the outer layers; the inner wrap covers the table.', ref('draping'));
q(N, 2, 'While draping the back table, the scrub sees a small tear in the cover. What should be done?',
  ['Add another sterile drape layer or replace it', 'Ignore it, since the tear is only a small one', 'Place a basin over the tear to hide it', 'Tape over the tear with sterile tape'],
  ['A tear breaks the barrier, so the area is covered with sterile drape or the cover replaced.', 'Any tear breaks the barrier.', 'A basin doesn’t restore the barrier everywhere around it.', 'Tape isn’t an accepted barrier repair.'],
  'Damaged drapes are reinforced with a new sterile layer or replaced.', ref('draping'));
q(N, 1, 'Why are impervious (fluid-resistant) table covers used?',
  ['To stop moisture from wicking through', 'To make the table easier to move around', 'To keep the instruments warm until used', 'To reflect more light onto the field'],
  ['Impervious material prevents strike-through contamination from wet items.', 'Mobility isn’t the reason.', 'Warmth isn’t the reason.', 'Light reflection isn’t the reason.'],
  'Use impervious drapes and table covers to prevent strike-through.', ref('draping'));
q(N, 1, 'How is a basin ring stand covered for the case?',
  ['By the sterile basin set opened on top of it', 'By a separate sterile towel taped around the ring', 'By the Mayo stand sleeve cover pulled down over it', 'It isn’t covered; basins sit on bare metal'],
  ['When the circulator opens the basin set on the ring stand, its wrapper drapes the stand.', 'Tape and towels aren’t used.', 'The Mayo cover is for the Mayo stand.', 'The basin set wrapper covers the stand.'],
  'The basin set wrapper drapes the ring stand when opened.', ref('case preparation'));
q(N, 2, 'Which part of a draped Mayo stand is considered sterile?',
  ['The top tray surface, down to the level of the tray', 'The whole cover, all the way down to the floor', 'Only the front edge, which is closest to the surgeon', 'Only the underside of the tray, which faces the floor'],
  ['As with any table, only the top surface at tray level is sterile.', 'Below table level is unsterile.', 'The whole top is sterile, not just the edge.', 'The underside isn’t a work surface and is below level.'],
  'Draped tables and Mayo stands are sterile only at table (tray) level.', AORN('sterile technique'));

// ───────── I.A.16 Secondary Mayo / bowel technique (4)
N = 'I.A.16';
q(N, 3, 'After the contaminated part of a bowel case, what is part of the “clean closing” setup?',
  ['Fresh instruments, new gloves and fresh drapes as policy requires', 'The same instruments, rinsed in saline in the basin on the back table', 'The contaminated instruments, wiped clean with a moist lap sponge', 'New sutures only, while everything else on the field stays the same'],
  ['Clean closing uses instruments and gloves (and gowns or drapes per policy) that didn’t touch the bowel lumen.', 'Rinsing doesn’t decontaminate.', 'Wiping doesn’t decontaminate.', 'Sutures alone don’t prevent wound contamination.'],
  'Clean closing: new instruments, gloves, and fresh drapes or gowns per policy before closure.', AORN('sterile technique'));
q(N, 3, 'A skin graft is taken from a clean thigh to cover an infected wound. Why are separate instruments used for the donor site?',
  ['To keep organisms from the infected wound away from the clean donor site', 'To speed up the case, since two surgeons always work at the same time', 'To keep the count simple by having fewer instruments on each of the trays', 'To allow the donor site to be closed with a different type of suture'],
  ['Separate setups prevent carrying bacteria from a contaminated site to a clean one.', 'Speed isn’t the main reason.', 'Counts are still done for all instruments.', 'Suture choice isn’t the reason.'],
  'Separate setups protect clean sites from contaminated ones in the same patient.', ref('plastic surgery'));
q(N, 2, 'The suction tip has been used inside the opened bowel. What should be done before closing?',
  ['Replace it with a clean suction tip', 'Rinse it through with saline and keep it', 'Wipe the outside with a lap sponge', 'Keep it, since suction is always clean'],
  ['A suction tip used in the lumen is contaminated and is replaced for closure.', 'Rinsing doesn’t decontaminate it.', 'Wiping doesn’t decontaminate it.', 'It contacted contaminated contents.'],
  'Items used in the bowel lumen (including suction tips) are isolated and replaced.', AORN('sterile technique'));
q(N, 2, 'When the contaminated portion of the case is over, what happens to the secondary Mayo stand?',
  ['It stays separate and its items aren’t returned to the clean setup', 'Its instruments are moved back to the main Mayo stand for the closure', 'It is uncovered and used to hold the dressing supplies at the end', 'It is used to hold the clean closing instruments'],
  ['Contaminated items stay apart (or leave the field) and never mix with the clean setup.', 'Mixing them would contaminate the closure.', 'Its cover is contaminated and isn’t reused for dressings.', 'Clean instruments go on a clean surface.'],
  'Keep the contaminated setup separate until the end of the case.', AORN('sterile technique'));

// ───────── I.A.17 Assemble and set up (8)
N = 'I.A.17';
q(N, 1, 'How are suture packets usually arranged on the back table?',
  ['In the order they are likely to be used', 'Randomly, since the surgeon chooses each one', 'By packet color, from light to dark shades', 'In a pile, still sealed in their boxes'],
  ['Arranging sutures in order of use speeds passing.', 'Random placement slows the case.', 'Color isn’t the organizing principle.', 'Boxes aren’t opened onto the field.'],
  'Organize the back table logically and consistently, in order of use.', ref('case preparation'));
q(N, 2, 'Two basins on the back table contain saline and sterile water. What should the scrub do?',
  ['Label each basin with its contents', 'Remember which is which without labels', 'Use the same basin for both fluids', 'Ask the circulator which is which later'],
  ['Every solution on the field is labeled, including those in basins.', 'Memory fails and causes errors.', 'Mixing defeats the purpose.', 'The scrub must know at all times.'],
  'Label all containers of solutions and medications on the field.', AORN('medication safety'));
q(N, 1, 'Where should sharps be kept on the field during setup?',
  ['In a needle counter or sharps container', 'Loose on the Mayo stand under a towel', 'In the basin with the warm saline', 'In a pile with the clean counted sponges'],
  ['A needle counter contains sharps safely and helps the count.', 'Loose sharps under towels cause injuries and loss.', 'Sharps in basins are hidden.', 'Sharps mixed with sponges cause injury.'],
  'Contain sharps in a counter or container from the start of setup.', ref('sharps safety'));
q(N, 2, 'Which items should be ready first on the Mayo stand for draping the patient?',
  ['Towels and towel clips, in order of use', 'Closing sutures and the disposable skin stapler', 'The dressing supplies and the adhesive tape', 'The specimen containers and labels'],
  ['Draping comes first, so towels and clips are ready on top.', 'Closing items come last.', 'Dressings come last.', 'Specimen items aren’t needed for draping.'],
  'Set up in the sequence of the procedure: draping items first.', ref('case preparation'));
q(N, 1, 'After the suction tubing is connected on the field, how is the suction tested?',
  ['Suction a little sterile saline or water through it', 'Hold the tip against the scrub’s gloved palm to feel it', 'Wait until the surgeon first uses it on the patient', 'Ask the circulator to look at the suction canister'],
  ['Drawing fluid through the tip confirms it works before the case starts.', 'Suctioning the glove can damage it.', 'Testing during surgery is too late.', 'Looking at the canister doesn’t test the tip.'],
  'Test suction on the field before the incision.', ref('case preparation'));
q(N, 1, 'What should be ready on the back table for any tissue removed?',
  ['A specimen container or cup marked for specimens', 'A dry sponge on which to place the specimen', 'The kick bucket on the floor next to the scrub’s feet', 'A towel folded neatly on the corner of the Mayo stand'],
  ['A designated specimen container keeps the tissue safe and separate.', 'Specimens on sponges can be thrown away.', 'The kick bucket is for used sponges.', 'Towels aren’t specimen containers.'],
  'Have a designated, labeled place for specimens on the back table.', AORN('specimen management'));
q(N, 1, 'How are the patient drapes stacked on the back table?',
  ['In order of use, with the first drape on top', 'With the largest drape on the top of the pile', 'In any order, since all drapes go on the patient', 'Unfolded flat, so that each can be seen clearly'],
  ['Stacking in order of use lets the scrub hand them up in sequence.', 'Size isn’t the order.', 'The order affects how smoothly draping goes.', 'Drapes are kept folded for correct application.'],
  'Stack drapes in the order they will be applied.', ref('draping'));
q(N, 2, 'Why are suture packets usually opened onto the field only as they are needed?',
  ['To avoid waste and make needle counts easier', 'Because packets can’t be sterilized in a group', 'Because the surgeon must open each one personally', 'Because suture loses strength once it is unpacked'],
  ['Opening only what is needed reduces waste and the number of needles to track.', 'Packets come sterile; batch sterilization isn’t the issue.', 'The circulator opens them, not the surgeon.', 'Opening doesn’t immediately weaken most sutures (gut is the exception and is used promptly).'],
  'Open suture as needed, while anticipating the next ones.', ref('case preparation'));

write('preop-b8');
