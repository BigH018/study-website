// Run from repo root: node scripts/authoring/preop-b4.mjs content-batches
// Preop batch 4: I.A.14 gown and glove – closed gloving (9), I.A.15 drape Mayo and back table (6),
// I.A.16 secondary Mayo / bowel technique (4), I.A.17 assemble and set up instruments and supplies (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';

// ───────── I.A.14 Don gown and gloves – closed gloving (9)
let T = 'I.A.14';
q(T, 1, 'Which part of a sterile gown is considered sterile once it is on?',
  ['The front from chest to the level of the sterile field, and the sleeves to the cuffs', 'The whole gown, including the back, as long as the wearer stays scrubbed in', 'Only the sleeves, since the gloved hands and the forearms are what touch the sterile field', 'The front from the neck down to the floor, including the shoulders and back'],
  ['Only the front from chest to sterile-field level and the sleeves (from about 2 inches above the elbow to the cuff) are considered sterile.', 'The back cannot be watched, so it is never considered sterile, even with a wraparound gown.', 'The front of the gown down to field level is also sterile.', 'The neckline, shoulders, back and area below field level are not sterile.'],
  'Gowns are sterile in front from chest to field level and on the sleeves from 2 inches above the elbow to the cuff.', `${F}, gowning and gloving`);
q(T, 2, 'In closed gloving, where are the scrub’s hands while the gloves are put on?',
  ['Inside the gown sleeves, so bare skin never touches the outside of the gloves', 'Through the cuffs, so the fingers can grip and pull on each glove securely', 'Through the cuff of one sleeve only, so that hand can help glove the other', 'Behind the back, while the circulator places each glove on the scrub’s hands'],
  ['The hands stay inside the sleeves; the glove is manipulated through the fabric so the skin never touches its outside.', 'Pushing the hands through the cuffs before gloving is open gloving and exposes skin.', 'Both hands stay inside the sleeves until each is gloved.', 'The circulator does not touch sterile gloves, and the hands stay in front.'],
  'In closed gloving the hands stay inside the gown sleeves until they are inside the gloves.', `${F}, closed gloving`);
q(T, 2, 'How does the scrub pick up a folded sterile gown to put it on?',
  ['By grasping the folded gown at the neckline and lifting it clear of the table', 'By grasping the outside of the sleeve and shaking the gown open over the table', 'By picking it up from the bottom hem and letting it unfold upward', 'By asking the circulator to hold it open for the scrub to step into'],
  ['The gown is folded inside-out; the scrub lifts it by the inside neckline, steps back and lets it unfold away from the table.', 'Touching the outside with damp hands and shaking it over the table risks contamination.', 'Lifting from the hem lets the gown drag over unsterile areas.', 'The circulator does not touch the sterile gown; they pull it on from inside and tie the back.'],
  'The gown is lifted from the inside at the neck and allowed to unfold away from the table.', `${F}, gowning and gloving`);
q(T, 3, 'During a case, the scrub’s outer glove is torn on a bone edge. Which way of replacing it keeps sterile technique?',
  ['The circulator pulls off the glove; another sterile member then gloves the scrub', 'The scrub uses closed gloving again, sliding the hand back up inside the sleeve', 'The scrub pulls the torn glove off with the other gloved hand and drops it on the floor', 'The scrub tapes the tear closed and finishes the case, then changes gloves'],
  ['After the cuff has been exposed, closed gloving is no longer possible; the circulator removes the glove and a sterile member assists gloving (or open technique is used).', 'Once the hand has passed through the cuff, the cuff is considered contaminated and closed gloving cannot be repeated.', 'The scrub’s other hand would touch the unsterile inside of the torn glove.', 'A torn glove is changed immediately; tape is not a fix.'],
  'A torn glove is removed by the circulator, and the scrub is regloved by a sterile member (assisted gloving).', `${F}, gowning and gloving – glove change`);
