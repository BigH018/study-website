// Run from repo root: node scripts/authoring/anatomy-b7.mjs content-batches
// Anatomy batch 7 (bank doubling): III.A.1 terminology (20), III.A.2.a general (8), III.A.2.b cardiovascular (9),
// III.A.2.c gastrointestinal (11), III.A.2.d genitourinary (7), III.A.2.e integumentary (4).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json', initialKeys: [50, 50, 50, 50] });
const T = 'Medical terminology for health professions, word parts';
const A = (topic) => `Tortora – Principles of Anatomy and Physiology, ${topic}`;
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;

// ───────── III.A.1 Terminology (20)
let N = 'III.A.1';
q(N, 1, 'What does the suffix “-plasty” mean, as in “pyloroplasty”?',
  ['Surgical repair or reshaping', 'Surgical removal of a part', 'Surgical fixation in its place', 'Surgical puncture to remove fluid'],
  ['“-plasty” means surgical repair or reconstruction.', 'Removal is “-ectomy.”', 'Fixation is “-pexy.”', 'Puncture for fluid is “-centesis.”'],
  'Suffixes: -plasty (repair/reshape), -ectomy (remove), -pexy (fix), -centesis (puncture).', T);
q(N, 1, 'What does the suffix “-otomy” mean, as in “laparotomy”?',
  ['Cutting into or incision', 'Creating a permanent opening', 'Viewing with a lighted scope', 'Suturing a structure closed'],
  ['“-otomy” means an incision into a structure.', 'A permanent opening is “-ostomy.”', 'Viewing is “-scopy.”', 'Suturing is “-rrhaphy.”'],
  '-otomy (cut into) vs -ostomy (make an opening) vs -ectomy (remove).', T);
q(N, 1, 'What does the word root “oophor-” refer to, as in “oophorectomy”?',
  ['The ovary', 'The uterus', 'The fallopian tube', 'The cervix'],
  ['oophor- (or ovari-) means ovary.', 'The uterus is hyster- or metr-.', 'The fallopian tube is salping-.', 'The cervix is cervic- or trachel-.'],
  'Female reproductive roots: oophor (ovary), salping (tube), hyster/metr (uterus), cervic (cervix).', T);
q(N, 2, 'The surgeon plans a “choledocholithotomy.” What will be done?',
  ['An incision into the common bile duct to remove stones', 'Removal of the gallbladder along with all of its stones', 'Crushing kidney stones with sound waves from outside', 'Placement of a plastic stent into the pancreatic duct'],
  ['choledocho (common bile duct) + lith (stone) + -otomy (incision).', 'Gallbladder removal is cholecystectomy.', 'That is lithotripsy of kidney stones.', 'That is a pancreatic stent.'],
  'choledocho- = common bile duct; -lithotomy = incision to remove a stone.', T);
q(N, 2, 'What does “TAH-BSO” stand for on the surgery schedule?',
  ['Total abdominal hysterectomy with bilateral salpingo-oophorectomy', 'Total arthroplasty of the hip with bone stimulator operation', 'Transabdominal hernia repair with bilateral suture overlay', 'Thoracic aortic hemorrhage with bilateral subclavian artery occlusion'],
  ['TAH = total abdominal hysterectomy; BSO = removal of both tubes and ovaries.', 'Hip arthroplasty is THA.', 'That isn’t a standard abbreviation.', 'That isn’t a standard abbreviation.'],
  'Know common schedule abbreviations: TAH-BSO, LAVH, ORIF, TURP, CABG.', T);
q(N, 2, 'A patient is scheduled for a “PCNL.” What is the procedure?',
  ['Percutaneous nephrolithotomy, removing kidney stones through the back', 'Partial colectomy with a new loop ileostomy through the abdomen', 'Posterior cervical nerve lysis, freeing a nerve root in the lower neck', 'Primary closure of a nasal laceration done in the emergency room'],
  ['PCNL: a tract through the skin into the kidney to remove stones.', 'That isn’t PCNL.', 'That isn’t PCNL.', 'That isn’t PCNL.'],
  'nephro- (kidney) + lith (stone) + -otomy (incision); percutaneous = through the skin.', T);
