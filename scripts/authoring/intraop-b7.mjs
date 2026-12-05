// Run from repo root: node scripts/authoring/intraop-b7.mjs content-batches
// Intraop batch 7: I.B.22 specimens (19 new), I.B.23 drains/catheters/tubing (18), I.B.27 drains to suction (8),
// I.B.28 dressings and wound site (12), I.B.29 casts/splints/braces (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [91, 91, 91, 90] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const SPEC = `${AORN}, specimen management`;
const DR = `${F}, drains and catheters`;
const DRS = `${F}, wound dressings`;
const CAST = `${F}, orthopedic surgery – casts and splints`;

// ───────── I.B.22 Verify, prepare and label specimens (19)
const S = 'I.B.22';
q(S, 1, 'Which information must be on a specimen label?',
  ['Patient identifiers, specimen name and site (with side)', 'Only the surgeon’s name and the date of the procedure', 'Only the patient’s room number and the specimen type', 'The circulator’s initials and the time the case started'],
  ['Specimen labels carry two patient identifiers, the exact specimen name and site, including side, plus other data required by policy.', 'Without patient identifiers the specimen can be mixed up with another patient’s.', 'Room numbers are not patient identifiers.', 'These don’t identify the patient or the tissue.'],
  'Label specimens with patient identifiers and the exact specimen name, site and side.', SPEC);
q(S, 2, 'The surgeon removes a specimen. How does the scrub confirm what to call it on the label?',
  ['Ask the surgeon to name it, then read the name back', 'Write the name that the scrub thinks fits the tissue best', 'Wait for the pathologist to name it later on', 'Use the procedure name from the schedule'],
  ['Verbal confirmation with the surgeon, read back by the scrub and circulator, prevents labeling errors.', 'Guessing invites errors.', 'The label is needed before the specimen leaves the room.', 'The scheduled procedure may not describe the specimen exactly.'],
  'Confirm specimen identity with the surgeon and read it back.', SPEC);
q(S, 2, 'How should a specimen for frozen section be sent?',
  ['Fresh, with no preservative, sent at once', 'In 10% formalin, sent at the end of the case', 'In sterile water, so the cells are protected', 'Frozen on the back table with ice from the cooler'],
  ['Frozen sections need fresh tissue sent immediately; the pathologist freezes it in the lab.', 'Formalin fixes tissue and prevents a frozen section.', 'Water damages cells.', 'Freezing is done in the lab under controlled conditions.'],
  'Frozen section: fresh, dry (or as policy directs), and sent immediately.', SPEC);
q(S, 1, 'What preservative is most often used for routine permanent tissue specimens?',
  ['10% neutral buffered formalin', 'Normal saline', 'Sterile water', '70% isopropyl alcohol solution'],
  ['Formalin fixes tissue for permanent sections.', 'Saline doesn’t fix tissue.', 'Water damages tissue.', 'Alcohol isn’t the standard fixative for routine specimens.'],
  'Routine permanent specimens go in 10% formalin.', SPEC);
q(S, 2, 'Why should gallstones or kidney stones usually be sent dry rather than in formalin?',
  ['Formalin can interfere with the stones’ chemical analysis', 'Stones dissolve within a few minutes once placed in formalin', 'Stones are not considered specimens and are discarded', 'Formalin makes the stones too soft to be examined'],
  ['Stones are often analyzed for their chemical make-up, which formalin can affect, so they are sent dry.', 'They don’t dissolve that fast.', 'Stones are specimens.', 'Formalin doesn’t soften stones.'],
  'Calculi are usually sent dry for analysis.', SPEC);
q(S, 3, 'A bullet is removed during surgery. How should it be handled?',
  ['With padded instruments, kept dry, and passed on with chain of custody', 'With a toothed clamp, then placed in formalin for routine pathology review', 'Rinsed in saline and handed to the family to keep', 'Thrown in the sharps container after it is counted'],
  ['Bullets are legal evidence. They are handled with rubber-shod or gloved fingers to avoid marks, placed dry, and every handoff is documented.', 'Toothed clamps scratch evidence, and formalin isn’t used.', 'Evidence isn’t given to the family.', 'Evidence must not be discarded.'],
  'Forensic evidence: avoid marking it, keep it dry, and maintain chain of custody.', SPEC);
