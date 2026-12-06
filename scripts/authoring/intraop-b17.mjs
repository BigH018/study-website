// Run from repo root: node scripts/authoring/intraop-b17.mjs content-batches
// Intraop batch 17 (bank doubling): I.B.22 specimens (20), I.B.23 drains/catheters/tubing (18), I.B.24 observe intraop status (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [247, 247, 246, 247] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────────── I.B.22 Specimens (20)
let N = 'I.B.22';
q(N, 1, 'What must go to pathology with every specimen?',
  ['A completed requisition that matches the container label', 'A copy of the anesthesia record for the whole of the case', 'The count sheet showing that all counts were correct', 'A photo of the specimen taken on the back table'],
  ['The requisition gives the pathologist the patient, specimen and clinical details, and must match the label.', 'The anesthesia record isn’t sent.', 'The count sheet stays with the OR record.', 'Photos aren’t routine.'],
  'Specimen = labeled container + matching requisition.', AORN('specimen management'));
q(N, 2, 'When the scrub passes a specimen to the circulator, what helps prevent a labeling error?',
  ['Both say the specimen name aloud and read it back', 'The scrub writes the label on the container lid', 'The circulator guesses the name from the procedure', 'The label is filled in at the end of the case'],
  ['Verbal confirmation with read-back between scrub and circulator ensures the right name is on the label.', 'Labels go on the container, not the lid.', 'Guessing invites error.', 'Labels are completed at once, not at the end.'],
  'Specimen handoff: name it, read it back, label it immediately.', AORN('specimen management'));
q(N, 2, 'The pathologist phones the room with a frozen section result. Who should receive it?',
  ['The surgeon, directly, with read-back', 'The scrub, who passes it on to the surgeon later', 'Anyone in the room who happens to answer the phone', 'The anesthesia provider only'],
  ['The surgeon must hear the result directly (or on speaker) and confirm it, because it guides the operation.', 'Relayed results can be distorted.', 'Results go to the surgeon, not whoever answers.', 'Anesthesia isn’t the decision-maker for the surgical plan.'],
  'Frozen section results go directly to the surgeon, with read-back.', AORN('specimen management'));
q(N, 3, 'Tissue from a suspected gouty tophus is removed. How should it be sent so the crystals can be seen?',
  ['Dry or in alcohol, not in formalin', 'In formalin, like most other tissue', 'In sterile water, sealed up tightly', 'In a culture tube filled with broth'],
  ['Urate crystals dissolve in aqueous formalin, so the tissue is sent fresh or in alcohol as the lab directs.', 'Formalin dissolves the crystals.', 'Water also dissolves urate crystals.', 'Culture broth isn’t for crystal studies.'],
  'Check with pathology for special specimens: gout (no formalin), stones (dry), cultures (fresh).', ref('specimen care'));
q(N, 3, 'Products of conception are removed, and genetic (chromosome) studies are ordered. How is the tissue sent?',
  ['Fresh, in sterile saline or culture medium, not formalin', 'In formalin, so the cells are preserved for later testing', 'Frozen solid in the OR freezer before it is sent', 'Dry in a sealed bag, so that it doesn’t get contaminated'],
  ['Chromosome studies need living cells, so the tissue is sent fresh in sterile medium.', 'Formalin kills cells and prevents culture.', 'Freezing in the OR isn’t the method.', 'Dry tissue dies and dries out.'],
  'Cytogenetics: fresh, sterile, no fixative.', ref('specimen care'));
q(N, 3, 'Why are the time a breast specimen is removed and the time it goes into formalin recorded?',
  ['Delays before fixation can affect hormone receptor test results', 'Pathology charges more for specimens that arrive late in the day', 'Formalin loses its strength if it is opened for too long', 'The surgeon needs the times to complete the operative note'],
  ['Cold ischemia time affects ER/PR and HER2 testing accuracy, so it is kept short and documented.', 'Billing isn’t the reason.', 'Formalin strength isn’t the issue here.', 'The times are for specimen quality, not the op note.'],
  'Breast cancer specimens: record removal and fixation times; aim for prompt fixation.', AORN('specimen management'));