q(N, 2, 'What is the difference between a thoracentesis and a paracentesis?',
  ['Thoracentesis drains the chest; paracentesis drains the abdomen', 'Thoracentesis drains the abdomen; paracentesis drains the chest', 'Thoracentesis drains a joint; paracentesis drains the spinal canal', 'Both drain the bladder, but from different approaches'],
  ['thorac- = chest; para- here refers to the abdominal (peritoneal) cavity tap.', 'This reverses them.', 'A joint tap is arthrocentesis; spinal is lumbar puncture.', 'Bladder taps are suprapubic aspiration.'],
  '-centesis = puncture to remove fluid: thoracentesis (pleura), paracentesis (peritoneum), arthrocentesis (joint), amniocentesis.', T);
q(N, 1, 'What does “EGD” stand for?',
  ['Esophagogastroduodenoscopy', 'Exploratory gastric dissection', 'External gastric drainage', 'Electrogastric diagnosis'],
  ['EGD = viewing the esophagus, stomach and duodenum with a scope.', 'Not a standard term.', 'Not a standard term.', 'Not a standard term.'],
  'EGD: upper endoscopy of esophagus, stomach and duodenum.', T);
q(N, 1, 'What does the word root “hepat-” refer to?',
  ['The liver', 'The kidney', 'The spleen', 'The stomach'],
  ['hepat- means liver, as in hepatectomy.', 'The kidney root is nephr- or ren-, not hepat-.', 'The spleen root is splen-, not hepat-.', 'The stomach root is gastr-, not hepat-.'],
  'Organ roots: hepat (liver), nephr/ren (kidney), splen (spleen), gastr (stomach).', T);
q(N, 2, 'What does “ectopic” mean in “ectopic pregnancy”?',
  ['Located outside its normal place', 'Located on the inside of the uterus', 'Developing much faster than normal', 'Affecting both of the fallopian tubes'],
  ['ec- (out) + top (place): out of its normal place, most often in a fallopian tube.', 'A normal pregnancy is inside the uterus.', 'Speed isn’t the meaning.', 'It usually affects one site.'],
  'Ectopic means out of the normal position, such as a tubal pregnancy.', T);
q(N, 1, 'What does the suffix “-algia” mean?',
  ['Pain', 'Swelling', 'Bleeding', 'Hardening'],
  ['-algia means pain (e.g. neuralgia).', 'Swelling is edema.', 'Bleeding is -rrhagia.', 'Hardening is -sclerosis.'],
  'Suffixes: -algia (pain), -rrhagia (bursting forth of blood), -sclerosis (hardening).', T);
q(N, 2, 'What does “LAVH” mean on a gynecology schedule?',
  ['Laparoscopic-assisted vaginal hysterectomy', 'Left adnexal vascular hemorrhage repair', 'Lower abdominal vertical incisional hernia repair', 'Laser ablation of a vaginal hemangioma'],
  ['LAVH: part laparoscopic, with the uterus removed through the vagina.', 'Not a standard abbreviation.', 'Not a standard abbreviation.', 'Not a standard abbreviation.'],
  'Hysterectomy routes: TAH (abdominal), TVH (vaginal), LAVH, TLH (total laparoscopic).', T);
q(N, 1, 'What does the suffix “-emia” mean, as in “hyperkalemia”?',
  ['A condition of the blood', 'An inflammation of a vein', 'A tumor made of blood vessels', 'A surgical removal of blood'],
  ['-emia refers to the blood; hyperkalemia = high potassium in the blood.', 'Vein inflammation is phlebitis.', 'A vascular tumor is hemangioma.', 'Removing blood isn’t -emia.'],
  'hyper- (above) + kal (potassium) + -emia (blood).', T);
q(N, 1, 'What does the prefix “peri-” mean, as in “pericardium”?',
  ['Around', 'Within', 'Below', 'Across'],
  ['peri- = around; the pericardium surrounds the heart.', 'Within is endo- or intra-.', 'Below is sub- or hypo-.', 'Across is trans-.'],
  'Prefixes: peri (around), endo (within), sub (below), trans (across).', T);
q(N, 2, 'A patient is scheduled for a “mastopexy.” What is planned?',
  ['A breast lift', 'A breast removal', 'A breast biopsy', 'A breast implant'],
  ['mast (breast) + -pexy (fixation) = lifting and fixing the breast.', 'Removal is mastectomy.', 'A biopsy samples tissue.', 'An implant is augmentation mammoplasty.'],
  '-pexy = surgical fixation; mammoplasty = reshaping the breast.', T);
