// Run from repo root: node scripts/authoring/anatomy-b1.mjs content-batches
// Anatomy batch 1: III.A.1 medical terminology (19), III.A.2.a general anatomy (8), III.A.3.a general physiology (4).
import { author } from './lib.mjs';
const OUT = process.argv[2];
// Existing ANA-Q-0001..0003 keys: D, B, A → A1 B1 C0 D1.
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json', initialKeys: [1, 1, 0, 1] });
const F = 'Fuller – Surgical Technology';
const MT = `${F}, medical terminology`;
const AP = 'Tortora – Principles of Anatomy and Physiology';

// ───────── III.A.1 Medical terminology and abbreviations (19)
let T = 'III.A.1';
q(T, 1, 'What does the suffix "-ectomy" mean?',
  ['Surgical removal', 'Surgical repair', 'Cutting into', 'Creating an opening'],
  ['-ectomy means excision or removal, as in appendectomy.', 'Surgical repair is -plasty or -rrhaphy.', 'Cutting into is -otomy.', 'Creating a permanent opening is -ostomy.'],
  '-ectomy = removal; -otomy = cutting into; -ostomy = making an opening.', MT);
q(T, 1, 'What does the suffix "-ostomy" mean?',
  ['Surgical creation of an opening', 'Surgical removal of an organ', 'Visual examination with a scope', 'Surgical fixation of an organ'],
  ['-ostomy is the creation of an artificial opening (stoma), as in colostomy.', 'Removal is -ectomy.', 'Visual examination is -scopy.', 'Fixation is -pexy.'],
  '-ostomy means creating an opening, often to the outside of the body.', MT);
q(T, 2, 'The surgeon is going to perform an "orchiopexy". What will be done?',
  ['A testis will be fixed in the scrotum', 'A testis will be removed from the scrotum', 'An ovary will be fixed to the pelvic wall', 'The scrotum will be opened to drain fluid'],
  ['Orchi- (testis) + -pexy (surgical fixation): the testis is brought down and fixed in the scrotum.', 'Removal of a testis is orchiectomy.', 'Oophor- refers to the ovary; this is not an ovary procedure.', 'Drainage would be an incision (-otomy), not -pexy.'],
  'Orchiopexy fixes an undescended testis in the scrotum.', MT);
q(T, 2, 'A patient is scheduled for a "salpingo-oophorectomy". Which structures are removed?',
  ['A fallopian tube and an ovary', 'The uterus and the cervix', 'An ovary and the uterus', 'The vagina and the cervix'],
  ['Salping- = fallopian tube; oophor- = ovary; -ectomy = removal.', 'Removal of the uterus is hysterectomy.', 'Salping- refers to the tube, not the uterus.', 'Colpo- refers to the vagina.'],
  'Salpingo-oophorectomy removes the fallopian tube and the ovary.', MT);
q(T, 1, 'What does the prefix "chole-" refer to?',
  ['Bile or gall', 'The colon (large bowel)', 'Cartilage', 'The bladder'],
  ['Chole- means bile; cholecyst- is the gallbladder (bile bladder).', 'The colon is col- or colo-.', 'Cartilage is chondr-.', 'The urinary bladder is cyst- or vesic-.'],
  'Chole- = bile; cholecystectomy is removal of the gallbladder.', MT);
q(T, 2, 'What does the term "herniorrhaphy" describe?',
  ['Surgical repair of a hernia by suturing', 'Surgical removal of a hernia sac only', 'An x-ray picture of a hernia sac', 'A cut made into the hernia sac to drain it'],
  ['-rrhaphy means suturing or surgical repair, so herniorrhaphy is hernia repair by suturing.', 'Removing the sac alone is not what the suffix describes.', 'An x-ray picture would use -gram or -graphy.', 'Cutting into is -otomy.'],
  '-rrhaphy = suture or repair; herniorrhaphy is suture repair of a hernia.', MT);
q(T, 1, 'What does the suffix "-centesis" mean?',
  ['Surgical puncture to remove fluid', 'Surgical crushing of a structure', 'Surgical fusion of a joint', 'Surgical removal of a stone'],
  ['-centesis is puncture and aspiration, as in amniocentesis or thoracentesis.', 'Crushing is -tripsy.', 'Fusion of a joint is -desis.', 'Stone removal is -lithotomy.'],
  '-centesis means puncture to aspirate fluid.', MT);
