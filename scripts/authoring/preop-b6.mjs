// Run from repo root: node scripts/authoring/preop-b6.mjs content-batches
// Preop batch 6: I.A.22 skin prep (13), I.A.23 gown and glove others (5), I.A.24 draping (9),
// I.A.25 cords and light handles (3), I.A.26 drape specialty equipment (4), I.A.27 time out (4).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('preop', { outDir: OUT, stateFile: 'content-batches/preop-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const PREP = `${AORN}, patient skin antisepsis`;
const DR = `${F}, draping`;

// ───────── I.A.22 Prepare the surgical site (13)
let T = 'I.A.22';
q(T, 1, 'If hair must be removed from the operative site, which method is recommended?',
  ['Electric clippers', 'A disposable razor', 'A depilatory cream', 'A reusable straight razor'],
  ['Clippers cut hair without nicking the skin, which lowers the risk of surgical site infection.', 'Razors cause small cuts that bacteria can colonise, raising infection risk.', 'Depilatory creams can irritate the skin and are not the standard method.', 'Straight razors also nick the skin.'],
  'Hair is removed only when necessary, with clippers rather than razors.', PREP);
q(T, 1, 'When is hair at the surgical site removed?',
  ['Only if it would interfere with the procedure', 'Always, from the whole surgical area', 'Always, at home on the night before the surgery', 'Only after the incision has been made'],
  ['Hair is left in place unless it interferes with the incision, the procedure or dressings.', 'Routine removal is not recommended because it can raise infection risk.', 'Earlier removal gives organisms time to grow in any skin damage.', 'Hair is managed before prep and draping, not after incision.'],
  'Hair is only removed if it interferes with the procedure.', PREP);
q(T, 2, 'How is a skin prep usually applied for an abdominal incision (unless the product’s instructions say otherwise)?',
  ['From the incision site outward toward the edges, never back to the center', 'From the edges of the prep area inward toward the incision site', 'Back and forth across the whole area with the same sponge each time', 'From the feet upward toward the head, finishing over the incision site at the very end'],
  ['Prepping from the clean incision site outward moves organisms away from it; a sponge that reached the edge is not brought back.', 'Working inward carries organisms from the periphery to the incision.', 'Some products use a back-and-forth scrub, but the same contaminated sponge is never brought back over the cleaned site.', 'This brings organisms toward the incision.'],
  'Skin prep goes from the incision site outward (clean to dirty), following the product’s instructions.', PREP);
q(T, 2, 'During an abdominal prep, how is the umbilicus handled?',
  ['It is cleaned first with cotton-tipped applicators, and the prep then starts at the incision', 'It is prepped last, after the rest of the abdomen, using the same sponge as before', 'It is not prepped at all, because it lies outside the planned area of the incision', 'It is covered with tape before the prep so the solution cannot pool inside it'],
  ['The umbilicus collects debris, so it is cleaned separately with applicators (and that applicator discarded) before the main prep.', 'Prepping it last with a used sponge would drag dirt across the prepped skin.', 'It lies within the abdominal prep area and must be cleaned.', 'Tape does not clean it and is not standard.'],
  'The umbilicus is cleaned separately with applicators before the abdominal prep.', PREP);
q(T, 2, 'A patient with a colostomy needs an abdominal procedure. How is the stoma handled during the prep?',
  ['It is covered and prepped last, as the most contaminated area', 'It is prepped first, since it is closest to the incision site', 'It is prepped with the same sponge used for the incision site', 'It is left out of the prep, so it is exposed and unprepped'],
  ['Prep goes from clean to dirty; the stoma is isolated (often covered with a sponge) and prepped last with separate sponges.', 'Prepping the dirty area first would spread organisms to the clean area.', 'Using the same sponge carries stoma organisms to the incision.', 'The stoma within the field must be prepped, last.'],
  'Contaminated areas such as stomas are prepped last with separate sponges.', PREP);
q(T, 3, 'An alcohol-based skin prep has just been applied before a procedure using electrosurgery. What is the most important safety step?',
  ['Let it dry fully and check it has not pooled before draping', 'Drape straight away to trap the alcohol vapors under the drapes', 'Blot the prep with a towel so the area is dry for the incision', 'Turn the ESU to a low setting so the alcohol cannot catch fire'],
  ['Alcohol is flammable; drying fully and removing pooled solution or soaked linen prevents surgical fires.', 'Draping too soon traps flammable vapors, a fire risk.', 'Blotting removes the antiseptic before it has worked.', 'Any spark can ignite alcohol vapor; a lower setting does not make it safe.'],
  'Alcohol-based preps must dry completely, without pooling, before draping and ESU use.', `${AORN}, surgical fire prevention`);
