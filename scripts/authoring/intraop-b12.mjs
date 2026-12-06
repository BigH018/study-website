// Run from repo root: node scripts/authoring/intraop-b12.mjs content-batches
// Intraop batch 12 (bank doubling): I.B.3 anticipate procedure steps (35), I.B.7 intraop assistance (15), I.B.8 incisions (15).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [171, 171, 172, 171] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;

// ───────────── I.B.3 Anticipate procedure steps (35)
let N = 'I.B.3';
q(N, 3, 'In a pancreaticoduodenectomy (Whipple), the specimen has been removed. Which reconstruction is done?',
  ['Pancreatic, bile duct and gastric (or duodenal) anastomoses to the jejunum', 'A single end colostomy brought out in the left lower quadrant', 'An ileal conduit for urine with both of the ureters sewn into it', 'A gastric sleeve stapled along the lesser curvature of the whole stomach'],
  ['The jejunum is joined to the pancreas, the bile duct and the stomach or duodenum to restore drainage and continuity.', 'A colostomy isn’t part of a Whipple.', 'An ileal conduit is a urinary diversion after cystectomy.', 'A gastric sleeve is a bariatric operation.'],
  'Whipple reconstruction: pancreaticojejunostomy, hepaticojejunostomy, gastrojejunostomy (or duodenojejunostomy).', ref('hepatobiliary and pancreatic surgery'));
q(N, 2, 'In a right hemicolectomy, which two parts of the bowel are joined after the resection?',
  ['The terminal ileum and the transverse colon', 'The descending colon and the upper rectum', 'The stomach and the first part of the jejunum', 'The cecum and the sigmoid colon in the pelvis'],
  ['The right colon is removed, so the ileum is joined to the transverse colon (ileocolic anastomosis).', 'Descending colon to rectum follows a left-sided or sigmoid resection.', 'Stomach to jejunum is a gastrojejunostomy.', 'The cecum is part of the removed right colon.'],
  'Right hemicolectomy: ileocolic anastomosis (ileum to transverse colon), stapled or hand-sewn.', ref('colorectal surgery'));
q(N, 2, 'At the end of a colostomy creation, how is the stoma usually matured?',
  ['The bowel edge is sutured to the skin with absorbable sutures', 'The bowel edge is stapled to the fascia with a skin stapler', 'The bowel is left closed and then opened at the bedside the next day', 'The bowel is tied off with silk and buried under the skin'],
  ['The opened bowel is everted or sewn flush to the dermis with absorbable sutures, then the appliance is placed.', 'A skin stapler isn’t used to mature a stoma.', 'Most stomas are matured in the OR.', 'A tied, buried bowel end isn’t a stoma.'],
  'Stoma maturation: open the bowel, suture it to the skin edge with absorbable sutures, apply the pouch.', ref('colorectal surgery'));
q(N, 3, 'A trauma laparotomy is started on a patient with massive abdominal bleeding. What is usually the first step after the abdomen is opened?',
  ['Pack all four quadrants with lap sponges to control bleeding', 'Run the bowel from the ligament of Treitz to the cecum', 'Irrigate the abdomen with several liters of warm saline first', 'Close the fascia temporarily with a vacuum dressing'],
  ['Packing all four quadrants controls bleeding so the team can find and treat the source.', 'Running the bowel comes after bleeding is controlled.', 'Irrigation comes later.', 'Temporary closure is done at the end of damage control.'],
  'Trauma laparotomy: evacuate blood, pack four quadrants, then explore each quadrant systematically. Track every lap sponge.', ref('trauma surgery'));
q(N, 2, 'During a percutaneous endoscopic gastrostomy (PEG), how is the site on the abdominal wall chosen?',
  ['By the endoscope light shining through the skin and a finger press seen inside', 'By an x-ray of the chest and abdomen taken before the procedure starts', 'By a line measured and drawn two fingerbreadths above the patient’s umbilicus', 'By the surgeon’s preference card, which lists the exact site for each patient'],
  ['Transillumination plus visible finger indentation shows a safe spot where the stomach lies against the abdominal wall.', 'A chest x-ray doesn’t locate the stomach site.', 'A fixed measured line doesn’t confirm the stomach is under the skin.', 'The site is chosen for each patient, not from a card.'],
  'PEG: endoscope in the stomach, transillumination and finger indentation, needle and wire, tube pulled through.', ref('gastrointestinal surgery'));
q(N, 3, 'During a liver resection, the surgeon wants to reduce inflow bleeding by clamping the hepatoduodenal ligament. What is this called, and what should be ready?',
  ['The Pringle maneuver; a vascular clamp or tourniquet', 'The Kocher maneuver; a Deaver retractor and lap pads', 'The Trendelenburg maneuver; a padded footboard', 'The Valsalva maneuver; an anesthesia bag and mask'],
  ['The Pringle maneuver clamps the portal triad (hepatic artery and portal vein) with an atraumatic vascular clamp or Rummel tourniquet.', 'The Kocher maneuver mobilizes the duodenum.', 'Trendelenburg is a position, not a clamp.', 'Valsalva is a breath-hold done by anesthesia.'],
  'Pringle maneuver: atraumatic clamp across the hepatoduodenal ligament; the clamp time is noted.', ref('hepatobiliary surgery'));