q(N, 2, 'About how much formalin should cover a tissue specimen?',
  ['About 10 times the specimen’s volume', 'Just enough to wet the bottom surface', 'Equal to the specimen’s own volume', 'Twice the specimen’s volume at most'],
  ['A formalin-to-tissue ratio of about 10:1 lets the fixative penetrate properly.', 'Too little leaves parts unfixed.', 'Equal volume isn’t enough.', 'Twice isn’t enough.'],
  'Formalin to tissue ≈ 10:1 for proper fixation.', ref('specimen care'));
q(N, 3, 'Tissue is removed from a patient with suspected Creutzfeldt-Jakob disease. What should be done?',
  ['Notify pathology in advance and follow special handling', 'Handle it like any routine specimen with no extra steps', 'Put it in the regular formalin bin with others', 'Rinse it with bleach before sending it to pathology'],
  ['Prion disease needs special precautions for specimens and instruments; the lab must be told.', 'Routine handling risks exposure.', 'It is kept separate and identified.', 'Bleach would destroy the specimen.'],
  'Suspected CJD: special specimen and instrument handling per policy.', AORN('specimen management'));
q(N, 2, 'Formalin spills on the floor of the substerile room. What should be done?',
  ['Use the formalin spill kit with proper PPE and ventilation', 'Wipe it up with a dry towel and throw it in the regular trash', 'Leave it to evaporate, since it is only a small amount', 'Dilute it with water and mop it into the floor drain'],
  ['Formalin is toxic and a carcinogen; spill kits, PPE and ventilation are used.', 'A dry towel spreads it and exposes staff.', 'Evaporation releases fumes.', 'It isn’t poured down drains without treatment per policy.'],
  'Formalin: closed containers, ventilation, spill kits, PPE.', 'OSHA, formaldehyde standard');
q(N, 2, 'The surgeon sends tissue for culture. What is it placed in?',
  ['A sterile container without preservative', 'A container of 10% buffered formalin', 'A sponge, folded and handed to the circulator', 'A container with 95% alcohol added'],
  ['Preservatives kill microbes, so culture tissue goes in a sterile container (with a little saline if directed).', 'Formalin kills organisms.', 'Sponges aren’t specimen containers.', 'Alcohol kills organisms.'],
  'Culture specimens: sterile container, no preservative, sent promptly.', ref('specimen care'));
q(N, 1, 'Where are specimens documented by the circulator?',
  ['In the intraop record', 'On the count board', 'On the instrument tray', 'On the surgeon’s card'],
  ['Each specimen is recorded in the intraoperative record.', 'The count board tracks counts.', 'Trays aren’t records.', 'The card is for preferences.'],
  'Document every specimen in the intraoperative record.', AORN('perioperative documentation'));
q(N, 3, 'A muscle biopsy is taken for neuromuscular studies. How is it usually handled?',
  ['On saline-moistened gauze, not soaked, sent at once', 'In formalin straight away to stop any breakdown', 'Soaked in a basin of saline until the end of the case', 'Dry in a sealed bag with an ice pack inside'],
  ['Muscle for special studies is kept just moist and sent fresh immediately; soaking causes artifacts.', 'Formalin may prevent some special studies.', 'Soaking damages the fibers.', 'Drying damages the tissue.'],
  'Muscle biopsy: slightly moist gauze, fresh, sent immediately.', ref('specimen care'));
q(N, 2, 'How is the requisition packed with a specimen in its transport bag?',
  ['In a separate outer pocket, away from the specimen', 'Inside the container, floating in the formalin with the tissue', 'Wrapped around the container and taped on securely', 'Inside the bag, touching the wet container'],
  ['Keeping paperwork separate stops it being contaminated by leaks.', 'Paper in formalin is destroyed and contaminated.', 'Wrapping it on can expose it to leaks.', 'It could be soaked by leaks.'],
  'Specimen bags: specimen in the sealed compartment, paperwork in the outer pocket.', AORN('specimen management'));
