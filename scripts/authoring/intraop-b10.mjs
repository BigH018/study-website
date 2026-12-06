// Run from repo root: node scripts/authoring/intraop-b10.mjs content-batches
// Intraop batch 10 (bank doubling, step 9): I.B.1 aseptic technique (25), I.B.2 Standard Precautions (15), I.B.4 counts (25).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [137, 138, 137, 138] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────────── I.B.1 Aseptic technique (25)
let N = 'I.B.1';
q(N, 1, 'A scrub is gowning and gloving themselves at the start of a case. Which gloving method keeps the bare hands from touching the outside of the gown or gloves?',
  ['Closed gloving, with the hands kept inside the sleeves', 'Open gloving, with the hands pushed out of the cuffs', 'Assisted gloving, done by the circulator’s bare hands', 'Gloving first, before the sterile gown is put on'],
  ['In closed gloving the hands never leave the sleeves, so skin never touches the sterile outside of the gown or gloves.', 'Open gloving exposes the hands, so it is used for glove changes and sterile procedures without a gown, not for self-gowning.', 'An unsterile circulator can’t glove a scrub; only a gowned and gloved person can assist.', 'Gloves go on after the gown so they cover the gown cuffs.'],
  'Closed gloving is used when self-gowning; open gloving is for situations without a gown or glove changes by technique.', ref('gowning and gloving'));
q(N, 2, 'Two scrubbed team members need to pass each other behind the Mayo stand. How should they do it?',
  ['Back to back, or front to front', 'Front to back, so one person can keep watching the field', 'Sideways, with both of them holding their hands above their heads', 'One person steps out of the room so the other can pass safely'],
  ['Passing back to back (both unsterile sides) or front to front (both sterile sides) means sterile never meets unsterile.', 'Front to back would bring one person’s sterile front against the other’s unsterile back.', 'Hands above the shoulders leave the sterile zone.', 'Leaving the room is unnecessary and would break the gown’s sterility at the door.'],
  'Sterile persons pass each other back to back or front to front, so sterile surfaces only meet sterile surfaces.', AORN('sterile technique'));
q(N, 1, 'A back table has been draped. Which part of the drape is considered sterile?',
  ['Only the flat top surface of the table', 'The top and the sides down to the floor', 'The top and the first 12 inches over the sides', 'Any part of the drape the scrub can still reach'],
  ['Only the tabletop is sterile; anything hanging over the edge is below the sterile field level.', 'Drape that hangs over the sides is below table level and unsterile.', 'There is no 12-inch sterile overhang; the edge of the top is the boundary.', 'Reach doesn’t decide sterility; table level does.'],
  'A draped table is sterile only at table height. The overhang is considered unsterile.', AORN('sterile technique'));
q(N, 2, 'The circulator is pouring sterile saline into a basin on the back table and has some left in the bottle. What should happen to the remaining saline?',
  ['Discard it; an opened bottle can’t be recapped and poured again', 'Recap it and keep it in the warmer for use later in the same case', 'Recap it and label it with the date and time for the next case', 'Leave it uncapped on the back table so the scrub can pour more'],
  ['Once the cap is off and the lip has been poured over, the contents can’t be kept sterile, so the rest is discarded.', 'Recapping doesn’t restore sterility of the lip and contents.', 'Opened sterile solutions are not saved for another patient.', 'An unsterile bottle never sits on the sterile back table.'],
  'Sterile solutions are poured once: the whole bottle is used or the remainder discarded. Pour slowly, close to the basin, without splashing.', AORN('sterile technique'));
q(N, 2, 'The room is set up 40 minutes early, and then the case is delayed. Nobody is available to stay in the room. What is the correct practice?',
  ['An opened sterile field must be watched continuously, so someone must stay', 'Cover the back table with a sterile drape and leave the room until it starts', 'Lock the door; the field remains sterile while the room is empty', 'Leave the field uncovered; it stays sterile for up to two hours'],
  ['A field that isn’t continuously observed can’t be shown to be sterile, so it must be monitored.', 'Covering a field is not a substitute for watching it when it’s left unattended.', 'Locking the room doesn’t let anyone verify the field stayed sterile.', 'No time limit makes an unwatched field acceptable.'],
  'Sterile fields are set up as close to the time of use as possible and are monitored continuously once open.', AORN('sterile technique'));
q(N, 2, 'While opening a wrapped instrument tray on the back table, you find the inside wrapper is damp. What should you do?',
  ['Consider the tray contaminated and get another one', 'Let it air dry on the field before using the instruments', 'Use it, since moisture shows that steam sterilization worked', 'Wipe the instruments dry with a sterile towel and use them'],
  ['A wet pack is considered contaminated: moisture can wick microbes through the wrapper.', 'Drying it doesn’t undo the possible strike-through contamination.', 'Packs should come out of the sterilizer dry; moisture means a problem, not success.', 'Wiping doesn’t make contaminated instruments sterile.'],
  'Wet packs are treated as contaminated (strike-through) and replaced; report them to sterile processing.', ref('sterilization and aseptic technique'));