q(T, 1, 'Which agent should NOT be used to prep the inside of the vagina or other mucous membranes?',
  ['Chlorhexidine gluconate in alcohol', 'Povidone-iodine aqueous solution', 'Sterile saline for rinsing the area', 'Iodophor scrub followed by paint'],
  ['Alcohol-based chlorhexidine is not used on mucous membranes; it irritates them and the alcohol is a fire risk.', 'Povidone-iodine is commonly used for vaginal prep.', 'Saline is used to rinse, not as an antiseptic, and is safe.', 'Iodophors are suitable for mucous membranes.'],
  'Alcohol-based CHG is avoided on mucous membranes; povidone-iodine is commonly used for vaginal prep.', PREP);
q(T, 1, 'Why should chlorhexidine (CHG) not be used near the middle ear?',
  ['It is ototoxic and can damage hearing', 'It stains the skin a deep orange color', 'It does not work on hair-bearing skin', 'It becomes inactive at body temperature'],
  ['CHG can damage the inner ear if it reaches it through a perforated eardrum.', 'Staining is a feature of iodine preps, not a reason to avoid CHG.', 'CHG works on hair-bearing skin.', 'CHG remains active at body temperature.'],
  'Chlorhexidine is ototoxic and is kept away from the middle ear, eyes and meninges.', PREP);
q(T, 2, 'How wide should the prep area be?',
  ['Wide enough to allow for extending the incision and placing drains', 'Only a narrow strip along the planned line of the incision', 'Exactly the size of the fenestration in the drape to be used', 'Only the area the surgeon marked earlier with the sterile skin marker'],
  ['A generous prep area allows the incision to be extended and drains placed without leaving the prepped field.', 'A narrow strip leaves no margin if plans change.', 'The prep extends beyond the fenestration to give a margin under the drape edges.', 'The site mark shows the location, not the prep limits.'],
  'The prep covers a wide area, allowing for incision extension and drains.', PREP);
q(T, 3, 'During a leg prep for a total knee arthroplasty, who holds the leg and how?',
  ['A team member holds the leg (or a holder is used) so it can be prepped all around', 'The patient holds the leg up, since they are usually still awake at this time', 'Nobody holds it; the leg is prepped on the table and the underside is left out', 'The scrub holds the foot with sterile gloves while also doing the prep'],
  ['A limb is prepped circumferentially; a team member (with gloves) or a leg holder supports it.', 'The patient is usually under anesthesia and cannot hold the leg steady.', 'An extremity is prepped all around because the drapes encircle it.', 'The scrub does not hold an unprepped limb with sterile gloves needed for the field.'],
  'Extremities are prepped circumferentially while held by a team member or a holder.', `${F}, orthopedic surgery – skin prep`);
q(T, 3, 'After a prep, the circulator notices that the sheet under the patient’s hip is soaked with prep solution. What should be done?',
  ['Remove or replace the soaked linen before draping, to prevent burns and fire', 'Leave it, since the solution will dry under the patient during the case', 'Cover it with a dry towel and drape the patient as normal', 'Turn the patient onto that side so that the prep solution drains off onto the floor'],
  ['Pooled prep solution can cause chemical burns and, if alcohol-based, fuels fires; soaked linen is removed before draping.', 'Pooled solution under the patient stays wet and in contact with the skin.', 'A towel on top does not remove the solution in contact with the skin.', 'Turning the patient disrupts positioning and does not remove the hazard.'],
  'Prep solution must not pool; soaked linens are removed before draping.', PREP);
q(T, 1, 'What is the main purpose of the preoperative skin prep?',
  ['To reduce the number of microorganisms on the skin at the incision site', 'To make the skin at the incision site completely sterile', 'To make the skin easier to see under the bright surgical lights', 'To numb the skin before the first incision is made by the surgeon'],
  ['Antiseptic prep reduces skin flora to a minimum; skin cannot be made sterile.', 'Skin cannot be sterilized.', 'Visibility is not the purpose.', 'Prep agents do not numb the skin.'],
  'Skin prep reduces skin microorganisms; it cannot sterilize the skin.', PREP);