q(T, 2, 'Why is the back of a sterile gown never considered sterile, even with a wraparound gown?',
  ['The wearer cannot see it, so its sterility cannot be monitored', 'It is made of thinner fabric that lets bacteria pass straight through', 'It touches the circulator’s hands when the gown ties are fastened', 'It is the only part of the gown that is not put through sterilization'],
  ['Sterility depends on observation; the back cannot be watched by the wearer.', 'The fabric of the back is not the reason; the gown is often the same material.', 'The circulator ties the inner ties, but that is not the main reason the back is unsterile.', 'The whole gown is sterilized.'],
  'The back of a gown is considered unsterile because it cannot be observed.', `${F}, principles of sterile technique`);
q(T, 2, 'How is the outer wraparound tie of a sterile gown secured?',
  ['The scrub passes the tie card to a sterile member or circulator, turns and takes the tie back', 'The scrub reaches behind the back to find the tie and fastens it without help', 'The circulator fastens the outer tie with bare hands behind the scrub’s back while the scrub stands still', 'The scrub leaves it untied, because the back of the gown is not sterile'],
  ['The tie card (or a sterile team member) lets the scrub turn while the tie stays sterile, then tie it at the side.', 'Reaching behind risks contaminating the gloves on the unsterile back.', 'The circulator may hold the card but must not touch the sterile tie with bare hands.', 'Untied gowns flap open and can contaminate the field.'],
  'The outer tie is passed using the card, the scrub turns, then ties it at the side front.', `${F}, gowning and gloving`);
q(T, 1, 'Where should the scrub keep their hands once gowned and gloved?',
  ['In front, between chest and waist, and within sight', 'Folded under the arms, in the axillae', 'Behind the back, away from the field', 'Hanging down at the sides, resting by the thighs'],
  ['Gloved hands stay in front of the body, above the waist and in view, so they stay in the sterile zone.', 'The axillae are not sterile and are a friction area.', 'The back is not sterile.', 'Below waist or table level is not sterile.'],
  'Gloved hands are kept in front, above waist level and in view.', `${F}, principles of sterile technique`);
q(T, 3, 'A gloved and gowned scrub notices a small wet spot on the sleeve of their gown from a splash. What should they do?',
  ['Have the gown changed, since moisture can wick organisms through to the sleeve', 'Ignore it, because only the front of the gown needs to stay dry during a case', 'Cover the spot with a sterile towel and carry on with the procedure as before', 'Wipe the spot dry with a lap sponge from the field so that the wet area does not spread'],
  ['A wet area can allow strike-through (wicking of organisms through the fabric), so the area is considered contaminated and changed.', 'The sleeves are part of the sterile zone.', 'Covering the spot does not stop organisms that have already wicked through the fabric; the gown is changed.', 'Wiping does not reverse strike-through.'],
  'Moisture that soaks through a gown can carry organisms (strike-through); the gown is changed.', `${AORN}, sterile technique – strike-through`);
q(T, 2, 'Why do many scrubs wear a colored inner glove under a standard outer glove?',
  ['A puncture in the outer glove shows up as a colored patch, so it is seen quickly', 'The colored glove is thicker and stops needles from passing through the gloves', 'The colored glove keeps latex from the outer glove away from the skin', 'Colored gloves let the circulator tell the scrub and the surgeon apart easily during the case'],
  ['A perforation indicator system makes holes visible when fluid enters between the layers.', 'Inner gloves are not designed to stop needles.', 'Both gloves are usually latex-free in modern ORs; that is not the purpose.', 'Role identification is not the reason.'],
  'Perforation indicator systems make outer-glove holes easy to see.', `${AORN}, double gloving`);

// ───────── I.A.15 Drape Mayo stand and back table (6)
T = 'I.A.15';
q(T, 2, 'How does the scrub protect their gloved hands while draping the Mayo stand?',
  ['By placing the hands inside the folded cuff of the Mayo cover', 'By holding the Mayo cover by its outside edges at arm’s length', 'By asking the circulator to pull the cover onto the stand', 'By wearing a third glove that is removed after draping'],
  ['The folded cuff shields the gloves from touching the unsterile stand as the cover slides on.', 'Holding the edges leaves the gloves exposed to the unsterile frame.', 'The circulator does not handle the sterile cover.', 'Extra gloves are not part of standard draping technique.'],
  'The Mayo cover’s cuff protects the gloves as it slides over the unsterile stand.', `${F}, draping the Mayo stand`);