q(S, 2, 'Why must specimens never be placed on a sponge or towel on the back table?',
  ['They could be thrown away with the sponges or linen', 'Sponges absorb the formalin before it reaches the tissue', 'Towels make the specimen weigh more than it really does', 'Sponges change the colour of the tissue for pathology'],
  ['Specimens on sponges or towels can be lost or discarded by mistake; they are kept in a labeled container or basin.', 'This isn’t the reason.', 'Weight isn’t the concern.', 'Colour change isn’t the concern.'],
  'Keep specimens in a designated container, never on sponges or towels.', SPEC);
q(S, 2, 'Specimens from the right and left breast are removed. How should they be handled?',
  ['In separate containers, each labeled with its side', 'In one container, since they come from one patient', 'In one container with a note saying which is which', 'Labeled only as "breast tissue" without sides'],
  ['Separate, clearly labeled containers prevent mix-ups that could lead to wrong treatment.', 'Mixing them makes the sides impossible to tell apart.', 'A note doesn’t separate the tissue.', 'The side must be on the label.'],
  'Each specimen gets its own container and label.', SPEC);
q(S, 3, 'After a lumpectomy, the surgeon places a short suture on one edge and a long suture on another edge of the specimen. Why?',
  ['To show the pathologist how the specimen was oriented in the body', 'To help the circulator carry the specimen out of the room', 'To keep the specimen from drying out on the way to the pathology lab', 'To mark which parts of the tissue should be thrown away'],
  ['Orientation sutures (often short = superior, long = lateral, per the surgeon) let the pathologist report which margin is involved.', 'They aren’t handles.', 'They don’t prevent drying.', 'No tissue is thrown away.'],
  'Orientation markers allow margin assessment; document them on the requisition.', SPEC);
q(S, 1, 'Which specimen must NOT be placed in formalin?',
  ['A culture swab', 'A uterus', 'A gallbladder', 'An inflamed appendix'],
  ['Culture swabs need living organisms; formalin kills them.', 'A uterus is usually sent in formalin.', 'A gallbladder is usually sent in formalin.', 'An appendix is usually sent in formalin.'],
  'Culture specimens are never put in formalin or other preservatives, because they must contain living organisms.', SPEC);
q(S, 2, 'The surgeon takes an aerobic and an anaerobic culture. What is important for the anaerobic culture?',
  ['Use the correct anaerobic transport tube and send it promptly', 'Let air into the tube so the organisms can breathe', 'Place the swab in formalin so it stays fresh', 'Keep it on the back table with the other specimens until the end of the case'],
  ['Anaerobes die in oxygen, so they go in an oxygen-free transport system and are sent quickly.', 'Air kills anaerobic organisms.', 'Formalin kills all organisms.', 'Delay reduces culture accuracy.'],
  'Anaerobic cultures need oxygen-free transport and prompt delivery.', SPEC);
q(S, 1, 'How is a specimen passed off the sterile field?',
  ['The scrub places it into a container held by the circulator', 'The circulator reaches onto the field with a gloved hand and picks it up', 'The scrub walks it to pathology during the case', 'The surgeon carries it off the field after closure'],
  ['The scrub drops the specimen into the circulator’s container without touching its outside, keeping the field sterile.', 'The circulator mustn’t reach onto the field.', 'The scrub stays at the field.', 'Specimens are passed off when ready.'],
  'Transfer specimens without contaminating the field.', SPEC);
q(S, 2, 'Why should the scrub keep a specimen moist with saline (not water) while it waits on the field?',
  ['Saline keeps the tissue from drying without harming the cells', 'Saline fixes the tissue just as well as formalin does, so no fixative is needed', 'Water is more expensive than saline for this', 'Saline makes the tissue easier to cut'],
  ['A small amount of saline keeps tissue from drying out; water damages cells.', 'Saline doesn’t fix tissue.', 'Cost isn’t the reason.', 'Saline doesn’t change cutting.'],
  'Keep waiting specimens moist with saline unless told otherwise.', SPEC);
q(S, 2, 'An amputated leg is removed. How is it usually managed?',
  ['Wrapped, labeled and sent per policy (pathology or morgue)', 'Discarded in the large biohazard bin at the end of the case', 'Left in the room until the next case starts', 'Placed in formalin in the OR'],
  ['Limbs are wrapped, labeled and handled per policy, which may include cultural or religious requests for burial.', 'Limbs aren’t simply discarded.', 'They aren’t left in the room.', 'Large limbs aren’t placed in formalin in the OR.'],
  'Follow policy and patient wishes for amputated limbs.', SPEC);
