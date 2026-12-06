// Run from repo root: node scripts/authoring/intraop-b11.mjs content-batches
// Intraop batch 11 (bank doubling): I.B.3 anticipate procedure steps (35), I.B.5 hemostatic agents (15), I.B.6 medications (20).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [153, 154, 154, 154] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────────── I.B.3 Anticipate procedure steps (35)
let N = 'I.B.3';
q(N, 2, 'During a laparoscopic totally extraperitoneal (TEP) inguinal hernia repair, what device is used to create the working space before the mesh is placed?',
  ['A balloon dissector in the preperitoneal space', 'A Veress needle placed in the peritoneal cavity', 'A Deaver retractor through the umbilical port', 'A self-retaining Weitlaner in the groin incision'],
  ['In TEP the balloon dissector opens the preperitoneal plane without entering the peritoneal cavity.', 'TEP stays outside the peritoneum, so the cavity isn’t insufflated with a Veress needle.', 'A Deaver is an open hand-held retractor, not a laparoscopic space maker.', 'There is no open groin incision for a Weitlaner in TEP.'],
  'TEP hernia repair: balloon dissection of the preperitoneal space, then CO₂ to keep it open, then mesh.', ref('hernia repair'));
q(N, 2, 'During a laparoscopic Nissen fundoplication, the anesthesia provider is asked to pass an esophageal bougie. Why?',
  ['To size the wrap so it isn’t made too tight', 'To drain the stomach before the ports go in', 'To give contrast for an x-ray of the hiatus', 'To measure the acid in the lower esophagus'],
  ['A bougie in the esophagus calibrates the wrap and hiatal closure so the patient can still swallow.', 'Stomach decompression is done with an orogastric tube, earlier.', 'The bougie isn’t used to give contrast.', 'pH testing is a separate preoperative study.'],
  'Nissen: hiatal dissection → crural closure → fundus wrapped around the esophagus over a bougie to avoid a tight wrap.', ref('gastrointestinal surgery'));
q(N, 3, 'A laparoscopic sleeve gastrectomy staple line has been completed. What is often done next to check it?',
  ['A leak test with air or methylene blue through an orogastric tube', 'A cholangiogram through the cystic duct to check the bile ducts', 'A pulsatile lavage of the staple line with antibiotic irrigation', 'A frozen section of the staple line sent to pathology'],
  ['Air (under saline) or dye is introduced into the sleeve to look for a staple-line leak.', 'A cholangiogram studies the bile ducts, not the stomach.', 'Pulsatile lavage is used in orthopedics, not to check staple lines.', 'Frozen section checks tissue, not leaks.'],
  'Sleeve gastrectomy: stapled along a bougie, then leak-tested (air under saline or methylene blue).', ref('bariatric surgery'));
q(N, 2, 'After the breast tissue is removed during a mastectomy, what is usually placed before the skin is closed?',
  ['Closed-suction drains, brought out through stab wounds', 'A Penrose drain sutured to the edge of the incision', 'A chest tube connected to a water-seal drainage unit', 'A nasogastric tube to decompress the stomach'],
  ['Closed-suction drains (e.g. Jackson-Pratt) under the flaps remove fluid and help prevent seroma.', 'A passive Penrose drain isn’t the usual choice under large flaps.', 'The pleura isn’t entered, so no chest tube is needed.', 'An NG tube isn’t needed for a mastectomy.'],
  'Mastectomy: flaps raised, specimen oriented and sent, closed-suction drains placed, then closure.', ref('breast surgery'));
q(N, 3, 'In a low anterior resection using an end-to-end anastomosis (EEA) stapler, where is the anvil placed?',
  ['In the proximal colon, tied in with a purse-string suture', 'In the rectal stump, passed up through the anus first', 'In the small bowel, secured with a running suture line', 'On the stapler body, before it is passed through the anus'],
  ['The anvil is secured in the end of the proximal colon with a purse-string; the stapler body is passed transanally and joined to it.', 'The stapler body, not the anvil, goes through the anus into the rectal stump.', 'The anastomosis is colon to rectum, not small bowel.', 'The anvil is separated from the body and placed in the colon before joining them.'],
  'LAR with EEA: anvil purse-stringed into the proximal colon, stapler passed transanally, the two mated and fired, then donuts checked.', ref('colorectal surgery'));
q(N, 3, 'After a colorectal anastomosis low in the pelvis, the pelvis is filled with saline and air is introduced through a proctoscope. What is being tested?',
  ['Whether the anastomosis leaks, shown by bubbles', 'Whether the ureters were injured during dissection', 'Whether the bladder was entered during the resection', 'Whether the stapler fired the right number of rows'],
  ['Bubbles in the saline show an air leak at the anastomosis, which is then repaired.', 'Ureter injury isn’t tested by rectal air.', 'Bladder injury is tested differently, e.g. by filling the bladder.', 'Staple rows are checked by the tissue donuts, not by air.'],
  'Air leak test: saline in the pelvis, air through the rectum, bubbles mean a leak.', ref('colorectal surgery'));
q(N, 3, 'During a parathyroidectomy, after the suspected adenoma is removed, why is blood drawn about 10 minutes later?',
  ['To check that the parathyroid hormone level has dropped', 'To check that the serum calcium has fallen below normal', 'To check that the thyroid hormone level is unchanged', 'To check the hemoglobin for unseen blood loss'],
  ['A fall in intraoperative PTH (usually by more than half) confirms the overactive gland was removed.', 'Calcium falls more slowly and isn’t the intraoperative test.', 'Thyroid hormone isn’t the marker for this surgery.', 'Hemoglobin isn’t the purpose of this timed draw.'],
  'Intraoperative PTH: drawn before and about 10 minutes after excision to confirm cure.', ref('endocrine surgery'));
