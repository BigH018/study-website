// Run from repo root: node scripts/authoring/preop-b3.mjs content-batches
// Preop batch 3: I.A.11 package integrity and expiration (9), I.A.12 opening sterile supplies (10),
// I.A.13 surgical scrub (9).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';

// ───────── I.A.11 Check packages for sterile integrity and expiration (9)
let T = 'I.A.11';
q(T, 1, 'What does "event-related sterility" mean?',
  ['An item stays sterile until something happens to compromise its package', 'An item stays sterile for exactly 30 days after it has been processed', 'An item is sterile only if it is used during the same surgical event or case it was made for', 'An item becomes sterile once its external indicator changes color'],
  ['Under event-related sterility, shelf life depends on events (tears, moisture, drops, poor storage), not on a fixed date.', 'There is no fixed universal shelf life; time alone does not make an intact package unsterile.', 'This is not what the term means.', 'An indicator change shows exposure to a process; it does not by itself prove sterility.'],
  'Event-related sterility: a package stays sterile until an event compromises it.', `${F}, sterile storage – event-related sterility`);
q(T, 2, 'The external chemical indicator tape on a wrapped tray has changed color. What does this tell you?',
  ['The package was exposed to the sterilization process, not that it is sterile', 'The contents are definitely sterile and ready to be used on the field', 'The package is past its expiration date and has to be reprocessed', 'The biological indicator for that sterilizer load has already been read as negative'],
  ['External (process) indicators only distinguish processed from unprocessed packages; they do not prove sterility.', 'An indicator change alone cannot prove sterility; conditions inside the package and its integrity also matter.', 'Indicator tape has nothing to do with expiration.', 'Biological indicator results come from separate monitoring, not the tape.'],
  'External chemical indicators show that a package went through a process, not that it is sterile.', `${F}, sterilization monitoring`);
q(T, 2, 'A wrapped tray comes out of storage with a water stain on the wrapper. What should you do?',
  ['Consider it contaminated and replace it, because moisture can carry organisms in', 'Use it if the stain has dried, because only wet packages are a problem', 'Use it, provided the internal indicator inside the tray has changed to the correct color', 'Dry the wrapper with a towel and then open the tray onto the sterile field'],
  ['A water stain shows the wrap was wet; moisture can wick organisms through (strike-through), so the item is considered contaminated.', 'Once wet, the barrier may have been breached, even after drying.', 'The internal indicator shows process exposure, not that the barrier stayed intact.', 'Drying the outside does not restore sterility.'],
  'Wet or water-stained packages are considered contaminated because of strike-through.', `${F}, sterile storage – package integrity`);
q(T, 2, 'Which check is the scrub responsible for when opening a rigid sterilization container?',
  ['Checking the internal chemical indicator and that the filter is intact and dry', 'Checking that the container is still warm from the sterilizer cycle', 'Checking that the outer lid is clean, then placing the lid on the back table to hold instruments', 'Checking the biological indicator inside before using any instruments'],
  ['The scrub checks the internal indicator and inspects the filter (dry, intact, correctly placed) before using the contents.', 'Warmth is not an acceptable check and can mean wet contents.', 'The outer lid is not sterile and never goes onto the sterile field.', 'Biological indicators are in process challenge packs, not routine trays.'],
  'Rigid container checks include intact locks and filters and the internal chemical indicator.', `${F}, rigid sterilization containers`);
q(T, 1, 'What does the circulator check first on a sterile package before opening it?',
  ['That the package is intact, dry, properly sealed and has a changed indicator', 'That the package is heavy enough to hold the right number of items', 'That the package was the last one placed on the storage shelf', 'That the package is cold to the touch, which shows it was not just taken out of the sterilizer'],
  ['Package integrity, dryness, seal and process indicator (and expiration if dated) are checked before opening.', 'Weight does not confirm sterility.', 'Stock is rotated first in, first out, not last in.', 'Temperature is not a sterility check.'],
  'Before opening, check package integrity, seals, dryness, indicator and any expiration date.', `${F}, sterile technique – opening supplies`);
