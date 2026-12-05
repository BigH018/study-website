// Run from repo root: node scripts/authoring/intraop-b8.mjs content-batches
// Intraop batch 8: I.B.7 intraop assistance (15), I.B.8 incisions (15), I.B.20 implants (10), I.B.21 grafts (12).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [107, 107, 107, 107] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const INC = `${F}, surgical incisions`;
const IMP = `${AORN}, implant management`;
const GR = `${F}, grafts and tissue banking`;

// ───────── I.B.7 Provide intraoperative assistance under the direction of the surgeon (15)
const A = 'I.B.7';
q(A, 1, 'What is "countertraction" when assisting the surgeon?',
  ['Pulling tissue in the opposite direction to the surgeon’s pull', 'Pushing tissue toward the surgeon so it lies loose and slack', 'Releasing all tension so the tissue can rest between surgical steps', 'Holding the retractor still while the surgeon closes the skin'],
  ['Opposing tension stretches the tissue plane so the surgeon can see and cut along it.', 'Slack tissue is harder to dissect, the opposite of the goal.', 'Releasing tension loses the exposure.', 'Holding a retractor is retraction, not countertraction.'],
  'Traction and countertraction open tissue planes for safer, cleaner dissection.', `${F}, assisting the surgeon`);
q(A, 1, 'Whose direction does the surgical technologist follow when assisting during surgery?',
  ['The operating surgeon’s', 'The circulator’s, who runs the room and the record', 'The anesthesia provider’s, who monitors the patient', 'The most senior nurse’s, whoever is present'],
  ['Intraoperative assistance is given under the direction of the operating surgeon, within scope of practice and policy.', 'The circulator coordinates the room but doesn’t direct operative tasks.', 'Anesthesia directs anesthetic care, not operative assistance.', 'Seniority doesn’t determine who directs operative assistance.'],
  'Assisting tasks are done under the surgeon’s direction and within the CST’s scope of practice.', `${F}, roles of the surgical team`);
q(A, 2, 'The surgeon is dissecting and asks the scrub to "hold this up." What is the scrub’s best approach?',
  ['Grasp where shown, with the instrument and tension the surgeon wants', 'Grasp the nearest tissue with a toothed clamp and pull upward firmly', 'Hold the tissue with the fingers of a gloved hand to feel the tension', 'Wait until the surgeon finishes and then lift the tissue with a sponge'],
  ['Using the right instrument at the spot shown, with controlled tension, gives exposure without tearing tissue.', 'A toothed clamp and firm pull can tear delicate tissue.', 'Fingers slip and give poor, uneven control compared with an instrument.', 'The surgeon needs the exposure now, not afterwards.'],
  'Follow the surgeon’s direction on where and how to retract or hold tissue.', `${F}, assisting the surgeon`);
q(A, 2, 'While the surgeon sews a running bowel anastomosis, what does the assistant usually do?',
  ['Follow the suture, keeping light tension on it', 'Cut the suture after each stitch is placed', 'Tie a knot after each throw the surgeon makes', 'Pull the suture as tight as possible each time'],
  ['Following keeps the running suture snug and out of the way without cutting through the bowel.', 'A running suture isn’t cut after each stitch.', 'Knots are only tied at the ends of a running suture.', 'Excess tension can tear through bowel or purse-string it.'],
  'Following a running suture means steady, light tension.', `${F}, gastrointestinal surgery`);
q(A, 2, 'During a laparotomy, the surgeon asks the assistant to "run the bowel." What is being done?',
  ['Inspecting the small bowel along its length, section by section', 'Irrigating the bowel lumen with warm saline through a catheter', 'Removing a segment of bowel and sending it as a pathology specimen', 'Placing the bowel in a bag outside the abdomen during closure'],
  ['Running the bowel means passing it hand over hand (or with atraumatic clamps) to inspect its whole length for injury or disease.', 'This doesn’t involve irrigating the lumen.', 'No resection is involved.', 'Bowel bags hold bowel aside during some cases but this isn’t "running" it.'],
  'Running the bowel is a systematic inspection of its length.', `${F}, gastrointestinal surgery`);