q(N, 2, 'During a laparoscopic appendectomy, how is the appendix usually removed from the abdomen after it is divided?',
  ['In a specimen retrieval bag through a port site', 'Pulled bare through the smallest 5 mm port site', 'Morcellated into small pieces inside the abdomen', 'Left in place until the end, then grasped'],
  ['A retrieval bag prevents contamination of the port site and loss of tissue.', 'Pulling an inflamed appendix bare through a small port risks rupture and wound infection.', 'An appendix is not morcellated.', 'It is removed once divided, in a bag.'],
  'Lap appendectomy: base divided with stapler or endoloops, specimen removed in a bag.', ref('appendectomy'));
q(N, 2, 'Before a total laparoscopic hysterectomy starts, what is usually placed through the vagina?',
  ['A uterine manipulator', 'A Foley catheter in the cervix', 'A weighted vaginal speculum for the case', 'A tenaculum left on the vaginal wall'],
  ['The uterine manipulator lets the uterus be moved and outlines the vaginal fornices for the colpotomy.', 'The Foley goes in the bladder, not the cervix.', 'A weighted speculum is used for vaginal procedures, not left during a lap hysterectomy.', 'A tenaculum grasps the cervix briefly to place the manipulator; it isn’t left on the vaginal wall.'],
  'Lap hysterectomy: bladder catheter and uterine manipulator first, then ports.', ref('gynecologic surgery'));
q(N, 1, 'During a hysteroscopy, what must be done before the hysteroscope can be inserted?',
  ['The cervix is dilated', 'The abdomen is insufflated', 'The bladder is distended', 'The uterus is incised'],
  ['The cervix is dilated with graduated dilators to fit the hysteroscope sheath.', 'Hysteroscopy is done through the cervix, not the abdomen.', 'The bladder isn’t filled for hysteroscopy.', 'No incision is made in the uterus.'],
  'Hysteroscopy: speculum, tenaculum, cervical dilation, then the scope with distension fluid.', ref('gynecologic surgery'));
q(N, 1, 'Which retractor is placed in the vagina at the start of a vaginal hysterectomy?',
  ['A weighted (Auvard) speculum', 'A Balfour retractor', 'A Finochietto rib retractor', 'A Gelpi retractor'],
  ['The weighted speculum sits in the posterior vagina and holds it open without a hand.', 'A Balfour is an abdominal retractor.', 'A Finochietto is a rib spreader.', 'A Gelpi is used in small, deep wounds, not to open the vagina.'],
  'Vaginal surgery: lithotomy, weighted speculum, tenaculum on the cervix.', ref('gynecologic surgery'));
q(N, 1, 'At a cesarean section, the baby has been delivered and the cord clamped and cut. What is delivered next?',
  ['The placenta', 'The bladder flap', 'The ovaries', 'The fundus'],
  ['The placenta is delivered after the baby, then the uterus is checked and closed.', 'The bladder flap is created before the uterine incision.', 'The ovaries aren’t removed.', 'The fundus is part of the uterus, not delivered.'],
  'C-section: baby → cord → placenta → uterine closure.', ref('obstetric surgery'));
q(N, 2, 'During an intramedullary nailing of a femur fracture, the guide wire has been passed across the fracture. What usually comes next?',
  ['Reaming the canal over the guide wire', 'Inserting the distal locking screws', 'Closing the fascia over the entry site', 'Applying a plate along the shaft'],
  ['The canal is reamed in sequence over the guide wire to the size needed for the nail.', 'Locking screws go in after the nail is placed.', 'Closure comes at the end.', 'An IM nail is used instead of a plate.'],
  'IM nailing: entry → guide wire → ream → measure → nail → proximal and distal locking screws.', ref('orthopedic surgery'));
q(N, 3, 'How are the distal locking screws of an intramedullary nail usually placed?',
  ['Freehand, using fluoroscopy to line up the holes as perfect circles', 'Through the proximal jig, which lines up with every distal hole', 'By feel, using a probe to find each hole through the skin', 'Under direct vision, through a long open incision on the thigh'],
  ['The C-arm is aligned until the nail’s holes appear as perfect circles; then the drill is placed freehand.', 'A proximal jig usually doesn’t reach distal holes accurately, because the nail can bend.', 'Placing the screws by feel isn’t reliable.', 'A long open incision defeats the purpose of nailing.'],
  'Distal locking: perfect-circle technique under fluoroscopy.', ref('orthopedic surgery'));
q(N, 2, 'During an arthroscopic rotator cuff repair, what is placed in the bone to reattach the tendon?',
  ['Suture anchors', 'Kirschner wires', 'Cortical screws with washers', 'An intramedullary nail'],
  ['Suture anchors are inserted into the humeral head; their sutures are passed through the tendon and tied.', 'K-wires don’t hold a tendon to bone.', 'Screws with washers are not the usual arthroscopic cuff repair.', 'An IM nail treats long-bone fractures.'],
  'Rotator cuff repair: debride, prepare the footprint, place suture anchors, pass and tie sutures.', ref('orthopedic surgery'));
q(N, 3, 'During a below-knee amputation, how is the fibula usually cut compared with the tibia?',
  ['A little shorter than the tibia', 'At exactly the same level as the tibia', 'A little longer than the tibia', 'It is left uncut and kept whole'],
  ['The fibula is cut 1–2 cm shorter so it doesn’t form a painful prominence at the end of the stump.', 'Cutting at the same level leaves a fibular prominence.', 'A longer fibula would press on the stump end.', 'The fibula is divided with the tibia in a BKA.'],
  'BKA: tibia cut and beveled anteriorly, fibula cut slightly shorter, posterior myocutaneous flap closed over the end.', ref('orthopedic surgery'));