q(S, 3, 'A lymph node is removed from a patient with suspected lymphoma. How should it usually be sent?',
  ['Fresh, so special studies such as flow cytometry can be done', 'In formalin, like most other routine specimens, so the cells are preserved', 'In sterile water to keep the cells intact', 'Frozen on dry ice in the OR'],
  ['Lymphoma work-up often needs fresh tissue for flow cytometry and other tests; formalin would prevent these.', 'Formalin limits the special studies needed.', 'Water damages cells.', 'Freezing in the OR isn’t standard.'],
  'Ask whether a specimen needs special handling (fresh, frozen, culture) before fixing it.', SPEC);
q(S, 2, 'When should the specimen be labeled?',
  ['As soon as it is collected', 'At the end of the case, with all the others', 'When it reaches the pathology lab', 'After the patient leaves the room'],
  ['Labeling right away prevents mix-ups, especially with multiple specimens.', 'Delaying labeling increases errors.', 'The lab relies on labels from the OR.', 'Delaying increases errors.'],
  'Label specimens immediately after collection.', SPEC);
q(S, 2, 'Why is the label placed on the container rather than the lid?',
  ['Lids can be separated from containers and mixed up', 'Lids are too small for a label', 'Lids are thrown away in the OR', 'Lids can’t be written on'],
  ['A label on the container stays with the specimen if lids get mixed up.', 'Size isn’t the main reason.', 'Lids aren’t thrown away.', 'Lids can be written on.'],
  'Always label the container, not the lid.', SPEC);
q(S, 1, 'Why is formaldehyde handled with care in the OR?',
  ['It is toxic and a known carcinogen', 'It is flammable when it touches skin', 'It stains the drapes permanently', 'It makes instruments rust'],
  ['Formaldehyde is a carcinogen and irritant; PPE and ventilation are used, and spills are handled per policy.', 'It isn’t flammable on skin.', 'Staining isn’t the safety concern.', 'Rusting isn’t the main concern.'],
  'Handle formalin with gloves, eye protection and good ventilation.', SPEC);
q(S, 3, 'Peritoneal washings are collected during a staging laparoscopy. How are they usually sent?',
  ['Fresh, for cytology, without formalin', 'In formalin, to preserve the cells', 'Discarded after the surgeon looks at them', 'Mixed with the tissue specimens'],
  ['Washings are sent fresh for cytology to look for malignant cells.', 'Formalin isn’t used for washings.', 'Washings are diagnostic specimens.', 'They are kept separate and labeled.'],
  'Peritoneal or pelvic washings are sent fresh to cytology to look for malignant cells.', SPEC);

// ───────── I.B.23 Prepare drains, catheters and tubing (18)
const D = 'I.B.23';
q(D, 1, 'Which drain is a soft latex tube that drains passively by gravity and capillary action?',
  ['Penrose drain', 'Jackson-Pratt drain', 'Hemovac drain', 'Chest tube with water seal'],
  ['The Penrose is a flat, soft passive drain.', 'The JP is an active closed-suction drain with a bulb.', 'The Hemovac is an active closed-suction drain with a spring canister.', 'A chest tube uses a water-seal system.'],
  'Passive drains (Penrose) rely on gravity; active drains (JP, Hemovac) use suction.', DR);
q(D, 1, 'Which closed-wound drain uses a squeezable bulb to create suction?',
  ['Jackson-Pratt (JP)', 'Penrose', 'T-tube', 'Malecot winged catheter'],
  ['The JP bulb is compressed and capped to create gentle suction.', 'The Penrose is passive.', 'The T-tube drains bile.', 'The Malecot is a mushroom-tip catheter.'],
  'JP = bulb suction; Hemovac = spring canister suction.', DR);
q(D, 2, 'After a common bile duct exploration, which drain is placed in the duct?',
  ['T-tube', 'Penrose drain', 'Foley catheter', 'Salem sump'],
  ['A T-tube sits in the bile duct to drain bile and allow later cholangiography.', 'The Penrose is a wound drain.', 'A Foley drains the bladder.', 'The Salem sump is a nasogastric tube.'],
  'T-tubes drain the common bile duct after exploration.', `${F}, biliary surgery`);