q(A, 3, 'While retracting, the scrub notices the retractor blade is pressing on the liver edge and the tissue is turning pale. What should the scrub do?',
  ['Tell the surgeon and ask to reposition the blade', 'Keep the same pressure, since the surgeon placed the blade', 'Remove the retractor quickly without saying anything', 'Pull harder so the surgeon gets a better view of the area'],
  ['Pale tissue under a blade suggests ischemia; the surgeon is told so the blade can be moved safely.', 'The scrub must speak up when tissue is at risk.', 'Removing it suddenly can cause loss of exposure or injury.', 'More force worsens the ischemia.'],
  'Report tissue blanching or injury from retraction promptly.', `${F}, assisting the surgeon`);
q(A, 1, 'Which task is commonly within the CST’s role as an assistant during surgery?',
  ['Retracting, suctioning and cutting suture as directed', 'Deciding the surgical approach and choosing the incision site', 'Signing the operative consent on the patient’s behalf', 'Prescribing postoperative pain medicine for the patient'],
  ['CSTs commonly retract, suction, sponge, cut suture and drive the camera under the surgeon’s direction.', 'The surgeon decides the approach.', 'Consent is the patient’s (or legal representative’s) and the surgeon’s responsibility.', 'Prescribing is outside the CST’s scope.'],
  'CST assisting duties are performed under direction and within policy.', `${F}, roles of the surgical team`);
q(A, 2, 'During a skin closure with staples, what does the assistant do with the toothed forceps?',
  ['Evert and line up the skin edges ahead of the stapler', 'Hold the skin edges inverted so they touch underneath', 'Press the skin down flat with the side of the forceps', 'Lift the stapler away after each firing'],
  ['Everting and aligning the edges ahead of each staple gives a flat, well-healed scar.', 'Inverted edges heal poorly.', 'Pressing flat doesn’t align or evert the edges.', 'The surgeon controls the stapler.'],
  'Evert and align the skin edges with toothed forceps ahead of each staple.', `${F}, wound closure`);
q(A, 2, 'The surgeon asks the scrub to put pressure on a bleeding area with a lap sponge. How long should pressure usually be held?',
  ['Until the surgeon says to release, often several minutes', 'Just a few seconds, then lift it to check whether the bleeding has stopped', 'Until the scrub’s hand gets tired, then let go', 'Only while the surgeon is looking at the site'],
  ['Steady pressure for several minutes lets a clot form; lifting early disrupts it.', 'Frequent lifting disturbs the forming clot.', 'Pressure is released when directed, not by fatigue.', 'Pressure is maintained until told to release.'],
  'Hold pressure steadily until the surgeon directs otherwise.', `${F}, hemostasis`);
q(A, 3, 'The surgeon asks the scrub to cut a tissue that the scrub isn’t sure is the right structure. What should the scrub do?',
  ['Clarify with the surgeon before cutting', 'Cut it, since the surgeon gave the order', 'Cut halfway and then wait for instructions', 'Ask the circulator to look at it first'],
  ['If there is any doubt about the structure, the scrub confirms with the surgeon before acting; cutting the wrong structure can cause serious injury.', 'Acting on doubt risks harm.', 'A partial cut still causes injury.', 'The surgeon, not the circulator, knows the anatomy and intent.'],
  'When in doubt about a structure or an instruction, clarify with the surgeon before acting.', `${F}, assisting the surgeon`);
q(A, 1, 'What is the main purpose of suctioning during dissection?',
  ['To keep the field clear so the surgeon can see', 'To remove tissue that the surgeon has cut away', 'To keep the instruments clean between uses', 'To cool the tissue after electrosurgery'],
  ['Suction removes blood and fluid so the surgeon can see structures clearly.', 'Tissue is removed with instruments, not suction.', 'Instruments are wiped with a sponge.', 'Cooling is done with irrigation.'],
  'Suction keeps the field clear of blood and fluid so structures can be seen.', `${F}, assisting the surgeon`);
q(A, 2, 'During a laparoscopic case, the surgeon asks the scrub to retract the gallbladder fundus over the liver. Which port is usually used?',
  ['A lateral port, with a grasper on the fundus', 'The umbilical port, holding the camera only', 'The epigastric port, with the clip applier', 'Any port, using the suction-irrigator tip to push it'],
  ['A grasper through a lateral port holds the fundus up over the liver to expose Calot’s triangle.', 'The umbilical port holds the camera.', 'The epigastric port is the surgeon’s working port.', 'Suction tips don’t hold the fundus.'],
  'In lap chole, the assistant retracts the fundus cephalad through a lateral port.', `${F}, laparoscopic cholecystectomy`);