q(N, 2, 'During a ventriculoperitoneal shunt, the cranial end is in place. How is the tubing brought to the abdomen?',
  ['Through a subcutaneous tunnel made with a shunt passer', 'Through the jugular vein using a guide wire and sheath', 'Through the spinal canal using a lumbar needle', 'Through a separate incision every few centimeters'],
  ['A long tunneling device passes the catheter under the skin from the head to the abdomen.', 'A VP shunt doesn’t run through the vein; that would be a different shunt.', 'The catheter isn’t passed through the spinal canal.', 'Small incisions every few cm aren’t needed with a tunneler.'],
  'VP shunt: burr hole and ventricular catheter, valve, subcutaneous tunneling, peritoneal end placed.', ref('neurosurgery'));
q(N, 2, 'In an anterior cervical discectomy and fusion (ACDF), the disc has been removed. What usually follows?',
  ['An interbody graft or cage is placed, then an anterior plate', 'The lamina is removed, then the dura is opened and inspected', 'A bone flap is replaced and fixed with small titanium plates', 'The facet joints are fused through a posterior midline incision'],
  ['The disc space is filled with a graft or cage, then a plate is fixed across the level.', 'Laminectomy is a posterior procedure, not part of ACDF.', 'Bone flaps belong to craniotomy.', 'ACDF is done from the front, not posteriorly.'],
  'ACDF: anterior neck approach, retraction, discectomy, graft or cage, anterior plate.', ref('neurosurgery'));
q(N, 2, 'In a phacoemulsification cataract surgery, the nucleus and cortex have been removed. What is the next step?',
  ['Viscoelastic is placed, then the intraocular lens goes in the capsular bag', 'The cornea is removed and a donor cornea is sewn into the opening with fine nylon', 'The vitreous is removed and the eye is filled with silicone oil instead', 'The capsular bag is removed and the incision is sutured'],
  ['Viscoelastic keeps the space open while the folded IOL is injected into the capsular bag.', 'Corneal replacement is a keratoplasty, not cataract surgery.', 'Vitrectomy isn’t part of routine phaco.', 'The capsular bag is kept to hold the IOL.'],
  'Phaco: incision → capsulorhexis → phaco of the nucleus → I/A of cortex → viscoelastic → IOL → remove viscoelastic.', ref('ophthalmic surgery'));
q(N, 2, 'Before functional endoscopic sinus surgery begins, what is usually placed in the nose?',
  ['Pledgets soaked in a vasoconstrictor such as oxymetazoline', 'Nasal packing soaked in antibiotic ointment for drainage', 'A Foley catheter in each nostril to tamponade bleeding', 'Silicone splints sewn to the septum with fine suture'],
  ['Vasoconstrictor pledgets shrink the mucosa and reduce bleeding before the endoscope goes in.', 'Packing is placed, if at all, at the end.', 'Foley tamponade is for severe posterior epistaxis, not FESS setup.', 'Splints are placed at the end of septal work.'],
  'FESS: decongest with vasoconstrictor pledgets (counted), then endoscopic surgery.', ref('otorhinolaryngologic surgery'));
q(N, 2, 'During a parotidectomy, what equipment helps the surgeon find and protect the facial nerve?',
  ['A nerve monitor with a stimulator probe', 'A Doppler probe in a long sterile sleeve', 'A gamma probe in a sterile cover', 'A fiberoptic headlight worn by the scrub'],
  ['Facial nerve monitoring with a stimulator helps identify and preserve the nerve branches.', 'A Doppler finds blood flow, not nerves.', 'A gamma probe finds radioactive nodes.', 'A headlight improves lighting but doesn’t locate the nerve.'],
  'Parotidectomy: facial nerve monitoring and careful dissection of the nerve branches.', ref('otorhinolaryngologic surgery'));
q(N, 3, 'In an in-situ saphenous vein femoral-popliteal bypass, the vein stays in its bed. Which instrument is needed to make blood flow the right way through it?',
  ['A valvulotome to cut the vein valves', 'A Fogarty catheter to remove clots', 'An endarterectomy spatula for plaque', 'A tunneler to pass the vein to the knee'],
  ['In situ, the vein isn’t reversed, so its valves must be disrupted with a valvulotome.', 'A Fogarty catheter removes emboli or clots.', 'An endarterectomy spatula removes plaque from an artery.', 'The vein isn’t tunneled in an in-situ bypass; it stays in place.'],
  'In-situ bypass: vein left in place, valves cut with a valvulotome, branches ligated; a reversed graft doesn’t need valve lysis.', ref('peripheral vascular surgery'));
q(N, 2, 'In a radiocephalic arteriovenous fistula for dialysis access, what is joined to what?',
  ['The cephalic vein to the radial artery', 'The radial artery to the ulnar artery', 'The basilic vein to the cephalic vein', 'A synthetic graft to the radial nerve'],
  ['The cephalic vein is sewn to the radial artery at the wrist so the vein enlarges for dialysis.', 'Joining two arteries doesn’t make dialysis access.', 'Vein to vein doesn’t create arterial flow.', 'Grafts are never joined to nerves.'],
  'AV fistula: vein-to-artery anastomosis with fine monofilament (e.g. 6-0 or 7-0 polypropylene).', ref('peripheral vascular surgery'));
q(N, 2, 'Near the end of a CABG, the patient is off bypass and the cannulas are out. What drug is given to reverse the heparin?',
  ['Protamine sulfate', 'Vitamin K', 'Aminocaproic acid', 'Desmopressin'],
  ['Protamine binds and neutralizes heparin after bypass.', 'Vitamin K reverses warfarin, slowly.', 'Aminocaproic acid is an antifibrinolytic, not a heparin reversal.', 'Desmopressin helps platelet function, not heparin reversal.'],
  'Off bypass: decannulate, give protamine to reverse heparin, then hemostasis, chest tubes and pacing wires.', ref('cardiac surgery'));