q(N, 1, 'Who is usually responsible for labeling and sending the specimen after it leaves the field?',
  ['The circulator', 'The scrub', 'The surgeon', 'The anesthetist'],
  ['The circulator labels, documents and sends specimens.', 'The scrub passes it off and confirms the name.', 'The surgeon identifies it.', 'Anesthesia doesn’t handle specimens.'],
  'Scrub: protect and pass. Circulator: label, document, send.', AORN('specimen management'));
q(N, 2, 'A fresh specimen can’t be taken to pathology right away. What is the usual practice?',
  ['Refrigerate it as policy directs', 'Leave it in the OR until morning', 'Freeze it in the OR freezer', 'Put it in the blanket warmer'],
  ['Refrigeration slows breakdown until the specimen can go to the lab, per policy.', 'Room temperature lets tissue break down.', 'Freezing can damage tissue for some studies.', 'Warming speeds breakdown.'],
  'Fresh specimens awaiting transport are refrigerated per policy.', AORN('specimen management'));
q(N, 3, 'A breast lesion was marked with a radioactive seed. After excision, what is important?',
  ['Confirm the seed is in the specimen and label it as radioactive', 'Remove the seed on the back table and throw it in the sharps box', 'Put the specimen in formalin and send it with no special label', 'Send the seed home with the patient as a keepsake'],
  ['The seed must be accounted for (specimen imaging or probe) and the specimen labeled so pathology retrieves it safely.', 'Seeds are tracked and returned per radiation safety rules, not thrown away.', 'Pathology must be told it contains a radioactive seed.', 'Seeds are never given to patients.'],
  'Radioactive seed localization: verify seed in specimen, label radioactive, follow radiation safety tracking.', AORN('specimen management'));
q(N, 2, 'A specimen slips and falls to the floor. What should be done?',
  ['Retrieve it, tell the surgeon, and send it with a note', 'Throw it away, since it is now contaminated and can’t be used', 'Rinse it in saline and send it without any comment', 'Leave it on the floor until the case is completely over'],
  ['A specimen is irreplaceable; it is still sent, with the event noted so pathology knows.', 'Discarding loses diagnostic tissue.', 'Hiding the event can mislead the pathologist.', 'It could be lost or stepped on.'],
  'Dropped specimens are still sent; document the event.', AORN('specimen management'));
q(N, 2, 'Where should specimen labels be completed?',
  ['In the OR, before the specimen leaves the room', 'In the pathology lab, when the specimen arrives', 'At the nurses’ station after the case is done', 'In the PACU, once the patient is awake'],
  ['Labeling in the room, at the time of collection, prevents mix-ups.', 'The lab shouldn’t be guessing who it belongs to.', 'Delays cause errors.', 'Labeling isn’t delayed until PACU.'],
  'Label specimens in the room, immediately.', AORN('specimen management'));
q(N, 3, 'The surgeon wants tissue both cultured and examined for pathology. How is this usually handled?',
  ['The surgeon divides it; one part fresh for culture, the rest in formalin', 'All of it goes in formalin; the lab cultures part of it later on in the lab', 'All of it goes fresh to microbiology; pathology gets none of it at all', 'It is sent on a sponge so that both labs can sample it from there'],
  ['Separate portions, each in the right container and labeled, serve both purposes.', 'Formalin-fixed tissue can’t be cultured.', 'Pathology also needs tissue.', 'Sponges are never used to send specimens.'],
  'Divide tissue for culture (fresh, sterile) and pathology (formalin); label both.', ref('specimen care'));
q(N, 2, 'At the end of the case, why are specimens reconciled between the scrub, circulator and record?',
  ['To confirm every specimen collected has been labeled and sent', 'To find out how much the specimens will cost the patient in the end', 'To see which pathologist will read each specimen', 'To check that all of the specimen containers were the same size'],
  ['Reconciliation ensures no specimen is lost, unlabeled or left in the room.', 'Cost isn’t the purpose.', 'Assignment of pathologist isn’t the purpose.', 'Container size isn’t the purpose.'],
  'Before the patient leaves, confirm all specimens are accounted for and sent.', AORN('specimen management'));