q(A, 1, 'Why does the assistant keep hands and instruments out of the surgeon’s line of sight?',
  ['So the surgeon can see the operative site clearly', 'So the circulator can see the surgeon’s hands and the field', 'So the camera can record the whole procedure', 'So the instruments stay warm'],
  ['A clear view is essential for safe surgery; the assistant positions hands and instruments to keep it open.', 'This isn’t about the circulator’s view.', 'Recording isn’t the reason.', 'Warmth isn’t the reason.'],
  'Keep the surgeon’s view clear while assisting.', `${F}, assisting the surgeon`);
q(A, 2, 'The surgeon is about to place a stitch close to a vessel and asks the assistant to "retract the vessel gently." Which item is best?',
  ['A vessel loop', 'A Kocher clamp', 'A towel clip', 'A Backhaus clamp'],
  ['Vessel loops (silicone bands) retract vessels gently without crushing them.', 'Kochers have teeth and can damage vessels.', 'Towel clips pierce tissue.', 'Backhaus clamps pierce tissue.'],
  'Use vessel loops or atraumatic instruments to retract vessels.', `${F}, vascular surgery`);
q(A, 3, 'The surgeon asks the CST to close the skin. Under what conditions may the CST do this?',
  ['When it is within scope, permitted by policy and directed by the surgeon', 'Whenever the surgeon has left the room early', 'Only if the patient gives verbal permission first', 'Never, since CSTs cannot touch the incision'],
  ['Tasks like skin closure may be done by qualified personnel when allowed by state law, facility policy and the surgeon’s direction.', 'The surgeon remains responsible and must direct it.', 'Patient permission isn’t how scope is determined.', 'CSTs often assist with closure when policy allows.'],
  'Scope of practice depends on law, policy and the surgeon’s direction.', `${F}, roles of the surgical team`);

// ───────── I.B.8 Identify types of operative incisions (15)
const I = 'I.B.8';
q(I, 1, 'Which incision gives the fastest entry and widest exposure to the abdomen, so it is common in trauma?',
  ['Midline (vertical)', 'Pfannenstiel (low transverse)', 'McBurney (right lower quadrant)', 'Right subcostal (Kocher)'],
  ['The midline incision through the linea alba is quick, relatively bloodless and can be extended.', 'The Pfannenstiel gives limited, pelvic-only exposure.', 'McBurney’s is a small appendectomy incision.', 'The subcostal exposes the gallbladder and biliary tract.'],
  'The midline laparotomy is the trauma incision: quick, flexible and extendable.', INC);
q(I, 1, 'Which incision is commonly used for an open appendectomy?',
  ['McBurney (right lower quadrant)', 'Left subcostal (along the costal margin)', 'Median sternotomy', 'Thoracoabdominal'],
  ['McBurney’s muscle-splitting incision lies over the appendix in the right lower quadrant.', 'The left subcostal is used for the spleen.', 'The sternotomy opens the chest.', 'The thoracoabdominal opens chest and abdomen together.'],
  'McBurney (or Rocky-Davis) incisions are used for open appendectomy.', INC);
q(I, 1, 'Which incision is used for most cesarean sections and many gynecologic procedures?',
  ['Pfannenstiel', 'McBurney', 'Right subcostal', 'Posterolateral thoracotomy'],
  ['The Pfannenstiel is a low transverse incision above the pubis; it is strong and cosmetic.', 'McBurney’s is for the appendix.', 'The right subcostal is for the gallbladder.', 'A thoracotomy opens the chest.'],
  'Pfannenstiel: low transverse "bikini" incision for pelvic surgery.', INC);
q(I, 1, 'Which incision is used for an open cholecystectomy?',
  ['Right subcostal (Kocher)', 'Left subcostal', 'Pfannenstiel (low transverse)', 'Left inguinal'],
  ['The right subcostal incision follows the costal margin over the gallbladder.', 'The left subcostal is on the wrong side.', 'The Pfannenstiel is pelvic.', 'The inguinal incision is for hernia.'],
  'Right subcostal = gallbladder and biliary tree; left subcostal = spleen.', INC);