q(N, 2, 'For a VATS lobectomy, what does anesthesia use so the lung on the operative side can be collapsed?',
  ['A double-lumen endotracheal tube', 'A laryngeal mask airway (LMA)', 'A nasal cannula with high flow', 'A standard single-lumen tube only'],
  ['A double-lumen tube allows one-lung ventilation so the operative lung can deflate.', 'An LMA can’t isolate one lung.', 'A nasal cannula doesn’t secure the airway or isolate a lung.', 'A single-lumen tube alone ventilates both lungs.'],
  'Thoracic surgery: one-lung ventilation via a double-lumen tube or bronchial blocker.', ref('thoracic surgery'));
q(N, 2, 'At the end of a posterolateral thoracotomy, which instrument brings the ribs together for closure?',
  ['A Bailey rib approximator', 'A Finochietto rib spreader', 'A Doyen rib raspatory', 'A Bethune rib shear'],
  ['The Bailey approximator pulls the ribs together while pericostal sutures are tied.', 'A Finochietto spreads ribs apart.', 'A Doyen raspatory strips periosteum from the rib.', 'A Bethune shear cuts rib.'],
  'Thoracotomy closure: chest tubes, rib approximator, pericostal sutures, muscle layers, skin.', ref('thoracic surgery'));
q(N, 2, 'During a transurethral resection of the prostate (TURP), how are the resected chips removed from the bladder?',
  ['With an Ellik evacuator', 'With a pituitary rongeur', 'With a Randall stone forceps', 'With a ureteral basket'],
  ['The Ellik evacuator flushes and collects the chips through the resectoscope sheath.', 'A pituitary rongeur is a spinal instrument.', 'Randall forceps remove kidney stones in open surgery.', 'A basket retrieves ureteral stones.'],
  'TURP: resect with the loop, evacuate chips with an Ellik, then place a three-way Foley for irrigation.', ref('genitourinary surgery'));
q(N, 2, 'At the start of a ureteroscopy for a stone, what is usually passed up the ureter first?',
  ['A guidewire under fluoroscopy', 'A ureteral stent with a curl', 'A basket loaded with a stone', 'A three-way Foley catheter'],
  ['A safety guidewire is placed first so the ureter can be accessed safely.', 'A stent is placed at the end if needed.', 'The basket is used once the stone is seen.', 'A Foley goes in the bladder, not the ureter.'],
  'Ureteroscopy: cystoscopy, guidewire under fluoroscopy, scope, stone treatment, stent if needed.', ref('genitourinary surgery'));
q(N, 2, 'In a laparoscopic nephrectomy, how are the renal artery and vein usually divided?',
  ['With a vascular endoscopic stapler or locking clips', 'With monopolar hook cautery applied along the vessels', 'With a single silk tie and scissors on each', 'With bone wax and firm pressure on the cut ends of each vessel'],
  ['Large hilar vessels are sealed with a vascular stapler load or locking clips before division.', 'Monopolar hook cautery isn’t safe for major vessels.', 'A single tie applied laparoscopically isn’t secure for the renal hilum.', 'Bone wax is for bleeding bone.'],
  'Lap nephrectomy: mobilize colon, find ureter, control the hilum (artery before vein) with stapler or clips.', ref('genitourinary surgery'));
q(N, 2, 'A split-thickness skin graft has been harvested. The surgeon wants it to cover a larger area. What is used?',
  ['A skin graft mesher', 'An electric dermatome', 'A Padgett dermatome blade', 'A Brown dermatome guard'],
  ['A mesher cuts a pattern of slits so the graft can expand and let fluid drain.', 'The dermatome harvests the graft; it doesn’t expand it.', 'A dermatome blade cuts the graft, it doesn’t mesh it.', 'A dermatome guard sets the depth, not the coverage.'],
  'STSG: donor site prepped, graft harvested with a dermatome, meshed, applied and secured.', ref('plastic surgery'));
q(N, 3, 'During a pyloromyotomy for an infant with pyloric stenosis, the muscle has been split. What is checked next?',
  ['That the mucosa bulges intact, with no leak', 'That the mucosa is fully cut through to the lumen', 'That the stomach has been stapled closed', 'That the pylorus has been removed completely'],
  ['The muscle is split down to bulging, intact mucosa; air may be passed through an NG tube to check for a leak.', 'Cutting the mucosa would perforate the bowel.', 'No stapling is done in a pyloromyotomy.', 'The pylorus isn’t removed; only its muscle is split.'],
  'Pyloromyotomy: split the hypertrophied muscle, leave the mucosa intact, check for leaks.', ref('pediatric surgery'));
q(N, 2, 'During a robotic-assisted procedure, when is the robot docked to the ports?',
  ['After the patient is positioned and the ports are placed', 'Before the patient enters the room, to save docking time', 'Before the patient is draped, so the arms are ready', 'After the surgeon finishes closing the skin incisions'],
  ['Final positioning is done first because the patient can’t be moved with the robot docked; then ports, then docking.', 'The robot is draped before but docked after the patient is in position.', 'The patient is prepped and draped before the robot is docked.', 'The robot is undocked before closure.'],
  'Robotic flow: position, prep and drape, ports, dock, console surgery, undock, close.', ref('robotic surgery'));
q(N, 2, 'At the end of a laparoscopic case, how are the ports usually removed?',
  ['Under direct vision, watching each site for bleeding', 'All at once, quickly, before the camera is taken out', 'After the abdomen is fully closed in layers, then pulled', 'Blindly, while the abdomen is still insufflated'],
  ['Ports are removed while the camera watches each site for bleeding, then CO₂ is released.', 'Removing them all first leaves the sites unchecked.', 'The ports come out before the port sites are closed.', 'Removal is done under vision, not blindly.'],
  'Lap closure: check hemostasis, remove ports under vision, desufflate, close fascia at large ports, then skin.', ref('minimally invasive surgery'));