q(T, 1, 'Which prep sponge rule is correct?',
  ['A sponge that has reached the edge of the area is discarded, not used again', 'A sponge is reused for the incision site after the edges have been done', 'A sponge is used for the whole prep area, as long as it stays wet with solution', 'A sponge is rinsed in the basin and used again for the next area'],
  ['Once a sponge has touched the less-clean periphery, bringing it back would carry organisms to the clean site.', 'Returning to the center with a used sponge contaminates the incision site.', 'Staying wet does not keep a sponge clean.', 'Rinsing does not remove organisms from the sponge.'],
  'Prep sponges move from clean to dirty and are discarded at the periphery.', PREP);

// ───────── I.A.23 Gown and glove sterile team members (5)
T = 'I.A.23';
q(T, 2, 'How does the scrub protect their own gloves when gowning the surgeon?',
  ['By holding the gown at the shoulders with the hands under the folded outer layer', 'By holding the gown at the hem and letting the surgeon step into it', 'By holding the gown by the sleeves so the surgeon can reach the cuffs', 'By holding the gown with one hand and drying the surgeon’s arms with the other hand'],
  ['The scrub’s gloved hands are covered by the gown’s folded shoulders, so they never touch the surgeon’s bare arms.', 'Gowns are not held at the hem; it would drag over unsterile areas.', 'Holding the sleeves leaves the gloves near the surgeon’s bare hands.', 'Drying and gowning are separate steps, and the hands must be protected.'],
  'When gowning another person, the scrub’s hands are protected under the gown’s folded shoulder area.', `${F}, gowning others`);
q(T, 2, 'When the scrub gloves the surgeon using open-assisted gloving, how is the glove held?',
  ['Stretched open by the cuff, palm toward the surgeon, with the scrub’s thumbs out', 'By the fingers, so the surgeon can pull the cuff on with their bare hand', 'Folded in half, so the surgeon can push their hand into the palm side', 'Flat on the Mayo stand, so that the surgeon can slide a bare hand into it without any help'],
  ['The scrub stretches the cuff open with fingers under it, keeping their thumbs out so the surgeon’s hand cannot touch them.', 'The surgeon’s bare hand would touch the outside of the glove.', 'Folding does not open the glove for the hand.', 'Gloves are not put on from a table by the surgeon in assisted gloving.'],
  'In assisted gloving, the scrub holds the glove cuff stretched open with thumbs kept out.', `${F}, gloving others`);
q(T, 1, 'How does the scrub hand a sterile towel to the surgeon after the surgeon’s hand scrub?',
  ['Unfolded and laid across the surgeon’s hand without touching it', 'Crumpled into a ball and tossed gently to the surgeon', 'Held out by one corner so the surgeon can pull it away from the scrub', 'Dropped onto the gown table for the surgeon to pick up'],
  ['The towel is opened and placed on the surgeon’s hand so the scrub’s gloves never touch the wet, unsterile skin.', 'Tossing is uncontrolled and the towel can fall.', 'The surgeon’s hand could touch the scrub’s glove if they pull it away.', 'The towel is handed directly; the gown area is part of the sterile setup.'],
  'The drying towel is placed on the surgeon’s hand without the scrub touching their skin.', `${F}, gowning others`);
q(T, 2, 'Who ties the inside ties of the surgeon’s gown at the back?',
  ['The circulator, who is not sterile', 'The scrub, with sterile gloved hands', 'The surgeon, by reaching behind', 'Anesthesia, from the head of the table'],
  ['The back of the gown is unsterile, so the circulator fastens the inner ties.', 'The scrub’s sterile gloves must not touch the unsterile back.', 'Reaching behind would contaminate the surgeon’s gloves.', 'Anesthesia does not help gown the team.'],
  'The circulator fastens the inside back ties of a sterile gown.', `${F}, gowning others`);
q(T, 3, 'While gloving the surgeon, the surgeon’s bare fingertip touches the outside of the scrub’s glove. What should happen?',
  ['The scrub changes the contaminated glove before continuing', 'The scrub carries on, since the surgeon has just scrubbed', 'The scrub wipes the glove with a sterile towel and continues', 'The surgeon’s glove is changed, but the scrub’s is kept on'],
  ['Scrubbed skin is clean but not sterile; contact contaminates the scrub’s glove, which is changed.', 'A surgical scrub does not make skin sterile.', 'Wiping does not make the glove sterile again.', 'The scrub’s glove is the one that was contaminated.'],
  'Contact with a person’s bare skin contaminates a sterile glove.', `${F}, principles of sterile technique`);