q(I, 2, 'Which incision is commonly used for an open splenectomy?',
  ['Left subcostal', 'Right subcostal', 'McBurney', 'Pfannenstiel'],
  ['The left subcostal incision gives access to the spleen beneath the left costal margin (a midline may be used in trauma).', 'The right subcostal is for the gallbladder.', 'McBurney’s is for the appendix.', 'The Pfannenstiel is pelvic.'],
  'Subcostal incisions follow the costal margin on the side of the organ.', INC);
q(I, 1, 'Which incision is used for most open-heart procedures?',
  ['Median sternotomy', 'Posterolateral thoracotomy', 'Bilateral subcostal (chevron)', 'Flank'],
  ['Splitting the sternum gives full access to the heart and great vessels.', 'The posterolateral thoracotomy is for lung surgery.', 'The chevron is for upper abdominal organs.', 'The flank incision is for the kidney.'],
  'The median sternotomy, splitting the sternum, is the standard incision for cardiac surgery.', INC);
q(I, 2, 'Which incision is most often used for an open lobectomy?',
  ['Posterolateral thoracotomy', 'Median sternotomy (sternal split)', 'Right subcostal', 'Pfannenstiel'],
  ['The posterolateral thoracotomy, with the patient lateral, gives wide access to the lung.', 'The sternotomy is for the heart and mediastinum.', 'The subcostal is abdominal.', 'The Pfannenstiel is pelvic.'],
  'Lung surgery: posterolateral thoracotomy with the patient lateral.', `${F}, thoracic surgery`);
q(I, 2, 'Which incision is used for an open nephrectomy, with the patient in the lateral position?',
  ['Flank', 'Pfannenstiel', 'Median sternotomy', 'McBurney'],
  ['The flank incision, between the 12th rib and iliac crest, reaches the kidney retroperitoneally.', 'The Pfannenstiel is pelvic.', 'The sternotomy is cardiac.', 'McBurney’s is for the appendix.'],
  'Flank incisions approach the kidney in the lateral position.', `${F}, genitourinary surgery`);
q(I, 3, 'A liver transplant or pancreatic resection needs wide upper abdominal exposure. Which incision is often used?',
  ['Bilateral subcostal (chevron)', 'Pfannenstiel', 'McBurney', 'Left inguinal'],
  ['The chevron (bilateral subcostal) gives wide exposure of the upper abdomen.', 'The Pfannenstiel is pelvic.', 'McBurney’s is small and in the right lower quadrant.', 'The inguinal incision is for hernias.'],
  'Chevron incisions expose the liver, pancreas and upper abdomen widely.', INC);
q(I, 3, 'Which incision opens the chest and abdomen together, for example for an esophagogastrectomy?',
  ['Thoracoabdominal', 'Median sternotomy', 'Flank', 'Pfannenstiel'],
  ['The thoracoabdominal incision crosses the costal margin to open both cavities.', 'The sternotomy opens only the chest.', 'The flank is retroperitoneal.', 'The Pfannenstiel is pelvic.'],
  'Thoracoabdominal incisions open both cavities.', INC);
q(I, 2, 'Why do transverse abdominal incisions tend to heal with less risk of dehiscence than vertical ones?',
  ['They run along the lines of tension of the abdominal wall', 'They are made through the linea alba, which is very strong', 'They are always much shorter than vertical incisions', 'They cut through less skin than a vertical incision does'],
  ['Transverse incisions follow the fibers and tension lines of the abdominal wall, so closure is under less stress.', 'The linea alba is the site of midline (vertical) incisions.', 'Length varies.', 'The amount of skin isn’t the reason.'],
  'Transverse incisions are stronger and more cosmetic; vertical incisions are faster and extendable.', INC);
q(I, 2, 'Which incision is used for an open inguinal hernia repair?',
  ['An oblique incision above the inguinal ligament', 'A long midline incision from the xiphoid to the pubis', 'A right subcostal incision', 'A median sternotomy'],
  ['An oblique incision parallel to the inguinal ligament exposes the inguinal canal.', 'A full midline is unnecessary.', 'The subcostal is upper abdominal.', 'The sternotomy is cardiac.'],
  'Inguinal incisions lie parallel to the inguinal ligament.', `${F}, hernia repair`);
q(I, 1, 'What is a paramedian incision?',
  ['A vertical incision a short distance to one side of the midline', 'A transverse incision just above the pubic bone, in the skin crease', 'An incision along the costal margin', 'An incision through the sternum'],
  ['A paramedian incision is vertical and lateral to the midline, through the rectus sheath.', 'That is the Pfannenstiel.', 'That is subcostal.', 'That is a sternotomy.'],
  'Paramedian incisions are vertical and off the midline.', INC);
