// Run from repo root: node scripts/authoring/anatomy-b10.mjs content-batches
// Anatomy batch 10 (bank doubling): III.A.4.a abnormal anatomy (6), b disease processes (9), c malignancies (7), d trauma (7).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json', initialKeys: [93, 92, 93, 93] });
const P = (topic) => `Robbins Basic Pathology, ${topic}`;
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;

// ───────── III.A.4.a Abnormal anatomy (6)
let N = 'III.A.4.a';
q(N, 1, 'A cleft lip or palate results from what?',
  ['Failure of facial parts to fuse before birth', 'An injury to the face during a vaginal delivery', 'An infection of the mouth in early childhood', 'Too much growth of the upper jaw bone'],
  ['Clefts form when the lip or palate fails to fuse during fetal development.', 'They aren’t birth injuries.', 'They aren’t infections.', 'They aren’t overgrowth.'],
  'Cleft lip and palate are congenital fusion defects repaired in staged surgery.', P('congenital anomalies'));
q(N, 2, 'What is a patent ductus arteriosus?',
  ['A fetal vessel between the pulmonary artery and aorta that stays open', 'A hole between the two atria that fails to close after the birth', 'A narrowing of the aorta just beyond the left subclavian artery origin', 'A valve between the right ventricle and lungs that is too narrow'],
  ['The ductus normally closes after birth; if it stays open, blood shunts from the aorta to the pulmonary artery.', 'That is an atrial septal defect (or patent foramen ovale).', 'That is coarctation of the aorta.', 'That is pulmonary stenosis.'],
  'PDA may be closed with drugs, a catheter device or surgical ligation.', P('congenital heart disease'));
q(N, 3, 'Which four defects make up tetralogy of Fallot?',
  ['VSD, pulmonary stenosis, overriding aorta, right ventricular hypertrophy', 'ASD, mitral stenosis, aortic coarctation, and left ventricular hypertrophy', 'PDA, tricuspid atresia, aortic stenosis, a single coronary artery', 'VSD, ASD, PDA, and transposition of the great arteries'],
  ['Tetralogy: ventricular septal defect, pulmonary (outflow) stenosis, overriding aorta, RV hypertrophy.', 'These aren’t the tetralogy.', 'These aren’t the tetralogy.', 'These are separate defects.'],
  'Tetralogy of Fallot causes cyanosis; repaired surgically in infancy.', P('congenital heart disease'));
q(N, 2, 'Where does a direct inguinal hernia push through?',
  ['Hesselbach’s triangle, medial to the inferior epigastric vessels', 'The deep inguinal ring, lateral to the inferior epigastric vessels', 'The femoral canal, below the inguinal ligament', 'The umbilical ring, at the center of the abdominal wall'],
  ['A direct hernia bulges through the weak floor of Hesselbach’s triangle, medial to the epigastric vessels.', 'That describes an indirect hernia.', 'That describes a femoral hernia.', 'That describes an umbilical hernia.'],
  'Direct: medial, acquired. Indirect: lateral, through the deep ring. Femoral: below the ligament.', F('hernia repair'));
q(N, 3, 'What is a Meckel’s diverticulum?',
  ['A leftover pouch of the fetal yolk stalk on the ileum', 'An outpouching of the sigmoid colon seen in older adults', 'A pouch of the lower esophagus just above the stomach', 'A cyst of the bile duct found at birth'],
  ['A Meckel’s diverticulum is a remnant of the vitelline duct, about 2 feet from the ileocecal valve.', 'Sigmoid diverticula are acquired.', 'That is an esophageal diverticulum.', 'That is a choledochal cyst.'],
  'Meckel’s “rule of 2s”: ~2% of people, ~2 ft from the ileocecal valve, ~2 in long.', P('congenital anomalies'));
q(N, 2, 'What is spina bifida?',
  ['A neural tube defect where the vertebral arch doesn’t close', 'A fracture of the spine caused by a difficult vaginal birth', 'A sideways curve of the spine that develops in teenagers', 'A narrowing of the spinal canal seen in older adults'],
  ['In spina bifida the vertebral arches fail to close; the cord or meninges may protrude (myelomeningocele).', 'It isn’t a birth injury.', 'That is scoliosis.', 'That is spinal stenosis.'],
  'Myelomeningocele is closed surgically soon after birth (or prenatally).', P('congenital anomalies'));