// ───────────── I.B.23 Drains, catheters and tubing (18)
N = 'I.B.23';
q(N, 2, 'Which silicone drain has grooved channels along its length and connects to a bulb for suction?',
  ['Blake drain', 'Penrose drain', 'T-tube drain', 'Sump drain'],
  ['A Blake drain is a fluted (channelled) silicone drain used with closed suction.', 'A Penrose is a soft passive tube.', 'A T-tube sits in the bile duct.', 'A sump drain has an air vent lumen.'],
  'Closed-suction drains: JP, Blake, Hemovac.', ref('drains'));
q(N, 2, 'Why does a sump drain have a second, smaller lumen?',
  ['To let air in so tissue isn’t sucked into the drain', 'To give medicine through the drain into the wound bed', 'To keep the drain warm with a heated wire inside', 'To hold a balloon that anchors the drain in place'],
  ['The vent lumen lets air enter so suction doesn’t pull tissue into the openings.', 'It isn’t for medications.', 'There is no heating wire.', 'Balloons anchor Foley catheters.'],
  'Sump drains are vented double-lumen drains used for large fluid volumes.', ref('drains'));
q(N, 2, 'Which catheter has a flared, winged tip and is often used for nephrostomy or suprapubic drainage?',
  ['Malecot catheter', 'Robinson catheter', 'Coudé catheter', 'Fogarty catheter'],
  ['The Malecot’s winged tip holds it in place in the kidney or bladder.', 'A Robinson is a straight catheter.', 'A Coudé has a curved tip for the urethra.', 'A Fogarty removes clots.'],
  'Self-retaining tips: Malecot (wings), Pezzer (mushroom), Foley (balloon).', ref('drains'));
q(N, 1, 'What is a double-J ureteral stent?',
  ['A stent that curls in the kidney and the bladder to stay in place', 'A stent that is sewn to the skin surface at both of its ends', 'A stent that is placed in the common bile duct after stones', 'A stent placed in the coronary artery after a blockage'],
  ['Curled ends (pigtails) in the renal pelvis and bladder keep the stent from moving.', 'Ureteral stents are internal.', 'A T-tube or biliary stent is used in the bile duct.', 'Coronary stents are a different device.'],
  'Double-J stents keep the ureter open after ureteroscopy or obstruction.', ref('genitourinary surgery'));
q(N, 3, 'After a TURP, why may a Foley with a 30 mL balloon be used?',
  ['The larger balloon presses on the prostatic bed to help control bleeding', 'The larger balloon drains more urine per hour than a smaller one would', 'The larger balloon is filled with warm saline to warm the bladder', 'The larger balloon lets the catheter be removed the same day'],
  ['A larger balloon with traction can tamponade bleeding from the prostatic fossa.', 'Balloon size doesn’t change drainage rate.', 'It is filled with sterile water, not for warming.', 'It doesn’t speed removal.'],
  'Post-TURP: three-way Foley, often 30 mL balloon, continuous irrigation.', ref('genitourinary surgery'));
q(N, 3, 'A chest drainage unit has three chambers. What are they?',
  ['Collection, water seal and suction control', 'Suction, irrigation and medication delivery', 'Air, oxygen and carbon dioxide storage', 'Blood, urine and bile collection'],
  ['Fluid collects in one chamber, the water seal stops air going back, and the third controls suction.', 'These aren’t chest drain chambers.', 'Gases aren’t separated this way.', 'Chest drains collect pleural fluid and air.'],
  'Chest drainage: collection, water seal (one-way valve), suction control.', ref('thoracic surgery'));
q(N, 2, 'Where should a chest drainage unit be kept?',
  ['Below the level of the chest', 'Above the patient’s head', 'On the bed beside the chest', 'At the level of the shoulder'],
  ['Below the chest lets fluid drain by gravity and stops it flowing back.', 'Above the head would let fluid flow back into the chest.', 'At chest level drainage is poor.', 'Shoulder level is too high.'],
  'Chest drains stay upright and below chest level.', ref('thoracic surgery'));