q(N, 2, 'What is a “blepharoplasty”?',
  ['Surgical repair of the eyelid', 'Surgical repair of the nose', 'Surgical removal of the lens', 'Surgical repair of the eardrum'],
  ['blephar- = eyelid; -plasty = repair.', 'Nose repair is rhinoplasty.', 'Lens removal is cataract extraction.', 'Eardrum repair is tympanoplasty or myringoplasty.'],
  'blephar (eyelid), rhin (nose), tympan/myring (eardrum).', T);
q(N, 1, 'What does “Fx” mean in a chart note?',
  ['Fracture', 'Fever', 'Fixation', 'Function'],
  ['Fx is the common abbreviation for fracture.', 'Fever isn’t Fx.', 'Fixation isn’t Fx.', 'Function isn’t Fx.'],
  'Chart abbreviations: Fx (fracture), Dx (diagnosis), Hx (history), Tx (treatment).', T);
q(N, 1, 'What does “dysphagia” mean?',
  ['Difficulty swallowing', 'Difficulty speaking', 'Difficulty breathing', 'Difficulty passing urine'],
  ['dys- (difficult) + -phagia (swallowing).', 'Difficulty speaking is dysphasia or dysarthria.', 'Difficulty breathing is dyspnea.', 'Difficulty urinating is dysuria.'],
  'Watch similar words: dysphagia (swallow) vs dysphasia (speech).', T);
q(N, 1, 'What does “hematuria” mean?',
  ['Blood in the urine', 'Blood in the stool', 'Blood in the vomit', 'Blood in the sputum'],
  ['hemat (blood) + -uria (urine).', 'Blood in stool is hematochezia or melena.', 'Blood in vomit is hematemesis.', 'Blood in sputum is hemoptysis.'],
  'Blood terms: hematuria, hematemesis, hemoptysis, hematochezia.', T);
q(N, 2, 'What does “pneumothorax” mean?',
  ['Air in the pleural space', 'Fluid in the lung tissue', 'Blood in the pleural space', 'Pus in the pleural space'],
  ['pneumo (air) + thorax (chest): air between the lung and chest wall.', 'Fluid in lung tissue is pulmonary edema.', 'Blood is hemothorax.', 'Pus is empyema.'],
  'Pleural space contents: air (pneumothorax), blood (hemothorax), pus (empyema), fluid (effusion).', T);

// ───────── III.A.2.a General: body organization (8)
N = 'III.A.2.a';
q(N, 1, 'Which plane divides the body into front (anterior) and back (posterior) parts?',
  ['Frontal (coronal) plane', 'Midsagittal plane', 'Transverse (axial) plane', 'Oblique plane'],
  ['The frontal or coronal plane separates front from back.', 'Sagittal divides right and left.', 'Transverse divides upper and lower.', 'Oblique runs at an angle.'],
  'Planes: sagittal (L/R), frontal/coronal (front/back), transverse (top/bottom).', A('body planes'));
q(N, 1, 'In the anatomical position, how are the palms turned?',
  ['Facing forward', 'Facing backward', 'Facing the thighs', 'Facing upward'],
  ['Anatomical position: standing upright, facing forward, arms at the sides, palms forward.', 'Palms back isn’t anatomical position.', 'Palms toward the thighs is a relaxed stance.', 'Palms up is supination on a table.'],
  'All directional terms refer to the anatomical position.', A('anatomical position'));
q(N, 2, 'Which body cavity contains the brain and spinal cord?',
  ['The dorsal cavity', 'The ventral cavity', 'The pelvic cavity', 'The pleural cavity'],
  ['The dorsal cavity has the cranial cavity and the vertebral (spinal) canal.', 'The ventral cavity holds the thoracic and abdominopelvic organs.', 'The pelvic cavity holds pelvic organs.', 'The pleural cavities surround the lungs.'],
  'Dorsal: cranial + vertebral. Ventral: thoracic + abdominopelvic.', A('body cavities'));
