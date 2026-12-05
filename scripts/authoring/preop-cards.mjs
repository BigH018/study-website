// Run from repo root: node scripts/authoring/preop-cards.mjs content-batches
// Preop flashcards (117 new → 120; PRE-F-0001..0003 exist: closed gloving, event-related sterility, lithotomy).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'preop', subtopic, kind, front, back, ...(extra ? { extra } : {}) });

// ── I.A.1 Hand hygiene
c('I.A.1', 'fact', 'Soap and water vs alcohol rub', 'Soap and water when hands are visibly soiled or after C. difficile (spores). Otherwise an alcohol-based rub is preferred.');
c('I.A.1', 'fact', 'Nails for perioperative staff', 'Natural nails, short and clean. No artificial nails or extenders.');
c('I.A.1', 'fact', 'Jewelry and hand hygiene', 'Rings, watches and bracelets are removed: they trap organisms and stop thorough cleaning.');
c('I.A.1', 'term', 'Transient flora', 'Organisms picked up on the skin surface from contact. Easily removed by hand hygiene.');
c('I.A.1', 'term', 'Resident flora', 'Organisms living in the deeper skin layers and hair follicles. Reduced, never eliminated, by the surgical scrub.');

// ── I.A.2 Preference card
c('I.A.2', 'term', 'Preference card', 'Surgeon- and procedure-specific list of gloves, instruments, supplies, sutures, equipment, positioning and drugs.');
c('I.A.2', 'fact', 'Unusual item on a preference card', 'Pull it as listed and confirm with the surgeon or charge person; get the card corrected if it is wrong.');
c('I.A.2', 'fact', 'Implants and the preference card', 'Confirm the implant system and sizes are available before the patient enters the room.');

// ── I.A.3 Equipment
c('I.A.3', 'fact', 'Defective equipment', 'Remove from service, tag as defective, report to biomedical engineering, get a replacement. Never "use it for now".');
c('I.A.3', 'fact', 'Suction check', 'Turn on and test suction before the patient enters (airway emergencies at induction).');
c('I.A.3', 'fact', 'Laparoscopy equipment check', 'Camera, light source, insufflator, CO₂ supply (and a spare tank) tested before the patient arrives.');

// ── I.A.4 Documentation
c('I.A.4', 'fact', 'Who obtains surgical consent', 'The surgeon performing the procedure. Others (often the circulator) may witness the signature.');
c('I.A.4', 'fact', 'Consent and sedation', 'Consent is signed before premedication; a sedated patient may not be competent to consent.');
c('I.A.4', 'fact', 'Consent for a minor', 'Parent or legal guardian, unless a legal exception applies (e.g. emancipated minor).');
c('I.A.4', 'term', 'Advance directive', 'Legal document stating care wishes if the patient cannot decide: living will, durable power of attorney for health care.');
c('I.A.4', 'fact', 'DNR orders in the OR', '"Required reconsideration": discussed with patient, surgeon and anesthesia; plan for the OR agreed and documented. Never automatically suspended.');
c('I.A.4', 'fact', 'Warfarin – lab to check', 'PT/INR. A high INR means a higher bleeding risk.');
c('I.A.4', 'fact', 'Heparin – lab to check', 'aPTT (activated partial thromboplastin time).');
c('I.A.4', 'fact', 'Potassium (normal ≈ 3.5–5.0 mEq/L)', 'Too low or too high → risk of cardiac dysrhythmias under anesthesia.');
c('I.A.4', 'fact', 'Pregnancy test before surgery', 'hCG test for patients of childbearing age, especially before radiation or teratogenic drugs.');
c('I.A.4', 'term', 'NPO', 'Nil per os: nothing by mouth. Reduces the risk of aspiration under anesthesia.');
c('I.A.4', 'fact', 'Hemoglobin and hematocrit', 'Show oxygen-carrying capacity and blood loss; low values may need correction or blood ready.');
c('I.A.4', 'fact', 'Type and crossmatch', 'Ordered when blood loss is expected so compatible blood is available.');