q(N, 3, 'Why shouldn’t a chest tube that is draining air be clamped for transport?',
  ['Trapped air can build up and cause a tension pneumothorax', 'Clamping makes the plastic tube crack and leak blood', 'Clamping makes the water in the seal chamber freeze', 'Clamping shuts off the patient’s oxygen supply line completely'],
  ['If air leaking from the lung can’t escape, pressure builds in the chest.', 'Clamps don’t crack the tube.', 'Water seals don’t freeze.', 'Oxygen supply is separate.'],
  'Don’t clamp chest tubes routinely; keep the unit below the chest and upright.', ref('thoracic surgery'));
q(N, 3, 'An external ventricular drain (EVD) is placed. How is the height of its drip chamber set?',
  ['Leveled to a landmark (e.g. the tragus) at the height ordered', 'Placed down on the floor so that it drains as quickly as possible', 'Hung on the IV pole as high as it will possibly go', 'Laid flat on the bed next to the patient’s head'],
  ['CSF drainage depends on height relative to the ventricles, so it is leveled to a landmark as ordered.', 'Too low overdrains CSF dangerously.', 'Too high stops drainage.', 'Flat on the bed isn’t a controlled level.'],
  'EVD height controls CSF drainage; level and clamp per orders when moving.', ref('neurosurgery'));
q(N, 2, 'About how many millimeters is a 30 French catheter in outer diameter?',
  ['About 10 mm', 'About 30 mm', 'About 3 mm', 'About 90 mm'],
  ['One French is about 0.33 mm, so 30 Fr ≈ 10 mm.', 'French size isn’t millimeters.', '3 mm is about 9 Fr.', '90 mm would be enormous.'],
  'French size divided by 3 gives the approximate outer diameter in millimeters.', ref('drains'));
q(N, 1, 'Why are Luer-lock connections used on many syringes and lines?',
  ['They twist and lock so they don’t come apart', 'They are colored to show which drug is inside', 'They let air in to stop the line from kinking', 'They are cheaper than a slip-tip connection'],
  ['Locking connections stay secure under pressure.', 'Color coding isn’t what Luer-lock means.', 'They don’t let air in.', 'Cost isn’t the reason.'],
  'Use secure locking connections for lines and tubing.', ref('drains'));
q(N, 2, 'Before connecting a tube to the patient, how are tubing misconnections prevented?',
  ['Trace the line from the patient back to its source', 'Connect whichever tube fits the open port on the line', 'Ask the patient which line goes to which port', 'Use tape of the same color on every single line'],
  ['Tracing each line from the patient to its origin catches wrong connections (e.g. feeding tube to IV).', 'Fit isn’t proof of the right connection.', 'Patients under anesthesia can’t confirm.', 'Same-color tape adds confusion.'],
  'Trace every line to its source before connecting.', 'The Joint Commission, tubing misconnections');
q(N, 2, 'Which tube drains the bladder through an opening in the lower abdominal wall?',
  ['Suprapubic catheter', 'Nasogastric tube', 'Double-J ureteral stent', 'T-tube'],
  ['A suprapubic catheter enters the bladder above the pubis.', 'An NG tube drains the stomach.', 'A ureteral stent drains the kidney into the bladder.', 'A T-tube drains the bile duct.'],
  'Suprapubic cystostomy: bladder drainage through the abdominal wall.', ref('genitourinary surgery'));
q(N, 2, 'A patient has a latex allergy. Which drain should be questioned?',
  ['A latex Penrose drain', 'A silicone Blake drain', 'A PVC Jackson-Pratt drain', 'A silicone Foley catheter'],
  ['Traditional Penrose drains are latex; a latex-free alternative is chosen.', 'Silicone is latex-free.', 'PVC JPs are latex-free.', 'Silicone Foleys are latex-free.'],
  'Latex allergy: check drains, catheters and tubing for latex.', AORN('latex safety'));
