// Run from repo root: node scripts/authoring/intraop-b9.mjs content-batches
// Intraop batch 9: I.B.3 anticipate the steps of surgical procedures (70), across specialties.
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [120, 120, 120, 120] });
const F = 'Fuller – Surgical Technology';
const N = 'I.B.3';
const ref = (topic) => `${F}, ${topic}`;

// ── Laparoscopic cholecystectomy
q(N, 1, 'At the start of a laparoscopic cholecystectomy using closed entry, which item is needed first to create the pneumoperitoneum?',
  ['Veress needle and insufflation tubing', 'Maryland dissector and hook cautery', 'Clip applier loaded with medium clips', 'Specimen retrieval bag and a claw grasper'],
  ['The Veress needle is placed and CO₂ insufflated before the first trocar in closed entry.', 'Dissecting instruments come after the ports are in.', 'Clips are applied later, to the cystic duct and artery.', 'The retrieval bag is used at the end.'],
  'Lap chole order: insufflate → ports → retract → dissect Calot’s triangle → clip and cut → remove gallbladder → extract.', ref('laparoscopic cholecystectomy'));
q(N, 2, 'During a lap chole, the critical view of safety has been achieved. What will the surgeon most likely ask for next?',
  ['The clip applier for the cystic duct and artery', 'The specimen bag so that the gallbladder can be removed', 'The suction-irrigator to wash out the liver bed', 'A port-closure device for the umbilical fascia'],
  ['Once the duct and artery are clearly identified, they are clipped and divided.', 'The gallbladder must first be detached from the duct, artery and liver bed.', 'Irrigation of the liver bed comes after removal from the bed.', 'Fascial closure is the last step.'],
  'After the critical view of safety: clip, then divide the cystic duct and artery.', ref('laparoscopic cholecystectomy'));
q(N, 3, 'The surgeon decides to do an intraoperative cholangiogram during a lap chole. Which step comes first?',
  ['A clip on the gallbladder side of the duct, then a small ductotomy', 'Fully dividing the cystic duct between two pairs of ligating clips', 'Removing the gallbladder from the liver bed and the abdomen', 'Injecting contrast through the Veress needle into the abdomen'],
  ['The duct is clipped near the gallbladder and partly opened so a catheter can be passed toward the common duct for contrast.', 'Dividing the duct first leaves nothing to cannulate on the gallbladder side and loses control.', 'The cholangiogram is done before the gallbladder is removed.', 'Contrast is injected into the duct, not the abdomen.'],
  'Cholangiogram: clip proximally, ductotomy, cannulate, inject contrast (no air bubbles), image.', ref('laparoscopic cholecystectomy'));
q(N, 2, 'After the cystic duct and artery are divided, how is the gallbladder usually freed from the liver bed?',
  ['With hook or spatula electrocautery', 'With a linear cutting stapler fired along the liver', 'With bone wax applied along the gallbladder fossa', 'With a Kerrison rongeur through the epigastric port'],
  ['The gallbladder is dissected off the liver bed with electrocautery (hook or spatula).', 'A stapler isn’t fired along the liver bed for this.', 'Bone wax isn’t used on the liver bed.', 'A Kerrison is a bone instrument.'],
  'The gallbladder is removed from the liver bed with electrocautery.', ref('laparoscopic cholecystectomy'));
q(N, 1, 'At the end of a lap chole, which port sites usually need fascial closure?',
  ['Ports of 10 mm or larger', 'Every 5 mm port, without exception', 'Only the port the camera was in', 'None, since the skin closure is enough'],
  ['Fascial defects of 10 mm or more are closed to prevent port-site hernias.', 'Small 5 mm fascial defects usually don’t need closure in adults.', 'Size, not use, decides.', 'Skin closure alone doesn’t prevent hernia at larger ports.'],
  'Close fascia at 10 mm+ ports to prevent hernias.', ref('minimally invasive surgery'));

// ── Open appendectomy
q(N, 2, 'In an open appendectomy, the appendix has been delivered into the wound. What does the surgeon usually do next?',
  ['Clamp, divide and ligate the mesoappendix', 'Close the peritoneum with a running suture', 'Place a Balfour retractor in the incision', 'Irrigate the abdomen with sterile water'],
  ['The mesoappendix (with the appendiceal artery) is clamped, cut and tied before the base is ligated.', 'The peritoneum is closed after the appendix is removed.', 'A Balfour isn’t usually needed in a small incision.', 'Saline, not sterile water, is used for irrigation.'],
  'Appendectomy: mesoappendix → crush and ligate base → divide → (invert stump) → irrigate → close.', ref('appendectomy'));
q(N, 2, 'The appendix has been removed. What should the scrub do with the knife and instruments that touched the appendix stump?',
  ['Isolate them as contaminated and keep them off the clean setup', 'Rinse them in the saline basin and return them to the Mayo stand', 'Hand them to the surgeon for closure of the fascia', 'Leave them in the wound until the final count'],
  ['Instruments that contacted the bowel lumen are isolated (bowel technique) so they don’t contaminate the closure.', 'Rinsing doesn’t remove contamination.', 'Contaminated instruments aren’t used for closure.', 'Instruments aren’t left in the wound.'],
  'Bowel technique: separate instruments contaminated by the GI lumen.', ref('gastrointestinal surgery'));