q(N, 2, 'After a wire-localized lumpectomy, why is the specimen sent for an x-ray before the wound is closed?',
  ['To confirm the lesion and wire tip are in the specimen', 'To count any of the sponges that may be inside the specimen', 'To check the patient’s chest for a pneumothorax', 'To measure the breast tissue left in the patient'],
  ['Specimen radiography confirms the targeted lesion (and clip or wire) was removed and shows the margins.', 'Sponges aren’t counted by imaging the specimen.', 'The specimen x-ray isn’t of the patient’s chest.', 'It images the removed tissue, not what remains.'],
  'Wire-localized excision: specimen x-ray before closure; re-excise margins if needed.', ref('breast surgery'));
q(N, 3, 'When cardiopulmonary bypass is set up for a CABG, which cannula is usually placed first?',
  ['The aortic (arterial) cannula', 'The right atrial (venous) cannula', 'The coronary sinus cannula', 'The left ventricular vent'],
  ['The aortic cannula goes in first so the pump can give volume to the patient if the venous cannulation causes bleeding or hypotension.', 'Venous cannulation follows the aortic cannula.', 'Retrograde cardioplegia cannulas come after.', 'A vent is placed later, if needed.'],
  'Bypass setup: heparin → aortic purse-strings and cannula → venous cannula → go on bypass.', ref('cardiac surgery'));
q(N, 3, 'During an aortic valve replacement, pledgeted sutures have been placed around the annulus. What happens next?',
  ['They are passed through the sewing ring and the valve is lowered into place', 'They are cut short and the native valve is then excised with scissors', 'They are tied first, then the prosthetic valve is placed down over the knots', 'They are removed and replaced with a running polypropylene suture'],
  ['The sutures are passed through the prosthesis’ sewing ring, the valve is “parachuted” down, and the sutures are tied.', 'The native valve is excised before the sutures are placed.', 'Tying first would leave nothing to hold the valve.', 'The pledgeted sutures are the fixation, not removed.'],
  'Valve replacement: excise valve, size, place pledgeted sutures, pass through sewing ring, lower and tie.', ref('cardiac surgery'));
q(N, 2, 'During an off-pump CABG, how is the area of the beating heart kept still for the anastomosis?',
  ['With a tissue stabilizer device on the heart', 'With cardioplegia given into the aortic root', 'With a cross-clamp placed across the aorta', 'With ice slush packed around the ventricles'],
  ['A suction or pressure stabilizer holds the target area still while the heart keeps beating.', 'Cardioplegia stops the heart, which isn’t done off pump.', 'The aorta isn’t cross-clamped off pump.', 'Ice slush is used during arrest on bypass, not to steady a beating heart.'],
  'Off-pump CABG: stabilizer, intracoronary shunt or occlusion, and blower-mister for vision.', ref('cardiac surgery'));
q(N, 2, 'During a femoral embolectomy, how does the Fogarty catheter remove the clot?',
  ['It is passed beyond the clot, the balloon inflated, and then withdrawn', 'It is inflated before insertion and then pushed through the clot to break it', 'It dissolves the clot with a drug that is given through its lumen', 'It is left in place for 24 hours with the balloon inflated'],
  ['The deflated catheter passes the clot, the balloon is gently inflated, and the catheter is pulled back, bringing the clot out.', 'An inflated balloon can’t be passed beyond a clot.', 'A Fogarty works mechanically, not by drug.', 'It isn’t left in place.'],
  'Embolectomy: arteriotomy, Fogarty passed beyond clot, inflate, withdraw, repeat until clear, flush, close.', ref('peripheral vascular surgery'));
q(N, 2, 'In an endovascular aneurysm repair (EVAR), how is the stent graft delivered?',
  ['Over guidewires through the femoral arteries, under fluoroscopy', 'Through a midline laparotomy after the aorta is cross-clamped', 'Through the carotid artery, guided by the surgeon’s direct vision', 'Through a thoracotomy, guided by an ultrasound probe'],
  ['EVAR uses femoral access, guidewires and fluoroscopy to place the graft inside the aneurysm.', 'Open laparotomy and cross-clamping describe open repair.', 'The carotid isn’t the access for abdominal EVAR.', 'Thoracotomy isn’t used for EVAR.'],
  'EVAR: femoral access, sheaths, guidewires, angiography, deploy main body and limbs, completion angiogram.', ref('peripheral vascular surgery'));
q(N, 2, 'During a craniotomy for a cerebral aneurysm, what should be ready before the aneurysm is dissected?',
  ['Aneurysm clips with appliers, including temporary clips', 'A Gigli saw and guide for cutting through the skull base', 'A Bailey rib approximator to close the wound edges', 'A Hegar dilator set in a range of sizes'],
  ['Temporary and permanent clips and appliers must be ready in case the aneurysm ruptures during dissection.', 'The bone work is done before dissection starts.', 'A rib approximator is a thoracic instrument.', 'Hegar dilators are used for the cervix.'],
  'Aneurysm surgery: microscope, clip appliers, temporary and permanent clips ready, plus suction for rupture.', ref('neurosurgery'));
q(N, 3, 'In a posterior spinal fusion, a pedicle has been probed. Before the screw is placed, what is passed to check the hole?',
  ['A ball-tipped feeler (pedicle sounder)', 'A Penfield dissector bent to a curve', 'A Kerrison rongeur with a fine 1 mm tip', 'A Cobb elevator in the smallest size'],
  ['The ball-tipped probe checks that the pedicle walls are intact before tapping and placing the screw.', 'A Penfield dissects tissue, not pedicle tracts.', 'A Kerrison removes bone.', 'A Cobb strips muscle from bone.'],
  'Pedicle screw: start point, probe (awl), feel the walls with a ball-tip, tap, measure, insert screw, confirm by imaging.', ref('neurosurgery'));