// ───────── III.A.4.b Disease processes (9)
N = 'III.A.4.b';
q(N, 2, 'What is the classic pattern of pain in acute appendicitis?',
  ['Pain near the umbilicus that moves to the right lower quadrant', 'Pain in the left upper quadrant that spreads up to the shoulder', 'Pain in the right upper quadrant after a fatty meal', 'Pain in the back that spreads down into the groin'],
  ['Early visceral pain is periumbilical; it moves to McBurney’s point as the peritoneum becomes inflamed.', 'That suggests spleen problems.', 'That suggests gallbladder disease.', 'That suggests a kidney stone.'],
  'Appendicitis: periumbilical pain → RLQ, fever, raised WBC.', P('gastrointestinal tract'));
q(N, 3, 'How does Crohn’s disease differ from ulcerative colitis?',
  ['Crohn’s can affect any part of the GI tract in patches through the full wall', 'Crohn’s affects only the rectum and colon, in the lining, without any gaps', 'Crohn’s is caused by gallstones, while colitis is caused by a single virus', 'Crohn’s affects only children, while colitis affects only older adults'],
  ['Crohn’s is transmural with skip lesions anywhere from mouth to anus; UC is continuous, mucosal and limited to the colon.', 'That describes ulcerative colitis.', 'Neither is caused by gallstones or a single virus.', 'Both occur across ages.'],
  'Crohn’s: transmural, skip lesions, fistulas. UC: colon, continuous, mucosal.', P('inflammatory bowel disease'));
q(N, 2, 'What is intussusception?',
  ['One segment of bowel telescoping into the next', 'A twisting of the bowel around its own mesentery', 'An outpouching of the bowel wall at a weak spot', 'A narrowing of the pylorus from thickened muscle'],
  ['Intussusception, most common in young children, telescopes bowel and can block blood flow.', 'Twisting is volvulus.', 'Outpouching is a diverticulum.', 'That is pyloric stenosis.'],
  'Intussusception: often reduced by enema; surgery if that fails or bowel is compromised.', P('gastrointestinal tract'));
q(N, 3, 'Long-standing GERD can change the lower esophageal lining. What is this condition called?',
  ['Barrett’s esophagus', 'Achalasia', 'Esophageal varices', 'Zenker’s diverticulum'],
  ['Barrett’s esophagus is metaplasia from acid exposure and raises cancer risk.', 'Achalasia is a failure of the lower sphincter to relax.', 'Varices come from portal hypertension.', 'Zenker’s is a pouch in the upper esophagus.'],
  'GERD → Barrett’s → risk of adenocarcinoma; Nissen fundoplication treats reflux.', P('esophagus'));
q(N, 2, 'What are the two most common causes of peptic ulcers?',
  ['Helicobacter pylori infection and NSAID use', 'Gallstones and a high-fiber diet', 'Viral hepatitis and alcohol in small amounts', 'Low stomach acid and a lack of vitamin B12'],
  ['H. pylori and NSAIDs damage the stomach and duodenal lining.', 'Gallstones and fiber don’t cause ulcers.', 'Hepatitis isn’t a cause.', 'Ulcers relate to acid, not low acid.'],
  'Perforated ulcer is a surgical emergency (free air under the diaphragm).', P('stomach'));
q(N, 2, 'What usually causes acute cholecystitis?',
  ['A gallstone blocking the cystic duct', 'A tumor in the head of the pancreas gland', 'A virus infecting the liver cells', 'A blockage of the appendix lumen by a fecalith'],
  ['A stone in the cystic duct traps bile, leading to inflammation of the gallbladder.', 'A pancreatic tumor blocks the CBD and causes jaundice.', 'That is hepatitis.', 'That causes appendicitis.'],
  'Cholecystitis: RUQ pain, fever, positive Murphy sign; treated with cholecystectomy.', P('gallbladder'));
q(N, 2, 'What is a volvulus?',
  ['A twisting of a loop of bowel that can cut off its blood supply', 'A telescoping of one part of the bowel into the next part of it', 'An inflammation of the small pouches in the sigmoid colon', 'A tear in the lining of the esophagus from vomiting'],
  ['Volvulus (often sigmoid or cecal) twists the bowel and can strangulate it.', 'That is intussusception.', 'That is diverticulitis.', 'That is a Mallory-Weiss tear.'],
  'Volvulus: obstruction and ischemia risk; may need detorsion or resection.', P('gastrointestinal tract'));
q(N, 1, 'Which condition, wearing away the joint cartilage, is the most common reason for a total knee arthroplasty?',
  ['Osteoarthritis', 'Osteoporosis', 'Osteomyelitis', 'Osteosarcoma of the femur'],
  ['Osteoarthritis is degenerative loss of cartilage and the main reason for joint replacement.', 'Osteoporosis is low bone density.', 'Osteomyelitis is bone infection.', 'Osteosarcoma is a bone cancer.'],
  'Know the “osteo” terms: arthritis (joint), porosis (thin bone), myelitis (infection), sarcoma (cancer).', P('joints'));