q(N, 1, 'How far should an unscrubbed team member stay from the sterile field?',
  ['At least 12 inches (about 30 cm)', 'At least 3 inches (about 8 cm)', 'At least 6 feet (about 2 meters)', 'Any distance, as long as they face it'],
  ['A distance of at least 12 inches reduces the chance of accidental contact.', 'Three inches is too close to avoid brushing the field.', 'Six feet isn’t required and isn’t practical in an OR.', 'Facing the field without a safe distance can still lead to contact.'],
  'Unscrubbed personnel keep at least 12 in (30 cm) away from sterile surfaces.', AORN('sterile technique'));
q(N, 1, 'When a sterile wrapper is opened on a table, which part of the opened wrapper is considered unsterile?',
  ['The 1-inch border at the outer edges', 'The center of the wrapper under the tray', 'The inner surface that faces the instruments', 'All of it, once the tray has been lifted out'],
  ['The edges (about a 1-inch margin) are considered unsterile because they were handled and may hang over.', 'The center of the inner surface is sterile.', 'The inner surface is sterile except for the edges.', 'The wrapper’s inner surface stays sterile except at the borders.'],
  'Edges of sterile wrappers (about a 1-inch margin) are considered unsterile.', ref('aseptic technique'));
q(N, 2, 'A drape has been placed a little too far from the incision site. What is the correct way to fix it?',
  ['Leave it, or remove it without moving it toward the site and use a new drape', 'Slide it toward the incision until it lies in the correct spot on the patient', 'Lift it by the inner edges and move it toward the incision', 'Fold the far edge over toward the incision so it covers the missed skin area'],
  ['A drape that has been placed must not be moved toward the incision, because it would drag microbes from the periphery inward.', 'Sliding it inward carries contamination toward the incision.', 'Moving it toward the incision is the problem, however it is held.', 'Folding the far edge inward also brings the unsterile side toward the site.'],
  'Drapes are placed from the incision outward. Once placed, a drape is never moved toward the incision.', ref('draping'));
q(N, 1, 'While draping the patient, how does the scrub protect their gloved hands?',
  ['By cuffing the drape over the gloved hands', 'By keeping the gloved hands under the arms', 'By holding the drape only by its fenestration', 'By wearing a third pair of gloves for draping'],
  ['Turning the drape edge over the hands (cuffing) keeps the gloves from touching the unsterile patient or table.', 'The axillae are unsterile, so gloved hands never go there.', 'The fenestration is placed over the incision; holding it there isn’t how hands are protected.', 'Extra gloves aren’t the standard; cuffing the drape is.'],
  'Cuff the drape over gloved hands while draping so the gloves don’t touch unsterile surfaces.', ref('draping'));
q(N, 1, 'While waiting with the sterile field, a scrub crosses their arms with the hands tucked under the armpits. Why is this wrong?',
  ['The axillae of the gown are considered unsterile', 'It makes the gown sleeves slip down past the cuffs', 'Hands should only be held behind the back instead', 'It is acceptable as long as gloves are not torn'],
  ['The axillary area of the gown is not considered sterile, so gloved hands placed there are contaminated.', 'Sleeve slipping isn’t the reason; the underarm area is unsterile.', 'The back of the gown is unsterile too, so hands never go behind the back.', 'Intact gloves still become contaminated by touching an unsterile area.'],
  'Hands stay in front, between waist and chest; never under the arms or behind the back.', AORN('sterile technique'));
q(N, 2, 'When the laparoscopic light cord is passed off the field, how is it handled?',
  ['The scrub hands off the end, keeps the rest on the field and secures it', 'The scrub drops the whole cord to the floor for the circulator to collect', 'The circulator reaches across the field to take the cord from the scrub', 'The scrub walks the cord over to the light source and connects it'],
  ['The scrub passes only the connector end to the circulator and secures the sterile length on the field without perforating the drape.', 'Dropping the cord would contaminate the part needed on the field.', 'An unsterile person must not reach across the sterile field.', 'The scrub doesn’t leave the field to touch unsterile equipment.'],
  'Cords and tubing: hand the end off to the circulator, keep the sterile length on the field and secure it with a nonperforating device.', ref('minimally invasive surgery'));
q(N, 1, 'A scrub isn’t sure whether a sterile item touched an unsterile surface. How should it be treated?',
  ['As contaminated', 'As sterile, unless someone saw it', 'As sterile, if it looks clean', 'As the surgeon decides later'],
  ['If there is any doubt about sterility, the item is considered unsterile.', 'An unwitnessed possible contamination is still a contamination.', 'Microbes can’t be seen, so looks don’t decide sterility.', 'The doubt is resolved immediately, not left for later.'],
  '“If in doubt, consider it contaminated” is a core principle of sterile technique.', AORN('sterile technique'));
q(N, 2, 'How should a scrubbed team member move around the sterile field?',
  ['Always facing the sterile field', 'With their back to the sterile field', 'Sideways, with arms folded on the chest', 'Only when the surgeon is out of the room'],
  ['Facing the field keeps the sterile front toward sterile surfaces.', 'The back of the gown is unsterile and must not face the field when passing close.', 'Folded arms bring the hands toward the axillae and aren’t how to move around the field.', 'Movement around the field is often needed during surgery, under the same rules.'],
  'Sterile team members face the sterile field and keep movement to a minimum.', AORN('sterile technique'));