q(T, 2, 'How should sterile supplies be stored to protect their integrity?',
  ['Off the floor and away from the ceiling and sprinklers, in a clean, dry, controlled area', 'Directly on the floor in a clean room, as long as the floor there has been damp-mopped every day', 'Under the sink in the scrub room so that they are close to the operating rooms', 'In an outside storage area where the air circulates freely around the packages'],
  ['Sterile items are stored off the floor, away from ceilings and sprinklers, in a clean, low-traffic, controlled environment.', 'Items on the floor are exposed to cleaning splashes and dust.', 'Areas near sinks expose packages to moisture.', 'Uncontrolled outside areas expose items to dust, moisture and temperature changes.'],
  'Sterile storage is clean, dry, controlled and keeps items off the floor and away from ceilings.', `${AORN}, sterile storage`);
q(T, 2, 'A peel pack has a seal that is partly open at one corner. The contents look clean. What should you do?',
  ['Treat it as contaminated and get a replacement, because the seal is broken', 'Use it, as long as the item inside the pack has not slid down to touch the open corner', 'Tape the corner closed and present the item to the scrub as normal', 'Ask the scrub to inspect the item and decide whether to use it'],
  ['A broken seal means the barrier is open, so the item cannot be considered sterile.', 'Whether the item touched the corner is irrelevant; the barrier is breached.', 'Tape does not restore a sterile barrier.', 'No one can judge sterility by eye; the package rules decide.'],
  'Any breach in a peel-pack seal means the item is not sterile.', `${F}, sterile packaging`);
q(T, 3, 'During setup, a sterile package slips off the circulator’s hands and lands on the floor. Its impervious wrapper is intact. What is the best action?',
  ['Follow facility policy on dropped items; when in doubt, consider it contaminated', 'Always open it anyway, because the floor never contaminates an intact wrapper', 'Always throw the item itself away for good, even if it is undamaged and in perfect working order', 'Open it onto the field and ask the surgeon whether it can still be used'],
  ['A drop is an event; facilities set policy for dropped packages, and the safe rule of thumb is "if in doubt, it is contaminated".', 'Dropping can damage seals or wrappers in ways not seen; it is not automatically safe.', 'The item can usually be reprocessed rather than discarded.', 'The surgeon cannot judge sterility once it is opened onto the field.'],
  'Dropped packages are handled by policy; if sterility is in doubt, the item is considered contaminated.', `${AORN}, sterile technique – event-related sterility`);
q(T, 1, 'Which supplies are used first when stock is rotated?',
  ['The oldest items, by date of processing (first in, first out)', 'The newest items, since they have the most recent processing', 'The items closest to the floor, since they get dusty soonest', 'The items closest to the door, since they are easiest to reach'],
  ['First in, first out keeps older stock moving so it is used before it is damaged or expires.', 'Using new stock first leaves old items to age on the shelf.', 'Items should not be stored near the floor at all.', 'Ease of reach is not a stock-rotation rule.'],
  'Sterile stock is rotated first in, first out.', `${F}, sterile storage`);

// ───────── I.A.12 Open sterile supplies with aseptic technique (10)
T = 'I.A.12';
q(T, 2, 'The circulator is opening a large wrapped pack on a table. Which flap is opened first?',
  ['The flap farthest from the circulator, so they never reach across a sterile area', 'The flap closest to the circulator, so the far flaps stay covered longest', 'Either side flap first, then the near flap, then the far flap last', 'All four flaps at once, by pulling the four corners together toward the circulator’s body'],
  ['Opening the far flap first means the circulator never reaches over exposed sterile contents; the near flap is opened last.', 'Opening the near flap first means later reaching over the exposed sterile inside to open the far flap.', 'Opening the far flap last also means reaching over the sterile field.', 'Pulling all flaps together risks contaminating the contents.'],
  'Wrapped packs are opened far flap first, then the sides, then the near flap last.', `${F}, sterile technique – opening supplies`);
q(T, 2, 'How should the circulator open a peel pack containing a scalpel blade?',
  ['Peel it back and present the blade to the scrub, who takes it directly', 'Flip the blade onto the middle of the back table from across the room', 'Drop the blade straight into a basin of sterile water on the field', 'Peel it open and let the scrub reach into the pack to pull the blade'],
  ['Sharp and heavy items are presented to the scrub, not flipped, so they do not puncture or slide off the field.', 'Flipping a sharp from a distance can puncture the drape or land out of the field.', 'Dropping items into a basin can splash and puncture.', 'The scrub should not reach into a package held by a nonsterile person, as the gloves may touch the unsterile edges.'],
  'Sharp or heavy items are presented directly to the scrub, not tossed onto the field.', `${F}, sterile technique – opening supplies`);