q(N, 3, 'After the appendiceal base is ligated and divided, the surgeon wants to bury the stump. What should be ready?',
  ['A purse-string suture on a taper needle', 'A heavy cutting needle with nylon suture', 'A skin stapler loaded and ready to fire', 'A #20 blade on a #4 handle'],
  ['A purse-string around the base lets the stump be inverted into the cecum.', 'A cutting needle and nylon are for skin.', 'Skin staplers are for skin closure.', 'A #20 blade isn’t needed here.'],
  'Stump inversion uses a purse-string suture on a taper needle.', ref('appendectomy'));

// ── Inguinal hernia (Lichtenstein)
q(N, 2, 'During an open inguinal hernia repair, the spermatic cord has been freed. What is often placed around it to lift and retract it?',
  ['A Penrose drain', 'A vessel loop for a bulldog', 'A Kocher clamp', 'A Babcock clamp left in place'],
  ['A Penrose drain is passed around the cord as a soft sling for gentle retraction.', 'Vessel loops are used for vessels; the Penrose is standard for the cord.', 'A Kocher would crush the cord.', 'A clamp left on the cord can injure it.'],
  'The spermatic cord is retracted with a Penrose drain.', ref('hernia repair'));
q(N, 2, 'In a Lichtenstein repair, which suture is commonly used to secure the mesh to the inguinal ligament?',
  ['Polypropylene (Prolene)', 'Plain gut', 'Chromic gut', 'Braided silk in fine sizes'],
  ['Nonabsorbable monofilament polypropylene holds the mesh permanently with little reaction.', 'Plain gut absorbs within days.', 'Chromic gut absorbs too soon.', 'Silk is reactive and degrades.'],
  'Mesh is fixed with nonabsorbable monofilament suture.', ref('hernia repair'));
q(N, 1, 'What is placed over the floor of the inguinal canal in a tension-free (Lichtenstein) repair?',
  ['Polypropylene mesh', 'A skin graft', 'An absorbable gelatin sponge', 'A layer of bone wax'],
  ['A mesh patch reinforces the inguinal floor without tension.', 'Skin grafts aren’t used.', 'Gelatin sponge is a hemostat.', 'Bone wax is for bone.'],
  'Tension-free repairs use synthetic mesh.', ref('hernia repair'));

// ── Exploratory laparotomy / bowel resection
q(N, 2, 'In a small bowel resection, the segment to be removed has been identified. What is divided next?',
  ['The mesentery supplying that segment', 'The skin and subcutaneous tissue', 'The fascia of the abdominal wall', 'The peritoneum over the urinary bladder'],
  ['The mesentery is divided between clamps or with an energy device to isolate the segment.', 'The skin was already opened.', 'The fascia was already opened.', 'The bladder peritoneum isn’t involved.'],
  'Bowel resection: isolate segment → divide mesentery → divide bowel → anastomosis → close mesenteric defect.', ref('gastrointestinal surgery'));
q(N, 3, 'After a stapled side-to-side anastomosis, a common opening remains in the bowel. Which device is often used to close it?',
  ['A linear (TA) stapler', 'A circular (EEA) stapler', 'A skin stapler', 'A ligating clip applier'],
  ['A TA (or another fire of a linear stapler) closes the common enterotomy.', 'The EEA is for end-to-end anastomosis through a lumen.', 'Skin staplers are for skin.', 'Clips don’t close bowel openings.'],
  'Functional end-to-end anastomosis: GIA side-to-side, then TA to close the common opening.', ref('gastrointestinal surgery'));
q(N, 2, 'After the anastomosis is finished, what does the surgeon usually close to prevent internal hernias?',
  ['The mesenteric defect', 'The skin incision', 'The peritoneum over the liver', 'The fascia of the abdominal wall'],
  ['The gap left in the mesentery is closed so bowel can’t herniate through it.', 'Skin is closed last.', 'The liver isn’t involved.', 'Fascia is closed later.'],
  'Close mesenteric defects after resection.', ref('gastrointestinal surgery'));
q(N, 2, 'Before the fascia is closed after a laparotomy, which step must be completed?',
  ['The closing count of sponges, sharps and instruments', 'Applying the dressing to the skin', 'Removing the patient’s Foley catheter', 'Turning off the anesthesia machine'],
  ['A count is done before closing a body cavity.', 'The dressing goes on after skin closure.', 'The catheter isn’t removed at this point.', 'Anesthesia continues until the end.'],
  'Count before closing a cavity, again at skin closure.', `AORN Guideline for Prevention of Unintentionally Retained Surgical Items`);