q(N, 2, 'What is hydronephrosis?',
  ['Swelling of the kidney from blocked urine flow', 'Infection of the bladder from a urinary catheter', 'Loss of kidney function from high blood pressure', 'Formation of stones in the urinary bladder'],
  ['Obstruction (e.g. stone or stricture) makes urine back up and dilate the renal pelvis and calyces.', 'That is cystitis.', 'That is hypertensive nephropathy.', 'That is bladder stone formation.'],
  'Hydronephrosis is relieved by stent or nephrostomy.', P('kidney'));

// ───────── III.A.4.c Malignancies (7)
N = 'III.A.4.c';
q(N, 1, 'What is a sarcoma?',
  ['A cancer of connective tissue such as bone or muscle', 'A cancer of the lining cells of organs and skin', 'A cancer of the white blood cells in the bone marrow', 'A benign growth of fat cells found under the skin'],
  ['Sarcomas arise from mesenchymal tissue: bone, cartilage, muscle, fat.', 'That is carcinoma.', 'That is leukemia.', 'That is a lipoma.'],
  'Carcinoma (epithelium), sarcoma (connective tissue), lymphoma, leukemia.', P('neoplasia'));
q(N, 3, 'What is the difference between tumor grade and stage?',
  ['Grade is how abnormal the cells look; stage is how far the cancer has spread', 'Grade is how far the cancer has spread; stage is how the cells look', 'Grade and stage mean the same thing and are used interchangeably by pathologists', 'Grade is the size in centimeters; stage is the patient’s age group at diagnosis'],
  ['Grade describes differentiation under the microscope; stage (e.g. TNM) describes size and spread.', 'This reverses them.', 'They are different.', 'Neither is defined this way.'],
  'Grade: cell appearance. Stage: tumor size, nodes, metastasis.', P('neoplasia'));
q(N, 2, 'What is the difference between an excisional and an incisional biopsy?',
  ['Excisional removes the whole lesion; incisional removes only part of it', 'Excisional removes only part of the lesion; incisional removes all of it', 'Excisional uses a needle; incisional uses a laser to take the tissue', 'Excisional is done in the lab; incisional is done at the bedside'],
  ['An excisional biopsy takes the whole lesion; an incisional biopsy samples part of a large lesion.', 'This reverses them.', 'Needle biopsy is a separate type.', 'Both are surgical procedures.'],
  'Biopsy types: excisional, incisional, needle (core/FNA), frozen section for quick results.', P('neoplasia'));
q(N, 2, 'Most colon cancers are which type?',
  ['Adenocarcinoma', 'Squamous cell carcinoma', 'Sarcoma', 'Lymphoma'],
  ['Colon cancers usually arise from glandular epithelium: adenocarcinoma.', 'Squamous cancers arise in squamous lining (e.g. anus, esophagus).', 'Sarcomas arise in connective tissue.', 'Lymphomas arise in lymphoid tissue.'],
  'Adenocarcinoma = cancer of glandular epithelium.', P('colon'));
q(N, 2, 'What does “carcinoma in situ” mean?',
  ['Cancer cells that haven’t invaded beyond the basement membrane', 'Cancer that has spread to distant organs through the blood', 'A benign tumor that has no chance of ever becoming cancer', 'Cancer that has spread only to the nearby lymph nodes'],
  ['In situ means confined to the epithelium, not yet invasive.', 'That is metastatic disease.', 'In situ is malignant cells, not benign.', 'That is regional nodal spread.'],
  'In situ: non-invasive; still treated to prevent invasion (e.g. DCIS).', P('neoplasia'));
q(N, 1, 'What is a lymphoma?',
  ['A cancer of lymphocytes in lymphoid tissue', 'A benign swelling of a lymph node from infection', 'A cancer of the skin’s pigment cells', 'A cancer of the glandular cells of the breast'],
  ['Lymphomas (Hodgkin and non-Hodgkin) arise from lymphocytes.', 'A reactive node isn’t cancer.', 'That is melanoma.', 'That is breast adenocarcinoma.'],
  'Lymph node biopsies for lymphoma are sent fresh for special studies.', P('neoplasia'));
q(N, 2, 'What does it mean when the pathologist reports “clear margins”?',
  ['No tumor cells are seen at the cut edges of the specimen', 'The tumor was too small to be seen on any of the slides', 'The lymph nodes were removed without any bleeding at all', 'The specimen arrived at the lab without any blood on it'],
  ['Clear margins mean the tumor was removed with healthy tissue all around.', 'Margins are about the edges, not tumor size.', 'Margins aren’t about nodes or bleeding.', 'Margins aren’t about blood on the specimen.'],
  'Positive margins may mean re-excision; orientation sutures help locate them.', P('neoplasia'));