q(T, 1, 'What part of a sterile wrapper laid open on a table is considered unsterile?',
  ['The edges and the part hanging below the tabletop', 'The center of the wrapper under the instrument tray', 'Only the inside surface of the wrapper on the table', 'The whole wrapper, as soon as it has been opened'],
  ['Only the tabletop surface is sterile; the edges (about 1 inch) and anything below table level are considered unsterile.', 'The center of the opened wrapper remains sterile.', 'The inside surface is the sterile surface.', 'The opened wrapper surface on the table stays sterile.'],
  'On a draped table, only the top surface is sterile; the edges and the overhang are not.', `${F}, principles of sterile technique`);
q(T, 2, 'The circulator is pouring sterile saline into a basin on the back table. Which technique is correct?',
  ['Pour slowly from a low height close to the table edge, without the bottle touching the basin', 'Hold the bottle high over the basin and pour quickly so the saline does not splash', 'Rest the lip of the bottle on the edge of the basin to steady it while pouring', 'Pour half, recap the bottle and keep the rest of the saline for the next case in that room'],
  ['Slow, controlled pouring near the edge avoids splashing (which causes strike-through) and keeps the unsterile bottle off the basin.', 'Pouring from high and fast causes splashing and wet drapes.', 'The bottle exterior is unsterile and must not touch the sterile basin.', 'Once opened, the bottle is used up or discarded; it is not recapped for later.'],
  'Solutions are poured slowly and close to the edge, without the bottle touching the sterile container; opened bottles are not recapped.', `${F}, sterile technique – dispensing solutions`);
q(T, 2, 'Why is a sterile field never left unattended once it is set up?',
  ['Contamination could happen without anyone seeing it, so sterility can no longer be assured', 'Supplies on the field could be taken by other staff for use in another procedure', 'The sterile drapes on the tables could dry out and stop working as barriers', 'The surgical lights over the field could overheat the instruments lying on the back table'],
  ['Sterility depends on observation; an unwatched field cannot be confirmed sterile.', 'Theft is not the reason; sterility assurance is.', 'Dry drapes are not a problem; wet drapes are.', 'Lights do not overheat instruments on the back table.'],
  'A sterile field must be continuously monitored; an unattended field is considered contaminated.', `${AORN}, sterile technique`);
q(T, 1, 'How far should a nonsterile team member stay from the sterile field?',
  ['At least 12 inches (about 30 cm)', 'At least 1 inch (about 2.5 cm)', 'At least 3 inches (about 8 cm)', 'At least 6 feet (about 1.8 m)'],
  ['Nonsterile staff keep at least 12 inches away so that they do not touch or lean over the field.', 'One inch is far too close to avoid contact.', 'Three inches is still too close.', 'Six feet is not required and would make the circulator’s work impossible.'],
  'Nonsterile personnel stay at least 12 inches (30 cm) from the sterile field.', `${F}, principles of sterile technique`);
q(T, 3, 'While opening a small wrapped item, the circulator accidentally brushes the inside of the wrapper with a bare hand. What should happen?',
  ['The item is considered contaminated and a new one is opened', 'The item is used, because only the outside of the item matters', 'The item is wiped with alcohol and handed to the scrub as normal', 'The scrub takes it and changes gloves after placing it on the field'],
  ['Touching the sterile inner surface contaminates the package; a new item is opened.', 'The inner wrapper surface is sterile and has been contaminated.', 'Wiping with alcohol does not make it sterile.', 'Changing gloves after handling does not solve the contaminated item.'],
  'If the sterile inside of a package is touched by a nonsterile hand, the contents are considered contaminated.', `${F}, principles of sterile technique`);
q(T, 2, 'How should the circulator hold a small wrapped package while opening it for the scrub?',
  ['Open the flaps away from the item and hold them back so they cannot fall onto it', 'Hold the item through the wrapper and shake the item out onto the field', 'Open the flaps toward the item so it stays covered until the last moment', 'Let the flaps hang loose around the hand so the scrub can lift the item out over them'],
  ['Flaps are secured in the hand so no unsterile part can touch the item or the scrub’s gloves.', 'Shaking items loose is uncontrolled and can contaminate.', 'Flaps opened toward the item would touch it with the outside surface.', 'Loose flaps can brush the item or the scrub’s gloves.'],
  'When opening small packages in the hand, the flaps are secured so they cannot touch the item.', `${F}, sterile technique – opening supplies`);