q(N, 1, 'Which self-retaining retractor is commonly placed after the abdomen is opened in a midline laparotomy?',
  ['Balfour retractor', 'Weitlaner retractor', 'Gelpi retractor', 'Senn retractor'],
  ['The Balfour holds a laparotomy open with side blades and a bladder blade.', 'The Weitlaner is small and superficial.', 'The Gelpi is for spine and ortho.', 'The Senn is handheld and small.'],
  'Laparotomy: Balfour or Bookwalter for exposure.', ref('retractors'));

// ── Cesarean section
q(N, 2, 'In a low transverse cesarean section, after the bladder flap is created, what does the surgeon do next?',
  ['Make a low transverse incision in the uterus', 'Clamp and cut the umbilical cord', 'Close the fascia with a running suture', 'Deliver the placenta by gentle traction on the cord'],
  ['The uterus is incised low and transversely after the bladder is pushed down.', 'The cord is clamped after delivery of the baby.', 'Fascia is closed at the end.', 'The placenta comes after the baby.'],
  'C-section: skin → fascia → peritoneum → bladder flap → uterine incision → delivery → cord → placenta → closure.', ref('obstetric surgery'));
q(N, 1, 'When the baby’s head is delivered at cesarean section, what is suctioned first with the bulb syringe?',
  ['The mouth, then the nose', 'The nose, then the mouth', 'Only the nose', 'The ears'],
  ['The mouth is suctioned first so the baby doesn’t gasp and inhale fluid when the nose is stimulated.', 'Suctioning the nose first can trigger a gasp.', 'Both are cleared, mouth first.', 'The ears aren’t suctioned.'],
  'Suction the newborn’s mouth first, then the nose, so the baby doesn’t inhale fluid.', ref('obstetric surgery'));
q(N, 1, 'After the baby is delivered, how many clamps are placed on the umbilical cord before it is cut?',
  ['Two', 'One', 'Three', 'None'],
  ['Two clamps are placed and the cord is cut between them.', 'One clamp would leave one end bleeding.', 'Two are standard.', 'The cord must be clamped.'],
  'Clamp the cord twice and cut between the clamps.', ref('obstetric surgery'));
q(N, 2, 'Soon after the placenta is delivered at cesarean section, what does the anesthesia provider usually give to contract the uterus?',
  ['Oxytocin (Pitocin)', 'Heparin', 'Dantrolene', 'Protamine sulfate IV'],
  ['Oxytocin makes the uterus contract and reduces bleeding.', 'Heparin is an anticoagulant.', 'Dantrolene treats MH.', 'Protamine reverses heparin.'],
  'Oxytocin is given after delivery to contract the uterus.', ref('obstetric surgery'));

// ── Abdominal hysterectomy and D&C
q(N, 2, 'During an abdominal hysterectomy, the surgeon clamps a ligament pedicle. Which instruments usually follow?',
  ['Scissors or knife to cut, then a suture ligature', 'A clip applier and then a skin stapler', 'A bone rasp and then an osteotome', 'A suction tip and then a bulb syringe'],
  ['Pedicles are clamped (e.g., Heaney), cut and suture-ligated in turn.', 'Clips and skin staplers aren’t the standard pedicle method.', 'Bone instruments aren’t used.', 'Suction and irrigation don’t secure pedicles.'],
  'Hysterectomy rhythm: clamp, cut, suture-ligate each pedicle.', ref('gynecologic surgery'));
q(N, 3, 'In an abdominal hysterectomy, the vagina is entered to remove the cervix. What should the scrub do with instruments that touched the vagina?',
  ['Isolate them as contaminated', 'Return them to the Mayo for closure', 'Use them to close the abdominal fascia', 'Rinse them in saline and keep using them'],
  ['The vagina isn’t sterile; instruments that touched it are kept separate, like bowel technique.', 'They shouldn’t be reused for closure.', 'They shouldn’t touch the abdominal closure.', 'Rinsing doesn’t decontaminate them.'],
  'Isolate instruments contaminated by the vagina or bowel.', ref('gynecologic surgery'));
q(N, 1, 'In a D&C, after the uterus is sounded, what is the next step?',
  ['Dilating the cervix with graduated dilators', 'Curetting the uterine lining', 'Removing the speculum', 'Clamping the uterine arteries with Heaney clamps'],
  ['After sounding, the cervix is dilated in sequence, then the uterus is curetted.', 'Curettage comes after dilation.', 'The speculum stays until the end.', 'Arteries aren’t clamped in a D&C.'],
  'D&C: speculum → tenaculum → sound → dilate → curette.', ref('gynecologic surgery'));
q(N, 2, 'During a D&C, the curettings are collected. How are they usually handled?',
  ['As a specimen for pathology', 'Discarded in the suction canister', 'Returned to the uterus', 'Sent to the lab in sterile water'],
  ['Endometrial curettings are sent to pathology.', 'They are diagnostic, not waste.', 'They aren’t returned.', 'Water damages tissue; formalin is usual.'],
  'Uterine curettings are sent to pathology as a specimen for diagnosis.', ref('gynecologic surgery'));