q(D, 1, 'What does the French (Fr) size of a catheter describe?',
  ['Its outer diameter (larger number = larger tube)', 'Its length in centimeters', 'Its balloon volume in milliliters, printed on the valve', 'Its wall thickness in millimeters'],
  ['French size is the outer diameter (1 Fr ≈ 0.33 mm), so a higher number means a larger catheter.', 'Length isn’t given by Fr size.', 'Balloon volume is listed separately.', 'Wall thickness isn’t the Fr measure.'],
  'French size: outer diameter; bigger number = bigger tube.', DR);
q(D, 2, 'What is a Foley catheter balloon inflated with?',
  ['Sterile water', 'Normal saline', 'Air', 'Contrast media'],
  ['Sterile water is recommended because saline can crystallize and block the inflation channel, and air can let the balloon float or leak.', 'Saline can crystallize in the channel.', 'Air is not recommended.', 'Contrast isn’t used for routine catheters.'],
  'Inflate Foley balloons with sterile water to the volume stated on the catheter.', DR);
q(D, 2, 'Which catheter has a curved tip to help pass through an enlarged prostate?',
  ['Coudé catheter', 'Straight red rubber catheter', 'Malecot catheter', 'Pezzer catheter'],
  ['The coudé (elbowed) tip follows the curve of the male urethra past an enlarged prostate.', 'A straight catheter may not pass.', 'The Malecot is a winged drainage catheter.', 'The Pezzer is a mushroom-tip catheter.'],
  'Coudé catheters help with difficult male catheterization.', DR);
q(D, 2, 'After a TURP, which catheter allows continuous bladder irrigation?',
  ['Three-way Foley', 'Two-way Foley', 'Straight catheter', 'Penrose drain'],
  ['A three-way Foley has ports for balloon, drainage and irrigation inflow.', 'A two-way has no irrigation port.', 'A straight catheter has no balloon or irrigation port.', 'The Penrose is a wound drain.'],
  'Three-way Foleys allow continuous bladder irrigation.', `${F}, genitourinary surgery`);
q(D, 1, 'Which catheter has a mushroom-shaped tip?',
  ['Pezzer catheter', 'Coudé catheter', 'Robinson catheter', 'Fogarty catheter'],
  ['The Pezzer has a mushroom tip that holds it in place, e.g., for gastrostomy or suprapubic drainage.', 'The coudé has a curved tip.', 'The Robinson (red rubber) is straight.', 'The Fogarty has a balloon for embolectomy.'],
  'Mushroom-tip (Pezzer) and winged-tip (Malecot) catheters are self-retaining.', DR);
q(D, 2, 'Which catheter is used to remove a blood clot (embolus) from an artery?',
  ['Fogarty embolectomy catheter', 'Robinson catheter', 'Malecot catheter', 'Curved coudé-tip urinary catheter'],
  ['The Fogarty is passed beyond the clot, its balloon inflated, and then withdrawn to pull the clot out.', 'The Robinson is a straight urinary catheter.', 'The Malecot is a drainage catheter.', 'The coudé is a urinary catheter.'],
  'Fogarty catheters remove emboli from arteries.', `${F}, peripheral vascular surgery`);
q(D, 2, 'How is a drain usually brought out of the body?',
  ['Through a separate stab wound and sutured to the skin', 'Through the main incision, to avoid making another cut in the skin', 'Left loose without any sutures holding it', 'Taped inside the wound beneath the dressing'],
  ['A separate stab wound lowers infection risk in the main incision, and a skin suture stops the drain falling out.', 'Bringing it through the incision can raise infection risk.', 'An unsecured drain can fall out or slip in.', 'Taping inside the wound doesn’t hold it.'],
  'Drains exit through stab wounds and are secured to the skin.', DR);
q(D, 2, 'Why is a safety pin sometimes placed through the end of a Penrose drain?',
  ['To stop the drain slipping back into the wound', 'To mark the drain so it is included in the final count', 'To make the drain drain faster', 'To connect the drain to suction'],
  ['A sterile safety pin prevents the drain from retracting inside the wound.', 'The pin isn’t a count marker.', 'It doesn’t affect flow.', 'Penroses aren’t connected to suction.'],
  'Secure passive drains so they can’t retract into the wound.', DR);