q(N, 3, 'During a sliding hip screw fixation of an intertrochanteric fracture, the guide pin is placed. What is the order of the next steps?',
  ['Measure, ream with the triple reamer, tap, insert the lag screw, apply the side plate', 'Apply the side plate, then drill and ream, then insert the lag screw through it', 'Insert the lag screw, then measure, then ream the femoral canal with flexible reamers', 'Ream with flexible reamers, insert an IM nail, then place the distal locking screws'],
  ['After the guide pin: measure its length, ream with the combination (triple) reamer, tap if needed, insert the lag screw, then slide on the plate.', 'The plate slides over the lag screw, so the screw goes in first.', 'The screw can’t go in before measuring and reaming.', 'That describes an IM nail, not a sliding hip screw.'],
  'Sliding hip screw: guide pin under fluoro → measure → triple ream → tap → lag screw → side plate → cortical screws.', ref('orthopedic surgery'));
q(N, 1, 'At the end of a septoplasty, what may be placed in the nose to support the septum?',
  ['Silicone splints or nasal packing', 'A tracheostomy tube and its ties', 'A weighted vaginal speculum', 'A chest tube on suction'],
  ['Splints or packing support the septum and limit bleeding and hematoma.', 'A tracheostomy isn’t part of septoplasty.', 'A weighted speculum is for vaginal surgery.', 'A chest tube drains the pleural space.'],
  'Septoplasty ends with splints or packing, which are counted and documented.', ref('otorhinolaryngologic surgery'));

// ───────────── I.B.5 Hemostatic agents (15)
N = 'I.B.5';
q(N, 3, 'Why might a surgeon prefer recombinant or human thrombin over bovine thrombin?',
  ['Bovine thrombin can cause antibodies that lead to bleeding problems', 'Bovine thrombin only works when it is mixed with bone wax first on the field', 'Human thrombin can be injected into a vessel without any risk', 'Recombinant thrombin needs no label when it is on the field'],
  ['Bovine thrombin can trigger antibodies to clotting factors, rarely causing serious coagulopathy.', 'Bovine thrombin is used alone or with gelatin, not bone wax.', 'No thrombin may ever be injected into a vessel.', 'Every medication on the field is labeled.'],
  'Thrombin sources: bovine (antibody risk), human (pooled plasma), recombinant. All topical only, never injected.', ref('hemostasis'));
q(N, 3, 'A cell saver (autotransfusion) is running during a spine case. Why should blood near a microfibrillar collagen hemostat not be suctioned into it?',
  ['The hemostat can pass the filter and cause clotting in the patient', 'The hemostat clogs the suction tubing and stops the suction from working', 'The hemostat dilutes the blood and lowers the hematocrit', 'The hemostat changes the blood type of the cells collected in the reservoir'],
  ['Topical hemostats can get through the cell-saver filters and cause clotting or embolism when the blood is returned.', 'Clogging isn’t the main danger; reinfusion is.', 'Dilution isn’t the concern.', 'Hemostats don’t change blood type.'],
  'Use a separate (wall) suction near topical hemostats when a cell saver is in use.', ref('hemostasis'));
q(N, 2, 'How is a gelatin-thrombin matrix (e.g. Floseal) prepared?',
  ['Thrombin is reconstituted, added to the gelatin, and mixed by passing between syringes', 'The gelatin is soaked in saline in a basin and then squeezed dry by hand to remove air', 'The thrombin is injected into the patient while the gelatin goes on the site', 'The powder is sprinkled dry onto the bleeding site straight from its bottle by the surgeon'],
  ['The thrombin solution and gelatin matrix are combined by passing them back and forth between syringes, then the applicator is attached.', 'Squeezing gelatin dry describes Gelfoam, not a flowable matrix.', 'Thrombin is never injected into the patient.', 'Dry powder application describes agents like Arista.'],
  'Flowable gelatin-thrombin matrix: reconstitute thrombin, mix with gelatin between syringes, attach the tip, label it.', ref('hemostasis'));
q(N, 2, 'After Arista (polysaccharide hemospheres) has stopped the bleeding, what is done with the excess powder?',
  ['It is gently irrigated away', 'It is scraped off with a curette', 'It is left in thick layers', 'It is removed with bone wax'],
  ['Excess powder that isn’t part of the clot is irrigated away; the rest absorbs within days.', 'Scraping could restart the bleeding.', 'Large excess amounts aren’t left.', 'Bone wax isn’t used to remove powder.'],
  'Arista: apply dry to the bleeding site, hold pressure if needed, irrigate away the excess.', ref('hemostasis'));
q(N, 1, 'A fibrin sealant contains which two main components?',
  ['Fibrinogen and thrombin', 'Gelatin and collagen', 'Cellulose and calcium', 'Heparin and protamine'],
  ['Fibrinogen plus thrombin forms a fibrin clot at the site, like the last step of coagulation.', 'Gelatin and collagen are mechanical hemostats.', 'Oxidized cellulose is a separate agent.', 'Heparin and protamine are an anticoagulant and its reversal.'],
  'Fibrin sealant = fibrinogen + thrombin (two components mixed as they are applied).', ref('hemostasis'));
q(N, 2, 'An absorbable hemostat is left in the patient at the end of a case. What should be done?',
  ['Record the agent and amount in the intraop record', 'Nothing, because it will be absorbed by the body', 'Count it with the sponges on the count sheet', 'Tell only the recovery room nurse about it verbally'],
  ['Agents left in the body are documented so later imaging and care can account for them.', 'Being absorbable doesn’t remove the need to document.', 'Hemostats aren’t counted like sponges.', 'Documentation is in the record, not only verbal.'],
  'Document hemostatic agents left in the wound (type and amount).', AORN('perioperative documentation'));
q(N, 1, 'Which hemostatic agent works biologically by converting fibrinogen to fibrin?',
  ['Thrombin', 'Bone wax', 'Gelatin sponge', 'Oxidized cellulose'],
  ['Thrombin is an active agent that converts fibrinogen to fibrin.', 'Bone wax is a mechanical plug.', 'Gelatin sponge is a mechanical framework.', 'Oxidized cellulose forms a gel and acts mechanically.'],
  'Active hemostat: thrombin. Mechanical/passive: gelatin, collagen, cellulose, bone wax.', ref('hemostasis'));