q(N, 2, 'The circulator is opening a small peel pack onto the back table. Which technique is correct?',
  ['Present it so it can be dropped on without the arm crossing over the field', 'Reach over the table and place the item in the center of the field', 'Shake the item out of the pouch from about 2 feet above the table', 'Open it with the teeth while keeping both hands clear of the item'],
  ['The item is flipped or presented onto the field without the unsterile arm extending over it.', 'Reaching over the field risks contaminating it with the unsterile arm.', 'Dropping from a height can make the item bounce off the field.', 'Using the teeth contaminates the package edges and is never acceptable.'],
  'Unscrubbed persons don’t reach over a sterile field; items are presented or flipped onto it from the edge.', AORN('sterile technique'));
q(N, 2, 'During a long orthopedic case, the scrub notices the sleeve of their gown is soaked through with blood and irrigation fluid. What should happen?',
  ['Change the gown, or cover the area with a sterile sleeve', 'Wipe the sleeve with a dry towel and keep working', 'Keep working, since the gown was sterile at the start', 'Ask the circulator to dry the sleeve with a fan'],
  ['A soaked-through area is a strike-through, so the barrier no longer protects the field; the gown is changed or the area covered.', 'Wiping the outside doesn’t fix the soaked fabric beneath.', 'A gown can become contaminated during the case.', 'Drying doesn’t restore the barrier or sterility.'],
  'Strike-through of a gown or drape breaks the barrier: change or cover the affected area.', ref('aseptic technique'));
q(N, 3, 'Before a lateral x-ray, the radiology tech has a cassette that will go under a sterile drape near the operative site. The surgeon wants it placed in the field. How is this done?',
  ['The cassette is placed in a sterile cover held by the scrub', 'The tech wipes the cassette with alcohol and slides it in', 'The scrub places it bare, then covers the area with a towel', 'The tech places it, and the surgeon changes gloves after'],
  ['The scrub holds open a sterile cassette cover; the tech drops the cassette in without touching the sterile outside.', 'Alcohol wiping doesn’t sterilize a cassette.', 'An unsterile cassette must never be placed bare in the field.', 'Glove changes don’t make an unsterile object in the field acceptable.'],
  'Unsterile equipment entering the field (cassettes, C-arm, microscope) is covered with a sterile cover first.', ref('diagnostic imaging in surgery'));
q(N, 2, 'Halfway through a case, the scrub sees a small hole in the outer glove but can’t recall any puncture. What should be done?',
  ['Change the glove promptly', 'Keep going, since there is no known puncture', 'Put a sterile towel over the glove', 'Wait until the end of the procedure'],
  ['A hole is a break in the barrier, whatever caused it, so the glove is changed.', 'A missed puncture is still a hole.', 'A towel doesn’t restore the barrier.', 'Waiting leaves a contaminated glove on the field.'],
  'Any glove hole or tear requires a prompt glove change.', AORN('sterile technique'));
q(N, 2, 'Why should the OR doors be kept closed during the procedure?',
  ['To keep positive pressure and limit air turbulence and traffic', 'To keep the room warm enough for the anesthesia gases to work', 'To stop noise in the hall from distracting the surgical team', 'To block the hallway lights from reflecting off the field'],
  ['Open doors disrupt positive-pressure airflow and add traffic, which raises airborne contamination.', 'Room temperature isn’t the reason for closed doors.', 'Noise control isn’t the main reason.', 'Light reflection isn’t the issue.'],
  'Closed doors keep positive pressure and reduce traffic, both of which lower airborne contamination.', ref('surgical environment'));
q(N, 1, 'How does the circulator open the flaps of a sterile envelope-wrapped pack on a table?',
  ['The first flap away from them, the last flap toward them', 'The first flap toward them, the last flap away from them', 'Both side flaps first, then the flap facing them last', 'In any order, as long as their hands are clean'],
  ['Opening the far flap first and the near flap last avoids reaching over the exposed sterile contents.', 'Opening the near flap first means reaching over the opened pack for the far flap.', 'The far flap opens first; the near flap is always last.', 'Order matters to avoid reaching over the sterile contents.'],
  'Envelope-fold pack: far flap first, side flaps, near flap last, so the arm never crosses the opened field.', ref('aseptic technique'));
q(N, 3, 'Fluid has been sprayed onto the scrub’s mask, and it is now wet. What is the concern and the correct action?',
  ['A wet mask filters poorly; step away and have it changed', 'A wet mask fogs the glasses; just wipe the lenses clean', 'There is no concern; masks are not part of the sterile field', 'A wet mask becomes sterile; carry on with the procedure'],
  ['A wet mask loses its filtering efficiency, so it is changed, with the scrub stepping away from the field and re-gowning or regloving if touched.', 'Fogging isn’t the main issue; filtration is.', 'Masks protect the field from droplets, so a failed mask matters.', 'Moisture never makes a mask sterile.'],
  'Masks are changed when wet or soiled, since a damp mask filters less well.', AORN('surgical attire'));
q(N, 2, 'The scrub is tying the wraparound tie of a sterile gown. Which method is correct?',
  ['The scrub hands the tab to another person, turns, and takes back the tie', 'The scrub ties it behind the back without help, under the gown flap', 'The circulator pulls both ties to the front and ties them at the waist', 'The scrub leaves the wraparound tie undone for the rest of the case'],
  ['The card tab is handed to a team member (or the circulator holds the tab), the scrub turns, then pulls the sterile tie free and ties it at the side.', 'Reaching behind the back would contaminate the gloves.', 'The circulator holds only the card tab, not the sterile tie.', 'An untied gown flap can swing and contaminate the field.'],
  'Wraparound gown: tab handed off, scrub turns, takes the sterile tie, ties it at the waist front/side.', ref('gowning and gloving'));
