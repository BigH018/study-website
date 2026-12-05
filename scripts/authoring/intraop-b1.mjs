// Run from repo root: node scripts/authoring/intraop-b1.mjs content-batches
// Intraop batch 1: I.B.1 aseptic technique / breaks (25), I.B.2 precautions (15), I.B.4 counts (24 new).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [0, 1, 1, 1] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const RSI = 'AORN Guideline for Prevention of Unintentionally Retained Surgical Items';

// ───────── I.B.1 Aseptic technique; handling breaks (25)
const A = 'I.B.1';
q(A, 2, 'While leaning in to see the operative site, the surgeon’s gowned forearm brushes the unsterile rim of the overhead light. What should the surgical technologist do?',
  ['Tell the surgeon, then cover the area with a sterile sleeve or have the gown changed', 'Wipe the sleeve with a sterile towel moistened in saline and let the surgeon carry on', 'Ignore it, because the forearm is outside the sterile zone of the gown', 'Wait until closure, then have the surgeon change gloves only'],
  ['The sleeve is contaminated. It is corrected at once by covering it with a sterile sleeve (stockinette) or by changing the gown.', 'Wiping does not remove contamination from a gown.', 'Sleeves from 2 in above the elbow to the cuff are part of the sterile zone, so this contact matters.', 'Breaks are corrected when they happen, not at closure, and the gown sleeve is the contaminated item.'],
  'Any contact between a sterile surface and an unsterile one is a break that must be corrected immediately.', `${AORN}, sterile technique`);
q(A, 2, 'The only bipolar forceps on the field falls to the floor, and the surgeon still needs it. What is the most appropriate action?',
  ['Have the circulator pick it up and arrange a replacement or reprocessing per policy', 'Pick it up yourself, rinse it in sterile water and hand it back', 'Have the circulator wipe it with an alcohol pad and then return it to the Mayo stand', 'Use it anyway, since the surgeon needs it and the floor was just cleaned'],
  ['A dropped item is unsterile. The circulator retrieves it, and a sterile replacement is opened or the item is reprocessed per facility policy.', 'The scrub cannot reach to the floor, and rinsing does not make an item sterile.', 'Alcohol does not sterilize, and the item cannot come back onto the field.', 'Clean floors are still unsterile; the item cannot be used without reprocessing.'],
  'Items that fall below table level or to the floor are contaminated and leave the field.', `${AORN}, sterile technique`);
q(A, 2, 'While opening a pack, the circulator’s bare forearm touches the top of the draped back table. What should the scrub do?',
  ['Treat the touched area as contaminated, remove affected items and cover it with sterile drape', 'Carry on, because the circulator’s skin was just washed and is clean', 'Spray the area with antiseptic and then continue the setup', 'Fold the nearby drape edge over the touched area and then keep using the items on it as normal'],
  ['Any unsterile contact contaminates that area. Affected items are removed and the area is covered with a sterile drape (or the table is re-draped).', 'Washed skin is clean, not sterile.', 'Antiseptic does not restore the sterility of a drape.', 'Folding a contaminated drape onto itself keeps the contamination on the field.'],
  'Contaminated areas of the field are covered with fresh sterile material, and any affected items are removed.', `${AORN}, sterile technique`);
q(A, 2, 'Irrigation spills and soaks through a cloth drape on the Mayo stand. Why is this a problem?',
  ['Moisture lets bacteria wick through the drape from the unsterile surface below', 'Wet drapes become too heavy and may tip the Mayo stand over', 'Saline reacts with the drape fibres and releases toxic fumes', 'Wet instruments on the drape slip more easily and are more likely to be dropped on the floor'],
  ['This is strike-through: liquid soaking a permeable drape carries organisms up from the unsterile surface. Cover it with an impervious sterile drape or several layers.', 'Weight is not the concern; contamination is.', 'Saline does not release fumes from drapes.', 'Slipping is not the main reason; the drape is now considered contaminated.'],
  'Strike-through contamination: a soaked permeable drape is unsterile and must be covered with sterile impervious material.', `${AORN}, sterile technique – drapes`);
q(A, 1, 'A hand procedure is started with the surgeon and the scrubbed surgical technologist seated. Which practice is correct?',
  ['Stay seated for the procedure, keeping the field at the seated working level', 'Stand up whenever an instrument is needed from the back table', 'Alternate between sitting and standing to stay comfortable', 'Sit only during closure, when the risk of contamination is lowest'],
  ['If a procedure is done seated, sterile team members stay seated; changing level moves the sterile zone and risks contamination.', 'Standing up changes the sterile area relative to the field.', 'Changing level during the case is the practice to avoid.', 'The position chosen at the start is kept throughout.'],
  'Sterile team members stay at one level during the procedure, seated or standing.', `${AORN}, sterile technique`);
q(A, 1, 'When a peel pouch is opened onto the sterile field, which part is considered unsterile?',
  ['The outer edges beyond the seal, where the circulator holds it', 'The inner surface of the pouch, which faces the item', 'The item itself, once it touches the inside of the pouch', 'The whole pouch, so the scrub must not touch any of it'],
  ['The edges beyond the heat seal are handled by the circulator and are unsterile; the inner surface and the item are sterile.', 'The inside of the pouch is sterile.', 'The item stays sterile while it only touches the sterile inner surface.', 'The scrub can take the item from the sterile inner area.'],
  'Sterile package edges are unsterile once opened; only the inner surface and contents are sterile.', `${F}, opening sterile supplies`);