// ── I.A.5 Patient needs
c('I.A.5', 'fact', 'Bariatric patient – equipment', 'Weight-rated OR table and extensions, lift/air-assisted transfer devices, extra-long instruments, large BP cuffs.');
c('I.A.5', 'fact', 'Geriatric patient – risks', 'Fragile skin (tears, pressure injury), hypothermia, stiff joints, slower drug clearance, hearing or vision loss.');
c('I.A.5', 'fact', 'Infants and heat loss', 'Large surface area for weight, thin skin, little fat, can’t shiver → warm the room before arrival.');
c('I.A.5', 'fact', 'Latex allergy – scheduling', 'First case of the day, latex-safe room and cart, signs posted, whole team informed.');
c('I.A.5', 'fact', 'Latex cross-reacting foods', 'Banana, avocado, kiwi, chestnut (latex-fruit syndrome).');
c('I.A.5', 'fact', 'Immunocompromised patient', 'Higher infection risk → strict asepsis, timely prophylactic antibiotics.');
c('I.A.5', 'fact', 'Diabetic patient, fasting', 'Risk of hypoglycemia; check glucose, manage as ordered; often scheduled early.');
c('I.A.5', 'fact', 'Interpreters', 'Use a qualified medical interpreter for consent and teaching, not family members or children.');
c('I.A.5', 'fact', 'Arthritic patient positioning', 'Position only within the range the patient tolerates awake.');

// ── I.A.6 OR environment
c('I.A.6', 'fact', 'OR temperature', '68–75 °F (20–24 °C); warmer for infants, burns and the elderly.');
c('I.A.6', 'fact', 'OR humidity', '20–60%. Too low → static; too high → microbial growth.');
c('I.A.6', 'fact', 'OR air pressure', 'Positive pressure relative to corridors: air flows out. Doors kept closed.');
c('I.A.6', 'fact', 'Air exchanges in the OR', 'At least 20 total air exchanges per hour, at least 4 of them fresh (outdoor) air.');
c('I.A.6', 'term', 'Damp dusting', 'Wiping horizontal surfaces, lights and furniture with hospital disinfectant before the first case of the day.');
c('I.A.6', 'term', 'Unrestricted area', 'Street clothes allowed (e.g. locker rooms, front desk).');
c('I.A.6', 'term', 'Semi-restricted area', 'Surgical attire and head cover required (corridors, sterile core, processing).');
c('I.A.6', 'term', 'Restricted area', 'Surgical attire, head cover and mask required (ORs, procedure rooms with open sterile supplies).');
c('I.A.6', 'term', 'Negative-pressure room', 'Air flows in and is exhausted safely; used for airborne isolation (e.g. TB).');
c('I.A.6', 'term', 'Terminal cleaning', 'Thorough cleaning of the OR and furniture at the end of the day.');

// ── I.A.7 Supplies
c('I.A.7', 'fact', 'Case cart', 'Checked against the pick list and preference card before the case; missing items replaced early.');
c('I.A.7', 'fact', 'Emergency cesarean supplies', 'C-section pack and set kept ready in the OB OR for immediate use.');

// ── I.A.8 Equipment coordination
c('I.A.8', 'fact', 'Dispersive pad site', 'Clean, dry, hairless skin over well-perfused muscle, close to the site. Avoid bony prominences, scars, implants, tattoos and fluid pooling.');
c('I.A.8', 'fact', 'When to place the dispersive pad', 'After final positioning, before prep and draping.');
c('I.A.8', 'fact', 'Dispersive pad – never', 'Never cut, fold or reuse; use the size made for the patient’s weight.');
c('I.A.8', 'fact', 'Tourniquet cuff placement', 'Over smooth padding on the proximal limb, before prep; protect from pooled prep solution.');
c('I.A.8', 'fact', 'Tourniquet time', 'Tracked and reported to the surgeon at intervals (commonly every hour).');
c('I.A.8', 'term', 'Free hosing', 'Blowing forced warm air from the hose without its blanket: causes burns. Never done.');
c('I.A.8', 'term', 'Esmarch bandage', 'Rubber bandage wrapped distal to proximal to exsanguinate a limb before tourniquet inflation.');