q(N, 3, 'During a flexor tendon repair in the hand, what kind of suture technique is usually placed first?',
  ['A core suture inside the tendon ends, then an epitendinous suture around them', 'A running skin suture placed over the tendon ends to hold them together while they heal', 'A cerclage wire passed around the tendon ends and twisted tight', 'A single interrupted chromic stitch on the outside of the tendon'],
  ['A strong core suture joins the tendon ends; a fine running epitendinous suture smooths the repair site.', 'Skin sutures don’t repair a tendon.', 'Cerclage wire is used around bone.', 'One chromic stitch is too weak for tendon repair.'],
  'Flexor tendon repair: core suture (nonabsorbable), then epitendinous suture.', ref('hand surgery'));
q(N, 2, 'In a trigger finger release, which structure is divided?',
  ['The A1 pulley', 'The flexor tendon', 'The palmar fascia', 'The digital nerve'],
  ['Dividing the A1 pulley at the base of the finger lets the tendon glide freely.', 'The tendon is protected, not cut.', 'Palmar fascia is cut in Dupuytren’s surgery.', 'Digital nerves are protected.'],
  'Trigger finger release: incise the A1 pulley, check that the finger moves freely.', ref('hand surgery'));
q(N, 2, 'When an external fixator is applied to a tibial fracture, what is usually done first?',
  ['Pins are placed in the bone above and below the fracture', 'The cast is applied over the leg first to hold the alignment', 'The bars are tightened before any pins are inserted', 'A plate is applied across the fracture site first'],
  ['Pins go into the bone first, then clamps and bars are attached and tightened after reduction.', 'A cast isn’t part of applying an external fixator.', 'Bars can’t be fixed until pins are in.', 'An external fixator is used instead of an internal plate.'],
  'External fixation: pins in each fragment → clamps → bars → reduce → tighten → pin-site dressings.', ref('orthopedic surgery'));
q(N, 2, 'Before a loop electrosurgical excision procedure (LEEP), what is applied to the cervix to help show the abnormal area?',
  ['Acetic acid or Lugol’s iodine solution', 'Povidone-iodine scrub and then alcohol', 'Silver nitrate sticks and saline', 'Topical thrombin and gelatin sponge foam'],
  ['Acetic acid (abnormal areas turn white) or Lugol’s iodine (abnormal areas don’t stain) outlines the lesion.', 'A prep solution isn’t used to show the lesion.', 'Silver nitrate controls bleeding afterward.', 'Thrombin and gelatin are hemostats.'],
  'LEEP: speculum (insulated), local, acetic acid or Lugol’s, loop excision, then hemostasis.', ref('gynecologic surgery'));
q(N, 2, 'During a cervical cerclage, what is placed around the cervix?',
  ['A strong nonabsorbable suture or tape', 'A ring of absorbable gelatin sponge', 'A Foley catheter balloon at the os', 'A wire cerclage twisted tight with pliers'],
  ['A purse-string of nonabsorbable suture or tape (e.g. Mersilene) closes the cervix to support the pregnancy.', 'Gelatin sponge doesn’t hold the cervix closed.', 'A Foley balloon isn’t a cerclage.', 'Wire isn’t used for a cervical cerclage.'],
  'Cerclage: purse-string of nonabsorbable tape or suture around the cervix, removed near term.', ref('obstetric surgery'));
q(N, 3, 'During an open myomectomy, what might the surgeon inject into the myometrium before incising it, to reduce bleeding?',
  ['Dilute vasopressin', 'Topical thrombin', 'Plain heparin', 'Protamine sulfate'],
  ['Dilute vasopressin causes vasoconstriction in the myometrium; it is labeled and the dose reported.', 'Thrombin must never be injected.', 'Heparin would increase bleeding.', 'Protamine reverses heparin and isn’t a local vasoconstrictor.'],
  'Myomectomy: dilute vasopressin injection, incise over fibroid, enucleate, close myometrium in layers.', ref('gynecologic surgery'));
q(N, 1, 'In a vasectomy, what is done after each vas deferens is isolated?',
  ['A segment is removed and the ends are sealed', 'The vas is sewn to the skin as a small stoma', 'The testis is removed along with the vas', 'The vas is stretched with a dilator only'],
  ['A short segment is excised and the ends are ligated, clipped or cauterized; the segments may go to pathology.', 'The vas isn’t brought out as a stoma.', 'The testis isn’t removed in a vasectomy.', 'Dilating the vas wouldn’t stop sperm passage.'],
  'Vasectomy: isolate vas, excise segment, occlude ends, repeat on the other side.', ref('genitourinary surgery'));
q(N, 2, 'During a robotic radical prostatectomy, the prostate has been removed. Over what is the bladder neck joined to the urethra?',
  ['A urethral (Foley) catheter', 'A ureteral double-J stent', 'A rectal tube in the anus', 'A Penrose drain in the pelvis'],
  ['The vesicourethral anastomosis is completed over a new urethral catheter, which stays in while it heals.', 'Ureteral stents drain the kidneys, not the anastomosis.', 'A rectal tube isn’t part of the anastomosis.', 'A drain may be placed nearby, but the anastomosis is made over the catheter.'],
  'Radical prostatectomy: remove prostate and seminal vesicles, then vesicourethral anastomosis over a Foley.', ref('genitourinary surgery'));