q(N, 3, 'During a laparoscopic case, the scrub’s gloved hand brushes the unsterile insufflator tubing end before it was passed off. The surgeon says, “It’s fine, keep going.” What should the scrub do?',
  ['Explain the break and change the glove anyway', 'Keep going, since the surgeon has decided', 'Wipe the glove with alcohol and keep going', 'Report it after the case, but not change gloves'],
  ['A known contamination must be corrected whatever the rank of the person dismissing it; the scrub has a surgical conscience.', 'Rank doesn’t change whether a glove is contaminated.', 'Alcohol doesn’t make a glove sterile.', 'Reporting later leaves the contamination on the field now.'],
  'Surgical conscience: correct every break in technique at once, even when others dismiss it.', ref('surgical conscience'));
q(N, 1, 'Which sterile team member can hand a sterile item to another sterile team member?',
  ['Any scrubbed member, within the sterile field', 'Only the surgeon, after the time-out', 'Only the circulator, from outside the field', 'No one; items must be put down first'],
  ['Sterile persons pass sterile items to each other within the field.', 'Any scrubbed member can pass items, not only the surgeon.', 'The circulator is unsterile and doesn’t hand items directly to the field.', 'Direct hand-to-hand passing within the field is normal.'],
  'Sterile persons handle sterile items; unsterile persons handle unsterile items.', AORN('sterile technique'));
q(N, 3, 'In a trauma case, the anesthesia provider leans over the ether screen, and their sleeve touches the edge of the drape at the head of the table. What should be done?',
  ['Cover that area with a sterile drape or towel', 'Ignore it; the head drape is never sterile', 'Restart the whole case with a new prep', 'Ask anesthesia to wipe the drape with alcohol'],
  ['The touched sterile drape edge is now contaminated; it is covered with fresh sterile material.', 'The drape surface on the field side is sterile and must be protected.', 'A full re-prep is not needed for a small, coverable contamination.', 'Alcohol doesn’t restore a drape’s sterility.'],
  'A contaminated drape area is covered with sterile drape material; the ether screen is the boundary.', ref('draping'));

// ───────────── I.B.2 Standard Precautions (15)
N = 'I.B.2';
q(N, 2, 'At the end of a case, the surgical technologist removes PPE. According to CDC guidance, which is removed first?',
  ['Gloves', 'Mask', 'Shoe covers', 'Protective eyewear'],
  ['Gloves are the most contaminated and come off first (or with the gown), followed by eyewear, gown and finally the mask.', 'The mask is removed last, after hand hygiene is possible.', 'Shoe covers aren’t first in the CDC sequence.', 'Eyewear comes off after the gloves.'],
  'CDC PPE removal: gloves → goggles/face shield → gown → mask, then hand hygiene.', 'CDC, sequence for donning and removing PPE');
q(N, 2, 'After a needlestick from an HIV-positive source patient, when should post-exposure prophylaxis (PEP) ideally be started?',
  ['As soon as possible, ideally within hours', 'Within one week, after test results return', 'Only if the worker’s first test is positive', 'After the end of the shift, at the next clinic visit'],
  ['PEP works best when started within hours of exposure (not beyond 72 hours).', 'Waiting a week makes PEP far less effective.', 'PEP is preventive; it isn’t delayed until infection shows.', 'Exposure is reported and evaluated immediately, not after the shift.'],
  'Report exposures at once; HIV PEP should start as soon as possible, ideally within hours.', 'CDC, occupational exposure and post-exposure prophylaxis');
q(N, 2, 'A patient with active pulmonary tuberculosis must have emergency surgery. What respiratory protection does the team wear?',
  ['A fit-tested N95 (or higher) respirator', 'A standard surgical mask worn double', 'A face shield over a surgical mask', 'No extra protection beyond usual attire'],
  ['TB is airborne, so the team wears fit-tested N95 or higher respirators.', 'Surgical masks don’t filter airborne TB particles reliably, even doubled.', 'A face shield protects from splashes, not airborne particles.', 'Usual attire doesn’t protect against airborne TB.'],
  'Airborne precautions (TB): fit-tested N95 respirator; schedule the case to limit exposure if possible.', 'CDC, airborne precautions');
q(N, 1, 'What must never be done with a used hypodermic needle on the field?',
  ['Bend or break it by hand', 'Place it in the sharps container', 'Keep it in a needle counter', 'Pass it in a neutral zone'],
  ['Bending or breaking needles by hand causes needlesticks and is prohibited by OSHA.', 'Sharps containers are the correct place for used needles.', 'A needle counter keeps used needles contained and counted.', 'The neutral zone is the safe way to pass sharps.'],
  'Used needles are not bent, broken or recapped by two hands; they go straight into a sharps container or counter.', 'OSHA Bloodborne Pathogens Standard');
q(N, 2, 'Why might the surgeon choose blunt-tip suture needles to close fascia?',
  ['They lower the risk of glove punctures and needlesticks', 'They cut through the tough fascia more easily than taper needles', 'They hold the suture more securely so that it can’t pull out', 'They are made of a softer metal that bends rather than breaks'],
  ['Blunt needles still pass through fascia but are far less likely to puncture gloves and skin.', 'Blunt needles don’t cut; cutting needles do.', 'Needle tip shape doesn’t affect how the suture is held.', 'They aren’t softer; the safety benefit comes from the blunt tip.'],
  'Blunt suture needles are a sharps-safety measure for fascia and other suitable tissue.', 'OSHA, sharps injury prevention');