q(A, 1, 'Partway through a case, you think your gloved hand may have touched your mask, but no one else noticed. What should you do?',
  ['Admit it and change the glove', 'Say nothing, because no one saw it and it may not have happened', 'Wipe the glove on a sterile towel and carry on', 'Wait to see whether the surgeon notices first'],
  ['Surgical conscience means admitting a possible break and correcting it, even when unobserved; the mask is unsterile.', 'Patient safety depends on self-reporting, not on whether anyone saw it.', 'Wiping does not make a glove sterile again.', 'Waiting delays correction of a possible contamination.'],
  'Surgical conscience: if in doubt, consider it contaminated and fix it immediately.', `${F}, surgical conscience`);
q(A, 3, 'Midway through a case the scrub’s glove is contaminated and must be replaced. How is the new glove put on?',
  ['Another sterile team member gloves the scrub using the open-assisted technique', 'The scrub re-gloves using the closed gloving technique, keeping the same gown on', 'The scrub uses the open gloving technique alone, without help', 'The circulator holds the glove open for the scrub to slip into'],
  ['Once the hand has passed through the cuff, closed gloving can’t be used. A sterile team member holds the new glove open (assisted gloving).', 'Closed gloving is only possible at initial gowning, before the hands pass through the cuffs.', 'Open gloving alone risks touching the unsterile cuff and is not the standard replacement method.', 'The circulator is unsterile and cannot hold a sterile glove open.'],
  'Replacing a glove mid-case: remove the contaminated glove, then re-glove with assistance from a sterile team member.', `${AORN}, sterile technique – gloving`);
q(A, 3, 'A scrubbed team member must change both gown and gloves during a procedure. In what order are they removed?',
  ['The gown first, then the gloves', 'The gloves first, then the gown', 'Both at once, pulled off together by the scrub', 'Only the gloves; the gown is covered with a sleeve'],
  ['The circulator unfastens and pulls the gown off (turning it inside out) first, then the gloves are removed, so bare hands don’t touch the contaminated gown.', 'Removing gloves first exposes bare hands, which then contaminate or get contaminated by the gown.', 'The scrub doesn’t remove their own gown alone; the circulator assists, gown first.', 'If the gown is contaminated, covering a sleeve is not enough when the whole gown must be changed.'],
  'Changing both: gown off first (pulled by the circulator), then gloves, then a new gown and gloves.', `${AORN}, sterile technique`);
q(A, 2, 'The suction tubing slides off the side of the table and hangs below the level of the field. What should be done?',
  ['Consider the hanging part contaminated and don’t pull it back up onto the field', 'Pull it back onto the drape quickly before anyone notices', 'Wipe the hanging part with a moist sponge and continue', 'Pull it up and coil the whole length of tubing on the Mayo stand so it can’t fall again'],
  ['Anything below table level is unsterile. Pulling it back drags contamination onto the field; secure it so the contaminated part stays off the field, or replace it.', 'Pulling it back contaminates the field.', 'Wiping does not make tubing sterile.', 'Coiling contaminated tubing on the Mayo stand contaminates the Mayo.'],
  'Items that drop below table level stay off the field; secure tubing and cords so they can’t slide.', `${AORN}, sterile technique`);
q(A, 1, 'How should the surgeon adjust the overhead surgical light during the procedure?',
  ['Using the sterile covers placed on the light handles', 'By touching the light housing with a gloved hand', 'By asking the scrub to move it with a towel', 'Only by having the anesthesia provider move it'],
  ['Sterile handle covers let sterile team members move the light without contamination; the circulator adjusts it from the unsterile side.', 'The light housing is unsterile.', 'A towel doesn’t make an unsterile surface safe to touch.', 'Any unsterile team member can adjust it, but sterile members use the sterile handles.'],
  'Sterile light handles are applied during setup so sterile team members can adjust the lights.', `${F}, intraoperative routines`);
q(A, 3, 'Mid-case, the scrub opens a second instrument tray and finds its internal chemical indicator has NOT changed colour. Several instruments from it were already passed to the surgeon. What is correct?',
  ['Remove the whole tray, tell the surgeon and team, and follow policy for the items already used', 'Keep using the tray, because the external tape indicator on the wrapper changed colour correctly', 'Use the tray but avoid the instruments nearest the indicator', 'Remove only the indicator strip and carry on with the tray'],
  ['A failed internal indicator means sterility isn’t confirmed. The tray is removed, the surgeon is informed and policy is followed (incident report, infection-control follow-up).', 'External tape only shows the outside was exposed to a process, not that the contents were sterilized.', 'The whole tray is suspect, not just part of it.', 'Removing the indicator doesn’t change the tray’s status.'],
  'Internal indicators are checked before use; a failed indicator means the set is not used and the team is told.', `${AORN}, sterilization monitoring`);
q(A, 2, 'A towel clip has been placed through the drape to secure tubing. Why shouldn’t it be removed and moved to another spot?',
  ['Its tips went through to the unsterile side, so they are now contaminated', 'Towel clips lose their spring tension and grip after being opened and closed once', 'Removing it would leave a hole too small to matter', 'Only the surgeon may handle towel clips during a case'],
  ['Once a penetrating towel clip pierces the drape, its tips are contaminated. If removed, it is discarded and the hole covered with sterile material.', 'Grip strength isn’t the reason.', 'Any hole through the drape breaks the barrier and must be covered.', 'Any sterile team member may handle towel clips; the issue is contamination.'],
  'Penetrating towel clips are contaminated at the tips; non-penetrating clips are preferred for securing tubing.', `${AORN}, sterile technique – drapes`);