q(N, 2, 'In an orchiopexy for an undescended testis, where is the testis usually secured?',
  ['In a dartos pouch made in the scrotum', 'In the inguinal canal near the ring', 'In the abdomen next to the kidney', 'In the perineum near the anus'],
  ['The testis is brought down and placed in a subdartos pouch in the scrotum.', 'Leaving it in the canal doesn’t correct the problem.', 'The goal is to bring it out of the abdomen.', 'The perineum isn’t the normal position.'],
  'Orchiopexy: free the cord, close any hernia sac, place the testis in a scrotal dartos pouch.', ref('pediatric surgery'));
q(N, 2, 'During a tympanoplasty, which tissue is commonly harvested to graft the eardrum?',
  ['Temporalis fascia', 'Fascia lata of thigh', 'Rib cartilage graft', 'Split skin from the thigh'],
  ['Temporalis fascia is close to the ear, thin and strong, so it is a common eardrum graft.', 'Fascia lata is used for larger repairs elsewhere.', 'Rib cartilage is too thick for most eardrum grafts.', 'A split skin graft isn’t used for the eardrum.'],
  'Tympanoplasty: postauricular approach, harvest temporalis fascia, place graft under the drum remnant.', ref('otorhinolaryngologic surgery'));
q(N, 2, 'For a microlaryngoscopy with vocal cord biopsy, what holds the laryngoscope in place so the surgeon can use both hands?',
  ['A suspension (chest support) holder', 'A Crowe-Davis mouth gag and blade', 'A Mayfield three-pin head holder', 'A weighted speculum in the mouth'],
  ['The laryngoscope is suspended from a holder on a chest support or Mayo stand, freeing both hands for the microscope work.', 'The Crowe-Davis gag is for tonsillectomy.', 'A Mayfield holds the skull for neurosurgery.', 'A weighted speculum is for vaginal surgery.'],
  'Suspension microlaryngoscopy: laryngoscope, suspension holder, microscope, micro-laryngeal instruments.', ref('otorhinolaryngologic surgery'));
q(N, 2, 'In a scleral buckle for retinal detachment, what is sewn onto the outside of the eye?',
  ['A silicone band or sponge', 'A donor corneal button', 'A small titanium plate', 'An intraocular lens implant'],
  ['A silicone buckle indents the sclera to support the detached retina.', 'Corneal buttons are for corneal transplants.', 'Titanium plates are for orbital fractures.', 'An IOL goes inside the eye in cataract surgery.'],
  'Scleral buckle: silicone band or sponge sutured to the sclera, often with cryotherapy.', ref('ophthalmic surgery'));
q(N, 2, 'During a breast augmentation, what is placed in the pocket before the final implant is opened?',
  ['A sterile sizer (trial implant)', 'A tissue expander filled with air', 'A closed-suction drain on bulb', 'A silicone sheet cut to the size'],
  ['Sizers let the surgeon check volume and shape so the right implant is opened.', 'Expanders are used for reconstruction, not filled with air.', 'Drains aren’t used to test the pocket size.', 'A silicone sheet isn’t a sizer.'],
  'Augmentation: create pocket, check with sizers, irrigate, open the chosen implant, insert, close.', ref('plastic surgery'));
q(N, 3, 'After the bronchus is stapled during a pneumonectomy, the surgeon asks for warm saline in the chest and anesthesia to give a breath. Why?',
  ['To check the bronchial stump for air leaks', 'To flush blood clots out of the airways', 'To rinse residual stapler parts from the chest', 'To warm the remaining lung after the surgery'],
  ['Bubbles from the submerged stump under positive pressure show an air leak that must be repaired.', 'Saline in the chest doesn’t reach the airways.', 'Staple parts aren’t rinsed out this way.', 'Warming isn’t the purpose of the test.'],
  'Bronchial stump leak test: fill the chest with saline, ventilate, look for bubbles.', ref('thoracic surgery'));
q(N, 2, 'In a laparoscopic incisional hernia repair, how is the mesh commonly fixed to the abdominal wall?',
  ['With a tacking device and transfascial sutures', 'With bone wax applied along the mesh edges', 'With skin staples fired through from the outside', 'With fibrin glue applied to the bowel loops'],
  ['Tacks and transfascial sutures hold intraperitoneal mesh to the abdominal wall.', 'Bone wax doesn’t fix mesh.', 'Skin staples don’t reach the mesh.', 'Glue isn’t applied to bowel to fix mesh.'],
  'Lap ventral hernia: adhesiolysis, measure defect, place mesh with overlap, fix with tacks and sutures.', ref('hernia repair'));
q(N, 2, 'During an anal fistulotomy, what is passed through the fistula tract to show its path?',
  ['A malleable fistula probe', 'A Hegar cervical dilator', 'A ureteral stone basket', 'A Pratt rectal speculum'],
  ['A fistula probe follows the tract from the external to the internal opening so it can be laid open.', 'Hegar dilators dilate the cervix.', 'A basket retrieves stones.', 'A Pratt speculum exposes the anal canal but doesn’t trace the tract.'],
  'Fistulotomy: probe the tract, lay it open over the probe, or place a seton.', ref('colorectal surgery'));