q(T, 2, 'The surgeon asks for supplies for an "arthrodesis" of the ankle. What is planned?',
  ['Surgical fusion of the ankle joint', 'Replacement of the ankle joint', 'Examination inside the joint with a scope', 'Release of a stiff joint capsule'],
  ['Arthr- (joint) + -desis (binding or fusion): the joint is fused so it no longer moves.', 'Joint replacement is arthroplasty.', 'Arthroscopy examines inside the joint.', 'Capsule release is a capsulotomy or arthrolysis.'],
  'Arthrodesis is surgical fusion of a joint.', MT);
q(T, 1, 'What does "ORIF" stand for?',
  ['Open reduction and internal fixation', 'Operative removal of internal fragments', 'Orthopedic repair with internal fusion', 'Open resection of an infected fracture'],
  ['ORIF: the fracture is opened, realigned (reduced) and held with internal hardware such as plates and screws.', 'This is not what ORIF stands for.', 'This is not the standard meaning.', 'This is not the standard meaning.'],
  'ORIF = open reduction and internal fixation.', MT);
q(T, 1, 'What does the abbreviation "TURP" stand for?',
  ['Transurethral resection of the prostate', 'Total urinary reconstruction procedure', 'Transrectal ultrasound of the prostate', 'Total uterine removal procedure (TAH)'],
  ['TURP removes prostate tissue through the urethra with a resectoscope.', 'This is not a standard procedure name.', 'Transrectal ultrasound is TRUS.', 'Uterine removal is hysterectomy.'],
  'TURP = transurethral resection of the prostate.', MT);
q(T, 2, 'In an operative note, "EBL 250 mL" refers to what?',
  ['Estimated blood loss during the procedure', 'Extra blood volume given in the transfusion', 'The volume of irrigation used during the case', 'The volume of urine collected during the case'],
  ['EBL is the estimated blood loss, calculated from suction canisters and weighed sponges.', 'Transfusions are recorded separately.', 'Irrigation volume is tracked so it can be subtracted from suction, but it is not EBL.', 'Urine output is recorded separately.'],
  'EBL = estimated blood loss, from suction canisters and weighed sponges.', MT);
q(T, 2, 'A patient is booked for a "CABG". Which procedure is this?',
  ['Coronary artery bypass graft', 'Carotid artery balloon grafting', 'Cardiac aortic bypass graft', 'Coronary angioplasty with balloon'],
  ['CABG uses vein or artery grafts to bypass blocked coronary arteries.', 'This is not what CABG stands for.', 'This is not what CABG stands for.', 'Angioplasty is PTCA or PCI, not CABG.'],
  'CABG = coronary artery bypass graft; PCI/PTCA is balloon angioplasty.', MT);
q(T, 2, 'What does the prefix "hemi-" mean in "hemicolectomy"?',
  ['Half', 'Blood', 'Both', 'Around'],
  ['Hemi- means half; a hemicolectomy removes about half (right or left side) of the colon.', 'Blood is hem- or hemat- (a different root).', 'Both is bi- or ambi-.', 'Around is peri- or circum-.'],
  'Hemi- = half; hem- and hemat- (a different root) = blood.', MT);
q(T, 1, 'What does "-lysis" mean in "adhesiolysis"?',
  ['Breaking down or freeing', 'Stitching together', 'Narrowing or tightening', 'Enlarging or widening a vessel'],
  ['-lysis means loosening, freeing or breaking down; adhesiolysis frees adhesions.', 'Stitching is -rrhaphy.', 'Narrowing is -stenosis.', 'Enlarging is -megaly or -ectasis.'],
  '-lysis = loosening, freeing or breaking down (adhesiolysis frees adhesions).', MT);
q(T, 2, 'The schedule lists "I&D, left axilla". What is planned?',
  ['Incision and drainage of an abscess in the left armpit', 'Inspection and dressing of a wound on the left arm', 'Insertion of a drain into the left side of the chest', 'Irrigation and debridement of the left elbow joint'],
  ['I&D is incision and drainage, usually of an abscess; the axilla is the armpit.', 'I&D is not "inspection and dressing".', 'The axilla is the armpit, not the chest.', 'The axilla is not the elbow; I&D means incision and drainage.'],
  'I&D = incision and drainage; axilla = armpit.', MT);
q(T, 1, 'Which term means "inflammation of the appendix"?',
  ['Appendicitis', 'Appendectomy', 'Appendicostomy', 'Appendicopathy'],
  ['-itis means inflammation.', '-ectomy means removal.', '-ostomy means creating an opening.', '-pathy means disease in general, not inflammation.'],
  '-itis = inflammation; -ectomy = removal; -ostomy = opening.', MT);