q(A, 1, 'Where must an unscrubbed person never walk in the OR?',
  ['Between two sterile fields', 'Around the outside of the sterile field', 'Behind the anesthesia screen', 'Along the wall to reach the door'],
  ['Walking between two sterile fields (e.g., the back table and the OR table) risks contaminating both.', 'Walking around the outside, at a distance, is correct.', 'The area behind the anesthesia screen is not a sterile field.', 'Walking along the wall is a safe route.'],
  'Unscrubbed personnel keep their distance and never walk between sterile fields.', `${AORN}, sterile technique`);
q(A, 1, 'While waiting for the surgeon, how should the scrubbed surgical technologist hold their gloved hands?',
  ['Clasped together in front, between waist and chest level', 'Tucked under the arms to keep them warm', 'Resting at the sides of the body', 'Folded behind the back'],
  ['Hands are kept in front, above the waist and below the shoulders, where they are in sight and within the sterile zone.', 'The underarms are not sterile.', 'Hands at the sides drop below the sterile zone.', 'The back of the gown is unsterile.'],
  'Gloved hands stay in sight, between waist and chest.', `${F}, sterile technique`);
q(A, 1, 'A scrubbed team member needs to sneeze during the case. What should they do?',
  ['Turn the head away from the sterile field', 'Sneeze toward the drapes, since the mask catches everything', 'Pull the mask down so it isn’t soaked', 'Step back and sneeze into the gloved hands'],
  ['Turning away from the field keeps droplets that escape around the mask from landing on sterile items.', 'Masks don’t catch everything, especially during a forceful sneeze.', 'Pulling the mask down removes protection entirely.', 'Sneezing into gloves contaminates them.'],
  'Talking, coughing and sneezing are directed away from the sterile field.', `${AORN}, surgical attire`);
q(A, 1, 'The surgeon hands back a hemostat that touched the unsterile light pole. What should the surgical technologist do with it?',
  ['Pass it off the field to the circulator and don’t use it again', 'Wipe it with a sterile sponge and return it to the Mayo stand', 'Put it in the basin of sterile water and use it later', 'Keep it on the field but at the far end of the back table'],
  ['A contaminated instrument is removed from the field; it can’t be used again in this case without reprocessing.', 'Wiping doesn’t restore sterility.', 'Water doesn’t sterilize the instrument.', 'A contaminated item anywhere on the field contaminates it.'],
  'Contaminated items are removed from the sterile field immediately.', `${AORN}, sterile technique`);
q(A, 1, 'A small tear is noticed in the drape over the patient’s chest. What is the correct action?',
  ['Cover the tear with additional sterile drape material', 'Tape the edges of the tear together', 'Ignore it, since it is away from the incision', 'Remove the whole drape and re-drape the patient'],
  ['A breach in the drape exposes the unsterile patient beneath; covering it with sterile material restores the barrier.', 'Tape is not sterile and does not restore the barrier.', 'Any opening in the sterile barrier must be corrected.', 'Removing drapes mid-case is disruptive and unnecessary when the tear can be covered.'],
  'Holes or tears in drapes are covered with sterile material.', `${AORN}, sterile technique – drapes`);
q(A, 3, 'Before a lateral fluoroscopy shot, the C-arm will swing over the patient during an orthopedic case. How is the sterile field protected?',
  ['Cover the field with an extra sterile drape before the C-arm swings over', 'Have the circulator hold the C-arm well away from the drapes as it swings', 'Ask the surgeon to step back; no other protection is needed', 'Wipe the C-arm with disinfectant before each shot'],
  ['When the unsterile part of the C-arm will pass over or near the field, an additional sterile drape protects the incision and instruments.', 'The C-arm still passes over the field, so physical protection is needed.', 'Stepping back protects the surgeon but not the open field.', 'Disinfection doesn’t make the C-arm sterile.'],
  'Draped C-arms still have unsterile parts; extra sterile drapes protect the field during lateral shots.', `${F}, orthopedic surgery – imaging`);
q(A, 1, 'Who may adjust or move items on the sterile field during a procedure?',
  ['Only sterile (scrubbed) team members', 'Any team member wearing gloves', 'The circulator, if wearing a mask', 'The anesthesia provider, if asked by the surgeon'],
  ['Only gowned and gloved team members may touch sterile items; unscrubbed staff stay outside the field.', 'Clean gloves are not sterile.', 'The circulator is unsterile.', 'The anesthesia provider is unsterile.'],
  'Sterile persons handle sterile items; unsterile persons handle unsterile items.', `${AORN}, sterile technique`);
q(A, 1, 'The surgeon’s glove touches the patient’s skin outside the prepped area while adjusting a drape. What should happen?',
  ['The surgeon changes the glove', 'The surgeon rinses the glove in the irrigation basin', 'Nothing, because the patient’s skin was prepped elsewhere', 'The surgeon covers the hand with a sterile towel'],
  ['Unprepped skin is unsterile; the contaminated glove must be replaced.', 'Rinsing doesn’t make a glove sterile.', 'Only the prepped and draped area is part of the field.', 'Covering the hand doesn’t fix a contaminated glove.'],
  'Contact with any unsterile surface, including unprepped skin, means changing the glove.', `${AORN}, sterile technique`);
q(A, 2, 'During a robotic procedure, a tear is noticed in the sterile drape covering one of the robot arms. What should be done?',
  ['Cover the tear with sterile material or replace the arm drape before using the arm', 'Continue the case, since the robot arm itself never enters the patient’s body cavity', 'Wipe the exposed arm with disinfectant and carry on', 'Tape the tear closed with clear adhesive tape'],
  ['The robot arm is unsterile; a torn drape exposes it near the field, so the drape is repaired with sterile material or replaced.', 'Instruments mounted on the arm do enter the patient, and the arm sits over the field.', 'Disinfection doesn’t make the arm sterile.', 'Tape isn’t sterile and doesn’t restore the barrier.'],
  'Drapes on specialty equipment are part of the sterile field and are repaired or replaced when torn.', `${F}, robotic surgery`);