q(N, 2, 'During a laser excision of anogenital warts, why does the team use a smoke evacuator and high-filtration masks?',
  ['Surgical plume can carry viable virus such as HPV', 'Plume makes the laser beam bend away from the target', 'Smoke sets off the room’s fire sprinklers at once', 'Plume makes the drapes too damp to stay sterile'],
  ['Plume can contain viable viral DNA (e.g. HPV), toxic gases and particles, so it is evacuated at the source.', 'The beam isn’t significantly bent by plume.', 'Plume isn’t the fire risk addressed here.', 'Plume doesn’t wet the drapes.'],
  'Surgical smoke is hazardous: use local evacuation close to the source and high-filtration masks.', AORN('surgical smoke safety'));
q(N, 2, 'Which waste goes in the red biohazard bag?',
  ['Items that would release blood if squeezed', 'All paper wrappers from opened packs', 'Empty IV bags with no blood in them', 'Clean drape packaging from setup'],
  ['Items saturated so that blood would drip or be released when compressed are regulated medical waste.', 'Clean wrappers go in regular trash or recycling.', 'Empty non-bloody IV bags aren’t regulated medical waste.', 'Clean packaging isn’t biohazardous.'],
  'Regulated medical waste: items that would release blood if compressed, caked with dried blood, or pathological waste.', 'OSHA Bloodborne Pathogens Standard');
q(N, 1, 'How should a used scalpel blade be removed from its handle?',
  ['With a blade remover or a needle holder', 'With the fingers, pulled gently upward', 'With a hemostat while holding the blade', 'By the surgeon, at the end of the case'],
  ['A blade-removal device or instrument keeps the fingers away from the edge.', 'Fingers must never touch a blade during removal.', 'Holding the blade while removing it puts fingers at risk.', 'The scrub removes it safely; who does it isn’t the issue.'],
  'Never load or remove blades with fingers; use an instrument or a single-use blade remover.', ref('sharps safety'));
q(N, 2, 'A scrub uses a double-gloving indicator system with a colored inner glove. What is its purpose?',
  ['Color showing through the outer glove marks a puncture', 'The inner color makes it easier to see blood on the field', 'It shows the surgeon which person is the scrub', 'It warns when the gloves have been worn for an hour'],
  ['Fluid entering a puncture makes the colored inner glove show through, so punctures are seen quickly.', 'It isn’t for seeing blood on the field.', 'It isn’t a role marker.', 'It doesn’t time glove wear.'],
  'Puncture-indication double gloving shows a breach as a colored patch, prompting a glove change.', AORN('sharps safety'));
q(N, 2, 'Which bloodborne pathogen carries the highest risk of transmission after a needlestick from an infected source?',
  ['Hepatitis B virus', 'Hepatitis C virus', 'Human immunodeficiency virus', 'Human papillomavirus'],
  ['HBV is the most transmissible, with a risk up to about 30% without immunity.', 'HCV risk is about 1–2%.', 'HIV risk is about 0.3% after a needlestick.', 'HPV isn’t a typical needlestick-transmitted pathogen.'],
  'Needlestick risk: HBV (up to ~30%) > HCV (~1.8%) > HIV (~0.3%), which is why HBV vaccination is offered.', 'CDC, occupational bloodborne exposure');
q(N, 2, 'After caring for a patient with Clostridioides difficile, why is soap and water used for hand hygiene instead of alcohol rub?',
  ['Alcohol doesn’t kill C. diff spores; washing removes them', 'Alcohol rub reacts with the spores and irritates the skin', 'Soap kills the spores faster than alcohol kills bacteria', 'Alcohol rub can only be used before patient contact'],
  ['Spores resist alcohol; mechanical washing with soap and water removes them.', 'The issue is spore resistance, not a reaction.', 'Soap doesn’t kill spores; it washes them off.', 'Alcohol rub is used before and after contact for most organisms.'],
  'Spore-forming organisms (C. difficile) need soap-and-water handwashing.', 'CDC, hand hygiene');
q(N, 3, 'A trauma case with large amounts of blood and irrigation is expected. Which gown should be chosen?',
  ['A gown with a high AAMI barrier level (3 or 4) in the critical zones', 'A standard cloth gown that is reinforced with a plastic apron', 'Any sterile gown, since all gowns are equally fluid-proof', 'A gown with a low AAMI level, since it lets the body breathe'],
  ['AAMI levels rate fluid barrier performance; higher levels suit heavy fluid exposure.', 'An apron under a cloth gown isn’t a standardized barrier.', 'Gowns differ in barrier performance.', 'Low-level gowns protect poorly against heavy fluid.'],
  'Choose gown barrier level (AAMI PB70 levels 1–4) to match expected fluid exposure.', AORN('surgical attire'));