// ── Total knee arthroplasty
q(N, 2, 'At the start of a total knee arthroplasty under tourniquet, what usually happens just before the skin incision?',
  ['The limb is exsanguinated and the tourniquet inflated', 'Bone cement is mixed and loaded into a gun', 'The final femoral and tibial components are opened onto the field', 'The patella button is drilled'],
  ['The leg is exsanguinated (e.g., Esmarch) and the tourniquet inflated for a bloodless field.', 'Cement is mixed near the end.', 'Implants are opened after trials.', 'The patella is prepared later.'],
  'TKA: tourniquet → arthrotomy → bone cuts → trials → cement → implants → close.', ref('orthopedic surgery – knee arthroplasty'));
q(N, 2, 'During a TKA, the bone cuts are done and the surgeon is testing the fit. What is being used?',
  ['Trial components', 'The final cemented implants', 'Bone cement', 'A bone graft'],
  ['Trials check sizing, alignment and stability before the real implants are opened.', 'Final implants come after trials.', 'Cement is used with final implants.', 'Grafts aren’t routine.'],
  'Trial components are used to confirm size and stability before final implants are opened.', ref('orthopedic surgery – knee arthroplasty'));
q(N, 3, 'Bone cement is about to be mixed for a TKA. When should the scrub start mixing?',
  ['When the surgeon calls for it, after the bone is cleaned and dried', 'At the start of the case so it is ready', 'After the final implants are in place', 'Whenever the circulator opens the cement'],
  ['Cement has a limited working time, so it is mixed on the surgeon’s call when the bone surfaces are ready.', 'Mixing early lets it harden before use.', 'Cement is needed to fix the implants.', 'Opening isn’t the cue to mix.'],
  'Mix cement on the surgeon’s call; its working time is limited.', ref('orthopedic surgery – bone cement'));
q(N, 3, 'As the cemented components are inserted, why does the scrub let the anesthesia provider know?',
  ['Cement can cause sudden hypotension', 'Cement makes the patient wake up', 'Cement causes the tourniquet to deflate', 'Cement affects the ESU'],
  ['Bone cement implantation can cause hypotension, hypoxia and arrhythmia, so anesthesia is warned.', 'It doesn’t affect consciousness.', 'It doesn’t affect the tourniquet.', 'It doesn’t affect the ESU.'],
  'Tell the anesthesia provider when bone cement is being inserted, because it can cause hypotension.', ref('orthopedic surgery – bone cement'));
q(N, 2, 'Before cementing the components in a TKA, why is pulsatile lavage used on the bone surfaces?',
  ['To remove debris and blood so cement bonds well', 'To cool the cement', 'To sterilize the bone', 'To soften the bone'],
  ['Clean, dry bone surfaces let cement interlock with the bone.', 'It doesn’t cool the cement.', 'Lavage doesn’t sterilize.', 'It doesn’t soften bone.'],
  'Clean the bone with pulsatile lavage and dry it before cementing so the cement bonds well.', ref('orthopedic surgery – knee arthroplasty'));

// ── Total hip arthroplasty
q(N, 2, 'In a total hip arthroplasty, after the femoral neck is cut, what is prepared next with sequential reamers?',
  ['The acetabulum', 'The patella', 'The tibial plateau', 'The humeral head'],
  ['The acetabulum is reamed with increasing sizes to fit the cup.', 'The patella is in the knee.', 'The tibia is in the knee.', 'The humerus is in the shoulder.'],
  'THA: neck cut → ream acetabulum → cup → broach femur → trial → final stem and head.', ref('orthopedic surgery – hip arthroplasty'));
q(N, 2, 'In a THA, how is the femoral canal prepared for the stem?',
  ['With broaches of increasing size', 'With a large bone rongeur, piece by piece', 'With a Kerrison punch', 'With a curette only'],
  ['Broaches shape the canal step by step to the right size for the stem.', 'Rongeurs don’t shape the canal.', 'The Kerrison is a spine instrument.', 'Curettes don’t shape the canal.'],
  'The femoral canal is broached in increasing sizes until the right stem size is reached.', ref('orthopedic surgery – hip arthroplasty'));
q(N, 3, 'In a posterior-approach THA, after the trial reduction looks stable, what happens next?',
  ['Dislocate, remove trials, and insert the final components', 'Close the incision with the trials in place', 'Ream the acetabulum again', 'Cut the femoral neck'],
  ['The trial is removed, the final stem and head (and liner) are inserted, and the hip is reduced.', 'Trials are never left in.', 'Reaming is already done.', 'The neck was cut earlier.'],
  'After a satisfactory trial: final implants, then reduce and close.', ref('orthopedic surgery – hip arthroplasty'));

// ── ORIF
q(N, 2, 'During an ORIF with a plate and screws, a hole has been drilled. What is the next step?',
  ['Measure the depth with a depth gauge', 'Insert the screw at once', 'Apply bone cement', 'Close the skin'],
  ['The depth gauge tells the surgeon what screw length is needed.', 'The length must be known first.', 'Cement isn’t used in standard ORIF.', 'Closure comes after fixation.'],
  'Screw sequence: drill → measure → tap → insert.', ref('orthopedic surgery – fracture fixation'));