q(A, 1, 'Someone enters the OR without a mask while sterile supplies are open. What is the appropriate response?',
  ['Ask them to put on a mask or leave the room', 'Allow it, since they won’t go near the field', 'Ask them to stand against the wall and not speak', 'Cover the back table with a towel until they leave'],
  ['Masks are required wherever sterile supplies are open; the person must mask or leave.', 'Masking applies to the whole room once supplies are open, not just near the field.', 'Standing still doesn’t replace wearing a mask.', 'Covering one table doesn’t protect the rest of the open field.'],
  'Everyone in a room with open sterile supplies wears a mask covering nose and mouth.', `${AORN}, surgical attire`);
q(A, 2, 'How should the circulator add a small sterile item, such as a suture packet, to the back table?',
  ['Open it, hold the wrapper edges back, and drop it onto the table without reaching over it', 'Open it, then reach over the back table to place it gently in the center of the sterile field', 'Hand it to the scrub with the wrapper still sealed', 'Tear the packet open and toss it from across the room'],
  ['The circulator secures the wrapper ends so they don’t dangle and lets the item drop onto the field from a safe distance, never reaching over it.', 'An unsterile arm must never cross over the sterile field.', 'The scrub can’t open a sealed outer wrapper, because its outside is unsterile.', 'Tossing from a distance risks missing the field or contaminating the item.'],
  'Small items may be dropped onto the field from the edge, without reaching over; heavy or sharp items are presented directly.', `${AORN}, sterile technique`);
q(A, 2, 'While setting up the back table, you notice a Kelly clamp has slid to the edge so that its tip now hangs over the side, below the level of the table top. What should you do?',
  ['Consider the clamp contaminated and pass it off the field', 'Slide it back to the center of the table and keep using it', 'Leave it where it is but tell the surgeon not to use it', 'Re-drape just the edge of the table and keep the clamp'],
  ['Only the top surface of a draped table is sterile. Anything that drops below table level is contaminated, so the clamp leaves the field.', 'Sliding it back drags the contaminated tip onto the sterile surface.', 'A contaminated item left on the field can be used by mistake and contaminates what it touches.', 'Re-draping the edge doesn’t make the clamp’s tip sterile again.'],
  'Only the top of a draped table is sterile; any item that falls below table level is contaminated and is removed from the field.', `${AORN}, sterile technique`);

// ───────── I.B.2 Standard and Universal Precautions (15)
const S = 'I.B.2';
q(S, 1, 'To which patients do Standard Precautions apply?',
  ['All patients, regardless of their diagnosis', 'Only patients with a known bloodborne infection', 'Only patients undergoing emergency surgery', 'Only patients who test positive for HIV'],
  ['Standard Precautions treat blood and body fluids from every patient as potentially infectious, because many infections are unknown.', 'Many carriers are undiagnosed, so precautions can’t depend on a known diagnosis.', 'Elective cases need the same precautions.', 'HIV is only one of many bloodborne pathogens.'],
  'Standard Precautions are universal: every patient, every time.', 'CDC Guideline for Isolation Precautions');
q(S, 1, 'What is the main benefit of double gloving during surgery?',
  ['It reduces skin exposure to blood if the outer glove is punctured', 'It makes the gloves easier to change during the case', 'It improves the surgeon’s tactile feel of the tissue', 'It removes the need to perform hand hygiene afterward'],
  ['Perforations in the outer glove often go unnoticed; the inner glove provides a second barrier. Indicator gloves can reveal punctures.', 'Ease of changing isn’t the purpose.', 'Double gloving slightly reduces tactile feel.', 'Hand hygiene is always required after glove removal.'],
  'Double gloving reduces blood exposure from unnoticed glove perforations.', `${AORN}, sharps safety`);
q(S, 1, 'When is protective eyewear or a face shield required for the surgical team?',
  ['Whenever splashes or sprays of blood or body fluids could occur', 'Only in orthopedic cases using power tools', 'Only when the patient has a known bloodborne infection such as HIV', 'Only for the surgeon, not for the scrub'],
  ['OSHA requires eye and face protection whenever splashes, sprays or spatter may occur, which applies to virtually every surgical case.', 'Splash risk is not limited to orthopedics.', 'Exposure risk exists regardless of a known diagnosis.', 'Everyone at risk of splash, including the scrub, must wear eye protection.'],
  'Eye protection is part of Standard Precautions whenever splash is possible.', 'OSHA Bloodborne Pathogens Standard');
q(S, 2, 'A scrubbed surgical technologist sticks a finger with a used suture needle. What should be done first?',
  ['Wash the area with soap and water, then report it right away for evaluation', 'Squeeze the wound hard to force out as much blood as possible, then report', 'Soak the finger in bleach to destroy any virus', 'Finish the case and report it at the end of the shift'],
  ['Immediate washing and prompt reporting allow source testing and post-exposure prophylaxis, which works best when started within hours.', 'Squeezing (milking) the wound is not recommended and can cause more tissue damage.', 'Caustic agents like bleach are not recommended on skin.', 'Delaying the report can delay time-sensitive treatment.'],
  'Sharps injury: wash with soap and water, report immediately, and follow the exposure protocol.', 'CDC occupational exposure management; OSHA Bloodborne Pathogens Standard');