q(D, 2, 'A Salem sump nasogastric tube has a blue "pigtail." What is it?',
  ['An air vent that prevents the tube sticking to the stomach lining', 'A port for injecting contrast for imaging', 'A balloon port that holds the tube in place', 'An extra drainage lumen to be clamped'],
  ['The blue vent lets air in so suction doesn’t pull the stomach lining into the tube; it is kept open and above the stomach.', 'It isn’t a contrast port.', 'It isn’t a balloon port.', 'It shouldn’t be clamped.'],
  'Salem sump: double lumen with an air vent (pigtail).', DR);
q(D, 3, 'Before connecting IV or irrigation tubing for use, what must be done?',
  ['Prime it to remove all air', 'Run it under hot water', 'Cut it to the shortest length', 'Leave it dry until needed'],
  ['Priming removes air that could cause an air embolism or interrupt flow.', 'Heating tubing isn’t done.', 'Cutting tubing isn’t done.', 'Dry tubing contains air.'],
  'Prime all IV and irrigation tubing before use so no air reaches the patient.', DR);
q(D, 1, 'Which drain is a closed-suction drain with a spring-loaded canister?',
  ['Hemovac', 'Penrose', 'T-tube', 'Cigarette drain'],
  ['The Hemovac’s spring canister is compressed to create suction.', 'Penroses are passive.', 'T-tubes drain bile.', 'A cigarette drain is a passive gauze-filled drain.'],
  'Hemovac = spring canister closed suction.', DR);
q(D, 2, 'Where is the drainage bag of a Foley catheter kept?',
  ['Below the level of the bladder', 'Above the patient on an IV pole', 'On the patient’s chest', 'On the sterile field'],
  ['Keeping the bag below the bladder allows drainage and prevents backflow.', 'Above the bladder causes backflow.', 'On the chest is above the bladder.', 'The bag isn’t sterile-field equipment.'],
  'Urine drainage bags stay below bladder level so urine drains and can’t flow back.', DR);
q(D, 3, 'A chest tube is placed after a lobectomy. What is it connected to?',
  ['A water-seal drainage system', 'A JP bulb', 'An open drainage bag hung on the bed', 'A Penrose drain'],
  ['A water seal lets air and fluid out but not back in, so the lung can re-expand.', 'A JP doesn’t maintain a water seal.', 'An open bag would let air back into the chest.', 'A Penrose isn’t a chest drainage system.'],
  'Chest tubes go to a water-seal system kept below the chest.', `${F}, thoracic surgery`);
q(D, 2, 'Which catheter is commonly used for straight (in-and-out) bladder drainage?',
  ['Robinson (red rubber) catheter', 'Three-way Foley with a 30 mL balloon', 'Pezzer catheter', 'Malecot catheter'],
  ['A straight catheter such as the Robinson has no balloon and is removed after draining.', 'A three-way Foley is for irrigation.', 'Pezzers are self-retaining.', 'Malecots are self-retaining.'],
  'Straight catheters are used for one-time drainage.', DR);
q(D, 2, 'Why is a drain’s type, size and location documented?',
  ['So postoperative staff can manage and remove it correctly', 'So it can be billed to the right company and restocked afterwards', 'So the surgeon can reuse it later', 'So it can be counted as a sharp'],
  ['Documentation guides postoperative care and ensures the drain is removed at the right time.', 'Billing isn’t the main purpose.', 'Drains aren’t reused.', 'Drains aren’t sharps.'],
  'Document each drain’s type, size and location so postoperative staff can manage it.', DR);

// ───────── I.B.27 Connect and activate drains to suction (8)
const C = 'I.B.27';
q(C, 1, 'How is a Jackson-Pratt drain activated?',
  ['Squeeze the bulb flat and replace the plug', 'Fill the bulb with saline', 'Connect it to wall suction at high pressure', 'Leave the plug open'],
  ['Compressing the bulb and closing it creates gentle negative pressure.', 'Saline isn’t added.', 'JPs work on their own bulb suction.', 'An open plug means no suction.'],
  'JP: compress, close, check it stays compressed.', DR);
q(C, 2, 'How is a Hemovac drain activated?',
  ['Compress the canister and close the port', 'Open the port and let the canister fill with air', 'Connect it to a water seal', 'Fill it with sterile water'],
  ['Compressing the spring canister and closing the port creates suction.', 'An open port means no suction.', 'Water seals are for chest tubes.', 'No water is added.'],
  'Hemovac: compress the canister, close the port, then check that it stays compressed.', DR);