q(N, 2, 'After a cervical biopsy, the gynecologist asks for a chemical agent to control superficial oozing. What is commonly used?',
  ['Silver nitrate sticks or ferric subsulfate (Monsel’s)', 'Bone wax pressed firmly onto the cervical surface', 'Floseal injected deep into the cervical stroma', 'A felt pledget sutured with polypropylene'],
  ['Silver nitrate or Monsel’s solution chemically cauterizes superficial bleeding.', 'Bone wax is for bone.', 'Floseal is never injected.', 'A pledget suture isn’t used for superficial cervical ooze.'],
  'Chemical hemostasis for superficial bleeding: silver nitrate, ferric subsulfate (Monsel’s).', ref('gynecologic surgery'));
q(N, 3, 'A surgeon asks for gelatin powder mixed into a paste. What is it most often used for?',
  ['To control oozing from bone surfaces', 'To seal a large arterial anastomosis', 'To close a skin incision instead of suture', 'To reverse heparin at the end of a case'],
  ['Gelatin powder mixed with saline or thrombin makes a paste that is pressed onto oozing bone.', 'Large arterial bleeding needs sutures, not paste.', 'Gelatin paste isn’t a skin closure.', 'Protamine reverses heparin.'],
  'Gelatin powder paste is used on bleeding bone or cancellous surfaces.', ref('hemostasis'));
q(N, 3, 'The scrub reconstitutes 20,000 units of thrombin powder with 20 mL of diluent. What is the concentration?',
  ['1,000 units/mL', '100 units/mL', '10,000 units/mL', '20 units/mL'],
  ['20,000 units ÷ 20 mL = 1,000 units per mL.', 'This would need 200 mL of diluent.', 'This would need only 2 mL of diluent.', 'This confuses the volume with the dose.'],
  'Concentration = total units ÷ total mL; label the thrombin with its strength.', ref('hemostasis'));
q(N, 2, 'After a gelatin-thrombin matrix is applied to a bleeding site, what is usually done next?',
  ['A moist sponge is held over it for about 2 minutes', 'Bone wax is pressed over it to seal the surface', 'The site is suctioned dry at once to check it', 'Monopolar current is used to bake it into place'],
  ['Gentle approximation with a saline-moistened sponge for about 2 minutes lets it work with the blood.', 'Bone wax isn’t used over it.', 'Immediate suction would remove it.', 'Cautery isn’t used to fix it in place.'],
  'Flowable matrix: apply, cover with moist gauze ~2 minutes, then irrigate the excess gently.', ref('hemostasis'));
q(N, 3, 'A patient will not accept porcine (pig) products for religious reasons. Which hemostatic agent should the scrub raise with the surgeon?',
  ['Absorbable gelatin sponge (Gelfoam)', 'Oxidized regenerated cellulose', 'Polysaccharide hemospheres (Arista)', 'Bone wax made from beeswax'],
  ['Gelfoam is made from purified porcine gelatin, so the surgeon may choose another agent.', 'Oxidized cellulose is plant-based.', 'Arista hemospheres are plant-based.', 'Bone wax is beeswax-based, not porcine.'],
  'Know hemostat sources: gelatin (often porcine), collagen (bovine), cellulose and hemospheres (plant).', ref('hemostasis'));
q(N, 2, 'A patient has a documented allergy to bovine collagen. Which agent should be avoided?',
  ['Microfibrillar collagen (Avitene)', 'Oxidized regenerated cellulose', 'Polysaccharide hemospheres', 'Silver nitrate applicators'],
  ['Avitene is made from bovine collagen.', 'Oxidized cellulose is plant-derived.', 'Hemospheres are plant starch.', 'Silver nitrate is a chemical cautery, not collagen.'],
  'Microfibrillar collagen is bovine in origin; check allergies before use.', ref('hemostasis'));
q(N, 1, 'Which form of bleeding is bone wax used to control?',
  ['Oozing from cut bone', 'Bleeding from large arteries', 'Capillary bleeding in skin', 'Bleeding from the liver'],
  ['Bone wax mechanically plugs bleeding channels in cut bone.', 'Large arteries need ligation or repair.', 'Skin ooze is controlled by pressure or cautery.', 'Liver bleeding needs other hemostats or sutures.'],
  'Bone wax: mechanical hemostasis of bone (sternum, skull, iliac crest).', ref('hemostasis'));
q(N, 2, 'The surgeon asks for oxidized regenerated cellulose for a liver bed. How is it applied?',
  ['Dry, cut to size, laid on the oozing surface', 'Soaked in thrombin first, then laid on the bed', 'Mixed into a paste with saline in a basin', 'Rolled into a pledget and sewn to the vessel'],
  ['Oxidized cellulose is applied dry, cut to size, and held in place until hemostasis.', 'Its low pH inactivates thrombin.', 'It isn’t mixed into a paste.', 'It is laid on, not sewn into a vessel.'],
  'Oxidized cellulose is used dry and cut to size; don’t combine it with thrombin.', ref('hemostasis'));

// ───────────── I.B.6 Medications and solutions (20)
N = 'I.B.6';
q(N, 2, 'The preference card says lidocaine 0.5%, but the circulator brings lidocaine 1% to the field. What should the scrub do?',
  ['Point out the difference and confirm the strength with the surgeon before accepting it', 'Accept the 1% and dilute it with an equal volume of saline on the back table', 'Accept it, because the surgeon will inject less of the stronger solution', 'Accept it, but label the syringe 0.5% to match what the card says'],
  ['A mismatch in strength is clarified before the drug is accepted, so the right dose is given.', 'The scrub doesn’t change a drug’s strength by improvising a dilution.', 'Assuming the surgeon will adjust is unsafe; the strength must be confirmed.', 'A label must state what is actually in the syringe.'],
  'Verify drug and strength against the order; any mismatch is resolved before the drug reaches the field.', AORN('medication safety'));