q(N, 2, 'Which organ lies mainly in the left lower quadrant?',
  ['The sigmoid colon', 'The vermiform appendix', 'The gallbladder', 'The liver'],
  ['The sigmoid colon is in the left lower quadrant.', 'The appendix is in the right lower quadrant.', 'The gallbladder is in the right upper quadrant.', 'The liver is in the right upper quadrant.'],
  'Quadrants: RUQ liver/gallbladder, LUQ stomach/spleen, RLQ appendix/cecum, LLQ sigmoid colon.', A('abdominopelvic quadrants'));
q(N, 2, 'In the nine-region system, which region lies above the umbilical region and contains much of the stomach?',
  ['The epigastric region', 'The hypogastric region', 'The right iliac region', 'The left lumbar region'],
  ['The epigastric region is the upper middle region, over much of the stomach.', 'Hypogastric is below the umbilical region.', 'The right iliac region holds the cecum and appendix.', 'The lumbar regions are at the sides.'],
  'Nine regions: hypochondriac, epigastric, lumbar, umbilical, iliac (inguinal), hypogastric.', A('abdominopelvic regions'));
q(N, 2, 'What is the mesentery?',
  ['A double fold of peritoneum that holds the intestine and carries its vessels', 'The dome-shaped muscular wall that separates the chest from the abdomen', 'The layer of fat lying just beneath the skin of the abdominal wall', 'The ligament that attaches the liver to the anterior abdominal wall above'],
  ['The mesentery suspends the small intestine from the posterior wall and carries its blood vessels, nerves and lymphatics.', 'That is the diaphragm.', 'That is subcutaneous fat.', 'That is the falciform ligament.'],
  'Mesentery: vessels to the bowel run in it; dividing it is a key step in bowel resection.', A('peritoneum'));
q(N, 2, 'What is the greater omentum?',
  ['An apron of peritoneum hanging from the stomach over the intestines', 'A fold of peritoneum linking the liver to the stomach’s lesser curve', 'The fibrous sac that encloses the heart in the chest', 'The membrane that lines the inside of the chest wall'],
  ['The greater omentum hangs from the greater curvature of the stomach, covering the bowel and walling off inflammation.', 'That is the lesser omentum.', 'That is the pericardium.', 'That is the parietal pleura.'],
  'Greater omentum: fatty apron from the greater curvature; lesser omentum: liver to lesser curvature.', A('peritoneum'));
q(N, 1, 'What are the four basic types of body tissue?',
  ['Epithelial, connective, muscle and nervous', 'Skin, bone, blood and adipose fat', 'Cardiac, smooth, skeletal and dense connective', 'Serous, mucous, synovial and cutaneous membranes'],
  ['All organs are built from epithelial, connective, muscle and nervous tissue.', 'These are examples, not the four tissue types.', 'These are muscle types plus a connective tissue.', 'These are membrane types.'],
  'Four tissue types: epithelial, connective, muscle, nervous.', A('tissues'));

// ───────── III.A.2.b Cardiovascular (9)
N = 'III.A.2.b';
q(N, 1, 'Which valve lies between the right atrium and the right ventricle?',
  ['The tricuspid valve', 'The mitral valve', 'The aortic valve', 'The pulmonary valve'],
  ['The tricuspid valve guards the right atrioventricular opening.', 'The mitral is on the left side.', 'The aortic valve leads from the left ventricle.', 'The pulmonary valve leads from the right ventricle to the pulmonary trunk.'],
  'AV valves: tricuspid (right), mitral (left). Semilunar: pulmonary, aortic.', A('heart'));
q(N, 1, 'Which valve lies between the left ventricle and the aorta?',
  ['The aortic valve', 'The pulmonary valve', 'The tricuspid valve', 'The mitral valve'],
  ['The aortic semilunar valve opens as the left ventricle ejects into the aorta.', 'The pulmonary valve is on the right side.', 'The tricuspid is between the right atrium and ventricle.', 'The mitral is between the left atrium and ventricle.'],
  'Blood path: LA → mitral → LV → aortic valve → aorta.', A('heart'));
q(N, 1, 'What is the sac surrounding the heart that the surgeon opens to reach it?',
  ['The pericardium', 'The endocardium', 'The pleura', 'The peritoneum'],
  ['The pericardium encloses the heart and is opened in cardiac surgery.', 'The endocardium lines the inside of the heart.', 'The pleura surrounds the lungs.', 'The peritoneum lines the abdomen.'],
  'Heart wall: endocardium (inner), myocardium (muscle), epicardium; surrounded by the pericardial sac.', A('heart'));