q(T, 2, 'What does "laparoscopic" mean in "laparoscopic cholecystectomy"?',
  ['Viewing inside the abdomen through a scope', 'Opening the abdomen with a large incision', 'Viewing inside the chest through a scope', 'Operating through the mouth and down the esophagus'],
  ['Lapar- (abdomen, flank) + -scopy (viewing with a scope).', 'A large abdominal incision is a laparotomy.', 'Viewing the chest is thoracoscopy.', 'Through the mouth is transoral or endoscopic.'],
  'Laparoscopy = viewing the abdominal cavity through a scope.', MT);
q(T, 1, 'What does the prefix "nephr-" refer to?',
  ['The kidney', 'A nerve or nerve root', 'The neck', 'The liver'],
  ['Nephr- refers to the kidney (also ren-).', 'Nerve is neur-.', 'Neck is cervic-.', 'Liver is hepat-.'],
  'Nephr- and ren- = kidney; neur- = nerve; hepat- = liver.', MT);
q(T, 2, 'What is a "cholecystojejunostomy"?',
  ['A connection between the gallbladder and the jejunum', 'Removal of the gallbladder and part of the jejunum', 'A cut into the gallbladder to remove stones from it', 'An x-ray of the gallbladder and jejunum with contrast'],
  ['Joining two organ names with -ostomy describes a surgical connection (anastomosis) between them.', 'Removal would use -ectomy.', 'A cut into the gallbladder is cholecystotomy.', 'An x-ray would be a -gram or -graphy.'],
  'Two organs + -ostomy = an anastomosis between them.', MT);

// ───────── III.A.2.a General anatomy: organisation, planes, cavities, directions (8)
T = 'III.A.2.a';
q(T, 1, 'Which plane divides the body into right and left halves?',
  ['Sagittal (midsagittal) plane', 'Frontal (coronal) plane', 'Transverse (horizontal) plane', 'Oblique plane'],
  ['The midsagittal plane divides the body into equal right and left halves.', 'The frontal plane divides front from back.', 'The transverse plane divides top from bottom.', 'An oblique plane is at an angle.'],
  'Sagittal = right/left; frontal = front/back; transverse = top/bottom.', `${AP}, body planes`);
q(T, 1, 'What does "distal" mean?',
  ['Farther from the point of attachment or origin', 'Closer to the point of attachment or origin', 'Toward the midline of the body', 'Toward the front of the body'],
  ['Distal means farther from the trunk or point of origin (the wrist is distal to the elbow).', 'Closer to the origin is proximal.', 'Toward the midline is medial.', 'Toward the front is anterior (ventral).'],
  'Distal = farther from the origin; proximal = closer.', `${AP}, directional terms`);
q(T, 2, 'The surgeon describes a wound "on the ventral surface of the forearm". Where is it?',
  ['On the front (palm side) of the forearm', 'On the back of the forearm, near the knuckles', 'On the thumb side, along the radius', 'On the little-finger side, along the ulna'],
  ['Ventral means anterior; in anatomical position the palm faces forward, so ventral forearm is the palm side.', 'The back is dorsal.', 'The thumb side is lateral (radial).', 'The little-finger side is medial (ulnar).'],
  'Ventral = anterior (front); dorsal = posterior (back).', `${AP}, directional terms`);
q(T, 2, 'Which organ lies in the right upper quadrant of the abdomen?',
  ['The liver', 'The spleen', 'The sigmoid colon', 'The appendix'],
  ['Most of the liver and the gallbladder lie in the right upper quadrant.', 'The spleen is in the left upper quadrant.', 'The sigmoid colon is in the left lower quadrant.', 'The appendix is in the right lower quadrant.'],
  'RUQ: liver, gallbladder; LUQ: spleen, stomach; RLQ: appendix; LLQ: sigmoid colon.', `${AP}, abdominopelvic regions`);
q(T, 2, 'Which cavity contains the heart?',
  ['The mediastinum, within the thoracic cavity', 'The pleural cavity, beside the lungs', 'The abdominal cavity, under the diaphragm', 'The pelvic cavity, behind the bladder'],
  ['The heart sits in the pericardial cavity within the mediastinum, between the two pleural cavities.', 'Each pleural cavity surrounds a lung, not the heart.', 'The heart is above the diaphragm.', 'The pelvic cavity holds the bladder and reproductive organs.'],
  'The mediastinum holds the heart, great vessels, trachea and esophagus.', `${AP}, body cavities`);