q(N, 2, 'Before a pilonidal sinus is excised, what may be injected into the sinus opening?',
  ['Methylene blue, to outline the tracts', 'Topical thrombin, to stop the oozing', 'Hydrogen peroxide, to clean it out', 'Bupivacaine with epi, to numb it'],
  ['Dye shows the full extent of the tracts so all of them are removed.', 'Thrombin is never injected.', 'Peroxide under pressure in a tract risks gas embolism.', 'Local is injected around the area, not into the tract to map it.'],
  'Pilonidal excision: dye the tracts, excise en bloc, leave open or close.', ref('general surgery'));
q(N, 3, 'During an adrenalectomy for pheochromocytoma, why does the scrub alert anesthesia when the adrenal vein is about to be ligated?',
  ['Blood pressure can drop sharply once the catecholamine source is cut off', 'Blood glucose rises sharply and insulin must be given straight away', 'The patient may wake up because the anesthetic gas is suddenly released', 'The heart may go into bypass and need cannulation at once'],
  ['Handling the tumor raises BP, and tying the adrenal vein can cause sudden hypotension as catecholamines fall.', 'Glucose can fall, not rise, after removal.', 'Ligating a vein doesn’t release anesthetic gas.', 'Bypass isn’t part of adrenalectomy.'],
  'Pheochromocytoma: expect BP swings with tumor handling and hypotension after the vein is tied.', ref('endocrine surgery'));
q(N, 2, 'During a kidney transplant, how is the donor kidney kept on the back table before it is sewn in?',
  ['In a basin of sterile ice slush', 'In warm saline at body heat', 'In a dry basin under a light', 'In a specimen jar with formalin'],
  ['Cold slush slows metabolism and protects the kidney until reperfusion.', 'Warm saline speeds metabolism and damages the organ.', 'A dry, warm basin damages the organ.', 'Formalin is for pathology specimens and destroys tissue.'],
  'Kidney transplant: organ kept cold, vascular anastomoses to iliac vessels, ureter to bladder.', ref('transplant surgery'));
q(N, 3, 'In a Roux-en-Y gastric bypass, after the small gastric pouch is made, what is done next?',
  ['The jejunum is divided and a limb brought up to the pouch', 'The colon is divided and a colostomy brought out to the skin', 'The gallbladder is removed and the cystic duct ligated', 'The esophagus is wrapped by the fundus of the stomach'],
  ['The jejunum is divided; the Roux limb is joined to the pouch and a jejunojejunostomy completes the Y.', 'No colostomy is made.', 'Cholecystectomy isn’t a routine step.', 'A fundic wrap is a Nissen fundoplication.'],
  'Roux-en-Y: pouch → divide jejunum → gastrojejunostomy → jejunojejunostomy → close defects.', ref('bariatric surgery'));
q(N, 2, 'During a cystoscopy with retrograde pyelogram, how is contrast delivered to the kidney?',
  ['Through a ureteral catheter placed in the ureteral orifice', 'Through an IV line in the patient’s arm by anesthesia', 'Through the Foley catheter balloon port in the patient’s bladder', 'Through a needle placed directly into the renal pelvis'],
  ['A ureteral catheter is passed into the orifice and contrast is injected upward under fluoroscopy.', 'IV contrast is an intravenous pyelogram, not retrograde.', 'The balloon port isn’t for contrast.', 'Direct needle access is antegrade (percutaneous).'],
  'Retrograde pyelogram: cystoscope, ureteral catheter, contrast injected, fluoroscopy.', ref('genitourinary surgery'));

// ───────────── I.B.7 Intraop assistance (15)
N = 'I.B.7';
q(N, 1, 'The scrub is holding a hand-held retractor. What should they do before moving it?',
  ['Tell the surgeon and wait for the go-ahead', 'Move it slowly so the surgeon won’t notice', 'Pass it to the circulator to hold instead', 'Release it fully, then put it back again'],
  ['Moving a retractor changes the exposure, so the surgeon must know first.', 'Unannounced movement can cause injury or lose exposure.', 'The circulator is unsterile and can’t hold it.', 'Releasing it loses exposure and can let tissue fall in.'],
  'Hold retractors steadily and never move them without telling the surgeon.', ref('assisting in surgery'));
q(N, 2, 'Loops of bowel are outside the abdomen during a long laparotomy. How does the assistant protect them?',
  ['Cover them with lap sponges moistened with warm saline', 'Leave them uncovered so the surgeon can see them all', 'Cover them with dry towels to keep them clean and dry', 'Wrap them in sterile plastic to stop any heat loss'],
  ['Warm, moist laps prevent drying and heat loss from exposed bowel.', 'Exposed bowel dries out and cools.', 'Dry towels stick to and damage serosa.', 'Plastic bags may be used, but warm moist laps are the standard covering.'],
  'Keep exposed viscera moist and warm with saline-moistened laps.', ref('assisting in surgery'));
q(N, 2, 'The surgeon wants to tie a ligature around a hemostat on a vessel. How should the assistant hold the hemostat?',
  ['Tip raised up, so the tie can pass under it', 'Handle raised up, with the tip pointing down', 'Flat on the tissue, with the ring handles closed', 'Rotated sideways so the vessel twists a little'],
  ['Lifting the tip lets the surgeon pass the tie behind the tip and onto the vessel.', 'A pointed-down tip makes the tie slip off.', 'Flat, the tie can’t pass around the tip.', 'Twisting the vessel can tear it.'],
  'For a tie: present the hemostat tip up, then release slowly on the surgeon’s signal.', ref('assisting in surgery'));