q(N, 3, 'In most people, which coronary artery supplies the sinoatrial (SA) node?',
  ['The right coronary artery', 'The left anterior descending', 'The circumflex artery', 'The left main coronary artery'],
  ['In most people the SA nodal artery branches from the right coronary artery.', 'The LAD supplies the anterior wall and septum.', 'The circumflex supplies it in a minority.', 'The left main divides into the LAD and circumflex.'],
  'RCA: right heart, SA and AV nodes (usually). LAD: anterior wall, septum. Circumflex: lateral wall.', A('coronary circulation'));
q(N, 2, 'Which three major arteries usually branch from the aortic arch?',
  ['Brachiocephalic trunk, left common carotid, left subclavian', 'Right and left coronary arteries and the abdominal celiac trunk', 'Both renal arteries and the superior mesenteric artery', 'Both internal carotids and both of the vertebral arteries'],
  ['The arch gives off the brachiocephalic trunk, left common carotid and left subclavian arteries.', 'Coronaries arise from the aortic root; the celiac is abdominal.', 'Renal and mesenteric arteries are abdominal.', 'Internal carotids and vertebrals arise from other arteries.'],
  'Aortic arch branches: brachiocephalic (right carotid + right subclavian), left common carotid, left subclavian.', A('arteries'));
q(N, 3, 'The left internal mammary (thoracic) artery used in CABG branches from which artery?',
  ['The left subclavian artery', 'The left common carotid artery', 'The descending thoracic aorta', 'The left coronary artery'],
  ['The internal thoracic artery arises from the subclavian artery and runs down beside the sternum.', 'The carotid goes to the head and neck.', 'The descending aorta gives intercostal branches, not the IMA.', 'The coronary arteries supply the heart directly.'],
  'IMA/ITA: from the subclavian, runs behind the costal cartilages; left IMA to LAD is the classic graft.', A('arteries'));
q(N, 2, 'Which vessel carries oxygen-poor blood from the right ventricle to the lungs?',
  ['The pulmonary trunk and arteries', 'The four pulmonary veins', 'The ascending thoracic aorta', 'The superior vena cava'],
  ['Pulmonary arteries are the only arteries carrying deoxygenated blood in the adult.', 'Pulmonary veins carry oxygenated blood to the left atrium.', 'The aorta carries oxygenated blood to the body.', 'The SVC returns blood to the right atrium.'],
  'Arteries carry blood away from the heart; pulmonary arteries carry deoxygenated blood.', A('pulmonary circulation'));
q(N, 3, 'For cardiac arrest on bypass, where is the aortic cross-clamp placed?',
  ['On the ascending aorta, between the aortic cannula and the coronary arteries', 'On the descending thoracic aorta, below the left subclavian artery origin', 'On the aortic arch, between the two common carotid artery origins', 'On the abdominal aorta, just above where the renal arteries arise'],
  ['The clamp isolates the heart from the bypass circuit; cardioplegia is given into the aortic root below it.', 'Below the subclavian is used in some thoracic aortic surgery, not routine cardiac arrest.', 'Clamping the arch between carotids would affect brain flow.', 'The abdominal aorta isn’t clamped for cardiac surgery.'],
  'Cross-clamp: ascending aorta, proximal to the arterial cannula and distal to the coronary ostia.', F('cardiac surgery'));
q(N, 2, 'Before birth, what is the opening between the right and left atria called?',
  ['The foramen ovale', 'The ductus arteriosus', 'The foramen magnum', 'The coronary sinus'],
  ['The foramen ovale lets blood pass from the right to left atrium in the fetus.', 'The ductus arteriosus links the pulmonary artery and aorta.', 'The foramen magnum is in the skull.', 'The coronary sinus drains heart veins into the right atrium.'],
  'Fetal shunts: foramen ovale (atria), ductus arteriosus (pulmonary artery to aorta).', A('fetal circulation'));