q(T, 1, 'The scrub is opening the folded drape over the back table. How are the gloved hands protected as the drape unfolds?',
  ['By cuffing the hands inside the top fold of the drape as it is opened', 'By keeping both hands flat on top of the drape and pushing it outward', 'By dropping the drape onto the table from shoulder height to open it', 'By holding the drape only by its lowest corners as it falls to the floor'],
  ['Cuffing the hands under the folded edge keeps the gloves covered while the drape is opened over the unsterile table edges.', 'Pushing the drape outward brings the gloves close to the unsterile table edge.', 'Dropping the drape is uncontrolled and can let it touch unsterile areas.', 'The lowest corners hang below table level, which is not sterile.'],
  'When draping a table, the scrub cuffs the drape over the gloved hands to protect them.', `${F}, draping the back table`);
q(T, 2, 'Why are towels often placed on top of the draped Mayo tray?',
  ['To add a layer that cushions instruments and absorbs moisture', 'To hide sharp instruments from the surgeon’s view during passing', 'To keep the instruments warm for the duration of the procedure', 'To mark which side of the tray belongs to the scrub and surgeon'],
  ['Towels reinforce the drape, stop instruments sliding, and help absorb moisture that could cause strike-through.', 'Instruments are not hidden; towels are not for concealment.', 'Towels do not meaningfully warm instruments.', 'Towels are not used as markers of ownership.'],
  'Towels reinforce Mayo and table drapes and absorb moisture.', `${F}, draping the Mayo stand`);
q(T, 2, 'While draping the back table, the scrub’s gown touches the unsterile edge of the table. What should happen?',
  ['The gown is considered contaminated in that area and is changed', 'Nothing, because the edge of the table is sterile before draping', 'The scrub wipes the gown with a sterile towel before going on', 'The scrub reinforces that part of the gown with a sterile sleeve'],
  ['Contact with an unsterile surface contaminates the gown; the scrub is regowned (and regloved) as needed.', 'The undraped table is not sterile.', 'Wiping does not remove contamination.', 'A sleeve does not fix contamination of the gown itself; the gown is changed.'],
  'Any contact between the sterile gown and an unsterile surface contaminates it.', `${F}, principles of sterile technique`);
q(T, 3, 'The Mayo stand has been draped and set up. When should it be moved over the patient?',
  ['After the patient is draped, at a height just above the patient without touching them', 'Before the patient is draped, so the drapes can be placed over the stand', 'Before the patient enters the room, so it is in place for the time out', 'After the skin incision has been made, once the surgeon asks for the first instrument from it'],
  ['The Mayo stand is moved over the patient after draping, adjusted so it clears the patient and does not press on them.', 'Moving it before draping risks contaminating it and gets in the way of draping.', 'It cannot be over the patient before the patient is on the table and draped.', 'It should already be in position, ready for the incision.'],
  'The Mayo stand comes over the patient after draping, positioned just above without pressure.', `${F}, draping and setup`);
q(T, 1, 'Who usually drapes the Mayo stand during the setup?',
  ['The scrub, after gowning and gloving', 'The circulator, using sterile transfer forceps', 'The surgeon, after scrubbing and gowning', 'The anesthesia provider, before induction'],
  ['The gowned and gloved scrub drapes the Mayo stand during the sterile setup.', 'The circulator is not sterile and does not drape sterile equipment.', 'The surgeon is not responsible for the setup.', 'Anesthesia is not involved in the sterile setup.'],
  'The gowned and gloved scrub drapes the Mayo stand.', `${F}, draping the Mayo stand`);