// ───────── I.A.24 Participate in draping the patient (9)
T = 'I.A.24';
q(T, 1, 'In what direction is a sterile drape unfolded over the patient?',
  ['From the incision site outward toward the edges', 'From the edges inward toward the incision site', 'From the floor upward toward the patient', 'In any direction, as long as it covers the patient'],
  ['Drapes are placed at the incision site first and then unfolded away from it, so the area over the site stays sterile.', 'Working inward would bring unsterile edges toward the site.', 'Drapes are never lifted from the floor.', 'Direction matters to keep the incision area sterile.'],
  'Drapes are placed at the incision site and opened outward.', DR);
q(T, 2, 'A drape has been placed slightly too far from the incision. What should be done?',
  ['Leave it, or have it removed and replaced; never slide it toward the incision', 'Slide the drape toward the incision until it is in the right place', 'Lift it off the skin and drop it in the right place without changing gloves', 'Pull it into place by its lower edge from below the table level'],
  ['Moving a drape toward the incision drags unsterile material into the sterile area; it is left or replaced.', 'Sliding toward the incision contaminates the site.', 'Lifting it after contact with the skin and replacing it can contaminate the field.', 'Below table level is unsterile.'],
  'Once placed, a drape is not moved toward the incision; it is left or replaced.', DR);
q(T, 2, 'A towel clip has been pushed through a drape. What does this mean for the clip?',
  ['Its tips are considered contaminated and it is not removed until the end', 'It can be moved to a new spot whenever the surgeon wants to change it', 'It should be removed and passed back to the scrub for the Mayo stand', 'It stays sterile, because the drape protects the tips beneath it'],
  ['Once its tips have gone through the drape they have touched unsterile areas, so it stays in place until the end.', 'Moving it brings contaminated tips back through the drape.', 'A contaminated clip does not return to the sterile Mayo.', 'The tips are below the drape, in an unsterile area.'],
  'Towel clips that penetrate drapes are left in place; their tips are contaminated.', DR);
q(T, 1, 'What is the purpose of the fenestration in a laparotomy sheet?',
  ['To expose the incision site while covering the rest of the patient', 'To let the patient’s skin breathe during a long procedure', 'To allow the circulator to see the patient’s face during the case', 'To let fluid drain through the drape onto the floor'],
  ['The fenestration (opening) is placed over the incision site so it is exposed while the rest is covered.', 'Breathing of skin is not the purpose.', 'The face is visible to anesthesia over the anesthesia screen.', 'Fluid control pouches handle fluid; the opening is for the incision.'],
  'The fenestration exposes the operative site.', DR);
q(T, 2, 'How does the scrub protect their gloves while placing a drape on the patient?',
  ['By cuffing the end of the drape over the gloved hands', 'By wearing a third pair of gloves during the draping', 'By holding the drape only at its lowest corners', 'By asking the circulator to place the drape'],
  ['Turning the drape’s edge over the hands keeps the gloves from touching the unsterile patient or table.', 'Extra gloves are not part of standard draping.', 'The lowest corners may hang below the table and be unsterile.', 'The circulator is not sterile and does not place sterile drapes.'],
  'A cuff of drape over the gloved hands protects them during draping.', DR);
q(T, 3, 'A drape falls below table level while the scrub is placing it. What should the scrub do?',
  ['Let it go and consider that part unsterile; do not lift it back up', 'Lift it back onto the patient, because it touched nothing on the way', 'Ask the circulator to lift it back up to table level for the scrub', 'Fold that part under the patient so it is out of the way'],
  ['Anything below table level is unsterile; it is not brought back up into the field.', 'Below table level is unsterile even if nothing was touched.', 'Lifting it brings contamination into the field.', 'Folding it under the patient brings it back toward the field.'],
  'A drape that falls below table level is not brought back up.', DR);