q(T, 3, 'A circulator flips a suture packet onto the back table, and it lands so that half of it hangs over the edge. What should the scrub do?',
  ['Consider the packet contaminated and ask for a new one', 'Pull the packet fully onto the table and use it', 'Use it if the part hanging over the edge is short', 'Ask the circulator to push it back onto the table with a clean hand'],
  ['Anything that falls over the edge of a sterile table is considered contaminated, because the edge and below are unsterile.', 'Pulling it back drags contamination onto the field.', 'Any part over the edge is contaminated, whatever the length.', 'A nonsterile person touching it contaminates it further.'],
  'Items that fall over the edge of a sterile table are considered contaminated.', `${F}, principles of sterile technique`);
q(T, 1, 'Who opens the outer wrapper of the back-table pack at the start of a setup?',
  ['A nonsterile team member, such as the circulator, using aseptic technique', 'The scrub, after gowning and gloving, by reaching for its edges', 'The surgeon, once the time out has been completed for the case', 'The anesthesia provider, who is responsible for the room setup before the patient arrives'],
  ['The outer wrapper is handled by a nonsterile person; the scrub works only with sterile surfaces.', 'Sterile gloves must not touch the unsterile outer wrapper.', 'Setup is done long before the surgeon or the time out.', 'Room setup is not the anesthesia provider’s role.'],
  'Nonsterile team members open outer wraps; sterile team members handle only sterile surfaces.', `${F}, sterile technique – opening supplies`);

// ───────── I.A.13 Surgical scrub (9)
T = 'I.A.13';
q(T, 1, 'During a surgical scrub, how are the hands held?',
  ['Above the elbows, so water runs off the elbows', 'Below the elbows, so water runs off the fingers', 'Level with the shoulders, pointing at the ceiling', 'Down at the sides, so the arms stay relaxed'],
  ['The hands are kept higher than the elbows so water flows from the cleanest area (hands) to the less clean (elbows).', 'Water running down to the fingers carries organisms from the arms to the hands.', 'There is no need to hold them that high, and it can be tiring and splash.', 'Hands at the sides risk touching the scrub top and let water run to the hands.'],
  'During the surgical scrub, the hands are held above the elbows.', `${F}, surgical scrub`);
q(T, 2, 'Before the first surgical scrub of the day, what extra step is taken?',
  ['Clean under the nails with a nail cleaner under running water', 'Apply hand lotion so that the antiseptic does not dry the skin', 'Put on sterile gloves so the hands stay clean during the scrub', 'Rinse the hands with alcohol before wetting them with water'],
  ['Debris under the nails holds many organisms, so the nails are cleaned under running water before the first scrub of the day.', 'Lotion can interfere with antiseptics and is not part of the scrub.', 'Gloves are put on after the scrub, not before.', 'Alcohol rinsing is not a pre-scrub step.'],
  'The first scrub of the day includes cleaning under the nails with a nail cleaner.', `${AORN}, surgical hand antisepsis`);
q(T, 2, 'During a timed surgical scrub, your fingers touch the faucet. What should you do?',
  ['Repeat the scrub on the contaminated hand, adding time or strokes as policy states', 'Rinse the hand under running water and carry on with the scrub as before', 'Finish the scrub, since gloves will cover the contaminated part afterwards', 'Dry the hand with a sterile towel, then gown and glove as usual for the start of the case'],
  ['Touching a nonsterile surface during the scrub contaminates the hand, so that part of the scrub is repeated per policy.', 'Rinsing alone does not remove the contamination added by the faucet.', 'Gloves can fail; the scrub must be completed properly.', 'The contaminated hand would contaminate the towel and gown.'],
  'If the hands touch anything unsterile during the scrub, the scrub is repeated for that area.', `${F}, surgical scrub`);