q(N, 2, 'For a cystoscopy, two irrigation bags are connected to one line. What is used?',
  ['Y-type irrigation tubing', 'Suction tubing with a filter', 'An IV extension set', 'A chest drain connector'],
  ['Y-tubing lets one bag be changed while the other keeps flowing.', 'Suction tubing removes fluid.', 'An IV extension isn’t for large irrigation bags.', 'Chest drain connectors aren’t used here.'],
  'Cysto irrigation: Y-tubing so the flow isn’t interrupted when bags are changed.', ref('genitourinary surgery'));
q(N, 1, 'What is an advantage of a closed drainage system over an open (passive) drain?',
  ['Lower risk of infection', 'Easier to see the fluid', 'No need to secure it', 'It never needs emptying'],
  ['A closed system keeps outside bacteria from entering along the drain.', 'Visibility isn’t the main advantage.', 'All drains are secured.', 'Closed drains are emptied regularly.'],
  'Closed systems reduce infection risk compared with open drains.', ref('drains'));
q(N, 1, 'Which technique is used when a Foley catheter is inserted in the OR?',
  ['Sterile technique', 'Clean technique', 'No-touch technique', 'Any technique'],
  ['Foley insertion is a sterile procedure to prevent urinary tract infection.', 'Clean technique isn’t enough.', 'No-touch alone isn’t the standard.', 'Technique matters.'],
  'Indwelling catheters are placed with sterile technique and a closed system.', ref('urinary catheterization'));
q(N, 2, 'Why is the Foley catheter tubing secured to the patient’s thigh?',
  ['To prevent pulling on the bladder neck and urethra', 'To keep the drainage bag above the bladder', 'To stop urine from flowing while the patient is being moved', 'To mark which leg is the operative side'],
  ['Securing it stops traction injury to the urethra and bladder neck.', 'The bag stays below the bladder.', 'Securing doesn’t stop urine flow.', 'It isn’t a side marker.'],
  'Secure catheter tubing to prevent traction injury.', ref('urinary catheterization'));

// ───────────── I.B.24 Observe intraop status (10)
N = 'I.B.24';
q(N, 2, 'During the case, the scrub notices the surgeon is leaning on the patient’s arm under the drapes. What should the scrub do?',
  ['Mention it so the pressure can be relieved', 'Say nothing, since the arm is padded well', 'Wait to see if a pressure mark appears later', 'Move the arm without telling anyone in the room'],
  ['Prolonged pressure can cause nerve or skin injury; the team needs to know.', 'Padding doesn’t prevent pressure from a person leaning.', 'Waiting allows injury.', 'Moving it alone could disturb positioning or the field.'],
  'Watch for pressure from team members or equipment on the patient.', AORN('positioning the patient'));
q(N, 2, 'Irrigation has run under the patient and pooled near the dispersive pad. Why tell the circulator?',
  ['Wet skin at the pad raises the risk of burns and skin damage', 'Pooled fluid makes the patient warmer than normal during surgery', 'Pooled fluid makes the drapes stick better to the skin', 'Pooled fluid increases the suction canister total at the end'],
  ['Fluid under the patient can cause pad problems, burns and maceration, and chills the patient.', 'Wet skin cools the patient.', 'Sticking isn’t the issue.', 'The canister total isn’t the issue.'],
  'Prevent pooling of fluids under the patient; report it.', ref('electrosurgery'));
q(N, 2, 'Why is the same blood loss more serious in a small child than in an adult?',
  ['A child has a much smaller total blood volume', 'A child’s blood clots faster than an adult’s', 'A child makes new blood cells more slowly', 'A child’s blood is thinner than an adult’s'],
  ['Children have small blood volumes, so a modest loss is a large share of the total.', 'Faster clotting isn’t the reason.', 'Production speed isn’t the main issue.', 'Blood “thinness” isn’t the reason.'],
  'In children, small losses matter: track sponges and suction closely.', ref('pediatric surgery'));