q(I, 2, 'Why are skin incisions planned along Langer’s lines when possible?',
  ['They heal with thinner, less noticeable scars', 'They bleed much more, which helps healing', 'They avoid the need for any suture', 'They are always the shortest route to the organ'],
  ['Langer’s (tension) lines follow the direction of skin fibers; incisions along them gape less and scar better.', 'Bleeding doesn’t help healing.', 'Closure is still needed.', 'Cosmesis, not distance, is the reason.'],
  'Langer’s lines guide cosmetic incision placement.', INC);
q(I, 3, 'During an open appendectomy, the surgeon needs more exposure than a McBurney incision allows. What is a common option?',
  ['Extend the incision or convert to a lower midline', 'Close it and reopen through a Pfannenstiel incision instead', 'Make a median sternotomy for extra room', 'Use only stronger retraction'],
  ['The incision can be extended (muscle-cutting) or a midline incision made for better exposure.', 'A Pfannenstiel doesn’t give better access to the appendix.', 'The sternotomy is the chest.', 'Excess retraction can injure tissue and may still be inadequate.'],
  'Incisions can be extended or changed when exposure is inadequate.', INC);

// ───────── I.B.20 Verify implant type and size with the surgeon (10)
const P = 'I.B.20';
q(P, 1, 'When should an implant package be opened onto the field?',
  ['After the surgeon confirms the exact type and size', 'At the start of setup, with all the other supplies', 'As soon as the circulator brings it into the room', 'Before the time-out, so it is ready to use'],
  ['Implants are opened only after the surgeon confirms type, size and side, to avoid wrong implants and waste.', 'Opening early risks the wrong size being used or wasted.', 'Bringing it in doesn’t confirm it is right.', 'Confirmation comes before opening, at the time it is needed.'],
  'Verify the implant with the surgeon before opening it.', IMP);
q(P, 2, 'Before opening an implant, what should be checked on the package?',
  ['Type, size, side, expiration date and package integrity', 'Only the brand name of the manufacturer', 'Only the price printed on the package', 'Only the color coding on the box'],
  ['All details must match the surgeon’s request, and the package must be intact and in date.', 'Brand alone doesn’t confirm type or size.', 'Price isn’t relevant.', 'Color coding alone can mislead.'],
  'Verify every implant detail before opening.', IMP);
q(P, 2, 'Why are lot and serial numbers of implants recorded?',
  ['So patients can be traced if there is a recall', 'So the surgeon gets credit for using them in the case', 'So the implant can be reused later', 'So the circulator can order the same color'],
  ['Traceability allows patients to be notified and treated if an implant is recalled.', 'Credit isn’t the reason.', 'Implants aren’t reused.', 'Color isn’t the reason.'],
  'Implant tracking supports patient safety and recalls.', IMP);
q(P, 2, 'What is the purpose of trial (sizer) implants?',
  ['To find the correct size before opening the real implant', 'To be left in the patient if the real one is unavailable', 'To test the patient for allergies to the material', 'To measure the length of the incision'],
  ['Trials let the surgeon choose the right size; they are removed and never left in the patient.', 'Trials are never implanted.', 'They don’t test for allergy.', 'They don’t measure incisions.'],
  'Trials are removed; only the final implant stays.', `${F}, orthopedic surgery`);
q(P, 3, 'A hip implant needs to be sterilized urgently because the only one available is unsterile. What is the AORN-recommended approach?',
  ['Avoid immediate-use sterilization; if unavoidable, use a BI and document it', 'Flash sterilize it and implant it without any monitoring', 'Soak it in a chemical disinfectant for ten minutes', 'Wipe it with alcohol and implant it'],
  ['Implants shouldn’t undergo immediate-use steam sterilization except in a documented emergency, with a biological indicator (ideally rapid readout) run.', 'Unmonitored flash sterilization of implants is unsafe.', 'Disinfection isn’t sterilization.', 'Alcohol doesn’t sterilize.'],
  'Plan implant availability to avoid immediate-use sterilization.', `${AORN}, sterilization`);