q(N, 3, 'The surgeon has injected 20 mL of 1% lidocaine. How many milligrams have been given?',
  ['200 mg', '20 mg', '2,000 mg', '2 mg'],
  ['20 mL × 10 mg/mL = 200 mg.', '20 mg would be 2 mL of 1%.', '2,000 mg would be 200 mL of 1%.', '2 mg is far too low.'],
  'Dose (mg) = volume (mL) × concentration (mg/mL); report totals to the circulator for documentation.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, dosage calculation');
q(N, 1, 'Why is epinephrine often added to a local anesthetic?',
  ['It prolongs the anesthetic and reduces bleeding', 'It speeds the patient’s recovery from sedation', 'It prevents allergic reactions to the anesthetic', 'It makes the solution sterile for the field'],
  ['Vasoconstriction keeps the drug in place longer and reduces bleeding at the site.', 'It doesn’t affect recovery from sedation.', 'It doesn’t prevent allergy.', 'Sterility doesn’t come from adding epinephrine.'],
  'Epinephrine in local anesthetic: longer action, less bleeding, lower peak blood levels.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, local anesthetics');
q(N, 1, 'Compared with lidocaine, how does bupivacaine (Marcaine) act?',
  ['It lasts longer', 'It works faster', 'It is shorter acting', 'It is not a local'],
  ['Bupivacaine has a slower onset but a much longer duration than lidocaine.', 'Lidocaine has the faster onset.', 'Bupivacaine is longer acting, not shorter.', 'Bupivacaine is a local anesthetic.'],
  'Lidocaine: fast onset, medium duration. Bupivacaine: slower onset, long duration.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, local anesthetics');
q(N, 1, 'Which list matches the “rights” of medication administration?',
  ['Patient, drug, dose, route, time, documentation', 'Patient, surgeon, room, case, time, signature', 'Drug, color, bottle size, brand, price, date', 'Dose, nurse, pharmacy, shelf, lot, barcode'],
  ['The rights are right patient, drug, dose, route, time and documentation.', 'The surgeon and room aren’t the rights of medication administration.', 'Color, brand and price aren’t safety checks.', 'These aren’t the rights.'],
  'Medication rights: patient, drug, dose, route, time, documentation.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, medication safety');
q(N, 2, 'Why should the original medication containers stay in the room until the end of the case?',
  ['So the drug and strength can be rechecked if needed', 'So they can be sent back to the pharmacy for credit', 'So the leftover drug can be used for the next case', 'So the circulator can throw them away all at once'],
  ['Keeping the vials lets the team recheck what was given if a question or reaction occurs.', 'Pharmacy credit isn’t the reason.', 'Leftover drug is never used for another patient.', 'Disposal timing isn’t the reason.'],
  'Keep original containers in the room until the end of the case for verification.', AORN('medication safety'));
q(N, 1, 'At the end of a case, what is done with the medications left on the sterile field?',
  ['They are discarded', 'They are saved for the next patient', 'They are poured back into the vial', 'They go to the PACU with the patient'],
  ['Medications on the field are for one patient only and are discarded at the end.', 'They are never used for another patient.', 'Nothing is returned to a vial.', 'Field drugs don’t go to the PACU.'],
  'Field medications are single-patient: discard at the end of the case.', AORN('medication safety'));
q(N, 1, 'How are medication labels for the sterile field obtained?',
  ['From a sterile label set with a sterile marker', 'Handwritten on tape by the circulator, then passed', 'Cut from the vial’s own outer label with sterile scissors', 'Written on the drape next to the medicine cup'],
  ['Sterile labels and a sterile marker are opened onto the field so the scrub can label everything.', 'Unsterile tape can’t go on the field.', 'The vial label is unsterile.', 'Writing on the drape doesn’t label the container.'],
  'Use sterile labels and markers to label every container on the field.', AORN('medication safety'));
q(N, 2, 'The surgeon gives a verbal request: “Give me 10 mL of 0.25% bupivacaine.” What should the scrub do?',
  ['Repeat the drug, strength and amount back before passing it', 'Pass the syringe without speaking, to avoid distracting the surgeon', 'Wait until the circulator writes it down first', 'Ask anesthesia to draw it up for the surgeon'],
  ['Read-back confirms the drug, strength and amount before it is given.', 'Silence skips an important check.', 'Passing a drug isn’t delayed for documentation.', 'The scrub prepares it from the labeled supply on the field.'],
  'Read back verbal medication requests: name, strength, amount.', AORN('medication safety'));
q(N, 3, 'Methylene blue is given IV during a case to check the ureters. What may the anesthesia provider notice afterward?',
  ['A falsely low pulse oximeter reading', 'A sudden rise in body temperature', 'A rise in the end-tidal CO₂ reading', 'A false alarm on the fire detector'],
  ['Blue dye in the blood interferes with pulse oximetry and makes the SpO₂ read falsely low for a while.', 'It doesn’t cause hyperthermia.', 'It doesn’t affect end-tidal CO₂.', 'It has nothing to do with fire alarms.'],
  'IV dyes (methylene blue, indigo carmine, isosulfan blue) can falsely lower pulse oximetry readings.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, diagnostic agents');
q(N, 2, 'An x-ray with iodinated contrast is planned during the case. The patient has a documented contrast allergy. What should the scrub do?',
  ['Bring it to the attention of the surgeon and team before it is used', 'Dilute the contrast with saline so that any reaction is milder', 'Use the contrast, since only intravenous contrast causes allergic reactions', 'Give the contrast as planned, but draw it up in a smaller syringe'],
  ['Any allergy to a drug that is about to be used must be raised before it is given.', 'Diluting doesn’t prevent an allergic reaction.', 'Reactions can happen with contrast given by other routes.', 'Syringe size doesn’t change the allergy risk.'],
  'Verify patient allergies before any medication, including contrast, is used on the field.', AORN('medication safety'));