q(N, 1, 'When must a surgical mask be changed?',
  ['Between cases and whenever it is wet or soiled', 'Only at the end of a full shift', 'Only if the surgeon asks for it', 'Once a day, at the start of the shift'],
  ['A fresh mask is worn for each case, and a wet or soiled mask is changed at once.', 'Masks aren’t worn all shift.', 'The rule applies without being asked.', 'Daily changes are not enough.'],
  'Masks: one per case, changed when wet or soiled, never left dangling around the neck.', AORN('surgical attire'));
q(N, 1, 'In which order is PPE put on before entering a contaminated case, according to CDC?',
  ['Gown, mask, eyewear, then gloves', 'Gloves, gown, eyewear, then mask', 'Mask, gloves, gown, then eyewear', 'Eyewear, gloves, mask, then gown'],
  ['Gown first, then mask or respirator, eye protection, and gloves last (over the gown cuffs).', 'Gloves go on last so they cover the gown cuffs.', 'Gloves come last, not second.', 'The gown is first, not last.'],
  'CDC PPE donning: gown → mask/respirator → goggles/face shield → gloves.', 'CDC, sequence for donning and removing PPE');
q(N, 3, 'A scrub has a needlestick during a case. The source patient’s HBV status is unknown, and the scrub completed the hepatitis B series with a documented antibody response. What is true?',
  ['Report it now; their immunity makes HBV infection very unlikely', 'Leave it unreported, because they are fully immune to every pathogen', 'Report it, then start the three-dose hepatitis B vaccine series again', 'Report it only if the source patient tests positive for HBV later'],
  ['Every exposure is reported; a documented responder is protected against HBV, but HIV and HCV evaluation still follows.', 'HBV immunity doesn’t protect against HIV or HCV, so reporting is still needed.', 'A known responder doesn’t need to repeat the series.', 'Exposures are reported at once, not after results.'],
  'Report all sharps injuries immediately; vaccine responders are protected from HBV but still need HIV/HCV follow-up.', 'CDC, occupational exposure management');

// ───────────── I.B.4 Counts (25)
N = 'I.B.4';
q(N, 2, 'During an open procedure, the surgeon opens the bladder and later closes it before closing the abdomen. When is an extra count required?',
  ['Before the bladder is closed', 'After the skin is closed', 'Only before the abdomen is closed', 'When the patient leaves the room'],
  ['Closure of a cavity within a cavity (bladder, uterus) needs its own count before it is closed.', 'A count after skin closure is too late to find an item in the bladder.', 'An item left in the bladder would be missed by waiting.', 'Counts are done before closure, while items can still be retrieved.'],
  'Counts: initial, before closing a cavity within a cavity, before wound closure, at skin closure, and at permanent relief.', AORN('prevention of retained surgical items'));
q(N, 1, 'How are additional radiopaque sponges added to the field?',
  ['In their standard packs, counted and recorded', 'One at a time, without needing to be counted', 'Cut to size and recorded in pieces on the sheet', 'Loose, so they can be counted at the end only'],
  ['Sponges are added in their standard multiples (e.g. 5 or 10), counted by scrub and circulator, and recorded.', 'Every sponge added must be counted.', 'Radiopaque sponges are never cut.', 'Items are counted when added, not only at the end.'],
  'Add sponges in standard packs, count them when added, and record them.', AORN('prevention of retained surgical items'));
q(N, 1, 'Which sponges may be used inside the surgical wound?',
  ['Only x-ray detectable (radiopaque) sponges', 'Any gauze sponge, as long as it is sterile', 'Non-radiopaque dressing sponges, if counted', 'Only cut sections of laparotomy sponges'],
  ['Only radiopaque sponges are used in the wound, so a missing one can be found by x-ray.', 'Plain gauze can’t be seen on x-ray.', 'Dressing sponges aren’t radiopaque and stay off the field until the final count.', 'Sponges are never cut.'],
  'Use only x-ray detectable sponges in the wound.', AORN('prevention of retained surgical items'));
q(N, 2, 'When should non-radiopaque dressing sponges be brought onto the sterile field?',
  ['After the final count is correct', 'At the start, with the other sponges', 'Before the peritoneum is closed', 'Whenever the surgeon asks for gauze'],
  ['Keeping dressing gauze off the field until the final count avoids it being used in, and lost in, the wound.', 'Mixing them in from the start risks non-detectable gauze in the wound.', 'Before closure is too early.', 'They stay off until the count is done.'],
  'Dressing materials come onto the field after the final count.', AORN('prevention of retained surgical items'));
q(N, 1, 'Which of these items is counted as a miscellaneous item?',
  ['Vessel loops', 'Paper drapes', 'Suction tubing', 'Surgeon’s gown'],
  ['Small items that could be left in the wound, such as vessel loops, bulldogs and umbilical tapes, are counted.', 'Drapes aren’t counted.', 'Suction tubing isn’t part of the count.', 'Gowns aren’t counted items.'],
  'Count small items that could be retained: vessel loops, umbilical tapes, bulldogs, cautery tips, trocar parts, etc.', AORN('prevention of retained surgical items'));
q(N, 2, 'Partway through a closing count, the circulator is interrupted by a phone call. What should happen?',
  ['Restart the count from the beginning', 'Continue from where they stopped', 'Skip that count and do the next one', 'Have the scrub finish counting alone'],
  ['An interrupted count is unreliable, so it is restarted from the beginning.', 'Resuming risks double counting or missing items.', 'A count can’t be skipped.', 'Counts are done by two people together.'],
  'If a count is interrupted, start it again from the beginning.', AORN('prevention of retained surgical items'));