q(S, 2, 'Why are sharps passed using a neutral (hands-free) zone, such as a magnetic mat or basin?',
  ['To avoid two people touching the same sharp at the same time', 'To keep the sharps warm and dry until they are used', 'To make the sharps easier to count at the end of the case', 'To keep the surgeon from having to look away from the field'],
  ['In the neutral zone, one person puts the sharp down and the other picks it up, so hands never meet on a sharp, which reduces injuries.', 'Temperature isn’t the purpose.', 'Counting isn’t the reason for the neutral zone.', 'The surgeon may need to glance at the neutral zone; injury prevention is the reason.'],
  'Hands-free passing reduces percutaneous injuries.', `${AORN}, sharps safety`);
q(S, 1, 'A used hypodermic needle must be recapped during a case. Which technique is acceptable?',
  ['A one-handed scoop technique or a recapping device', 'Two-handed recapping, holding the cap steady with the other hand', 'Bending the needle first, then recapping with both hands', 'Breaking off the needle and recapping the syringe hub'],
  ['If recapping is unavoidable, a one-handed scoop or a mechanical device keeps the other hand away from the needle tip.', 'Two-handed recapping is a leading cause of needlesticks.', 'Bending or breaking needles by hand is prohibited.', 'Breaking needles by hand is prohibited and dangerous.'],
  'Never recap two-handed; use a one-handed scoop or device, or a safety needle.', 'OSHA Bloodborne Pathogens Standard');
q(S, 2, 'Blood spills onto the OR floor during a case. How should it be cleaned up?',
  ['Wearing gloves, absorb it, then clean with an EPA-registered disinfectant', 'Cover it with a towel and clean it during turnover', 'Wearing gloves, mop it up with plain water to avoid chemical fumes in the room', 'Leave it, since it is outside the sterile field'],
  ['Spills are contained promptly with PPE, the bulk is absorbed, and the area is disinfected with an approved product to protect staff and prevent slips.', 'Leaving a spill until turnover is a slip and exposure hazard.', 'Water alone doesn’t disinfect.', 'Spills are cleaned promptly wherever they are.'],
  'Blood spills: gloves, absorb, then disinfect with an EPA-registered product.', 'OSHA Bloodborne Pathogens Standard');
q(S, 2, 'Irrigation fluid mixed with blood splashes into the scrub’s eye. What is the first action?',
  ['Flush the eye with water or saline for at least 15 minutes, then report', 'Rub the eye with a sterile towel until it feels clear', 'Apply antibiotic ointment from the field, then report it at the end of the case', 'Wait until the end of the case to rinse the eye'],
  ['Mucous membrane exposures are flushed at once with large amounts of water or saline (eyewash station), and reported for evaluation.', 'Rubbing can drive material in and irritate the eye.', 'Ointment isn’t a first-aid flush, and drugs on the field are for the patient.', 'Delay increases exposure time.'],
  'Mucous membrane exposure: flush immediately, then report.', 'OSHA Bloodborne Pathogens Standard');
q(S, 2, 'Under OSHA’s Bloodborne Pathogens Standard, what must employers offer to staff with occupational exposure risk?',
  ['Hepatitis B vaccination at no cost to the employee', 'HIV vaccination at a reduced cost', 'Hepatitis C vaccination at the time of hire', 'Free annual testing for all bloodborne viruses'],
  ['OSHA requires employers to offer the hepatitis B vaccine series free of charge to at-risk employees.', 'There is no HIV vaccine.', 'There is no hepatitis C vaccine.', 'Testing is provided after exposures, but routine annual testing isn’t the OSHA requirement.'],
  'Employers must offer free HBV vaccination to employees at risk.', 'OSHA Bloodborne Pathogens Standard');
q(S, 1, 'How should a tissue specimen be packaged for transport out of the OR under Standard Precautions?',
  ['In a leak-proof container labeled with a biohazard symbol', 'In an open basin covered with a towel', 'Wrapped in a sterile towel and carried by hand', 'In any clean container, as long as it is labeled with the patient’s name'],
  ['Specimens are potentially infectious and must travel in sealed, leak-proof, biohazard-labeled containers.', 'Open basins can spill and expose staff.', 'A towel doesn’t contain fluids.', 'The container must also be leak-proof and carry the biohazard label.'],
  'Specimens are transported in leak-proof, labeled biohazard containers.', 'OSHA Bloodborne Pathogens Standard');
q(S, 2, 'Blood splashes onto a team member’s intact forearm skin. Why is this exposure less serious than a splash onto broken skin?',
  ['Intact skin is an effective barrier to bloodborne pathogens', 'Blood dries quickly on skin, which kills the viruses', 'Bloodborne viruses can only enter through the eyes', 'Forearm skin has no blood vessels near the surface'],
  ['Unbroken skin blocks bloodborne pathogens; the area is still washed promptly with soap and water.', 'Drying doesn’t reliably inactivate bloodborne viruses.', 'Entry can occur through non-intact skin, mucous membranes or sharps injuries.', 'Forearm skin does have blood vessels; the intact surface is the barrier.'],
  'Exposures of concern: percutaneous, mucous membrane, and non-intact skin.', 'CDC occupational exposure management');
q(S, 3, 'How do Standard Precautions differ from the older Universal Precautions?',
  ['They cover all body fluids except sweat, not just blood', 'They apply only to patients with a known infection, not to everyone', 'They replaced gloves and gowns with strict hand hygiene alone', 'They apply only in the OR, not in other patient-care areas'],
  ['Universal Precautions focused on blood and certain fluids; Standard Precautions combined them with body-substance isolation to cover all body fluids except sweat.', 'Both apply to all patients.', 'PPE remains a core part of Standard Precautions.', 'Standard Precautions apply in all care settings.'],
  'Standard Precautions = universal precautions + body-substance isolation.', 'CDC Guideline for Isolation Precautions');