q(P, 2, 'Why should orthopedic joint implants be handled carefully and never scratched?',
  ['Scratches can increase wear and shorten implant life', 'Scratches make the implant harder to see on a later x-ray', 'Scratches make the implant lighter', 'Scratches change the implant’s size'],
  ['Scratched bearing surfaces wear faster and can fail early.', 'X-ray appearance isn’t affected.', 'Weight isn’t the issue.', 'Size isn’t changed meaningfully.'],
  'Protect implant surfaces from scratches.', `${F}, orthopedic surgery`);
q(P, 2, 'Before a cataract surgery, what must be verified about the intraocular lens?',
  ['The lens power matches the surgeon’s plan for that eye', 'The lens color matches the patient’s iris color', 'The lens is the cheapest one available', 'The lens has been opened onto the field before the time-out'],
  ['The lens power (diopters) and type are checked against the plan and the patient’s measurements.', 'Lens color isn’t chosen this way.', 'Cost doesn’t determine the lens.', 'It is opened after verification.'],
  'Verify IOL power and type against the plan.', `${F}, ophthalmic surgery`);
q(P, 1, 'An implant’s package is torn. What should be done?',
  ['Do not use it; obtain another sterile implant', 'Use it, since the implant is still clean', 'Wipe it with alcohol and use it', 'Tape the package closed and use it if the implant looks clean'],
  ['A breached package means the implant is no longer sterile.', 'Clean isn’t sterile.', 'Alcohol doesn’t sterilize.', 'Tape doesn’t restore sterility.'],
  'Damaged packaging means the item is unsterile.', IMP);
q(P, 3, 'The surgeon asks for a 40 mm screw, but the depth gauge showed 36 mm. What should the scrub do?',
  ['Confirm the size with the surgeon before passing it', 'Pass the 40 mm screw without comment', 'Quietly pass a 36 mm screw without telling the surgeon', 'Cut the 40 mm screw down to size'],
  ['The scrub clarifies the discrepancy before the screw is used; a wrong length can harm the patient.', 'Silence risks the wrong implant.', 'Changing the size without telling the surgeon is unsafe.', 'Screws aren’t cut.'],
  'Clarify implant size discrepancies with the surgeon.', IMP);
q(P, 2, 'Why are breast implants handled minimally and kept covered until insertion?',
  ['To reduce contamination and lint or debris on the implant', 'To keep them warm', 'To keep them from drying out', 'To keep them from changing size'],
  ['Minimal handling and keeping them covered reduce contamination and particles that could cause infection or capsular contracture.', 'Warmth isn’t the reason.', 'Implants don’t dry out.', 'Size doesn’t change.'],
  'Handle implants minimally to reduce contamination.', `${F}, plastic surgery`);

// ───────── I.B.21 Prepare bone and tissue grafts (12)
const G = 'I.B.21';
q(G, 1, 'What is an autograft?',
  ['Tissue taken from the patient’s own body', 'Tissue taken from another human donor via a tissue bank', 'Tissue from an animal', 'A synthetic material'],
  ['An autograft is the patient’s own tissue, such as iliac crest bone or saphenous vein.', 'That is an allograft.', 'That is a xenograft.', 'That is a synthetic graft.'],
  'Autograft = self; allograft = human donor; xenograft = animal; synthetic = man-made.', GR);
q(G, 1, 'A porcine heart valve is an example of which graft type?',
  ['Xenograft', 'Autograft', 'Allograft', 'Synthetic graft'],
  ['Tissue from another species, such as pig, is a xenograft.', 'Autograft is the patient’s own.', 'Allograft is from another human.', 'Synthetic grafts are man-made.'],
  'Xenografts come from another species, such as porcine valves or bovine tissue.', GR);
q(G, 1, 'Freeze-dried bone from a tissue bank is an example of which graft type?',
  ['Allograft', 'Autograft', 'Xenograft', 'Synthetic graft'],
  ['Donor human tissue processed by a tissue bank is allograft.', 'Autograft is from the patient.', 'Xenograft is from another species.', 'Synthetic grafts are man-made.'],
  'Allografts come from human donors via tissue banks.', GR);
q(G, 2, 'How should freeze-dried allograft bone usually be prepared?',
  ['Reconstituted per the tissue bank’s instructions', 'Used straight from the package without any preparation', 'Soaked in sterile water for 24 hours', 'Heated in the warmer until soft'],
  ['Freeze-dried grafts are reconstituted (e.g., in saline or antibiotic solution) as the tissue bank directs.', 'Many grafts need rehydration first.', 'Sterile water isn’t standard and 24 hours isn’t practical.', 'Heating isn’t part of preparation.'],
  'Follow the tissue bank’s preparation instructions.', GR);