// ───────── III.A.4.d Trauma (7)
N = 'III.A.4.d';
q(N, 1, 'What is a comminuted fracture?',
  ['A fracture with the bone broken into several pieces', 'A fracture where the bone pierces through the skin', 'A fracture on one side only of a child’s bone', 'A crack in the bone with no movement of the broken ends'],
  ['Comminuted fractures have multiple fragments.', 'That is an open (compound) fracture.', 'That is a greenstick fracture.', 'That is a nondisplaced fracture.'],
  'Fracture types: open, closed, comminuted, greenstick, spiral, transverse, pathologic.', P('bone'));
q(N, 2, 'A trauma patient has blood in the pleural space. What is it called, and how is it usually treated?',
  ['Hemothorax, treated with a chest tube', 'Pneumothorax, treated with a nasal cannula', 'Empyema, treated with oral antibiotics alone', 'Pericardial effusion, treated with a cast'],
  ['Blood in the pleural space is a hemothorax, drained by chest tube (thoracotomy if massive).', 'Pneumothorax is air.', 'Empyema is pus.', 'Pericardial effusion is around the heart.'],
  'Massive hemothorax may need thoracotomy.', P('chest trauma'));
q(N, 3, 'An older patient on blood thinners becomes confused days after a minor fall. Which bleed is most likely?',
  ['A subdural hematoma from torn bridging veins', 'An epidural hematoma from the middle meningeal artery', 'A hemothorax from a broken rib', 'A splenic rupture from the fall'],
  ['Subdural bleeds come from bridging veins and often develop slowly in older or anticoagulated patients.', 'Epidural bleeds are arterial and rapid, usually with a skull fracture.', 'Confusion points to the head, not the chest.', 'Confusion points to the head, not the spleen.'],
  'Subdural: venous, slow, older adults. Epidural: arterial, lucid interval, fast.', P('central nervous system'));
q(N, 2, 'Which burn depth typically causes blisters and is very painful?',
  ['Partial-thickness (second-degree)', 'Superficial (first-degree)', 'Full-thickness (third-degree)', 'Fourth-degree, down to bone'],
  ['Partial-thickness burns damage epidermis and part of the dermis, forming painful blisters.', 'Superficial burns are red without blisters.', 'Full-thickness burns destroy nerves and are often painless.', 'Fourth-degree burns reach muscle or bone.'],
  'Burn depth guides treatment; full-thickness burns need grafting.', P('burns'));
q(N, 3, 'Several adjacent ribs are each broken in two places, and that part of the chest moves inward when the patient breathes in. What is this?',
  ['Flail chest', 'Tension pneumothorax', 'Cardiac tamponade', 'Sternal dislocation'],
  ['A free-floating segment moves paradoxically (in on inspiration); it impairs breathing and usually means lung contusion.', 'Tension pneumothorax shifts the mediastinum.', 'Tamponade compresses the heart.', 'Sternal dislocation is a different injury.'],
  'Flail chest: paradoxical chest wall motion; may need ventilation or rib fixation.', P('chest trauma'));
q(N, 2, 'Why can a pelvic fracture be life-threatening?',
  ['It can tear large pelvic vessels and cause major bleeding', 'It always damages the spinal cord at the same time as well', 'It stops the kidneys from making any urine within hours', 'It causes the lungs to collapse from the raised pressure'],
  ['The pelvis is surrounded by large vessels and venous plexuses; bleeding can be massive.', 'Spinal cord injury isn’t always present.', 'Urine production isn’t stopped directly.', 'The lungs aren’t directly affected.'],
  'Pelvic fractures: binder, external fixation, embolization or packing for bleeding.', P('trauma'));
q(N, 3, 'After a stab wound to the chest, a patient has low blood pressure, distended neck veins and muffled heart sounds. What is most likely?',
  ['Cardiac tamponade', 'Simple pneumothorax', 'Flail chest', 'Rib contusion'],
  ['Blood in the pericardium compresses the heart: Beck’s triad of hypotension, JVD and muffled heart sounds.', 'A simple pneumothorax doesn’t muffle heart sounds.', 'Flail chest is a rib injury.', 'A contusion doesn’t cause this triad.'],
  'Tamponade: pericardiocentesis or surgical pericardial window/thoracotomy.', P('chest trauma'));

write('anatomy-b10');