q(N, 1, 'In ORIF, what is used to hold the fracture in position while the plate is applied?',
  ['Reduction clamps', 'Babcock tissue clamps', 'Allis clamps', 'Towel clips'],
  ['Bone reduction clamps hold the fracture reduced.', 'Babcocks are for soft tubular tissue.', 'Allis clamps grip soft tissue.', 'Towel clips aren’t for reduction.'],
  'Reduction clamps hold the fracture during fixation.', ref('orthopedic surgery – fracture fixation'));
q(N, 3, 'The surgeon wants the plate shaped to fit the bone surface. Which instruments should be ready?',
  ['Plate benders (bending irons or press)', 'Bone rongeurs', 'Rib approximators', 'Kerrison rongeurs'],
  ['Bending irons or a press contour the plate to the bone.', 'Rongeurs remove bone.', 'Rib approximators are thoracic.', 'Kerrisons are spinal.'],
  'Contour plates with benders before fixation.', ref('orthopedic surgery – fracture fixation'));

// ── ACL arthroscopy
q(N, 1, 'During knee arthroscopy, what is used to distend the joint so it can be seen?',
  ['Saline or lactated Ringer’s irrigation', 'CO₂ gas', 'Sterile water', 'Air'],
  ['Isotonic fluid distends the joint and clears the view.', 'CO₂ isn’t used for knee arthroscopy.', 'Water is hypotonic.', 'Air isn’t used routinely.'],
  'Arthroscopy uses isotonic irrigation for distension.', ref('orthopedic surgery – arthroscopy'));
q(N, 3, 'In an ACL reconstruction, after the graft is prepared and tunnels drilled, what is the next step?',
  ['Pass the graft through the tunnels and fix it', 'Harvest the graft', 'Drill the tunnels again', 'Close the skin'],
  ['The graft is passed and fixed (e.g., with interference screws).', 'Harvesting comes before preparation.', 'Tunnels are already drilled.', 'Closure comes after fixation.'],
  'ACL: diagnostic scope → graft harvest → tunnels → graft passage → fixation → close.', ref('orthopedic surgery – arthroscopy'));

// ── Carpal tunnel
q(N, 2, 'During a carpal tunnel release, what structure is divided to relieve pressure on the median nerve?',
  ['The transverse carpal ligament', 'The flexor tendons', 'The radial artery', 'The ulnar nerve'],
  ['Cutting the transverse carpal ligament decompresses the median nerve.', 'Flexor tendons are protected.', 'The radial artery isn’t in the field.', 'The ulnar nerve isn’t involved.'],
  'Carpal tunnel release divides the transverse carpal ligament.', ref('hand surgery'));

// ── Craniotomy
q(N, 1, 'At the start of a craniotomy, which device holds the head rigidly with pins?',
  ['Mayfield skull clamp', 'Gelpi retractor', 'Weitlaner retractor', 'Bookwalter retractor'],
  ['The Mayfield clamp fixes the head with pins.', 'Gelpis are retractors.', 'Weitlaners are retractors.', 'The Bookwalter is abdominal.'],
  'Head fixation uses pins (e.g., Mayfield).', ref('neurosurgery'));
q(N, 2, 'After the scalp is incised in a craniotomy, what is applied to the scalp edges to control bleeding?',
  ['Raney scalp clips', 'Backhaus towel clips', 'Bone wax', 'Hemoclips'],
  ['Raney clips compress the scalp edges to stop bleeding.', 'Towel clips aren’t for this.', 'Bone wax is for bone.', 'Hemoclips ligate vessels.'],
  'Raney clips are applied to the scalp edges to control bleeding during a craniotomy.', ref('neurosurgery'));
q(N, 2, 'In a craniotomy, after the burr holes are made, what connects them to free the bone flap?',
  ['A craniotome (or Gigli saw)', 'A Kerrison rongeur', 'A bone curette', 'An osteotome and a heavy mallet'],
  ['A craniotome (power) or Gigli saw cuts between burr holes.', 'The Kerrison bites small pieces.', 'Curettes scrape.', 'Osteotomes aren’t used for this.'],
  'Burr holes, then craniotome to free the flap.', ref('neurosurgery'));
q(N, 3, 'How is the dura usually opened after the bone flap is removed?',
  ['Nicked with a #11 or #15 blade, then cut with dural scissors', 'Torn open with toothed forceps', 'Cauterized open with monopolar ESU', 'Opened with a rongeur'],
  ['A small nick is made, then scissors open the dura while protecting the brain.', 'Tearing injures tissue.', 'Monopolar cautery isn’t used on dura near brain.', 'Rongeurs are for bone.'],
  'Dura: nick with a blade, then open with dural scissors.', ref('neurosurgery'));