q(C, 2, 'After a JP is activated, the bulb fills with air within minutes. What does this suggest?',
  ['An air leak, such as a loose connection or the drain exiting the wound', 'The drain is working perfectly', 'The patient is bleeding heavily', 'The bulb is too small'],
  ['Rapid re-expansion with air means a leak; connections and the exit site are checked.', 'A working drain stays compressed.', 'Blood, not air, would show bleeding.', 'Bulb size isn’t the cause.'],
  'A bulb that re-inflates with air signals a leak.', DR);
q(C, 3, 'A chest tube drainage system is connected to wall suction. What is a common suction level?',
  ['−20 cm H₂O, as ordered', '−200 mm Hg', 'Maximum available wall suction', 'Suction is never used on chest drains'],
  ['A typical order is −20 cm H₂O, set by the suction-control chamber.', 'About −200 mm Hg is many times the usual chest suction and could injure the lung.', 'Maximum suction can damage lung tissue.', 'Suction is often added to help the lung re-expand, though some drains use water seal alone.'],
  'Chest drainage suction is usually about −20 cm H₂O, as ordered.', `${F}, thoracic surgery`);
q(C, 2, 'Why should chest tube tubing not have dependent loops?',
  ['Fluid in loops blocks drainage', 'Loops make the tubing look untidy', 'Loops cause the water seal to dry out', 'Loops increase the suction'],
  ['Fluid trapped in a loop creates back pressure that impairs drainage.', 'Appearance isn’t the reason.', 'Loops don’t dry the seal.', 'Loops reduce effective drainage.'],
  'Keep chest tube tubing free of dependent loops.', `${F}, thoracic surgery`);
q(C, 2, 'How is an NG tube usually connected after surgery?',
  ['To low intermittent suction, as ordered', 'To high continuous wall suction to keep it clear', 'To a water-seal system', 'To nothing, left clamped'],
  ['Low intermittent suction decompresses the stomach without damaging its lining.', 'High continuous suction can damage mucosa.', 'Water seals are for chest tubes.', 'It is connected as ordered.'],
  'Connect drains to suction only as ordered.', DR);
q(C, 3, 'A negative-pressure wound therapy (wound vac) dressing is applied. How do you know it is sealed?',
  ['The foam collapses and the device shows no leak', 'The foam stays fluffy', 'The device alarms continuously', 'Fluid leaks around the edges'],
  ['When sealed, the foam shrinks under negative pressure and there is no leak alarm.', 'Fluffy foam means no seal.', 'Alarms usually mean a leak.', 'Leaks mean the seal is broken.'],
  'Wound vac: foam collapses when the seal is good.', DRS);
q(C, 1, 'Who decides whether a drain is connected to suction?',
  ['The surgeon, by order', 'The scrub, based on preference', 'The anesthesia provider, based on the case', 'The circulator, based on the drain type'],
  ['Drains are connected to suction as ordered by the surgeon.', 'The scrub follows the order.', 'Anesthesia doesn’t order wound drain suction.', 'The circulator connects it, but only as the surgeon orders.'],
  'Drain suction follows the surgeon’s order.', DR);

// ───────── I.B.28 Prepare dressings and wound site (12)
const W = 'I.B.28';
q(W, 1, 'What is the purpose of the contact (primary) layer of a dressing?',
  ['To protect the wound without sticking to it', 'To absorb large amounts of drainage away from the wound', 'To hold the dressing in place', 'To compress the wound'],
  ['The contact layer (e.g., nonadherent Telfa) protects the wound and doesn’t stick.', 'Absorption is the intermediate layer’s role.', 'Securing is the outer layer’s role.', 'Compression is a special dressing.'],
  'Dressing layers: contact, intermediate (absorbent), outer (securing).', DRS);
q(W, 1, 'Which dressing is petroleum-impregnated gauze with bismuth?',
  ['Xeroform', 'Telfa', 'Kerlix', 'ABD pad'],
  ['Xeroform is a nonadherent, mildly antibacterial petrolatum gauze.', 'Telfa is a nonadherent pad.', 'Kerlix is a gauze roll.', 'An ABD pad is a thick absorbent pad.'],
  'Xeroform is a nonadherent contact dressing.', DRS);