q(N, 2, 'A counted 4×4 sponge falls to the floor. What is done with it?',
  ['The circulator retrieves it with gloves and keeps it with the counted sponges', 'It is thrown straight in the trash so the floor stays clean and safe for the team', 'The scrub picks it up and puts it back on the back table with the other sponges', 'It is left on the floor until the end of the procedure'],
  ['It is retrieved, shown, and kept in the sponge counter so the count stays correct.', 'Throwing it away leaves a sponge unaccounted for.', 'The scrub can’t touch the floor or return a contaminated sponge to the field.', 'Leaving it risks it being kicked away or lost.'],
  'Dropped counted items are retrieved and kept for the count.', ref('counts'));
q(N, 2, 'Radiofrequency (RF) tagged sponges are used in the OR. How does that affect manual counts?',
  ['Manual counts are still done; RF is an adjunct', 'Manual counts are no longer needed at all', 'Only instrument counts still need doing', 'Counts are done only if the scanner alarms'],
  ['Technology helps find retained items but doesn’t replace standard manual counts.', 'Manual counts remain required.', 'Sponge counts also stay required.', 'Counts are routine, not triggered by the scanner.'],
  'RF and barcode sponge systems are adjuncts to, not substitutes for, manual counts.', AORN('prevention of retained surgical items'));
q(N, 2, 'How does the scrub keep track of suture needles as the surgeon uses them?',
  ['Exchanges a loaded holder for a used one, keeping each used needle', 'Lets the surgeon drop used needles into a basin on the drape', 'Counts the empty suture packets at the end of the case only', 'Asks the surgeon to report each needle after using it'],
  ['A one-for-one exchange and a needle counter keep every needle accounted for.', 'Loose needles in a basin are hard to count and a sharps risk.', 'Packets don’t prove the needles were returned.', 'The scrub tracks needles, not the surgeon.'],
  'Track needles by one-for-one exchange and keep used needles in a needle counter.', ref('counts'));
q(N, 1, 'Who must be told the result of each count?',
  ['The surgeon', 'The patient', 'The charge nurse', 'Anesthesia only'],
  ['The surgeon is told the count result, whether correct or incorrect.', 'The patient is under anesthesia; counts are reported to the surgeon.', 'The charge nurse isn’t routinely told.', 'Anesthesia isn’t the person who must act on it.'],
  'Report each count result to the surgeon.', AORN('prevention of retained surgical items'));
q(N, 1, 'What is the most commonly retained surgical item?',
  ['Sponges', 'Needles', 'Clamps', 'Retractor blades'],
  ['Sponges are the most commonly retained item, as they blend in with blood and tissue.', 'Needles are retained less often.', 'Instruments are retained less often.', 'Retractor parts are uncommon.'],
  'Sponges are the most commonly retained surgical item.', AORN('prevention of retained surgical items'));
q(N, 3, 'A small 13 mm suture needle is missing after a thorough search, and the x-ray is negative. Why might it still be in the patient?',
  ['Very small needles may not show on a plain x-ray', 'X-rays only show needles that are made of steel', 'X-rays only show needles in the abdominal cavity', 'Needles dissolve before an x-ray can find them'],
  ['Small, fine needles (especially under about 10–13 mm) can be hard to see on x-ray, so the search and documentation matter.', 'Surgical needles are steel; size is the problem.', 'X-rays can show needles in any area if large enough.', 'Needles don’t dissolve.'],
  'Small needles may be missed on x-ray, so thorough searching and documentation are essential.', AORN('prevention of retained surgical items'));
q(N, 3, 'After an unresolved count discrepancy, the x-ray is read as negative and the patient leaves. What must be documented?',
  ['The discrepancy, actions taken, and an incident report', 'Nothing extra, because the x-ray was read as negative', 'Only the time the x-ray was taken and who read it', 'Only that the final count was correct'],
  ['The record shows the discrepancy, the search, the x-ray result and the surgeon notified; an occurrence report is filed.', 'A negative x-ray doesn’t remove the need to document.', 'More than the time is needed.', 'Recording a correct count would be false.'],
  'Unresolved counts: document actions, imaging, and outcome, and complete an incident report.', AORN('prevention of retained surgical items'));
q(N, 2, 'An extra instrument tray is opened during a case. What must be done?',
  ['Count the instruments and add them to the record', 'Count them only at the end, with all the others', 'Leave them uncounted, since they came late', 'Write them down without the circulator'],
  ['Instruments added during the case are counted and recorded when opened.', 'Waiting means there is no baseline for them.', 'Every added instrument is counted.', 'Counts are done by scrub and circulator together.'],
  'Add any items opened during the case to the count at the time they are added.', AORN('prevention of retained surgical items'));
q(N, 2, 'Who is responsible for counting the items on the sterile field?',
  ['The scrub and the circulator together', 'The surgeon and the scrub together', 'The circulator alone', 'Anesthesia and the circulator'],
  ['The scrub and circulator count together, audibly and viewing each item.', 'The surgeon isn’t one of the two counters.', 'Counts need two people.', 'Anesthesia doesn’t do the count.'],
  'Two people, scrub and circulator, count together.', ref('counts'));