q(N, 2, 'At the end of a craniotomy, how is the bone flap usually secured?',
  ['With small plates and screws', 'With bone wax only', 'With staples', 'It is left off permanently in all cases'],
  ['Cranial plating systems fix the flap back in place.', 'Bone wax doesn’t hold bone.', 'Staples are for skin.', 'Flaps are usually replaced unless there is swelling.'],
  'The bone flap is usually replaced and secured with small cranial plates and screws.', ref('neurosurgery'));

// ── Lumbar laminectomy / discectomy
q(N, 2, 'At the start of a lumbar laminectomy, why is an x-ray taken with a marker?',
  ['To confirm the correct spinal level', 'To check the patient’s lungs', 'To check for metal implants near the spine', 'To measure blood loss'],
  ['Localization confirms the correct level before bone is removed.', 'Lungs aren’t the purpose.', 'Implants aren’t the purpose.', 'Blood loss isn’t measured by x-ray.'],
  'Confirm the spinal level with imaging before laminectomy.', ref('neurosurgery – spine'));
q(N, 2, 'In a lumbar discectomy, which instrument removes disc material?',
  ['Pituitary rongeur', 'Kocher clamp', 'Babcock clamp', 'Doyen intestinal clamp'],
  ['The pituitary rongeur grasps and removes disc fragments.', 'Kochers are general clamps.', 'Babcocks are atraumatic graspers.', 'Doyens are bowel clamps.'],
  'Pituitary rongeurs grasp and remove herniated disc material during a discectomy.', ref('neurosurgery – spine'));
q(N, 3, 'Which instrument is used to strip the paraspinal muscles off the lamina?',
  ['Cobb elevator', 'Freer elevator', 'Penfield dissector', 'Pituitary rongeur'],
  ['The broad Cobb elevator strips muscle from the spinous processes and lamina.', 'The Freer is small and fine.', 'The Penfield is fine and for dura.', 'The pituitary removes disc.'],
  'Broad Cobb elevators strip the paraspinal muscles off the spinous processes and lamina.', ref('neurosurgery – spine'));

// ── Thyroidectomy
q(N, 2, 'During a thyroidectomy, which nerve is identified and protected to preserve the voice?',
  ['The recurrent laryngeal nerve', 'The phrenic nerve', 'The main trunk of the vagus nerve', 'The facial nerve'],
  ['The recurrent laryngeal nerve runs near the thyroid and controls the vocal cords.', 'The phrenic controls the diaphragm.', 'The vagus trunk lies more laterally.', 'The facial nerve is in the face.'],
  'Protect the recurrent laryngeal nerve and parathyroids during thyroidectomy.', ref('head and neck surgery'));
q(N, 2, 'Why might a special endotracheal tube with electrodes be used for thyroidectomy?',
  ['To monitor the recurrent laryngeal nerve', 'To deliver extra oxygen', 'To prevent airway fire', 'To measure blood loss'],
  ['A nerve-monitoring tube detects vocal cord muscle activity when the nerve is stimulated.', 'Oxygen delivery isn’t its purpose.', 'It isn’t a laser tube.', 'It doesn’t measure blood loss.'],
  'Nerve monitoring helps protect the recurrent laryngeal nerve.', ref('head and neck surgery'));
q(N, 1, 'Which incision is used for a thyroidectomy?',
  ['A transverse collar incision in the neck', 'A median sternotomy', 'A vertical neck incision', 'A posterior neck incision'],
  ['A low transverse (Kocher collar) incision gives access and a good cosmetic result.', 'The sternotomy is cardiac.', 'Vertical incisions aren’t standard.', 'The thyroid is anterior.'],
  'Thyroidectomy uses a transverse collar incision.', ref('head and neck surgery'));

// ── Breast / SLNB
q(N, 2, 'During a sentinel lymph node biopsy, which device helps find the radioactive node?',
  ['A handheld gamma probe in a sterile cover', 'A Doppler ultrasound probe', 'A nerve stimulator', 'A fluoroscopy C-arm'],
  ['The gamma probe detects the radiotracer injected before surgery.', 'Doppler detects blood flow.', 'Nerve stimulators find nerves.', 'Fluoroscopy shows bone and contrast.'],
  'SLNB uses a gamma probe and/or blue dye.', ref('breast surgery'));

// ── Tonsillectomy / myringotomy / tracheostomy
q(N, 1, 'Which instrument holds the mouth open during a tonsillectomy?',
  ['Crowe-Davis mouth gag', 'Weitlaner retractor', 'Army-Navy handheld retractor', 'Gelpi retractor'],
  ['The Crowe-Davis gag opens the mouth and holds the tongue down.', 'Weitlaners are for soft tissue wounds.', 'Army-Navys are handheld.', 'Gelpis are for spine.'],
  'Tonsillectomy: mouth gag, grasp, dissect, hemostasis.', ref('otorhinolaryngology'));