// ── I.A.9 Instruments
c('I.A.9', 'fact', 'Bioburden in a sterile set', 'Whole set considered not sterile; replace it and report to sterile processing.');
c('I.A.9', 'fact', 'Laparoscopic instrument check', 'Look for cracks or gaps in the insulation (stray current burns).');
c('I.A.9', 'fact', 'Ratcheted instrument check', 'Jaws meet evenly; ratchet holds and releases; box lock moves freely.');
c('I.A.9', 'fact', 'Count sheet', 'List of a set’s contents used for checking and for the initial and final counts.');

// ── I.A.10 PPE
c('I.A.10', 'fact', 'Surgical mask', 'Covers nose and mouth, tied securely; changed when wet or soiled and between cases; never worn dangling.');
c('I.A.10', 'fact', 'Respirator for TB', 'Fit-tested N95 (or higher). A surgical mask does not protect the wearer from airborne particles.');
c('I.A.10', 'fact', 'PPE removal order', 'Gloves → eye protection → gown → mask, then hand hygiene.');
c('I.A.10', 'fact', 'Radiation PPE', 'Lead apron and thyroid shield, put on before scrubbing (under the sterile gown).');
c('I.A.10', 'term', 'Perforation indicator system', 'Colored inner glove under the outer glove: a hole shows as a colored patch.');
c('I.A.10', 'fact', 'Eye protection', 'Worn by everyone at risk of splashes, including the whole scrubbed team.');

// ── I.A.11 Package integrity
c('I.A.11', 'fact', 'External chemical indicator', 'Shows the package went through a sterilization process. It does not prove sterility.');
c('I.A.11', 'term', 'Strike-through', 'Moisture soaking through a barrier, carrying organisms with it. A wet or stained package is contaminated.');
c('I.A.11', 'fact', 'Package checks before opening', 'Intact, dry, sealed, indicator changed, expiration date (if dated), correct item.');
c('I.A.11', 'fact', 'Rigid container checks', 'Tamper-evident locks intact; filter dry and intact; internal indicator checked by the scrub.');
c('I.A.11', 'fact', 'Sterile storage', 'Clean, dry, controlled area; off the floor, away from ceilings and sprinklers and outside walls; first in, first out.');

// ── I.A.12 Opening sterile supplies
c('I.A.12', 'fact', 'Opening a wrapped pack on a table', 'Far flap first, then the sides, then the near flap last. Never reach over the sterile contents.');
c('I.A.12', 'fact', 'Heavy or sharp items', 'Presented directly to the scrub, never flipped onto the field.');
c('I.A.12', 'fact', 'Pouring solutions', 'Pour slowly near the table edge; bottle never touches the basin; opened bottles are not recapped.');
c('I.A.12', 'fact', 'Distance from the sterile field', 'Nonsterile staff stay at least 12 inches (30 cm) away.');
c('I.A.12', 'fact', 'Sterile table edges', 'Only the top is sterile; the edges and anything below table level are not.');
c('I.A.12', 'fact', 'Unattended sterile field', 'Considered contaminated: sterility depends on continuous observation.');

// ── I.A.13 Surgical scrub
c('I.A.13', 'fact', 'Hands during the scrub', 'Held above the elbows so water drains from the hands toward the elbows.');
c('I.A.13', 'fact', 'Scrub area', 'Fingertips to about 2 inches above the elbows, all surfaces.');
c('I.A.13', 'fact', 'First scrub of the day', 'Clean under the nails with a nail cleaner under running water.');
c('I.A.13', 'fact', 'Touching the faucet during a scrub', 'Repeat the scrub for the contaminated area as policy states.');
c('I.A.13', 'fact', 'Alcohol-based surgical hand rub', 'Prewash if soiled or as the maker directs; hands dry; apply as directed; let dry fully before gowning.');
c('I.A.13', 'fact', 'Before starting the scrub', 'Mask, head cover and eye protection on; jewelry off; nails checked.');
c('I.A.13', 'fact', 'Drying after the scrub', 'Sterile towel, fingertips to elbow, a different end for each arm.');