q(T, 3, 'During a laparotomy through the midline, which layers does the surgeon cut through, from outside in?',
  ['Skin, subcutaneous fat, linea alba (fascia), peritoneum', 'Skin, rectus muscle, fascia, peritoneum, subcutaneous fat', 'Skin, peritoneum, fascia, subcutaneous fat, muscle', 'Skin, subcutaneous fat, peritoneum, linea alba (fascia)'],
  ['A midline incision passes through skin, subcutaneous tissue, the linea alba (where the fascia of both sides meet) and then the peritoneum.', 'The midline avoids cutting the rectus muscle; fat lies just under the skin, not deep.', 'The peritoneum is the deepest layer, not the second.', 'The linea alba lies superficial to the peritoneum.'],
  'Midline laparotomy layers: skin → subcutaneous tissue → linea alba → (preperitoneal fat) → peritoneum.', `${F}, abdominal wall anatomy`);
q(T, 2, 'What is the serous membrane that lines the abdominal wall called?',
  ['Parietal peritoneum', 'Visceral peritoneum', 'Parietal pleura', 'Visceral pericardium'],
  ['The parietal layer lines the cavity wall; the visceral layer covers the organs.', 'Visceral peritoneum covers the organs.', 'Pleura lines the chest, not the abdomen.', 'Pericardium surrounds the heart.'],
  'Parietal = lining the wall; visceral = covering organs.', `${AP}, serous membranes`);
q(T, 1, 'Which term describes a structure that lies behind the peritoneum, such as the kidneys?',
  ['Retroperitoneal', 'Intraperitoneal', 'Subcutaneous', 'Intrathoracic'],
  ['Retroperitoneal organs lie behind the peritoneum (kidneys, ureters, most of the duodenum, pancreas, aorta).', 'Intraperitoneal organs are wrapped in peritoneum.', 'Subcutaneous means under the skin.', 'Intrathoracic means inside the chest.'],
  'Retroperitoneal organs include the kidneys, ureters, pancreas, aorta and IVC.', `${AP}, abdominal cavity`);

// ───────── III.A.3.a General physiology (4)
T = 'III.A.3.a';
q(T, 1, 'What is homeostasis?',
  ['Keeping the internal environment stable', 'Breaking down tissues for energy use', 'Clotting of blood at a wound site', 'Growth of new cells after an injury'],
  ['Homeostasis is the body’s maintenance of stable internal conditions (temperature, pH, fluids).', 'Tissue breakdown is catabolism.', 'Clotting is hemostasis.', 'Cell growth after injury is regeneration or repair.'],
  'Homeostasis is maintenance of a stable internal environment, mostly by negative feedback.', `${AP}, homeostasis`);
q(T, 2, 'Body temperature rises, and the body responds by sweating to bring it back down. What kind of mechanism is this?',
  ['Negative feedback', 'Positive feedback', 'Anaerobic metabolism', 'Hemostasis'],
  ['Negative feedback reverses a change and returns a variable toward its set point.', 'Positive feedback amplifies a change (e.g., labor contractions).', 'Anaerobic metabolism produces energy without oxygen.', 'Hemostasis stops bleeding.'],
  'Most homeostatic control uses negative feedback.', `${AP}, homeostasis`);
q(T, 2, 'Which tissue type covers body surfaces and lines hollow organs?',
  ['Epithelial tissue', 'Connective tissue', 'Muscle tissue', 'Nervous tissue'],
  ['Epithelium covers surfaces and lines cavities, ducts and hollow organs.', 'Connective tissue supports and binds (bone, cartilage, fat, blood).', 'Muscle tissue contracts.', 'Nervous tissue conducts impulses.'],
  'The four tissue types: epithelial, connective, muscle and nervous.', `${AP}, tissues`);
q(T, 3, 'An anesthetized patient’s core temperature falls during a long open abdominal case. Which mechanism explains most of the heat loss from the open wound?',
  ['Evaporation and convection from exposed moist surfaces', 'Conduction of heat into the warm blankets on the patient', 'Increased heat production from the patient’s muscles', 'Radiation of heat into the patient from the surgical lights'],
  ['Exposed moist viscera lose heat by evaporation, and air movement over them adds convective loss.', 'Warm blankets add heat rather than taking it away.', 'Anesthesia reduces muscle heat production and blocks shivering.', 'Lights add a little heat; they do not cause the loss.'],
  'Open body cavities lose heat by evaporation and convection; anesthesia also impairs thermoregulation.', `${AP}, thermoregulation`);

write('anatomy-b1');