q(N, 2, 'In a myringotomy with tubes, after the eardrum is incised, what is the next step?',
  ['Suction the middle ear fluid, then place the tube', 'Close the eardrum with suture', 'Pack the ear canal with gauze', 'Remove the speculum and finish'],
  ['Fluid is suctioned and the tube placed with fine forceps.', 'The eardrum isn’t sutured.', 'Packing isn’t done.', 'The tube still needs placing.'],
  'Myringotomy: incise, suction, insert tube.', ref('otorhinolaryngology'));
q(N, 3, 'During a tracheostomy, the tracheostomy tube is inserted. What happens immediately after?',
  ['The obturator is removed and the inner cannula inserted', 'The skin is closed tightly around the tube', 'The endotracheal tube is advanced further', 'The obturator is discarded with the trash'],
  ['The obturator is removed so the patient can breathe, the inner cannula placed, the cuff inflated and the tube secured. The obturator is kept with the patient.', 'Tight closure risks subcutaneous emphysema.', 'The ET tube is withdrawn, not advanced.', 'The obturator stays with the patient for reinsertion.'],
  'Trach: insert with obturator → remove obturator → inner cannula → cuff → secure; keep the obturator at the bedside.', ref('otorhinolaryngology'));
q(N, 3, 'As the surgeon opens the trachea during a tracheostomy, what does the anesthesia provider do?',
  ['Withdraw the endotracheal tube slowly as the trach tube goes in', 'Remove the endotracheal tube completely before the skin incision', 'Advance the endotracheal tube deeper', 'Increase the oxygen to 100% for the ESU'],
  ['The ET tube is pulled back above the opening as the trach tube is placed, so the airway is never lost.', 'Removing it early risks losing the airway.', 'Advancing it blocks the opening.', 'High oxygen near the opening with ESU increases fire risk.'],
  'Coordinate ET tube withdrawal with trach insertion.', ref('otorhinolaryngology'));

// ── Cardiac / vascular
q(N, 2, 'Before aortic cannulation for cardiopulmonary bypass, what drug is given?',
  ['Heparin', 'Protamine', 'Dantrolene', 'Oxytocin'],
  ['Full heparinization prevents clotting in the bypass circuit.', 'Protamine reverses heparin at the end.', 'Dantrolene treats MH.', 'Oxytocin is for the uterus.'],
  'Heparin before cannulation; protamine after decannulation.', ref('cardiac surgery'));
q(N, 2, 'During CABG, what is used to stop the heart for the distal anastomoses?',
  ['Cardioplegia solution', 'Heparin', 'Protamine', 'Saline only'],
  ['Cardioplegia arrests the heart and protects the myocardium.', 'Heparin prevents clotting.', 'Protamine reverses heparin.', 'Saline doesn’t arrest the heart.'],
  'Cardioplegia stops and protects the heart.', ref('cardiac surgery'));
q(N, 2, 'At the end of a cardiac case, what is placed before the sternum is closed?',
  ['Chest tubes and pacing wires', 'A Penrose drain', 'A T-tube', 'A Foley catheter'],
  ['Chest tubes drain blood; temporary pacing wires are often placed.', 'Penroses aren’t used here.', 'T-tubes are biliary.', 'The Foley is already in.'],
  'Before sternal closure: chest tubes and pacing wires.', ref('cardiac surgery'));
q(N, 3, 'In a carotid endarterectomy, before the arteries are clamped, what is given?',
  ['Heparin', 'Protamine', 'Oxytocin', 'Mannitol'],
  ['Heparin prevents clotting while flow is stopped.', 'Protamine reverses heparin later.', 'Oxytocin isn’t relevant.', 'Mannitol isn’t routine here.'],
  'Heparin is given before vessels are clamped so that blood doesn’t clot while flow is stopped.', ref('peripheral vascular surgery'));
q(N, 3, 'During a carotid endarterectomy, the surgeon is about to complete the arteriotomy closure. What is usually done just before the last sutures?',
  ['Back-bleeding and flushing to remove air and debris', 'Removing the patch', 'Clamping the internal carotid again', 'Irrigating with sterile water'],
  ['Flushing and back-bleeding clear air and debris before flow is restored.', 'The patch stays.', 'Clamps come off in sequence.', 'Saline (heparinized) is used, not water.'],
  'Flush before restoring flow to prevent emboli.', ref('peripheral vascular surgery'));
q(N, 2, 'During an open abdominal aortic aneurysm repair, what is sewn into the aorta?',
  ['A synthetic graft (e.g., Dacron)', 'A saphenous vein', 'A porcine valve', 'A skin graft'],
  ['A synthetic tube or bifurcated graft replaces the aneurysmal segment.', 'Vein is too small.', 'Porcine valves are cardiac.', 'Skin grafts aren’t used.'],
  'Open AAA repair replaces the aneurysmal segment with a synthetic graft such as Dacron.', ref('peripheral vascular surgery'));