// ───────── III.A.2.c Gastrointestinal (11)
N = 'III.A.2.c';
q(N, 2, 'In a Nissen fundoplication, which part of the stomach is wrapped around the esophagus?',
  ['The fundus', 'The antrum', 'The pylorus', 'The body'],
  ['The fundus, the dome above the gastroesophageal junction, is wrapped around the lower esophagus.', 'The antrum is near the pylorus.', 'The pylorus is the outlet.', 'The body is the main middle part.'],
  'Stomach parts: cardia, fundus, body, antrum, pylorus.', A('stomach'));
q(N, 2, 'What are the three branches of the celiac trunk?',
  ['Left gastric, splenic and common hepatic arteries', 'Right colic, middle colic and ileocolic arteries', 'Superior and inferior mesenteric and the renal arteries', 'Left gastric, right gastric and gastroduodenal arteries'],
  ['The celiac trunk divides into the left gastric, splenic and common hepatic arteries.', 'Colic arteries come from the mesenteric arteries.', 'These are separate aortic branches.', 'The right gastric and gastroduodenal are branches of the hepatic artery.'],
  'Celiac trunk supplies the foregut: stomach, liver, spleen, upper duodenum, pancreas.', A('abdominal arteries'));
q(N, 2, 'Which artery supplies the descending colon, the sigmoid colon and the upper rectum?',
  ['The inferior mesenteric artery', 'The superior mesenteric artery', 'The celiac trunk', 'The internal iliac artery'],
  ['The IMA supplies the hindgut: distal transverse, descending, sigmoid colon and upper rectum.', 'The SMA supplies the midgut.', 'The celiac supplies the foregut.', 'The internal iliacs supply the lower rectum and pelvis.'],
  'Foregut: celiac. Midgut: SMA. Hindgut: IMA.', A('abdominal arteries'));
q(N, 3, 'Which two veins join behind the neck of the pancreas to form the portal vein?',
  ['The superior mesenteric vein and the splenic vein', 'The inferior vena cava and the long left renal vein', 'The right and left hepatic veins', 'The gastroduodenal and the cystic veins'],
  ['The SMV and splenic vein unite behind the pancreatic neck to form the portal vein.', 'These are systemic veins.', 'Hepatic veins drain the liver into the IVC.', 'These are small tributaries.'],
  'Portal vein: SMV + splenic vein; carries gut blood to the liver.', A('hepatic portal system'));
q(N, 2, 'Where does the esophagus pass through the diaphragm?',
  ['Through the esophageal hiatus, at about T10', 'Through the aortic hiatus, at about T12', 'Through the caval opening, at about T8', 'Through the inguinal canal, at about the L1 level'],
  ['The esophageal hiatus is at about T10; a hiatal hernia occurs here.', 'The aorta passes at about T12.', 'The IVC passes at about T8.', 'The inguinal canal is in the groin.'],
  'Diaphragm openings: IVC T8, esophagus T10, aorta T12.', A('diaphragm'));
q(N, 1, 'Where does the gallbladder lie?',
  ['On the underside of the liver', 'Behind the head of the pancreas', 'Next to the spleen in the LUQ', 'In front of the right kidney'],
  ['The gallbladder sits in a fossa on the inferior surface of the right lobe of the liver.', 'The pancreas is behind the stomach.', 'The spleen is on the left.', 'It isn’t in front of the kidney.'],
  'Gallbladder: fundus, body, neck; attached to the liver bed.', A('gallbladder'));
q(N, 2, 'Why is the spleen often injured with fractures of the left lower ribs?',
  ['It lies under the left 9th to 11th ribs in the upper abdomen', 'It lies in the pelvis, just under the left iliac crest bone', 'It lies in the chest, above the left side of the diaphragm', 'It lies in front of the stomach, just under the skin'],
  ['The spleen is in the left upper quadrant under ribs 9–11, so rib fractures there can lacerate it.', 'It isn’t in the pelvis.', 'It is below the diaphragm.', 'It is posterior and lateral to the stomach.'],
  'Spleen: LUQ, ribs 9–11; fragile and vascular.', A('spleen'));
q(N, 2, 'Where does the main pancreatic duct usually empty?',
  ['With the common bile duct at the ampulla in the duodenum', 'Directly into the stomach at the lesser curvature', 'Into the jejunum just beyond the ligament of Treitz itself', 'Into the gallbladder by way of the cystic duct'],
  ['The main pancreatic duct (of Wirsung) joins the CBD at the hepatopancreatic ampulla in the second part of the duodenum.', 'It doesn’t drain into the stomach.', 'It drains into the duodenum, not the jejunum.', 'It doesn’t drain into the gallbladder.'],
  'Pancreatic duct + CBD → ampulla of Vater, controlled by the sphincter of Oddi.', A('pancreas'));