q(N, 2, 'When should the assistant release the hemostat as the surgeon ties the ligature?',
  ['Slowly, when the surgeon signals as the first throw tightens', 'Quickly, before the surgeon starts to tighten the first throw', 'Only after the final throw of the knot has been tied off', 'Whenever the assistant feels the tie is close to the vessel'],
  ['Releasing slowly on signal as the first throw is snugged lets the tie close on the vessel without slipping.', 'Releasing too early lets the vessel retract and bleed.', 'Holding until the end can cut through or catch the knot.', 'The surgeon signals the moment, not the assistant.'],
  'Release the clamp slowly as the first throw tightens, on the surgeon’s cue (“flash”).', ref('assisting in surgery'));
q(N, 1, 'During a subcuticular skin closure, what may the assistant use to lift and hold the skin edges?',
  ['Skin hooks', 'Bone hooks', 'Towel clips', 'Kocher clamps'],
  ['Skin hooks lift the skin edges gently without crushing them.', 'Bone hooks are for bone.', 'Towel clips pierce and crush the skin.', 'Kochers crush tissue and aren’t used on skin edges.'],
  'Skin hooks or fine toothed forceps hold skin edges with little trauma.', ref('assisting in surgery'));
q(N, 2, 'During fascial closure, the surgeon asks the assistant to “hold up the fascia.” What is commonly used?',
  ['Kocher clamps on the fascial edges', 'Babcock clamps on the skin edges', 'Allis clamps on the bowel wall', 'Hemostats on the peritoneum only'],
  ['Kochers hold the tough fascial edge firmly so it can be lifted for suturing.', 'Babcocks are atraumatic bowel clamps, not for skin.', 'The bowel isn’t clamped for fascial closure.', 'Peritoneum alone isn’t the layer being held.'],
  'Fascial edges are lifted with Kocher (or similar toothed) clamps for closure.', ref('assisting in surgery'));
q(N, 2, 'The surgeon clamps a small vessel and asks the scrub to “buzz” the hemostat with the ESU pencil. What is important?',
  ['The clamp should hold only the vessel and touch no other tissue', 'The scrub should touch the pencil tip to the patient’s skin first', 'The surgeon should hold the clamp by the jaws, not the rings', 'The ESU should be set to its highest setting for a quick seal'],
  ['Current spreads through everything the clamp touches, so it must hold only the vessel and not other tissue or skin.', 'Touching the skin would burn it.', 'The clamp is held by the rings; touching the jaws would conduct current to the hand.', 'Use the lowest effective setting.'],
  'Coapting a hemostat: clamp only the vessel, touch the active electrode to the clamp, lowest effective power.', ref('electrosurgery'));
q(N, 1, 'The scrub has held a retractor for a long time and their arm is becoming tired. What should they do?',
  ['Tell the surgeon so the retractor can be adjusted or relieved', 'Let the retractor slowly relax without saying anything to anyone', 'Lean the retractor handle against the patient’s body to rest', 'Swap hands without telling anyone about it'],
  ['Saying so lets the team change the setup or use a self-retaining retractor before exposure is lost.', 'Silent relaxing loses exposure and can cause injury.', 'Leaning it on the patient can cause pressure injury and loses position.', 'Changing hands can shift the retractor; the surgeon should know.'],
  'Communicate fatigue during retraction; consider self-retaining retractors.', ref('assisting in surgery'));
q(N, 1, 'While the surgeon uses the ESU pencil, how can the assistant help keep the field visible?',
  ['Hold the suction tip near the cautery to clear smoke', 'Blow gently across the field to move the smoke away', 'Turn the room lights off to cut glare on the field', 'Press a dry towel over the cautery site as it is used'],
  ['Suctioning smoke near its source keeps the field clear and protects the team.', 'Blowing on the field contaminates it.', 'Lights off reduces visibility.', 'A towel would block the surgeon’s view and contact.'],
  'Use suction or a smoke evacuator near the source of plume.', ref('assisting in surgery'));
q(N, 2, 'During a laparoscopic case, the assistant must move a grasper to a new spot. What rule applies?',
  ['Move it only while it can be seen on the monitor', 'Move it quickly, so the surgeon isn’t kept waiting', 'Move it with the jaws open, to grab tissue on the way', 'Move it whenever the camera is pointed elsewhere'],
  ['Instruments are moved only under vision to avoid injuring unseen organs.', 'Speed doesn’t replace seeing the instrument.', 'Open jaws can catch and tear tissue.', 'Moving out of view is exactly how injuries happen.'],
  'Laparoscopy: never move an instrument that isn’t on screen.', ref('minimally invasive surgery'));
q(N, 2, 'The surgeon asks the assistant to cut a band of tissue with Metzenbaum scissors. What must the assistant see before cutting?',
  ['The tips of the scissors', 'The surgeon’s gloved hand', 'The suction tip in the field', 'The monitor for the vital signs'],
  ['Seeing the tips ensures nothing else is caught in the blades.', 'Seeing the hand doesn’t show what’s between the blades.', 'Suction position doesn’t make cutting safe.', 'Monitors aren’t watched while cutting.'],
  'Always see the scissor tips before cutting.', ref('assisting in surgery'));
q(N, 2, 'Before the surgeon opens the peritoneum, why does the assistant lift it with a hemostat or forceps?',
  ['To tent it away from the bowel so the bowel isn’t cut', 'To check it for bleeding before it is cut through', 'To hold it still while the surgeon packs the bowel', 'To stretch it so it can be closed more easily later'],
  ['Lifting the peritoneum separates it from underlying bowel so the incision is safe.', 'Bleeding isn’t why it is lifted.', 'Packing comes after the abdomen is opened.', 'Closure isn’t the reason.'],
  'Peritoneum is tented up between two clamps or forceps before it is incised.', ref('assisting in surgery'));