q(N, 1, 'The suction canister suddenly fills quickly with blood. What does this suggest?',
  ['Significant new bleeding', 'Normal irrigation flow', 'A blocked suction tube', 'A leak in the canister lid'],
  ['A rapid rise in suctioned blood signals active bleeding; the team is alerted.', 'Irrigation looks different and is known.', 'A blocked tube would stop filling.', 'A leak would lose fluid.'],
  'Watch suction and sponges for changes in blood loss.', ref('irrigation and suction'));
q(N, 2, 'During a bowel case, the scrub notices a loop of bowel has turned dusky purple. What should the scrub do?',
  ['Tell the surgeon, as it may be losing its blood supply', 'Cover it with a dry towel and keep it out of the surgeon’s sight', 'Irrigate it with cold saline to bring the color back', 'Ignore it, since bowel color changes all the time'],
  ['Dusky bowel can signal ischemia; the surgeon assesses it.', 'Hiding it delays treatment.', 'Cold saline doesn’t restore blood flow.', 'Color change can be important.'],
  'Report changes in tissue color (dusky, pale) to the surgeon.', ref('assisting in surgery'));
q(N, 2, 'The patient’s fingers, tucked at the side under the drapes, look blue. What should be done?',
  ['Tell the circulator and anesthesia so the arm can be checked', 'Cover the hand with another drape so that it stays warm', 'Leave it, since cold fingers are normal in long surgery', 'Ask the surgeon to finish quickly so the arm is freed'],
  ['Blue fingers can mean compressed vessels or poor circulation; position and pulses are checked.', 'Covering doesn’t fix poor circulation.', 'It may be a sign of injury.', 'The problem needs checking now.'],
  'Report changes in color of the extremities under the drapes.', AORN('positioning the patient'));
q(N, 2, 'The scrub notices a heavy retractor has been left resting on the patient’s face during a neck procedure. What should be done?',
  ['Remove it and tell the team', 'Leave it, since it is padded', 'Wait until the case ends', 'Add a towel underneath it'],
  ['Instruments resting on the patient can cause pressure injury, especially on the face and eyes.', 'Padding isn’t a substitute for removing it.', 'Waiting risks injury.', 'A towel doesn’t remove the weight.'],
  'Don’t rest instruments on the patient; protect the face and eyes.', AORN('positioning the patient'));
q(N, 2, 'Late in a long case, the scrub notices very little urine has collected in the Foley bag. Why should anesthesia be told?',
  ['Low output may mean the patient needs more fluid', 'Low output means the catheter must be removed now', 'Low output means the case is going well', 'Low output means the drainage bag is not sterile'],
  ['Urine output reflects kidney perfusion and fluid status; anesthesia may adjust fluids.', 'Removal isn’t the response.', 'Low output isn’t a good sign.', 'Sterility isn’t the issue.'],
  'Urine output is a sign of fluid balance; report changes.', ref('assisting in surgery'));
q(N, 3, 'During a local anesthesia case with sedation, the scrub notices the patient’s lips look bluish. What should the scrub do?',
  ['Alert the team at once, as it may mean low oxygen', 'Continue, since sedated patients often look pale', 'Offer the patient a sip of water to help them', 'Turn up the room lights so the color looks normal'],
  ['Cyanosis suggests hypoxia and must be reported right away.', 'Bluish lips aren’t normal.', 'Nothing is given by mouth during the case.', 'Changing lights hides the sign.'],
  'Cyanosis during sedation is an emergency sign; alert anesthesia or the RN monitoring.', ref('anesthesia and patient monitoring'));
q(N, 2, 'Bloody sponges are building up on the field. Why should they be handed off promptly?',
  ['So blood loss can be measured during the case', 'So the field looks tidy for the surgeon', 'So the sponges can be reused later in the case', 'So the circulator can wash them for reuse'],
  ['Sponges passed off promptly can be counted and weighed, giving an up-to-date blood loss.', 'Neatness isn’t the main reason.', 'Used sponges aren’t reused.', 'Sponges aren’t washed.'],
  'Pass used sponges off for counting and blood loss estimation.', ref('irrigation and suction'));

write('intraop-b17');