// ───────── I.A.16 Secondary Mayo / bowel technique (4)
T = 'I.A.16';
q(T, 2, 'What is the purpose of "bowel technique" during a bowel resection?',
  ['To keep instruments that touched the bowel lumen away from the clean closing setup', 'To make the bowel anastomosis faster by using two sets of the same instruments', 'To allow the scrub to reuse contaminated instruments at the end of the case', 'To make sure the bowel stays moist by keeping a separate basin of saline'],
  ['Instruments used on the open bowel are contaminated; they are kept separate and not used to close, reducing wound infection.', 'Speed is not the reason for the separate setup.', 'Contaminated instruments are removed, not reused for closure.', 'Moist packs are used, but that is not what bowel technique means.'],
  'Bowel technique isolates contaminated instruments so they are not used for closure.', `${F}, gastrointestinal surgery – bowel technique`);
q(T, 2, 'At the end of the anastomosis in a colon resection, which action is part of bowel technique?',
  ['Remove the contaminated instruments and have the team change gloves before closing', 'Rinse the contaminated instruments in saline and put them back on the Mayo stand', 'Keep the same instruments, but wipe them with a sterile towel before closing', 'Use the contaminated instruments for closing, because they will be resterilized'],
  ['Contaminated instruments are taken off the field, and gloves (and sometimes gowns and drapes) are changed before closure.', 'Rinsing does not decontaminate instruments.', 'Wiping does not remove contamination.', 'Using them to close would carry bowel organisms into the wound.'],
  'After the anastomosis, contaminated items are removed and the team changes gloves before closing.', `${F}, gastrointestinal surgery – bowel technique`);
q(T, 3, 'A combined abdominal–perineal resection is planned. Why are two separate setups used?',
  ['The perineal part is contaminated, so its instruments must not mix with the abdominal setup', 'Two setups mean the scrub never needs to count the instruments during the case', 'The perineal team uses smaller sutures that are kept on a separate setup', 'The abdominal setup is kept unopened as a backup in case the first setup becomes contaminated'],
  ['The perineal field is contaminated, so its instruments are kept separate to avoid carrying organisms into the abdomen.', 'All setups are still counted.', 'Suture size is not the reason for separate setups.', 'Both setups are used; neither is just a backup.'],
  'Clean and contaminated parts of a combined procedure have separate setups so instruments do not cross over.', `${F}, colorectal surgery`);
q(T, 3, 'After a tumor is removed in a cancer resection, the surgeon asks for "clean instruments" before closing. What is the reason?',
  ['To avoid carrying tumor cells from the specimen area into other tissues', 'To make sure all instruments are counted before the final closing count', 'To prevent the tumor specimen from being damaged by used instruments', 'To give the instruments used on the tumor time to cool down before reuse'],
  ['Instruments that touched the tumor may carry cells; changing to clean instruments (and gloves) reduces the risk of seeding.', 'Counting is separate and is not the reason.', 'The specimen is already removed.', 'Heat is not the reason.'],
  'Changing instruments after tumor removal reduces the risk of seeding tumor cells.', `${F}, oncology – tumor isolation technique`);

// ───────── I.A.17 Assemble and set up sterile instruments and supplies (8)
T = 'I.A.17';
q(T, 1, 'How should a blade be loaded onto a knife handle?',
  ['With a needle holder, never with the fingers', 'With the fingers, holding the blade by its back', 'With a hemostat, pointing the blade toward the scrub', 'With a sponge, to protect the fingers from the edge'],
  ['Loading with a needle holder keeps the fingers away from the edge and gives a secure grip.', 'Using the fingers risks a cut.', 'The blade should point away from the scrub, and a hemostat grips poorly.', 'A sponge does not protect the fingers properly.'],
  'Scalpel blades are loaded and removed with a needle holder, not fingers.', `${F}, sharps safety`);
q(T, 2, 'When is the first (baseline) count of sponges, sharps and instruments done?',
  ['Before the incision, by the scrub and circulator together', 'After the incision, once the surgeon has started the case', 'At the end of the case, when the wound is being closed', 'Whenever the circulator has time during the procedure'],
  ['The baseline count before incision gives the starting numbers for all later counts.', 'Counting after the incision may miss items already used.', 'A closing count needs a baseline to compare with.', 'The baseline count is done at a set time, before incision.'],
  'The initial count is done before incision by the scrub and circulator together.', `${AORN}, prevention of retained surgical items`);