q(T, 2, 'When is an adhesive incise drape (e.g., Ioban) applied?',
  ['After the prep solution has dried completely on the skin', 'Before the prep, so the solution soaks through it to the skin', 'After the incision, to hold the wound edges together', 'At the end of the case, as a dressing over the incision'],
  ['Incise drapes stick properly only to dry skin; they are applied after the prep dries.', 'Prep is applied to skin, not through a drape.', 'The incision is made through the incise drape, not before it.', 'It is not used as the final dressing.'],
  'Incise drapes are applied to dry skin after the prep.', DR);
q(T, 1, 'What property should surgical drapes have to protect the field from fluid?',
  ['They are fluid-resistant, so moisture cannot soak through', 'They are absorbent, so blood soaks quickly into them', 'They are thin, so the surgeon can feel through them', 'They are colored white, so blood stains are easy to see on them'],
  ['Fluid-resistant drapes prevent strike-through, which would carry organisms through the barrier.', 'Absorbent drapes allow strike-through.', 'Thinness is not a protective property.', 'Color does not protect the field; darker colors reduce glare.'],
  'Drapes must resist fluid to prevent strike-through.', DR);
q(T, 3, 'Which order is correct for draping an extremity for a TKA?',
  ['Impervious sheet under the leg, stockinette up the leg, then the extremity sheet', 'Extremity sheet first, then the stockinette, then the sheet under the leg', 'Stockinette first, then the prep, then the impervious sheet under the leg', 'The extremity sheet only, because the stockinette is no longer used for any limb draping'],
  ['The table under the limb is covered first, the stockinette is rolled up over the prepped leg, and the extremity sheet goes over it.', 'The extremity sheet goes on last, over the protected leg.', 'Prep happens before any drapes.', 'Stockinette is commonly used to cover the foot and leg.'],
  'Limb draping: sheet under the limb, stockinette, then the extremity (fenestrated) sheet.', `${F}, orthopedic surgery – draping`);

// ───────── I.A.25 Secure cords and tubing; apply light handles (3)
T = 'I.A.25';
q(T, 2, 'How should the ESU cord and suction tubing be secured to the drapes?',
  ['With a non-perforating clamp or holder that does not pierce the drape', 'With a sharp towel clip pushed through the drape and the tubing', 'Tied in a loose knot around the Mayo stand so that they cannot fall off the field', 'Coiled tightly around a metal hemostat on top of the drape'],
  ['Non-perforating devices hold cords without making holes in the sterile barrier.', 'Piercing the drape creates a hole in the barrier.', 'Tying tubing to the Mayo stand restricts its movement and can pull items.', 'Coiling an ESU cord around metal can couple energy into the metal and cause burns.'],
  'Cords and tubing are secured with non-perforating devices.', `${F}, electrosurgical safety`);
q(T, 1, 'When not in use, where should the ESU pencil be kept on the field?',
  ['In an insulated holster on the drape', 'On the patient’s drape beside the wound', 'On top of the Mayo stand instruments', 'In a basin of sterile water on the table'],
  ['A holster prevents accidental activation burning the patient or igniting drapes.', 'Leaving it loose risks activation and burns.', 'Lying on metal instruments, it can activate and conduct current.', 'Water does not make a pencil safe and can cause shorts.'],
  'The ESU pencil is kept in a holster when not in use.', `${AORN}, electrosurgery safety`);
q(T, 1, 'Who attaches sterile light handles to the surgical lights?',
  ['The scrub, after gowning and gloving', 'The circulator, before the setup', 'Anesthesia, after induction', 'The surgeon, before scrubbing in'],
  ['The sterile handles are put on by a sterile team member so they can be used to position the lights from the field.', 'The circulator would contaminate them.', 'Anesthesia is not sterile.', 'An unscrubbed surgeon cannot handle sterile items.'],
  'The scrub fits the sterile light handles.', `${F}, sterile setup`);

// ───────── I.A.26 Drape specialty equipment (4)
T = 'I.A.26';
q(T, 2, 'Once a C-arm is draped, which part is considered sterile?',
  ['Only the draped part at or above the level of the sterile field', 'The whole C-arm, including the base on the floor', 'Only the part under the table, near the patient', 'None of it, so no part of it may ever touch the sterile field'],
  ['Like other sterile surfaces, only the draped portion at or above field level is considered sterile.', 'The base and parts below the table are not sterile.', 'Below table level is unsterile.', 'The draped upper part is treated as sterile while it stays intact.'],
  'A draped C-arm is sterile only at and above the level of the field.', `${F}, radiology equipment – draping`);