q(S, 1, 'After removing gloves at the end of a case, what must the surgical technologist do?',
  ['Perform hand hygiene', 'Nothing, because gloves were worn throughout', 'Put on new gloves before touching anything else', 'Rinse the hands only if blood is visible'],
  ['Gloves may have unseen holes and hands get contaminated during removal, so hand hygiene always follows glove removal.', 'Gloves don’t guarantee clean hands.', 'New gloves don’t replace hand hygiene.', 'Hand hygiene is needed even without visible soil.'],
  'Hand hygiene is always performed after removing gloves, because gloves can have unseen holes and hands are contaminated during removal.', 'CDC Guideline for Hand Hygiene in Health-Care Settings');
q(S, 1, 'A team member wears prescription eyeglasses. Are they adequate eye protection during surgery?',
  ['No; without side shields, goggles or a face shield are still needed', 'Yes, because any glasses block splashes from the front', 'Yes, as long as the lenses are made of impact-resistant polycarbonate', 'No, unless the case lasts longer than two hours'],
  ['Regular glasses leave the sides open; protective eyewear with side shields, goggles or a face shield is required.', 'Splashes can come from the side and around regular lenses.', 'Lens material isn’t the issue; side coverage is.', 'Eye protection doesn’t depend on case length.'],
  'Personal glasses are not PPE; add side shields, goggles or a face shield.', 'OSHA Bloodborne Pathogens Standard');
q(S, 2, 'Which body fluid is NOT treated as potentially infectious under Standard Precautions?',
  ['Sweat', 'Amniotic fluid', 'Cerebrospinal fluid', 'Peritoneal fluid'],
  ['Standard Precautions apply to all blood and body fluids, secretions and excretions EXCEPT sweat.', 'Amniotic fluid is potentially infectious.', 'CSF is potentially infectious.', 'Peritoneal fluid is potentially infectious.'],
  'Everything except sweat is handled as potentially infectious.', 'CDC Guideline for Isolation Precautions');

// ───────── I.B.4 Counts (24 new; INT-Q-0001 already covers a missing sponge before closure)
const C = 'I.B.4';
q(C, 1, 'When is the initial (baseline) count of sponges, sharps and instruments performed?',
  ['Before the procedure begins, during setup', 'After the first incision is made', 'Before the first layer is closed', 'At the end of the case, before the dressing'],
  ['The baseline count before the procedure establishes what is on the field; later counts are compared with it.', 'Counting after incision means items may already be in the wound.', 'That is a closing count, not the baseline.', 'That is the final count.'],
  'Counts: baseline before incision, before closing a cavity, at wound closure, at skin closure, and at permanent relief.', RSI);
q(C, 1, 'How should a count be performed?',
  ['Audibly by the scrub and circulator together, both viewing each item', 'Silently by the scrub, who reports the total', 'By the circulator alone, reading back the totals from the count sheet', 'By the surgeon at the end of the procedure'],
  ['Two people count aloud while both see each item separated, which reduces errors.', 'One person counting alone isn’t verified.', 'The count must be visual, not just from records.', 'The scrub and circulator are responsible; the surgeon is informed of the result.'],
  'Counts are done concurrently and audibly by two people.', RSI);
q(C, 2, 'After a thorough search, a missing lap sponge still can’t be found and the patient is stable. What is the next step before the patient leaves the OR?',
  ['Get an intraoperative x-ray and have it read before the patient leaves', 'Document the discrepancy in the record and send the patient to PACU as planned', 'Recount only the sponges on the back table and close', 'Ask the patient to return for an x-ray at the follow-up visit'],
  ['When a count can’t be reconciled, imaging is done (if the patient is stable) and read before the patient leaves the OR.', 'Documentation alone leaves a possible retained item.', 'A partial recount doesn’t resolve the discrepancy.', 'Delaying imaging risks harm and a second operation.'],
  'Unresolved count: search, recount, then x-ray before leaving the OR (when stable), and document.', RSI);
q(C, 2, 'The circulator is permanently relieved partway through a long case. What must happen?',
  ['A full count is done by the incoming and outgoing staff', 'Nothing, since counts are only done at closure', 'The incoming circulator reviews the count sheet only', 'A sponge count is done, but not sharps or instruments'],
  ['At permanent relief, the incoming person must verify the count so they can take responsibility for it.', 'Permanent relief is a required count point.', 'Records must be verified against the actual items.', 'All counted items are included.'],
  'Permanent relief of the scrub or circulator = full count.', RSI);
q(C, 1, 'Additional sponges are opened onto the field during the case. What must be done?',
  ['Count them when added and record them on the count sheet', 'Count them at the end only, with the closing count', 'Add them without counting, since they came from a sealed package', 'Record them only if they are used in the wound'],
  ['Every item added to the field is counted at that time and recorded, so the running total stays accurate.', 'Waiting until the end leaves the record wrong in the meantime.', 'Package labels can be wrong; items must be counted.', 'All items on the field are counted, used or not.'],
  'Items added during the case are counted and recorded immediately.', RSI);
q(C, 2, 'Why must x-ray detectable (radiopaque) sponges never be cut?',
  ['Cutting creates pieces that may not be accounted for or show clearly on x-ray', 'Cutting frays the edges, so the sponge absorbs much less blood during the case', 'Cut sponges can’t be weighed for blood loss', 'Cut sponges are harder to place in the counter bag'],
  ['A cut sponge makes counting unreliable and may separate the detectable marker; whole sponges are used.', 'Absorbency isn’t the reason.', 'Weighing isn’t the reason.', 'Bagging isn’t the reason.'],
  'Counted radiopaque sponges are always kept whole, so every sponge and its x-ray marker can be accounted for.', RSI);