// ── I.A.14 Gown and glove
c('I.A.14', 'fact', 'Sterile areas of a gown', 'Front from chest to sterile-field level; sleeves from 2 inches above the elbow to the cuff.');
c('I.A.14', 'fact', 'Unsterile areas of a gown', 'Back, neckline, shoulders, axillae and anything below field level.');
c('I.A.14', 'fact', 'Torn glove during a case', 'Circulator removes it; another sterile member regloves the scrub (assisted). Closed gloving can’t be repeated.');
c('I.A.14', 'fact', 'Tying a wraparound gown', 'Pass the tie card to a sterile member or circulator, turn, take the tie back and fasten at the side.');
c('I.A.14', 'term', 'Open gloving', 'Gloving with the hands already through the cuffs; used for glove changes and some sterile procedures.');

// ── I.A.15 Mayo and back table
c('I.A.15', 'fact', 'Draping the Mayo stand', 'Hands inside the cuff of the Mayo cover; slide it over the tray and frame; steady the stand with a foot.');
c('I.A.15', 'fact', 'When the Mayo stand comes over the patient', 'After draping, just above the patient without touching them.');
c('I.A.15', 'fact', 'Towels on the Mayo tray', 'Reinforce the drape, cushion instruments and absorb moisture.');

// ── I.A.16 Bowel technique
c('I.A.16', 'term', 'Bowel technique', 'Instruments that touched the open bowel are kept on a separate setup and removed before closure; gloves changed.');
c('I.A.16', 'term', 'Tumor isolation technique', 'Instruments and gloves are changed after the tumor is removed, to avoid seeding cancer cells.');

// ── I.A.17 Setup and counts
c('I.A.17', 'fact', 'Loading a scalpel blade', 'Use a needle holder, never fingers; blade pointing away.');
c('I.A.17', 'fact', 'Initial count', 'Before incision; scrub and circulator count aloud together, viewing each item; sponges separated.');
c('I.A.17', 'fact', 'Package with the wrong number of sponges', 'Remove the whole package from the field, bag and label it, and keep it out of the count.');
c('I.A.17', 'fact', 'Medications on the field', 'Every container and syringe labeled (name, strength) and verified aloud with the circulator.');
c('I.A.17', 'term', 'Neutral zone', 'A set spot for placing and picking up sharps so they are not passed hand to hand.');
c('I.A.17', 'term', 'Radiopaque sponge marker', 'Strip in surgical sponges that shows on x-ray if one is retained.');

// ── I.A.18 Transfer
c('I.A.18', 'fact', 'Before transfer', 'Lock the stretcher and OR table wheels; level the surfaces.');
c('I.A.18', 'fact', 'Transferring an anesthetized patient', 'At least 4 people: anesthesia at the head (airway, calls the move), one at the feet, one each side; use a lateral transfer device.');
c('I.A.18', 'fact', 'Suspected spine injury', 'Keep the head, neck and spine aligned; move as one unit (log roll).');

// ── I.A.19 Safety devices
c('I.A.19', 'fact', 'Safety strap', 'About 2 inches above the knees, over a blanket; snug but not restricting circulation.');
c('I.A.19', 'fact', 'Arm boards', 'Abduction below 90°; palms up; elbows padded (brachial plexus, ulnar nerve).');
c('I.A.19', 'fact', 'Supine pressure points', 'Occiput, scapulae, elbows, sacrum, heels.');
c('I.A.19', 'fact', 'After any position change', 'Recheck alignment, padding and every safety device.');

// ── I.A.20 SCDs
c('I.A.20', 'fact', 'When SCDs are started', 'Applied and turned on before induction.');
c('I.A.20', 'fact', 'SCD fit', 'Snug with about two fingers of space between sleeve and leg.');
c('I.A.20', 'fact', 'SCD contraindications', 'Known DVT in the leg, severe arterial disease, leg infection or wound, recent graft.');
c('I.A.20', 'term', 'Virchow’s triad', 'Venous stasis + vessel wall injury + hypercoagulability → DVT.');