q(G, 2, 'Why must allograft tracking numbers be documented?',
  ['To trace the graft back to the donor if a problem arises', 'To bill the patient correctly', 'To let the tissue bank know when to send a replacement graft', 'To decide where the graft will be placed'],
  ['Tracking links the recipient to the donor for disease transmission investigations and recalls.', 'Billing isn’t the main reason.', 'Reordering isn’t the reason.', 'Placement is a surgical decision.'],
  'Document graft tracking numbers for traceability.', GR);
q(G, 2, 'An autograft bone is harvested from the iliac crest. How should it be kept until used?',
  ['In a labeled basin, covered with a saline-moistened sponge', 'Dry on the back table, uncovered', 'Soaking in sterile water', 'In formalin'],
  ['Moist, labeled and protected, the graft stays viable and won’t be mistaken for waste.', 'Drying damages living tissue.', 'Water is hypotonic and damages cells.', 'Formalin kills tissue.'],
  'Keep autografts moist, labeled and protected.', GR);
q(G, 2, 'What device is used to harvest a split-thickness skin graft?',
  ['Dermatome', 'Mesher', 'Osteotome', 'Rongeur'],
  ['A dermatome cuts a thin layer of skin at a set thickness.', 'A mesher expands the harvested graft.', 'An osteotome cuts bone.', 'A rongeur bites bone.'],
  'A dermatome harvests the split-thickness graft; a mesher then expands it.', `${F}, plastic surgery`);
q(G, 2, 'Why is a split-thickness skin graft meshed?',
  ['To expand it to cover a larger area and let fluid drain', 'To make it thicker', 'To sterilize it', 'To change its color'],
  ['Meshing cuts slits so the graft stretches and lets blood and fluid escape.', 'Meshing doesn’t thicken it.', 'Meshing doesn’t sterilize.', 'Color doesn’t change.'],
  'Meshing expands grafts and allows drainage.', `${F}, plastic surgery`);
q(G, 3, 'During CABG, the saphenous vein graft is harvested. How is it usually prepared?',
  ['Flushed and stored in a heparinized solution, checked for leaks', 'Placed in formalin until needed', 'Kept dry on the back table', 'Sent to pathology first'],
  ['The vein is gently flushed with heparinized solution to check for leaks and keep it from clotting.', 'Formalin destroys tissue.', 'Drying damages it.', 'It isn’t sent to pathology.'],
  'Vein grafts are kept moist in heparinized solution and leak-tested.', `${F}, cardiac surgery`);
q(G, 2, 'What is applied to the donor site skin before using a dermatome?',
  ['Sterile mineral oil, to help the dermatome glide', 'Alcohol, to tighten the skin and reduce bacteria before cutting', 'Bone wax, to reduce bleeding', 'Formalin, to fix the skin'],
  ['Mineral oil helps the dermatome slide smoothly for an even graft.', 'Alcohol isn’t used for this.', 'Bone wax is for bone.', 'Formalin kills tissue.'],
  'Lubricate the donor site for dermatome use.', `${F}, plastic surgery`);
q(G, 3, 'Which graft is an example of a synthetic vascular graft?',
  ['Expanded PTFE (e.g., Gore-Tex)', 'Saphenous vein', 'Porcine valve', 'Cadaver artery'],
  ['ePTFE is a man-made vascular graft material.', 'Saphenous vein is an autograft.', 'Porcine valves are xenografts.', 'Cadaver arteries are allografts.'],
  'Synthetic vascular grafts include ePTFE and Dacron.', `${F}, peripheral vascular surgery`);
q(G, 2, 'Why is a full-thickness skin graft "defatted" before use?',
  ['Fat beneath the dermis prevents the graft from taking', 'Fat makes the graft too heavy', 'Fat changes the graft color', 'Fat makes the graft too thin'],
  ['Removing fat lets the dermis contact the recipient bed so new vessels can grow in.', 'Weight isn’t the reason.', 'Color isn’t the reason.', 'Fat makes it thicker, not thinner.'],
  'Defatting improves full-thickness graft take.', `${F}, plastic surgery`);

write('intraop-b8');