q(W, 2, 'Before applying the dressing, how is the skin prepared?',
  ['Cleaned of blood and prep and dried', 'Left slightly damp so that the tape sticks better', 'Covered in ointment everywhere', 'Shaved around the incision'],
  ['Clean, dry skin lets the dressing adhere and is more comfortable.', 'Tape doesn’t stick to wet skin.', 'Ointment prevents adhesion.', 'Shaving isn’t done at the end.'],
  'Clean blood and prep solution from the skin and dry it before applying the dressing.', DRS);
q(W, 2, 'Why are Montgomery straps used?',
  ['For wounds needing frequent dressing changes', 'To hold a skin graft firmly against its recipient bed', 'To immobilize a fracture', 'To close the incision'],
  ['Montgomery straps tie over the dressing so it can be changed without removing tape each time.', 'Grafts use bolster dressings.', 'Fractures use splints.', 'They don’t close incisions.'],
  'Montgomery straps protect skin from repeated tape removal.', DRS);
q(W, 2, 'How should adhesive skin closure strips (Steri-Strips) be applied?',
  ['Across the incision, after a skin adhesive like benzoin', 'Along the length of the incision', 'Around the whole limb', 'Over wet skin'],
  ['Strips go perpendicular to the incision; benzoin helps them stick.', 'Along the incision doesn’t close it.', 'Circumferential strips can constrict.', 'Wet skin prevents adhesion.'],
  'Strips cross the incision on dry, prepared skin.', DRS);
q(W, 2, 'What is a bolster (tie-over) dressing used for?',
  ['Holding a skin graft against its bed', 'Absorbing heavy drainage from a large open wound', 'Closing a laparotomy', 'Protecting the eye'],
  ['Bolsters keep the graft in contact with the bed so it can take.', 'Absorption isn’t the main purpose.', 'Laparotomies are closed with sutures.', 'Eyes use shields.'],
  'Bolster dressings immobilize skin grafts.', `${F}, plastic surgery`);
q(W, 2, 'When should the scrub stop maintaining the sterile field at the end of a case?',
  ['After the dressing is on and the patient is ready to leave', 'As soon as the last skin suture is placed', 'As soon as the final count is correct and has been reported', 'When the surgeon leaves the room'],
  ['The field is kept until the dressing is applied and the patient leaves, in case reopening is needed.', 'The dressing still needs a sterile field.', 'The count is done before closure ends.', 'The surgeon may leave before the patient.'],
  'Keep the sterile field until the patient leaves the room.', DRS);
q(W, 1, 'Which dressing is a large, thick absorbent pad?',
  ['ABD pad', 'Telfa', 'Xeroform', 'Tegaderm'],
  ['ABD pads absorb large amounts of drainage.', 'Telfa is a thin nonadherent pad.', 'Xeroform is a contact layer.', 'Tegaderm is a transparent film.'],
  'ABD pads are absorbent intermediate layers.', DRS);
q(W, 3, 'Liquid skin adhesive (e.g., Dermabond) is used to close the skin. What is important?',
  ['Apply thin layers and keep it out of the eyes and wound', 'Apply antibiotic ointment on top to help it set and seal', 'Apply a thick single layer at once', 'Apply it to wet skin'],
  ['Thin layers bond best; ointment dissolves it; it must not enter the wound or eyes.', 'Ointment weakens it.', 'Thick layers can cause heat and poor bonding.', 'It needs dry skin.'],
  'Skin adhesive: thin layers, dry skin, no ointment.', DRS);
q(W, 2, 'Why should tape not be wrapped all the way around an extremity?',
  ['It can constrict circulation if swelling occurs', 'It makes the dressing look untidy', 'It costs more tape', 'It is difficult to remove without pulling the skin'],
  ['Circumferential tape can act as a tourniquet as the limb swells.', 'Appearance isn’t the concern.', 'Cost isn’t the concern.', 'Removal isn’t the main concern.'],
  'Avoid circumferential tape on extremities.', DRS);
q(W, 2, 'What is a split (drain) sponge used for?',
  ['Fitting around a drain or tube at the skin', 'Packing a deep wound', 'Covering the eye', 'Absorbing heavy bleeding over a large incision'],
  ['A precut sponge fits around a drain where it exits the skin.', 'Packing uses other gauze.', 'The eye uses pads and shields.', 'Heavy drainage uses ABDs.'],
  'Drain sponges fit around tubes at the skin.', DRS);