q(N, 3, 'Which artery supplies the appendix?',
  ['The appendicular artery, from the ileocolic artery', 'The cystic artery, from the right hepatic artery', 'The sigmoid artery, from the inferior mesenteric', 'The gastroepiploic artery, from the splenic artery'],
  ['The appendicular artery runs in the mesoappendix from the ileocolic branch of the SMA.', 'The cystic artery supplies the gallbladder.', 'Sigmoid arteries supply the sigmoid colon.', 'Gastroepiploic arteries supply the stomach.'],
  'The mesoappendix carries the appendicular artery; it is ligated in appendectomy.', A('large intestine'));
q(N, 3, 'Which landmark in the anal canal marks the change from visceral to somatic nerve supply, important for hemorrhoids?',
  ['The dentate (pectinate) line', 'The ileocecal valve and junction', 'The hepatic (right colic) flexure', 'The linea alba of the abdomen'],
  ['Above the dentate line, hemorrhoids are internal (less painful); below it they are external (painful).', 'The ileocecal valve joins ileum and cecum.', 'The hepatic flexure is in the colon.', 'The linea alba is in the abdominal wall.'],
  'Dentate line: internal vs external hemorrhoids; changes in nerve, blood and lymph supply.', A('large intestine'));
q(N, 2, 'Which bend of the colon lies near the spleen?',
  ['The splenic (left colic) flexure', 'The hepatic (right colic) flexure', 'The rectosigmoid junction', 'The ileocecal junction'],
  ['The splenic flexure is where the transverse colon turns down into the descending colon, near the spleen.', 'The hepatic flexure is by the liver on the right.', 'The rectosigmoid is in the pelvis.', 'The ileocecal junction is in the right lower quadrant.'],
  'Colon: cecum → ascending → hepatic flexure → transverse → splenic flexure → descending → sigmoid → rectum.', A('large intestine'));

// ───────── III.A.2.d Genitourinary (7)
N = 'III.A.2.d';
q(N, 1, 'From which vessel do the renal arteries arise?',
  ['The abdominal aorta', 'The common iliac arteries', 'The celiac trunk', 'The inferior vena cava'],
  ['The renal arteries branch directly from the abdominal aorta, at about L1–L2.', 'The common iliacs are below the kidneys.', 'The celiac supplies the foregut.', 'The IVC is a vein.'],
  'Renal arteries: from the aorta; renal veins: to the IVC.', A('kidneys'));
q(N, 3, 'Where do the ureters cross into the pelvis, a point where they can be injured?',
  ['Over the iliac vessels near their bifurcation, at the pelvic brim', 'Through the inguinal canal, running beside the spermatic cord', 'Under the ligament of Treitz, close to the fourth part of the duodenum', 'Through the diaphragm, at the level of the aortic hiatus'],
  ['The ureters pass over the common or external iliac vessels at the pelvic brim, a common landmark and injury site.', 'The inguinal canal holds the cord or round ligament.', 'Treitz is near the duodenojejunal flexure.', 'The ureters are well below the diaphragm.'],
  'Ureter injury sites: pelvic brim (iliac vessels), under the uterine artery, near the bladder.', A('ureters'));
q(N, 2, 'What surrounds the kidney and its fat, separating it from nearby structures?',
  ['Renal (Gerota’s) fascia', 'The parietal peritoneum', 'The visceral pleura', 'The tunica albuginea'],
  ['Gerota’s fascia encloses the kidney, adrenal and perirenal fat.', 'The kidneys are retroperitoneal, behind the peritoneum.', 'The pleura surrounds the lungs.', 'The tunica albuginea covers the testis.'],
  'Kidney coverings: renal capsule, perirenal fat, Gerota’s fascia, pararenal fat.', A('kidneys'));