q(N, 2, 'During a closed fracture reduction, the surgeon asks the assistant to pull steadily on the limb. Why?',
  ['To bring the bone ends out to length so they can be lined up', 'To check the pulse in the limb below the fracture site as it is pulled', 'To test whether the tourniquet is inflated tightly enough', 'To stretch the skin before the incision is made'],
  ['Traction overcomes muscle pull and restores length so the fragments can be aligned.', 'Pulses are checked by palpation or Doppler, not traction.', 'Traction doesn’t test a tourniquet.', 'A closed reduction has no incision.'],
  'Reduction uses traction and countertraction to restore length and alignment.', ref('orthopedic surgery'));
q(N, 1, 'The assistant sees new bleeding in the field that the surgeon hasn’t noticed. What should they do?',
  ['Tell the surgeon right away', 'Wait until the case ends', 'Clamp it without saying so', 'Tell only the circulator'],
  ['The surgeon must know about bleeding at once so it can be controlled.', 'Waiting could lead to significant blood loss.', 'Blind clamping without direction can injure structures.', 'The surgeon is the one who must act.'],
  'Report what you see: bleeding, injury or changes, to the surgeon at once.', ref('assisting in surgery'));
q(N, 1, 'Before the skin incision, how does the assistant help make the skin taut?',
  ['By pressing a sponge on each side of the line to stretch it', 'By pinching the skin up into a fold with a toothed forceps', 'By placing Kocher clamps along the planned incision line', 'By injecting saline into the skin along the planned line'],
  ['Even tension on both sides with a hand or sponge gives a clean incision.', 'A fold would give an uneven cut.', 'Kochers would crush the skin.', 'Saline injection isn’t how skin is tensioned.'],
  'Skin is stretched with gentle pressure on each side of the incision line.', ref('assisting in surgery'));

// ───────────── I.B.8 Incisions (15)
N = 'I.B.8';
q(N, 2, 'Which incision is a transverse right lower quadrant incision sometimes used for an appendectomy?',
  ['Rockey-Davis', 'Pfannenstiel', 'Kocher', 'Chevron'],
  ['The Rockey-Davis is a transverse RLQ incision, an alternative to the oblique McBurney.', 'A Pfannenstiel is a low transverse incision above the pubis.', 'A Kocher is a right subcostal incision.', 'A chevron is a bilateral subcostal incision.'],
  'Appendectomy: McBurney (oblique) or Rockey-Davis (transverse) in the RLQ.', ref('operative incisions'));
q(N, 3, 'Why is the McBurney incision called a “muscle-splitting” (gridiron) incision?',
  ['The muscles are separated along their fibers rather than cut', 'The muscles are cut straight across in the line of the skin cut', 'The muscles are removed in a strip to make room for exposure', 'The muscles are retracted medially along with the rectus sheath'],
  ['The oblique and transverse muscles are split along their fibers, so the wall heals strongly.', 'Cutting across the fibers is muscle-cutting, not muscle-splitting.', 'No muscle is removed.', 'The rectus isn’t the muscle being split.'],
  'McBurney: split external oblique, internal oblique and transversus along their fibers.', ref('operative incisions'));
q(N, 1, 'Which incision is commonly used for open stomach surgery?',
  ['Upper midline', 'Lower midline', 'Pfannenstiel', 'Inguinal'],
  ['An upper midline incision gives good access to the stomach.', 'A lower midline gives access to the pelvis.', 'A Pfannenstiel is a low pelvic incision.', 'An inguinal incision is for hernias.'],
  'Upper midline: stomach, duodenum, spleen. Lower midline: pelvis, sigmoid.', ref('operative incisions'));
q(N, 3, 'A gynecologic oncologist needs more pelvic exposure than a Pfannenstiel gives, but wants a transverse incision. Which incision divides the rectus muscles transversely?',
  ['Maylard', 'Paramedian', 'McBurney', 'Kocher'],
  ['The Maylard incision cuts the rectus muscles transversely for wide pelvic exposure.', 'A paramedian is vertical.', 'A McBurney is in the RLQ.', 'A Kocher is subcostal.'],
  'Maylard: transverse incision through the rectus muscles for wide pelvic access.', ref('operative incisions'));
q(N, 2, 'Which incision is used for an emergency resuscitative thoracotomy in trauma?',
  ['Left anterolateral thoracotomy', 'Right posterolateral thoracotomy', 'Upper midline laparotomy', 'Left subcostal incision'],
  ['A left anterolateral thoracotomy with the patient supine gives fast access to the heart and aorta.', 'Posterolateral needs lateral positioning and isn’t fast.', 'A laparotomy doesn’t reach the heart.', 'A subcostal incision opens the abdomen.'],
  'Trauma: left anterolateral thoracotomy, extended to clamshell if needed.', ref('trauma surgery'));
q(N, 3, 'Which incision combines bilateral anterior thoracotomies with a transverse sternotomy, for example in bilateral lung transplant?',
  ['Clamshell', 'Chevron', 'Thoracoabdominal', 'Median sternotomy'],
  ['The clamshell opens both sides of the chest across the sternum for wide exposure.', 'A chevron is a bilateral subcostal abdominal incision.', 'Thoracoabdominal joins the chest and abdomen on one side.', 'A median sternotomy splits the sternum vertically.'],
  'Clamshell (bilateral transverse thoracosternotomy): bilateral lung transplant and some trauma.', ref('thoracic surgery'));