q(N, 2, 'On the label of a heparin syringe, why should the word “units” be written out rather than “U”?',
  ['“U” can be misread as a 0 or 4, causing a tenfold error', '“U” is the abbreviation for urine and confuses the lab', '“Units” makes the label easier to read under the lights', '“U” is reserved for insulin and can’t be used for heparin'],
  ['“U” is on the Joint Commission do-not-use list because it can look like 0 or 4.', 'Urine isn’t the reason.', 'It’s about error, not readability under lights.', '“U” is prohibited for all drugs, including insulin.'],
  'Do-not-use abbreviations: write “units”, not “U”; “International Unit”, not “IU”.', 'The Joint Commission, do-not-use list');
q(N, 3, 'Why should hydrogen peroxide not be used to irrigate a closed or confined cavity?',
  ['It releases oxygen gas that can cause a gas embolism', 'It is too cold and causes shivering in the patient', 'It turns blue and stains the tissue for pathology', 'It dissolves absorbable sutures within minutes'],
  ['Hydrogen peroxide breaks down into oxygen; in a closed space the gas can enter vessels and cause embolism.', 'Temperature isn’t the problem.', 'It doesn’t turn blue.', 'It doesn’t dissolve sutures in minutes.'],
  'Hydrogen peroxide: never in closed cavities or under pressure, due to oxygen embolism risk.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, irrigation solutions');
q(N, 2, 'During a vascular case, the surgeon asks for a drug to relieve spasm of a small artery. Which drug is commonly used?',
  ['Papaverine', 'Protamine', 'Oxytocin', 'Glucagon'],
  ['Papaverine is a smooth-muscle relaxant applied topically to relieve vasospasm.', 'Protamine reverses heparin.', 'Oxytocin contracts the uterus.', 'Glucagon isn’t used for vasospasm.'],
  'Papaverine relieves arterial spasm; it is labeled on the field like any drug.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, vascular agents');
q(N, 2, 'Topical cocaine was used for nasal surgery. What must happen to the unused portion?',
  ['It is wasted with a witness and documented', 'It is poured down the sink by the scrub', 'It is returned to the vial for later use', 'It is given to the patient to take home'],
  ['Cocaine is a controlled substance, so waste is witnessed and recorded.', 'Controlled substances aren’t discarded without a witness.', 'Nothing is returned to a vial.', 'Controlled drugs are never given out this way.'],
  'Controlled substances on the field: track the amount used and waste the rest with a witness.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, controlled substances');
q(N, 3, 'During cataract surgery, the surgeon asks for acetylcholine (Miochol-E) to constrict the pupil. When should it be reconstituted?',
  ['Immediately before use, as it is unstable once mixed', 'At the start of setup, so it is ready on the back table', 'The day before surgery, and kept in the refrigerator', 'It comes ready to use and never needs mixing'],
  ['Acetylcholine solution breaks down after mixing, so it is reconstituted right before it is used.', 'Mixing early lets it break down.', 'It isn’t mixed the day before.', 'It comes as a powder and diluent that must be mixed.'],
  'Miochol-E: reconstitute right before instillation; label it like any field drug.', ref('ophthalmic surgery'));
q(N, 3, 'Mitomycin C is used on the field during a glaucoma procedure. What special handling is needed?',
  ['Handle it as a hazardous drug and dispose of it as chemo waste', 'Handle it like saline, since only small amounts are used', 'Keep it warm in a blanket warmer until the surgeon is ready to use it', 'Dilute it with sterile water to make it safe to touch'],
  ['Mitomycin is an antineoplastic (cytotoxic) drug, so hazardous-drug precautions and chemo waste disposal apply.', 'Small amounts are still hazardous.', 'Warming isn’t the issue.', 'Dilution doesn’t make it safe to handle.'],
  'Cytotoxic drugs on the field (mitomycin C, 5-FU): hazardous-drug handling and chemo waste.', ref('ophthalmic surgery'));
q(N, 2, 'A drug comes in a glass ampule. What should be used to draw it up?',
  ['A filter needle, to keep out glass pieces', 'A large-bore needle, to draw it up faster', 'A tuberculin syringe with no needle on it', 'A blunt cannula, to prevent needlesticks'],
  ['Breaking an ampule can leave glass particles, so a filter needle is used to draw up the drug.', 'Bore size doesn’t remove glass.', 'Drawing without a needle risks glass.', 'A blunt cannula isn’t a filter.'],
  'Ampules: draw up with a filter needle, then change to a regular needle to inject.', 'Snyder & Keegan – Pharmacology for the Surgical Technologist, drug handling');
q(N, 2, 'Only one medication is on the sterile field. Does its syringe still need a label?',
  ['Yes, every medication container on the field is labeled', 'No, a single drug can’t be confused with anything else', 'No, unless the surgeon asks to see the label', 'Only if the case is expected to last over an hour'],
  ['Every medication and solution on the field is labeled, even if it is the only one.', 'Saline, water and other clear fluids are always present and can be confused.', 'Labeling isn’t done on request.', 'Case length doesn’t matter.'],
  'Label all medications and solutions on the field, without exception.', 'The Joint Commission, National Patient Safety Goals');
q(N, 2, 'Before the surgeon adds an antibiotic to the irrigation, what should be checked?',
  ['The patient’s allergies', 'The surgeon’s preference card', 'The room temperature', 'The irrigation tubing size'],
  ['A drug in the irrigation can still cause an allergic reaction, so allergies are checked first.', 'The card says what the surgeon wants, not whether the patient can have it.', 'Room temperature doesn’t affect this.', 'Tubing size isn’t a safety check for the drug.'],
  'Check allergies before any medication, including antibiotic irrigation, is used.', AORN('medication safety'));

write('intraop-b11');