q(N, 2, 'Which part of the male urethra is the longest?',
  ['The spongy (penile) urethra', 'The prostatic urethra', 'The membranous urethra', 'The preprostatic (intramural) part'],
  ['The spongy urethra runs the length of the penis and is the longest part.', 'The prostatic part is short.', 'The membranous part is the shortest.', 'The preprostatic part is very short.'],
  'Male urethra: prostatic, membranous (shortest), spongy (longest).', A('urethra'));
q(N, 3, 'Why is the left kidney often preferred for living donor nephrectomy?',
  ['Its renal vein is longer, which makes the transplant easier', 'Its artery is always shorter and has no branches at all', 'It is lower in the body and is easier to reach from the front', 'It is smaller, so it fits the recipient’s pelvis better'],
  ['The left renal vein crosses in front of the aorta and is longer, giving more length for the venous anastomosis.', 'Arterial anatomy varies; it isn’t always shorter.', 'The left kidney is usually slightly higher.', 'Size isn’t the reason.'],
  'Left renal vein is longer (crosses anterior to the aorta).', A('kidneys'));
q(N, 1, 'Where does the urinary bladder lie?',
  ['In the pelvis, behind the pubic symphysis', 'In the upper abdomen, beside the stomach', 'Behind the kidneys, at the level of T12', 'Inside the peritoneal cavity near the liver'],
  ['The bladder is in the pelvis just behind the pubic bones.', 'It isn’t in the upper abdomen.', 'It isn’t near T12.', 'It is extraperitoneal and pelvic.'],
  'Bladder: retropubic, pelvic, expands upward when full.', A('bladder'));
q(N, 2, 'Where does the renal pelvis join the ureter, a common site of obstruction?',
  ['The ureteropelvic junction (UPJ)', 'The ureterovesical junction (UVJ)', 'The external urethral meatus', 'The bladder neck and sphincter'],
  ['The UPJ is where the renal pelvis narrows into the ureter; obstructions here are corrected by pyeloplasty.', 'The UVJ is where the ureter enters the bladder.', 'The meatus is the urethral opening.', 'The bladder neck leads to the urethra.'],
  'Narrow points of the ureter: UPJ, pelvic brim, UVJ (common stone sites).', A('ureters'));

// ───────── III.A.2.e Integumentary (4)
N = 'III.A.2.e';
q(N, 1, 'What is the outermost layer of the epidermis?',
  ['The stratum corneum', 'The stratum basale', 'The papillary dermis', 'The hypodermis'],
  ['The stratum corneum is made of dead, keratinized cells.', 'The stratum basale is the deepest epidermal layer.', 'The papillary layer is part of the dermis.', 'The hypodermis is beneath the dermis.'],
  'Epidermis layers from deep to surface end with the stratum corneum.', A('integumentary system'));
q(N, 1, 'Which skin layer contains blood vessels, nerves and hair follicles?',
  ['The dermis', 'The epidermis', 'The stratum corneum', 'The basement membrane'],
  ['The dermis holds vessels, nerves, glands and follicles; the epidermis has no blood vessels.', 'The epidermis is avascular.', 'The stratum corneum is dead cells.', 'The basement membrane is a thin layer between them.'],
  'Dermis: vascular, contains appendages; epidermis: avascular.', A('integumentary system'));
q(N, 2, 'What do sebaceous glands secrete?',
  ['Sebum, an oily substance', 'Sweat, to cool the body', 'Keratin, to harden the skin', 'Melanin, to color the skin'],
  ['Sebaceous glands release sebum into hair follicles.', 'Sweat comes from sweat (sudoriferous) glands.', 'Keratin is made by keratinocytes.', 'Melanin is made by melanocytes.'],
  'Skin glands: sebaceous (sebum), sudoriferous (sweat).', A('integumentary system'));
q(N, 3, 'Why can’t a skin prep make the skin sterile?',
  ['Resident bacteria live deep in hair follicles and glands', 'Skin cells absorb the antiseptic before it has time to work', 'The epidermis is far too thin to hold any of the antiseptic', 'Bacteria only live on the skin of the hands'],
  ['Organisms in follicles and sebaceous glands survive the prep and return to the surface.', 'Absorption isn’t why the skin can’t be sterilized.', 'Thickness isn’t the issue.', 'Bacteria live on all skin.'],
  'Skin can be made antiseptic, never sterile; that is why drapes and technique matter.', F('skin preparation'));

write('anatomy-b7');