// ── GU
q(N, 2, 'For a cystoscopy without electrosurgery, which irrigant is commonly used?',
  ['Sterile water or saline', 'Glycine 1.5% solution only', 'Formalin', 'Mineral oil'],
  ['Without monopolar electrosurgery, water or saline can be used.', 'Glycine is for monopolar resection.', 'Formalin is a fixative.', 'Mineral oil isn’t an irrigant.'],
  'Choose irrigant by whether monopolar energy is used.', ref('genitourinary surgery'));

// ── General anticipation principles
q(N, 1, 'Why should the scrub know the steps of a procedure before it starts?',
  ['To anticipate and prepare what the surgeon will need', 'To be able to perform the procedure independently if needed', 'To decide which surgeon is best', 'To estimate the bill'],
  ['Knowing the steps lets the scrub anticipate and keeps the case safe and efficient.', 'The scrub doesn’t perform the procedure.', 'Surgeon choice isn’t the scrub’s role.', 'Billing isn’t the reason.'],
  'Preparation and anticipation keep the case moving safely.', ref('preparing for surgery'));
q(N, 1, 'Where can the scrub find a surgeon’s usual instruments, sutures and supplies?',
  ['The preference card', 'The patient’s chart', 'The consent form', 'The anesthesia record'],
  ['Preference cards list the surgeon’s usual setup for each procedure.', 'Charts are clinical records.', 'Consents document agreement.', 'Anesthesia records document anesthesia.'],
  'The surgeon’s preference card lists the usual instruments, sutures and supplies for each procedure.', ref('preparing for surgery'));
q(N, 2, 'The surgeon begins to close the peritoneum. What should the scrub be preparing?',
  ['The fascia and skin closure sutures, and the closing count', 'The specimen container', 'A new instrument tray', 'The patient’s dressing only'],
  ['Closure follows layers, so the next sutures and the closing count are prepared.', 'Specimens are already handled.', 'A new tray isn’t needed.', 'Dressings come later.'],
  'Prepare closure sutures and counts as closure begins.', ref('wound closure'));
q(N, 2, 'Near the end of a case, the surgeon starts skin closure. What should the scrub prepare next?',
  ['The dressing materials', 'The next incision blade', 'A new suction tip', 'The specimen label'],
  ['Dressings are applied right after skin closure.', 'No more incisions are planned.', 'Suction isn’t needed now.', 'Specimens are labeled earlier.'],
  'Dressings are prepared during skin closure so they can be applied straight away.', ref('wound closure'));
q(N, 3, 'A laparoscopic case is converted to open because of bleeding. What should the scrub do first?',
  ['Open the laparotomy instruments and prepare for a fast incision', 'Count every laparoscopic instrument and trocar before anything else', 'Break down the laparoscopic setup', 'Wait for the circulator to call the surgeon’s partner'],
  ['Conversion needs a knife, retractors, laps and vascular instruments quickly; the lap equipment stays until the count allows.', 'The count follows; control of bleeding comes first.', 'The setup is kept until accounted for.', 'Preparation shouldn’t wait.'],
  'Be ready to convert: keep an open tray available.', ref('minimally invasive surgery'));
q(N, 2, 'In a laparoscopic case, what is checked once the camera is first placed in the abdomen?',
  ['The area below the entry site, for injury', 'The surgeon’s glove size', 'The patient’s blood pressure', 'The count sheet'],
  ['The camera first inspects the area beneath the entry point for injury to bowel or vessels.', 'Glove size isn’t relevant.', 'BP is anesthesia’s role.', 'Counts aren’t done at this moment.'],
  'Inspect for entry injury when the camera first enters.', ref('minimally invasive surgery'));
q(N, 3, 'During an exploratory laparotomy for a perforated bowel, what should the scrub anticipate?',
  ['Contaminated instruments, extra irrigation and possible bowel resection', 'A clean case with no special precautions', 'An implant to be placed', 'A skin graft'],
  ['Perforation means contamination; bowel technique, plenty of warm irrigation and resection instruments may be needed.', 'The case is contaminated.', 'Implants aren’t usually placed.', 'Skin grafts aren’t expected.'],
  'Anticipate contamination and resection in perforations.', ref('gastrointestinal surgery'));
q(N, 1, 'During a breast biopsy, which item is needed to send the specimen for orientation?',
  ['Marking sutures', 'Bone wax', 'A T-tube', 'A small chest tube'],
  ['Short and long sutures orient the specimen for margin assessment.', 'Bone wax is for bone.', 'T-tubes are biliary.', 'Chest tubes are thoracic.'],
  'Orient breast specimens with marking sutures.', ref('breast surgery'));
q(N, 2, 'In a hemorrhoidectomy, which retractor is commonly used to expose the anal canal?',
  ['Hill-Ferguson retractor', 'Balfour retractor', 'Deaver retractor', 'Finochietto rib retractor'],
  ['The Hill-Ferguson is an anal retractor.', 'The Balfour is abdominal.', 'The Deaver is abdominal.', 'The Finochietto is thoracic.'],
  'Anorectal procedures use anal retractors such as the Hill-Ferguson for exposure.', ref('colorectal surgery'));

write('intraop-b9');