q(W, 1, 'Which dressing is transparent so the wound can be seen?',
  ['Transparent film (e.g., Tegaderm)', 'ABD pad', 'Kerlix roll', 'Xeroform'],
  ['Transparent films let the site be viewed without removal.', 'ABDs are opaque.', 'Kerlix is opaque.', 'Xeroform is opaque.'],
  'Transparent film dressings let staff inspect the site without removing the dressing.', DRS);

// ───────── I.B.29 Assist with casts, splints and braces (8)
const K = 'I.B.29';
q(K, 2, 'What water temperature should be used for plaster cast rolls?',
  ['Lukewarm', 'Hot, to speed up setting', 'Cold, to slow down setting', 'Any temperature, since it has no effect'],
  ['Lukewarm water lets plaster set at a manageable rate without excess heat.', 'Hot water speeds setting and increases heat, risking burns.', 'Cold water slows setting a lot.', 'Water temperature changes how fast plaster sets and how much heat it gives off.'],
  'Lukewarm water: controlled setting and less heat.', CAST);
q(K, 2, 'Why is a fresh plaster cast supported with the palms, not the fingertips?',
  ['Fingertips can dent the cast and cause pressure points', 'Palms spread body heat evenly, so the cast sets faster', 'Fingertips transfer oils that stop the plaster bonding', 'Palms keep the cast warm'],
  ['Dents create pressure points inside the cast that can cause skin breakdown.', 'Palms don’t speed setting.', 'Skin oils aren’t the concern; dents are.', 'Warmth isn’t the reason.'],
  'Handle wet casts with palms to avoid dents.', CAST);
q(K, 1, 'What is applied to the skin first, before the cast material?',
  ['Stockinette and cast padding', 'Plaster directly on the skin', 'Elastic bandage', 'Tape'],
  ['Stockinette and padding protect the skin and bony prominences.', 'Plaster on skin causes injury.', 'Elastic bandages aren’t under casts.', 'Tape isn’t the base layer.'],
  'Layer: stockinette, padding, then cast material.', CAST);
q(K, 2, 'Why are splints often used instead of full casts right after surgery?',
  ['They allow for swelling', 'They are always stronger', 'They are waterproof', 'They never need padding'],
  ['Splints aren’t circumferential, so they accommodate early swelling.', 'Casts are usually stronger.', 'Splints aren’t waterproof.', 'Splints still need padding.'],
  'Splints accommodate postoperative swelling.', CAST);
q(K, 2, 'After a cast is applied, what should be checked?',
  ['Circulation, movement and sensation distal to the cast', 'Only that the cast edges are smooth and properly padded', 'Only the patient’s temperature', 'Only the cast’s weight'],
  ['Neurovascular checks (colour, capillary refill, sensation, movement) detect a cast that is too tight.', 'Smooth edges matter, but they don’t show whether circulation is compromised.', 'Temperature alone isn’t enough.', 'Weight isn’t a safety check.'],
  'Check neurovascular status after casting.', CAST);
q(K, 2, 'Why should gloves be worn when applying fiberglass casting tape?',
  ['The resin sticks to skin', 'Fiberglass is very hot', 'Fiberglass is sterile', 'Gloves make it set faster'],
  ['Fiberglass resin is sticky and hard to remove from skin.', 'Fiberglass doesn’t get very hot.', 'Casting tape isn’t sterile.', 'Gloves don’t affect setting.'],
  'Wear gloves when applying fiberglass casting tape, because its resin sticks to skin.', CAST);
q(K, 3, 'After a posterior-approach total hip arthroplasty, which device may be placed to help prevent dislocation?',
  ['An abduction pillow between the legs', 'A short arm cast', 'A cervical collar', 'A posterior ankle splint on the operative leg'],
  ['An abduction pillow keeps the legs apart, preventing adduction that could dislocate the hip.', 'Arm casts aren’t related.', 'Collars are for the neck.', 'Ankle splints don’t protect the hip.'],
  'Hip precautions include abduction pillows.', `${F}, orthopedic surgery`);
q(K, 2, 'Which device is used to immobilize the knee after surgery?',
  ['Knee immobilizer', 'Abduction pillow', 'Sling', 'Cervical collar'],
  ['A knee immobilizer keeps the knee straight.', 'Abduction pillows are for hips.', 'Slings are for arms.', 'Collars are for the neck.'],
  'Braces and immobilizers are chosen for the joint they protect, such as a knee immobilizer for the knee.', CAST);

write('intraop-b7');