q(C, 3, 'A package labeled "10 sponges" is found to contain 9 during the count. What should be done?',
  ['Remove the whole package from the field and keep it out of the count', 'Count it as 9 and write the corrected number on the count sheet and board', 'Add one sponge from another package to make it 10', 'Use it, since one missing sponge doesn’t matter'],
  ['A package with the wrong number is removed entirely and isolated from the field, so it can’t cause confusion in later counts.', 'Adjusting the number invites errors.', 'Mixing packages makes the count unreliable.', 'Incorrect packages always matter to the count.'],
  'Incorrectly numbered packages are removed from the field and isolated.', RSI);
q(C, 1, 'How should used sponges be handled by the circulator during a case?',
  ['Separated and placed one per pocket in a clear sponge-counter bag', 'Left in the kick bucket until the end of the case', 'Thrown in the biohazard bag as soon as they come off the field', 'Stacked on the floor beside the OR table'],
  ['Counter bags hold one sponge per pocket, so each can be seen and counted.', 'Sponges in the kick bucket are hard to count accurately.', 'Throwing away counted sponges makes the count impossible.', 'Piles on the floor are hard to count and are a contamination hazard.'],
  'Used sponges are displayed in clear counter bags so they can be counted.', RSI);
q(C, 2, 'Why shouldn’t trash and linen be removed from the OR until the final count is correct?',
  ['A missing item could be in them, and the search would become impossible', 'It is quicker to remove everything at the end at once', 'Housekeeping can’t enter during a case', 'Removing waste and linen during a case breaks sterile technique in the room'],
  ['If a count is off, waste and linen are searched; removing them early loses that option.', 'Speed isn’t the reason.', 'Housekeeping access isn’t the reason.', 'Removing waste from the room doesn’t affect the field; the count is the reason.'],
  'All waste stays in the room until counts are reconciled.', RSI);
q(C, 2, 'A suture needle breaks while the surgeon is suturing. What should the surgical technologist do?',
  ['Tell the surgeon, and make sure every piece is recovered and accounted for', 'Discard the broken needle and continue the count with the next one', 'Count the larger piece only, since the tip is too small to matter', 'Record it on the count sheet and look for the missing tip at the end of the case'],
  ['All pieces of a broken needle or instrument must be recovered; if a piece is missing, it is searched for (and may need an x-ray).', 'Discarding without accounting leaves a possible retained piece.', 'Even small fragments can be retained.', 'The search starts immediately, while the wound is open.'],
  'Broken items: recover and account for every piece.', RSI);
q(C, 2, 'Some instruments have removable parts, such as retractor blades or wing nuts. How are they counted?',
  ['Each part is counted separately', 'Only the main body is counted', 'Removable parts are counted only on implant sets', 'They aren’t counted, because they’re part of one instrument'],
  ['Parts that can come off can be left in the wound, so each is counted.', 'Counting only the body misses detachable parts.', 'This applies to all instruments, not just implant sets.', 'Detachable parts must be counted.'],
  'Every detachable part of an instrument (blades, wing nuts, screws, sheaths) is counted individually, because any part could be left in the wound.', RSI);
q(C, 1, 'Where are count results recorded during the procedure?',
  ['On the count sheet or whiteboard, and in the patient’s intraoperative record', 'Only in the scrub’s memory until the end of the case', 'On the instrument tray wrapper', 'On the surgeon’s preference card, which the circulator updates after every case'],
  ['Counts are recorded on a visible count board or sheet as they happen, and documented in the record.', 'Memory isn’t reliable or verifiable.', 'Wrappers are discarded.', 'Preference cards list supplies, not count results.'],
  'Counts are documented in real time and in the patient record.', RSI);
q(C, 3, 'At the end of a case, why shouldn’t x-ray detectable sponges be used as the wound dressing?',
  ['They can show on a later x-ray and be mistaken for a retained sponge', 'They are not absorbent enough for a dressing', 'They are too expensive to leave on the patient', 'They are no longer considered sterile once they have been handled and counted'],
  ['Radiopaque markers in a dressing can confuse imaging and the count; non-radiopaque dressings are used.', 'Absorbency isn’t the reason.', 'Cost isn’t the reason.', 'Sterility isn’t the reason.'],
  'Do not use radiopaque counted sponges as dressings.', RSI);
q(C, 3, 'An emergency trauma laparotomy begins before any initial count could be done. How is the risk of a retained item managed?',
  ['Take an x-ray before the patient leaves the OR and document why counts weren’t done', 'Do no counts or imaging, since it was an emergency', 'Count only the sponges left on the back table at the end', 'Ask the surgeon to do a manual sweep of the wound and record it in place of the counts'],
  ['When counts can’t be done, imaging (per policy) before the patient leaves helps detect retained items, and the omission is documented.', 'Emergencies increase, not decrease, retained-item risk.', 'A partial count without a baseline proves nothing.', 'A manual check alone isn’t sufficient when no counts exist.'],
  'Emergency without counts: document, and use imaging before the patient leaves per policy.', RSI);