q(T, 2, 'How are sponges counted during the initial count?',
  ['Each sponge is separated and counted aloud as both the scrub and circulator watch', 'The package label is read aloud, without separating the sponges inside', 'The scrub counts them silently, then tells the circulator the total', 'The circulator counts them alone from across the room, without the scrub watching the count'],
  ['Sponges are separated and counted aloud, with both team members viewing them at the same time.', 'Packages can contain the wrong number; each sponge is counted.', 'Counts are done aloud together, not by one person.', 'Both people must see the items being counted.'],
  'Counts are done aloud and seen by both the scrub and circulator, with sponges separated.', `${AORN}, prevention of retained surgical items`);
q(T, 3, 'During the initial count, a package labeled "10 sponges" has 11. What should be done?',
  ['Remove the whole package from the field, bag and label it, and keep it out of the count', 'Add the extra sponge to the count, so the total for that package becomes 11', 'Throw away one sponge in the trash and count the other 10 as normal', 'Count it as 10, since the extra sponge will simply be found at the end of the case during closing'],
  ['A package with an incorrect number is removed from the field and isolated so it cannot confuse the count.', 'The package itself is suspect and should not be used.', 'Discarding a sponge in the room’s trash creates confusion later.', 'Counting wrongly guarantees a discrepancy at the end.'],
  'A package with the wrong number of items is removed from the field and kept out of the count.', `${AORN}, prevention of retained surgical items`);
q(T, 2, 'The circulator passes local anesthetic to the field. What must the scrub do next?',
  ['Label the container with the drug name and strength, confirming it with the circulator', 'Leave the container unlabeled, since only one drug is on the field at the moment', 'Label it only if the surgeon plans to inject it, not if it is used topically', 'Label it with the time it was opened, since the drug name is on the vial'],
  ['Every medication on the field is labeled with name and strength (and other details per policy) and verified verbally.', 'All medications are labeled, even if only one is on the field.', 'Route does not change the need to label.', 'The vial stays with the circulator; the field container needs its own label.'],
  'All medications on the sterile field are labeled immediately and verified with the circulator.', `${AORN}, medication safety`);
q(T, 2, 'Why is a neutral zone set up on the field during the setup?',
  ['So sharps are placed and picked up from a set spot, not passed hand to hand', 'So the surgeon has somewhere to rest instruments when they are not needed', 'So the circulator can reach in and add supplies without touching the field', 'So that used sponges are kept separate from clean sponges until the final count'],
  ['A neutral zone allows hands-free passing of sharps, reducing injuries from hand-to-hand transfer.', 'Resting instruments is not its purpose.', 'The circulator never reaches into the sterile field.', 'Used sponges go in a kick bucket or counting system.'],
  'A neutral zone supports hands-free sharps passing to reduce injuries.', `${AORN}, sharps safety`);
q(T, 2, 'How is the back table usually organized during setup?',
  ['In a consistent, logical order so items can be found quickly during the case', 'In the order the packages were opened, from one side to the other', 'With the heaviest instruments placed on the Mayo stand first', 'With every item stacked in the middle of the table to save space for the large basins and trays'],
  ['A consistent layout (often by order of use) lets the scrub find items fast and helps counts.', 'Package order is random and slows the scrub down.', 'The Mayo holds only the immediate instruments, not the heaviest ones.', 'Stacking items makes them hard to find and to count.'],
  'Back tables are set up in a consistent, logical arrangement.', `${F}, sterile setup`);
q(T, 1, 'Which instruments are usually placed on the Mayo stand for the opening of a laparotomy?',
  ['The knife, tissue forceps, hemostats, scissors and sponges', 'The closing sutures, staplers and wound dressings', 'The bowel clamps and anastomosis staplers', 'The self-retaining retractor frame and all of the retractor blades'],
  ['The Mayo stand holds what is needed immediately: scalpel, forceps, hemostats, scissors and sponges for the incision.', 'Closing items are prepared later.', 'Bowel instruments are needed later in the case.', 'Large retractor sets stay on the back table until needed.'],
  'The Mayo stand holds the instruments needed for the opening.', `${F}, sterile setup`);

write('preop-b4');