q(N, 2, 'Halfway through a long case, a lap sponge is packed into the abdomen. The scrub is relieved for a short break. What must the scrub tell the relief person?',
  ['How many sponges are in the wound and where', 'Nothing, since the final count will find it', 'Only which instruments are on the Mayo stand', 'Only the name of the surgeon’s suture choice'],
  ['A full hand-off includes items in the wound so none are forgotten.', 'Relying on the final count risks forgetting the packed sponge.', 'The Mayo stand alone isn’t enough.', 'Suture choice doesn’t address the packed sponge.'],
  'Hand-off reports must include sponges or items inside the wound.', ref('counts'));
q(N, 1, 'What should be recorded on the count sheet with the counts?',
  ['The names of the people counting', 'The surgeon’s home phone number', 'The patient’s blood type', 'The cost of the sponges used'],
  ['The record shows who did each count.', 'Phone numbers aren’t part of the count.', 'Blood type isn’t recorded on the count sheet.', 'Costs aren’t part of the count record.'],
  'Count documentation includes the counted items, results and the names of the counters.', AORN('prevention of retained surgical items'));
q(N, 2, 'Why should counted items not be removed from the OR until the case is finished?',
  ['A missing item must be searchable in the room', 'Removing them changes the sterility of the room', 'The cleaning staff need to count them later', 'The surgeon checks them all after the case'],
  ['All counted items stay in the room until the final count so a discrepancy can be resolved.', 'It isn’t about sterility.', 'Cleaning staff don’t do counts.', 'The scrub and circulator check them, not the surgeon.'],
  'Keep counted items in the room until the count is reconciled.', AORN('prevention of retained surgical items'));
q(N, 3, 'At the closing count, the instrument count is correct but one cautery scratch pad is missing. What should be done?',
  ['Treat it as a count discrepancy and search', 'Ignore it, since scratch pads aren’t counted', 'Replace it from the back table to fix the count', 'Note it, but let the surgeon close without telling'],
  ['If a counted item is missing, the surgeon is told and the wound, field and room are searched.', 'If the item was counted, it must be found.', 'Replacing it hides a missing item.', 'The surgeon must be told of any discrepancy.'],
  'Any counted item that is missing is a discrepancy: notify the surgeon and search.', AORN('prevention of retained surgical items'));
q(N, 2, 'During a vaginal hysterectomy, a vaginal pack is placed at the end of the case. How is it handled for the count?',
  ['It is counted and documented as left in the patient', 'It is left out of the count because it is a dressing', 'It is counted but nothing needs to be documented', 'It is removed before the final count and added after'],
  ['A packing deliberately left in place is recorded so it is removed later.', 'Packing must be accounted for.', 'Documentation is needed so it is removed.', 'It’s recorded as left in the patient, not taken out for the count.'],
  'Packing left in the patient is counted, documented and communicated.', ref('gynecologic surgery'));
q(N, 1, 'How many sponges should be in each standard pack of 4×4 radiopaque sponges?',
  ['10', '5', '12', '20'],
  ['Standard packs of 4×4 radiopaque sponges usually contain 10.', 'Five is the usual laparotomy sponge pack.', 'Twelve is not the standard pack size.', 'Twenty is not the standard pack size.'],
  '4×4 radiopaque sponges usually come in packs of 10; laparotomy sponges in packs of 5.', ref('counts'));
q(N, 2, 'The surgeon asks for an extra lap sponge from the back table. How is it recorded?',
  ['It was in the original count, so no change is needed', 'Add one more lap sponge to the count sheet total', 'Remove one lap sponge from the count sheet', 'Write it on the sheet as a new type of counted item'],
  ['Sponges already on the field were counted at the start; moving them doesn’t change the count.', 'Only items opened later are added.', 'The count isn’t reduced.', 'It isn’t a new item type.'],
  'Moving counted items around the field doesn’t change the count; adding new ones does.', ref('counts'));
q(N, 3, 'At the end of a cesarean section, the count is correct, but the scrub saw a sponge tail near the uterine incision earlier. What should the scrub do?',
  ['Speak up so the surgeon checks before closing', 'Stay quiet, since the count is correct', 'Wait until after skin closure to mention it', 'Recount the sponges in the kick bucket only'],
  ['A correct count doesn’t outweigh an observed concern; the scrub tells the surgeon.', 'Counts can be wrong, so concerns must be raised.', 'After closure is too late.', 'The concern is in the wound, not the bucket.'],
  'Any concern about a retained item is raised immediately, even with a correct count.', ref('counts'));
q(N, 2, 'Why are counts done in the same order every time?',
  ['It makes counts consistent and less likely to miss items', 'It is required to match the order on the instrument tray', 'It saves time by counting only the large items first', 'It lets the circulator count without the scrub present'],
  ['A consistent order (field, Mayo, back table, off field) reduces errors.', 'The tray order isn’t the reason.', 'All items are counted, not only large ones.', 'Both people are present for counts.'],
  'A standard counting sequence reduces errors and omissions.', AORN('prevention of retained surgical items'));
q(N, 1, 'When is the final (skin closure) count performed?',
  ['When the skin closure begins', 'After the patient leaves the room', 'Before the incision is made', 'When the drapes are removed'],
  ['The final count is done at the start of skin closure.', 'Leaving the room is too late.', 'Before the incision is the initial count.', 'Drape removal is too late.'],
  'The final count is done as skin closure begins.', AORN('prevention of retained surgical items'));

write('intraop-b10');