q(C, 2, 'In what sequence should items be counted during a closing count?',
  ['Surgical site, then Mayo stand, then back table, then items off the field', 'Back table, then Mayo stand, then items off the field, then surgical site', 'Items off the field first, then the surgical site', 'In any order, as long as the total matches'],
  ['Counting from the surgical site outward lets the surgeon know early if something may be in the wound, and a consistent order prevents missed items.', 'Starting away from the wound delays finding an item in the wound.', 'Discarded items are counted last.', 'A standardized order reduces errors.'],
  'Closing count order: field → Mayo → back table → off the field.', RSI);
q(C, 1, 'In a neurosurgical case, which item is included in the sponge count?',
  ['Cottonoid patties', 'Bone wax', 'Vessel loops', 'Hemoclips'],
  ['Cottonoids (neuro patties) are small radiopaque sponges and are counted with the sponges.', 'Bone wax is a hemostatic agent, not a sponge.', 'Vessel loops are counted as miscellaneous items, not sponges.', 'Ligating clips are implants, not sponges.'],
  'All radiopaque soft goods (laps, Raytecs, cottonoids, peanuts) are in the sponge count.', `${F}, neurosurgery`);
q(C, 2, 'A counted sponge is sent to pathology with the specimen. What should be done?',
  ['Record that it left the field with the specimen so the count reconciles', 'Ignore it, since it is with the specimen', 'Open a replacement sponge so that the number on the field stays the same', 'Cut it in half so part stays in the room'],
  ['Any counted item that leaves the room must be recorded so the final count still reconciles.', 'Unrecorded, it will look like a missing sponge.', 'Replacing it hides the change and corrupts the count.', 'Counted sponges are never cut.'],
  'Items leaving the room are documented in the count.', RSI);
q(C, 3, 'In damage-control trauma surgery, the surgeon deliberately leaves lap sponges in the abdomen as packing. What must be done?',
  ['Document the number and type left in the patient as intentionally retained', 'Remove them from the count sheet as if they had never been opened in the case', 'Leave them undocumented, since they will be removed later', 'Count them as used and discarded'],
  ['Intentionally retained items are documented (number and type) so they can be accounted for at the return to surgery.', 'Removing them from the record would hide them.', 'Undocumented packing risks being forgotten.', 'They are in the patient, not discarded.'],
  'Packing left on purpose is documented as intentionally retained.', RSI);
q(C, 1, 'When a suture packet labeled "3 needles" is opened, what does the scrub do?',
  ['Check that 3 needles are present before counting them', 'Count it as 3 without opening the inner folder', 'Count it only when the needles are used', 'Leave it out of the count, since the label is enough'],
  ['The scrub verifies the actual number of needles against the label when the packet is opened.', 'Labels can be wrong; the scrub checks.', 'Needles are counted when opened, not when used.', 'Labels alone are not a count.'],
  'Needles are verified on opening and counted throughout.', RSI);
q(C, 2, 'Which factor most increases the risk of a retained surgical item?',
  ['Emergency surgery', 'A short elective procedure', 'A correct final count', 'A procedure done under local anesthesia'],
  ['Emergencies, unexpected changes in procedure, high BMI and multiple teams raise the risk of retained items.', 'Short elective cases carry lower risk.', 'A correct count lowers risk, though it is not a guarantee.', 'Local anesthesia isn’t a recognized major risk factor.'],
  'High-risk situations: emergencies, unplanned changes, obesity, multiple teams.', RSI);
q(C, 2, 'The surgeon places two lap sponges to pack bowel out of the way. What should the surgical technologist do?',
  ['Keep track of how many are in the wound and announce it', 'Forget about them until the closing count', 'Remove them from the count sheet while they’re in the wound', 'Ask the circulator to replace them on the back table'],
  ['Tracking sponges in the wound, and saying so, helps the team know what must come out before closure.', 'Waiting until closure risks forgetting them.', 'They remain counted items.', 'They are in the wound; replacing them creates confusion.'],
  'Track and communicate the number of sponges in the wound.', RSI);
q(C, 1, 'Which item is part of the sharps count?',
  ['Hypodermic needles', 'Vessel loops', 'Laparotomy sponges', 'Bulldog clamps'],
  ['Sharps counts include suture needles, hypodermic needles and blades.', 'Vessel loops are miscellaneous items.', 'Lap sponges are in the sponge count.', 'Bulldogs are counted as instruments.'],
  'Sharps count: suture needles, hypodermic needles, blades (and other sharps per policy).', RSI);
q(C, 3, 'According to AORN guidance, when is a full count required for a change of the scrubbed person?',
  ['When the scrub is permanently relieved by another person', 'Whenever the scrub leaves for any reason, even briefly', 'Only if the scrub has been in the case for more than 2 hours', 'Never; the circulator keeps the count'],
  ['A full count is required when the scrub or circulator is permanently relieved, so the new person takes responsibility for the count.', 'A brief relief doesn’t require a full count under AORN guidance (facility policy may add one).', 'Time in the case doesn’t determine the need.', 'The count is shared by the scrub and circulator.'],
  'A full count is required whenever the scrub or circulator is permanently relieved; a short break (lunch, a few minutes) needs no full count unless policy says so.', RSI);
q(C, 1, 'Who removes used sponges from the kick bucket, and how?',
  ['The circulator, wearing gloves, separates them into the counter bag', 'The scrub, reaching into the kick bucket with a gloved hand between uses', 'Housekeeping removes them during the case', 'The surgeon, at the end of the procedure'],
  ['The circulator handles discarded sponges with gloves (or an instrument) and bags them for counting.', 'The scrub can’t reach into an unsterile bucket.', 'Housekeeping doesn’t enter to remove counted items mid-case.', 'The surgeon doesn’t manage the discarded sponges.'],
  'The circulator manages discarded sponges, wearing PPE.', RSI);

write('intraop-b1');