// ── I.A.21 Positioning
c('I.A.21', 'procedure', 'Supine', 'On the back. Most common. Pillow under knees, heels padded, arms <90°.');
c('I.A.21', 'procedure', 'Trendelenburg', 'Supine, head down. Lower abdomen and pelvis. Risks: ↑ intracranial/intraocular pressure, ↓ lung expansion.');
c('I.A.21', 'procedure', 'Reverse Trendelenburg', 'Supine, head up. Upper abdomen (lap chole), head and neck. Risk: venous pooling in legs.');
c('I.A.21', 'procedure', 'Fowler / beach chair', 'Semi-sitting. Shoulder, some cranial surgery. Risk: venous air embolism, hypotension.');
c('I.A.21', 'procedure', 'Prone', 'Face down on chest rolls (clavicles to iliac crests). Eyes, breasts and genitals free of pressure. Spine surgery.');
c('I.A.21', 'procedure', 'Jackknife (Kraske)', 'Prone with hips flexed over the table break. Rectal and pilonidal procedures.');
c('I.A.21', 'procedure', 'Lateral', 'On the side, named for the side down. Axillary roll below the down-side axilla; lower leg flexed, pillow between legs.');
c('I.A.21', 'procedure', 'Kidney position', 'Lateral with the flank over the kidney rest and the table flexed to open the space between ribs and iliac crest.');
c('I.A.21', 'fact', 'Common peroneal nerve', 'Injured by pressure at the lateral knee (stirrup post) → foot drop.');
c('I.A.21', 'fact', 'Lithotomy – end of case', 'Lower legs slowly and together; keep fingers clear of the table break when the foot section is raised.');

// ── I.A.22 Skin prep
c('I.A.22', 'fact', 'Hair removal', 'Only if it interferes; electric clippers, not razors; as close to surgery as possible, outside the OR if possible.');
c('I.A.22', 'fact', 'Prep direction', 'Incision site outward (clean to dirty); a sponge that reached the edge is discarded.');
c('I.A.22', 'fact', 'Dirty areas in the prep field', 'Umbilicus (cleaned first with applicators), stoma, vagina, anus, open wounds: prepped last, separate sponges.');
c('I.A.22', 'fact', 'Alcohol-based preps', 'Flammable. Dry completely, no pooling, remove soaked linen before draping and ESU use.');
c('I.A.22', 'fact', 'Chlorhexidine – avoid', 'Eyes, middle ear (ototoxic), meninges and mucous membranes.');
c('I.A.22', 'fact', 'Vaginal prep agent', 'Povidone-iodine (aqueous) is commonly used on mucous membranes.');

// ── I.A.23 Gowning others
c('I.A.23', 'fact', 'Gowning another person', 'Hold the gown at the shoulders with your hands under the folded outer layer.');
c('I.A.23', 'fact', 'Gloving another person', 'Stretch the cuff open, palm toward them, your thumbs kept out of the cuff.');

// ── I.A.24 Draping
c('I.A.24', 'fact', 'Draping direction', 'Place at the incision site, then unfold outward. Never slide a drape toward the incision.');
c('I.A.24', 'fact', 'Penetrating towel clip', 'Tips contaminated once through the drape; leave it in place until the end.');
c('I.A.24', 'fact', 'Drape below table level', 'Unsterile; do not bring it back up.');
c('I.A.24', 'term', 'Incise drape (e.g. Ioban)', 'Adhesive plastic drape applied to dry, prepped skin; the incision is made through it.');

// ── I.A.25 – I.A.27
c('I.A.25', 'fact', 'Securing cords and tubing', 'Non-perforating holders. Never coil an ESU cord around a metal clamp.');
c('I.A.25', 'fact', 'ESU pencil not in use', 'Kept in an insulated holster.');
c('I.A.26', 'fact', 'Draped C-arm', 'Sterile only at or above the level of the field; parts below the table are not.');
c('I.A.26', 'fact', 'Robot arms', 'Draped by sterile team members with the maker’s drapes before docking.');
c('I.A.27', 'term', 'Universal Protocol', 'Preprocedure verification + site marking + time out (and sign-out at the end).');
c('I.A.27', 'fact', 'Site marking', 'By the person performing the procedure; must be visible after prep and draping.');
c('I.A.27', 'fact', 'Time out', 'Immediately before incision; all activity stops; whole team confirms patient, procedure, site, position, implants, equipment.');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'preop-cards.json'), JSON.stringify(cards, null, 2));
const per = {}; for (const x of cards) per[x.subtopic] = (per[x.subtopic] ?? 0) + 1;
console.log(`${cards.length} cards →`, JSON.stringify(per));