q(T, 1, 'What is the goal of the surgical scrub?',
  ['To remove debris and transient organisms and reduce resident flora', 'To make the skin of the hands and forearms completely sterile', 'To kill every organism on the hands for the whole procedure', 'To soften the skin of the hands so that it does not crack under the sterile gloves'],
  ['The scrub removes soil and transient organisms and reduces resident flora to a minimum; skin cannot be sterilized.', 'Skin can never be made sterile.', 'Some resident organisms survive and regrow, which is one reason gloves are worn.', 'Skin conditioning is not the goal.'],
  'The surgical scrub reduces skin organisms but cannot make skin sterile.', `${F}, surgical scrub`);
q(T, 2, 'Which items are put on before starting the surgical scrub?',
  ['Mask, head cover and protective eyewear', 'Sterile gown and gloves', 'Lead apron, sterile gown and gloves', 'Sterile gloves only, then the scrub'],
  ['The mask, cap and eyewear are adjusted before scrubbing, because they cannot be touched with clean hands afterwards.', 'Gown and gloves come after the scrub.', 'A lead apron goes on before scrubbing, but the gown and gloves come after.', 'Gloves come after the scrub.'],
  'Mask, head cover and eye protection go on before the scrub; gown and gloves after.', `${F}, surgical scrub`);
q(T, 2, 'A scrub uses an alcohol-based surgical hand rub (waterless scrub). Which step is correct?',
  ['Apply it as the maker directs and let it dry completely before gowning', 'Rub until the hands feel tacky, then gown at once while still wet', 'Dry the hands with a sterile towel straight after applying the rub', 'Use it only on the fingertips, since the forearms are covered later'],
  ['The product is applied to clean, dry hands and forearms in the amount and for the time the maker specifies, then left to dry fully.', 'Gowning with wet alcohol is unsafe (flammable) and reduces its effect.', 'Towel drying removes the product before it has worked.', 'The hands and forearms are both treated.'],
  'Alcohol-based surgical hand rubs are used as directed and allowed to dry completely before gowning.', `${AORN}, surgical hand antisepsis`);
q(T, 3, 'At the start of the day, a scrub wants to use an alcohol-based surgical hand rub. Their hands are not visibly soiled. What should they do first?',
  ['Wash hands and forearms with soap and water, clean the nails and dry fully', 'Apply the rub straight away, since washing first would weaken the product', 'Scrub with a brush for five minutes, then apply the rub while still wet', 'Apply lotion to the skin to prevent the alcohol from drying it out'],
  ['A prewash with soap and water and nail cleaning (as most makers direct) removes soil; the hands must be dry before the rub.', 'Most products require a prewash, especially at the first scrub of the day.', 'Applying alcohol rub to wet skin dilutes it.', 'Lotion is not part of the procedure and can interfere.'],
  'Before an alcohol-based surgical rub, hands are washed, nails cleaned and the skin dried.', `${AORN}, surgical hand antisepsis`);
q(T, 2, 'After the scrub, how should the hands and arms be dried with the sterile towel?',
  ['From the fingertips toward the elbow, using one end of the towel for each arm', 'From the elbow toward the fingertips, using the whole towel for both arms', 'By patting both arms at once with the towel folded over the forearms', 'By rubbing back and forth along the whole length of each arm to dry it quickly'],
  ['Drying moves from the cleanest area (fingers) to the less clean (elbow), and a different part of the towel is used for each arm.', 'Moving from elbow to fingers carries organisms toward the hands.', 'Using one towel area for both arms transfers organisms.', 'Back-and-forth rubbing returns to cleaner areas with a used part of the towel.'],
  'Dry from the fingertips to the elbow, with a separate end of the towel for each arm.', `${F}, gowning and gloving`);
q(T, 3, 'A scrub has a small open cut on one finger. What is the appropriate action?',
  ['Report it, since open skin lesions may mean not scrubbing until it heals', 'Cover it with a bandage and scrub as normal, because gloves protect it', 'Scrub with extra force on the cut so the antiseptic cleans it thoroughly', 'Wear three pairs of gloves so blood cannot reach the cut during the case'],
  ['Breaks in the skin harbour organisms and expose the scrub to blood; they are reported, and staff may not scrub until healed.', 'A bandage under gloves is not acceptable for scrubbing with an open lesion.', 'Scrubbing open skin harder damages it more.', 'Extra gloves do not remove the infection risk from the lesion.'],
  'Open skin lesions are reported and may stop a team member from scrubbing until healed.', `${AORN}, surgical hand antisepsis`);

write('preop-b3');