q(N, 1, 'Which incision is commonly used for breast augmentation, placed in the fold beneath the breast?',
  ['Inframammary', 'Subcostal', 'Periumbilical', 'Axillary'],
  ['The inframammary incision lies in the crease under the breast and hides the scar.', 'A subcostal incision opens the abdomen.', 'Periumbilical is used for laparoscopic access.', 'Axillary is another option, placed in the armpit, not the breast fold.'],
  'Augmentation incisions: inframammary, periareolar, transaxillary.', ref('plastic surgery'));
q(N, 1, 'Where is the incision usually made for open (Hasson) entry into the abdomen for laparoscopy?',
  ['At the umbilicus', 'At the xiphoid', 'At the pubis', 'At the flank'],
  ['The umbilicus is the thinnest point of the abdominal wall and hides the scar.', 'The xiphoid isn’t a usual entry site.', 'The pubis isn’t used for the Hasson entry.', 'The flank isn’t the usual entry site.'],
  'Hasson open entry: small umbilical incision, fascia opened under vision, blunt port placed.', ref('minimally invasive surgery'));
q(N, 2, 'Which incision is commonly used for a mastoidectomy or tympanoplasty?',
  ['Postauricular', 'Preauricular', 'Submandibular', 'Bicoronal'],
  ['The postauricular incision behind the ear gives access to the mastoid and middle ear.', 'Preauricular is in front of the ear, used for parotid or TMJ.', 'Submandibular is below the jaw.', 'Bicoronal crosses the top of the scalp.'],
  'Ear surgery: postauricular or endaural approach.', ref('otorhinolaryngologic surgery'));
q(N, 2, 'A scalp incision running from ear to ear over the top of the head is used for frontal craniotomy and craniofacial surgery. What is it called?',
  ['Bicoronal', 'Pterional', 'Suboccipital', 'Burr hole'],
  ['A bicoronal incision runs ear to ear behind the hairline for frontal access.', 'Pterional is a curved frontotemporal incision.', 'Suboccipital is at the back of the head.', 'A burr hole is a hole in the skull, not an incision.'],
  'Bicoronal: ear to ear, hidden in the hair; used for frontal and craniofacial work.', ref('neurosurgery'));
q(N, 3, 'Which craniotomy is most commonly used to reach aneurysms of the circle of Willis at the front of the brain?',
  ['Pterional (frontotemporal)', 'Suboccipital (posterior fossa)', 'Bifrontal (bicoronal flap)', 'Transsphenoidal (endonasal)'],
  ['The pterional approach reaches the anterior circulation and circle of Willis.', 'Suboccipital reaches the posterior fossa.', 'Bifrontal is used for frontal lesions such as some meningiomas.', 'Transsphenoidal reaches the pituitary.'],
  'Pterional craniotomy: anterior circulation aneurysms; transsphenoidal: pituitary; suboccipital: posterior fossa.', ref('neurosurgery'));
q(N, 2, 'Which fascial structure does a midline abdominal incision pass through?',
  ['The linea alba', 'The rectus muscle', 'The inguinal ligament', 'The transversalis muscle'],
  ['A true midline incision goes through the linea alba, which has few vessels or nerves.', 'Cutting rectus muscle is not a midline incision.', 'The inguinal ligament is in the groin.', 'No muscle is cut in a midline incision.'],
  'Midline: skin → subcutaneous fat → linea alba → preperitoneal fat → peritoneum.', ref('operative incisions'));
q(N, 3, 'In a Pfannenstiel incision, after the fascia is cut transversely, how are the rectus muscles handled?',
  ['They are separated in the midline, not divided', 'They are divided transversely with cautery', 'They are removed in a strip for the exposure', 'They are cut vertically along the lateral edge'],
  ['The fascia is lifted off the muscles, which are then separated vertically in the midline.', 'Dividing the muscles describes a Maylard incision.', 'Muscle is never removed for exposure.', 'Cutting along the lateral edge isn’t part of a Pfannenstiel.'],
  'Pfannenstiel: transverse skin and fascia, rectus muscles separated in the midline.', ref('operative incisions'));
q(N, 2, 'Which surgical approach is commonly used for a total shoulder arthroplasty?',
  ['Deltopectoral', 'Posterolateral', 'Transaxillary', 'Medial parapatellar'],
  ['The deltopectoral approach goes between the deltoid and pectoralis major.', 'Posterolateral is a hip or chest approach.', 'Transaxillary is used for other procedures, such as first rib resection.', 'Medial parapatellar is a knee approach.'],
  'Shoulder arthroplasty: deltopectoral approach, protecting the cephalic vein.', ref('orthopedic surgery'));
q(N, 2, 'Which arthrotomy is most commonly used for a total knee arthroplasty?',
  ['Medial parapatellar', 'Deltopectoral', 'Posterior midline', 'Lateral thoracic'],
  ['The medial parapatellar arthrotomy opens the knee beside the patella for TKA.', 'Deltopectoral is a shoulder approach.', 'A posterior knee approach isn’t used for routine TKA.', 'A lateral thoracic incision opens the chest.'],
  'TKA: anterior midline skin incision with a medial parapatellar arthrotomy.', ref('orthopedic surgery'));

write('intraop-b12');