q(T, 2, 'Who drapes the arms of a surgical robot before docking?',
  ['Sterile team members, using the maker’s sterile drapes', 'The circulator, with clean gloves only', 'The biomedical engineer who is on call for the robot', 'Nobody, because the arms are sterilized'],
  ['Robot arms are draped by sterile staff with the system’s sterile covers before docking to the patient.', 'Clean gloves are not sterile.', 'Biomedical staff do not drape for cases.', 'The arms are not sterilized; they are draped.'],
  'Robot arms are draped by gowned and gloved team members before docking.', `${F}, robotic surgery`);
q(T, 3, 'During a microsurgery case, the scrub sees a small tear in the microscope drape near the eyepieces. What should happen?',
  ['The drape is treated as contaminated and replaced before further use', 'Nothing, because the eyepieces are not near the patient’s wound', 'The tear is taped shut so the surgeon can continue without delay', 'The surgeon keeps using it but avoids touching that part of the drape'],
  ['A tear breaks the sterile barrier, so the drape is replaced before the microscope is used again.', 'The surgeon handles the eyepiece area, so it can contaminate gloves.', 'Tape does not restore sterility.', 'Avoiding the area is unreliable during microsurgery.'],
  'A torn drape on specialty equipment breaks sterility and must be fixed before further use.', `${F}, microsurgery`);
q(T, 1, 'Why is a microscope used in surgery covered with a sterile drape?',
  ['So the surgeon can touch and adjust it during the case', 'So the lenses are kept free of dust while in storage', 'So the light does not reflect into the team’s eyes', 'So the microscope stays warm and free of fog during the case'],
  ['The drape provides a sterile surface over the unsterile microscope so it can be handled from the field.', 'Storage covers are different from sterile drapes.', 'Glare is not the reason for draping.', 'Warmth is not the purpose.'],
  'Sterile microscope drapes allow the surgeon to handle the microscope.', `${F}, microsurgery`);

// ───────── I.A.27 Universal Protocol / time out (4)
T = 'I.A.27';
q(T, 1, 'When is the surgical time out performed?',
  ['Immediately before the incision', 'Before the patient leaves the unit', 'After the skin has been closed', 'Before the patient is positioned'],
  ['The time out is the final check, done just before the incision with the whole team.', 'Verification starts on the unit, but the time out happens in the OR before incision.', 'After closure is the sign-out.', 'Positioning comes before the final time out.'],
  'The time out is done immediately before the incision.', `${AORN}, Universal Protocol`);
q(T, 2, 'Who marks the surgical site before surgery?',
  ['The surgeon (or the person performing the procedure)', 'The circulator, after the patient is in the OR', 'The scrub, during the setup of the sterile field', 'The patient, using a skin marker given to them by the nurse'],
  ['The person performing the procedure marks the site so it reflects their plan; it must be visible after prep and draping.', 'The circulator does not mark the site.', 'The scrub does not mark the site.', 'The patient does not mark their own site under the Universal Protocol.'],
  'The site is marked by the person who will perform the procedure.', `${AORN}, Universal Protocol – site marking`);
q(T, 2, 'What happens in the room during the time out?',
  ['All activity stops and every team member takes part and agrees', 'Only the surgeon and circulator speak while the scrub keeps setting up', 'The scrub counts instruments while the circulator reads the consent', 'Music is turned up so that the whole team can hear the time out'],
  ['The time out needs full attention and active participation; activity stops until it is complete.', 'Every member, including the scrub, takes part.', 'Other tasks are paused during the time out.', 'Distractions are removed, not increased.'],
  'During the time out all activity stops and the whole team participates.', `${AORN}, Universal Protocol`);
q(T, 3, 'Which part of the Universal Protocol happens before the patient enters the OR?',
  ['Preprocedure verification of the patient, procedure, site, documents and equipment', 'The time out, with the surgical team gathered in the preoperative area', 'The sign-out, confirming specimen labels and the final counts', 'Draping of the site, so the team can see the marked area when the patient arrives'],
  ['Verification starts early (scheduling, preop area) so mismatches are found before the patient reaches the OR.', 'The time out takes place in the OR immediately before the incision.', 'Sign-out happens at the end of the procedure.', 'Draping happens in the OR after positioning and prep.'],
  'The Universal Protocol includes preprocedure verification, site marking and the time out.', `${AORN}, Universal Protocol`);

write('preop-b6');
