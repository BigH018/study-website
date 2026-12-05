// Run from repo root: node scripts/authoring/anatomy-b6.mjs content-batches
// Anatomy batch 6: surgical pathology – III.A.4.a abnormal anatomy (6), III.A.4.b disease processes (9),
// III.A.4.c malignancies (7), III.A.4.d traumatic injuries (7).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json' });
const F = 'Fuller – Surgical Technology';
const PATH = 'Robbins – Basic Pathology';

// ───────── III.A.4.a Abnormal anatomy (6)
let T = 'III.A.4.a';
q(T, 2, 'During an inguinal hernia repair, the surgeon finds a hernia sac passing through the deep (internal) inguinal ring, lateral to the inferior epigastric vessels. What type of hernia is this?',
  ['An indirect inguinal hernia', 'A direct inguinal hernia', 'A femoral hernia below the ligament', 'An umbilical hernia'],
  ['Indirect hernias follow the spermatic cord through the deep ring, lateral to the inferior epigastric vessels.', 'Direct hernias push through Hesselbach’s triangle, medial to the vessels.', 'Femoral hernias pass below the inguinal ligament.', 'Umbilical hernias are at the navel.'],
  'Indirect = lateral to the inferior epigastric vessels, through the deep ring; direct = medial, through Hesselbach’s triangle.', `${F}, hernia repair`);
q(T, 2, 'A 4-week-old infant has projectile, non-bilious vomiting and a small olive-shaped mass in the upper abdomen. Which procedure is usually done?',
  ['Pyloromyotomy', 'Appendectomy', 'Partial gastrectomy', 'Colostomy'],
  ['Hypertrophic pyloric stenosis is treated by splitting the thickened pyloric muscle (pyloromyotomy).', 'Appendicitis presents differently and is rare at this age.', 'Removing the stomach is not needed.', 'A colostomy does not treat a gastric outlet blockage.'],
  'Pyloric stenosis: projectile vomiting, "olive" mass, pyloromyotomy.', `${F}, pediatric surgery`);
q(T, 1, 'What is cryptorchidism?',
  ['An undescended testis', 'A twisted testis', 'An enlarged prostate', 'A fluid-filled, swollen scrotum'],
  ['Cryptorchidism means a testis has not descended into the scrotum; it is treated with orchiopexy.', 'A twisted testis is testicular torsion.', 'An enlarged prostate is BPH.', 'A fluid-filled scrotum is a hydrocele.'],
  'Cryptorchidism (undescended testis) is repaired with orchiopexy.', `${F}, pediatric urology`);
q(T, 1, 'In hypospadias, where is the opening of the urethra?',
  ['On the underside (ventral surface) of the penis', 'On the upper (dorsal) surface of the penis', 'Inside the scrotum, beneath the testes', 'At the normal tip of the glans penis, but narrowed'],
  ['In hypospadias, the urethral opening lies on the ventral (under) surface.', 'An opening on the dorsal surface is epispadias.', 'It is not inside the scrotum.', 'The normal position is the tip.'],
  'Hypospadias: ventral opening; epispadias: dorsal opening.', `${F}, pediatric urology`);
q(T, 3, 'A newborn has bowel contents in a sac covered by membrane at the umbilicus. How does this differ from gastroschisis?',
  ['In omphalocele the bowel is covered by a sac; in gastroschisis it is uncovered beside the cord', 'In omphalocele the bowel is uncovered; in gastroschisis it is inside a sac at the cord', 'Omphalocele affects only the liver, while gastroschisis affects only the bladder', 'There is no difference at all; the two names describe the same abdominal wall defect'],
  ['Omphalocele is a covered herniation through the umbilical ring; gastroschisis is an uncovered defect usually right of the cord.', 'This reverses the two conditions.', 'Both can involve bowel; organs are not split this way.', 'They are distinct defects with different care needs.'],
  'Omphalocele: covered sac at the umbilicus; gastroschisis: exposed bowel beside the cord.', `${F}, pediatric surgery`);
q(T, 3, 'A child has a long-standing severe constipation, and a biopsy shows no nerve cells in the wall of the distal colon. What is the condition?',
  ['Hirschsprung disease (congenital aganglionic megacolon)', 'Meckel’s diverticulum in the distal ileum', 'Intussusception of the ileum into the colon', 'Volvulus (twisting) of the sigmoid colon on its mesentery'],
  ['Without ganglion cells the affected bowel cannot relax, causing functional obstruction; the aganglionic segment is removed.', 'Meckel’s is a remnant in the ileum, often causing bleeding.', 'Intussusception is telescoping of bowel.', 'Volvulus is twisting of bowel.'],
  'Hirschsprung disease: absent ganglion cells in the distal bowel; treated by resecting the aganglionic segment.', `${F}, pediatric surgery`);

// ───────── III.A.4.b Disease processes (9)
T = 'III.A.4.b';
q(T, 1, 'What does "cholelithiasis" mean?',
  ['Gallstones in the gallbladder', 'Inflammation of the gallbladder', 'Stones in the common bile duct', 'Cancer of the gallbladder'],
  ['Chole- (bile) + lith (stone) + -iasis (condition).', 'Inflammation is cholecystitis.', 'Stones in the CBD are choledocholithiasis.', 'Cancer would be a carcinoma.'],
  'Cholelithiasis = gallstones; cholecystitis = inflamed gallbladder; choledocholithiasis = CBD stones.', `${F}, biliary surgery`);
q(T, 2, 'Diverticulitis most often affects which part of the colon?',
  ['The sigmoid colon', 'The cecum', 'The transverse colon', 'The rectum'],
  ['In Western patients, diverticula and diverticulitis occur most often in the sigmoid colon.', 'Right-sided disease is less common in Western populations.', 'The transverse colon is less often affected.', 'The rectum rarely forms diverticula.'],
  'Diverticulitis usually affects the sigmoid colon; complicated cases may need a sigmoid resection.', `${F}, colorectal surgery`);
q(T, 2, 'What is an aneurysm?',
  ['An abnormal bulging of a weakened artery wall', 'A complete blockage of an artery by a clot', 'A tear between the layers of a large vein wall', 'A narrowing of an artery caused by plaque'],
  ['An aneurysm is a localized dilation of an artery caused by a weakened wall; it can rupture.', 'A blockage by a clot is a thrombosis or embolism.', 'Dissections affect arteries, not veins.', 'Narrowing by plaque is stenosis.'],
  'Aneurysm = dilated, weakened artery; AAA is repaired open or by endovascular graft.', `${F}, vascular surgery`);
q(T, 3, 'A patient with cirrhosis vomits large amounts of blood. Why are esophageal varices common in cirrhosis?',
  ['Portal hypertension diverts blood through fragile veins in the lower esophagus', 'Cirrhosis causes stomach acid to erode the esophageal arteries directly', 'The liver stops making bile, so the esophagus is inflamed and bleeds', 'Cirrhosis raises the platelet count, causing clots to form in the esophageal arteries'],
  ['Scarred liver tissue raises portal venous pressure; blood bypasses through collateral veins that dilate in the esophagus and can rupture.', 'Varices are veins, not arteries eroded by acid.', 'Bile production is not the cause of variceal bleeding.', 'Cirrhosis tends to lower platelets, not raise them.'],
  'Cirrhosis → portal hypertension → varices; bleeding is worsened by poor clotting.', `${PATH}, liver disease`);
q(T, 2, 'Which condition causes urinary retention in older men because of non-cancerous growth of the prostate?',
  ['Benign prostatic hyperplasia (BPH)', 'Prostatitis caused by infection', 'Hypospadias present from birth', 'Testicular torsion'],
  ['BPH enlarges the prostate around the urethra, obstructing urine flow; TURP is a common treatment.', 'Prostatitis is inflammation, often infectious.', 'Hypospadias is a congenital urethral defect.', 'Torsion is a twisted testis.'],
  'BPH is benign prostate enlargement that obstructs urine flow.', `${F}, genitourinary surgery`);
q(T, 2, 'What is endometriosis?',
  ['Endometrial tissue growing outside the uterus', 'Infection of the lining of the uterus', 'Overgrowth of the muscle wall of the uterus', 'Cancer of the lining of the uterus'],
  ['Endometrial tissue implants outside the uterus (ovaries, peritoneum), causing pain and infertility.', 'Infection of the lining is endometritis.', 'Benign muscle tumors are fibroids (leiomyomas).', 'Cancer of the lining is endometrial carcinoma.'],
  'Endometriosis is ectopic endometrial tissue, often diagnosed and treated laparoscopically.', `${F}, gynecologic surgery`);
q(T, 1, 'What is atherosclerosis?',
  ['Build-up of fatty plaque in the walls of arteries', 'Inflammation of the veins in the legs', 'Thinning of the bones with age and low estrogen levels', 'A clot in the pulmonary artery'],
  ['Atherosclerosis is plaque formation in artery walls, narrowing them.', 'Vein inflammation is phlebitis.', 'Thinning bones is osteoporosis.', 'A pulmonary clot is a pulmonary embolism.'],
  'Atherosclerosis narrows arteries and underlies coronary, carotid and peripheral arterial disease.', `${PATH}, vascular disease`);
q(T, 3, 'Why can a gallstone stuck at the ampulla of Vater cause pancreatitis?',
  ['It blocks the shared outlet, so pancreatic juice backs up into the pancreas', 'It releases toxins that travel through the blood to the pancreas', 'It stops insulin from reaching the bloodstream from the pancreas', 'It causes the spleen to enlarge and press hard on the tail of the pancreas'],
  ['The CBD and pancreatic duct often share the ampulla; a stone there blocks pancreatic drainage and triggers inflammation.', 'Gallstones do not release toxins.', 'Insulin goes directly into the blood, not through the duct.', 'The spleen is not involved.'],
  'Gallstone pancreatitis: a stone at the ampulla blocks pancreatic drainage.', `${PATH}, pancreatitis`);
q(T, 1, 'Which term describes a sudden, life-threatening blockage of a pulmonary artery, usually by a clot from the legs?',
  ['Pulmonary embolism', 'Pneumothorax', 'Pleural effusion', 'Atelectasis'],
  ['A pulmonary embolism is a clot (usually from a DVT) lodged in the pulmonary arteries.', 'Pneumothorax is air in the pleural space.', 'Pleural effusion is fluid in the pleural space.', 'Atelectasis is collapse of alveoli.'],
  'DVT can lead to pulmonary embolism; SCDs and early ambulation help prevent it.', `${PATH}, thromboembolism`);

// ───────── III.A.4.c Malignancies (7)
T = 'III.A.4.c';
q(T, 1, 'What is the main difference between a benign and a malignant tumor?',
  ['Malignant tumors invade nearby tissue and can spread to distant sites', 'Benign tumors always grow faster than malignant tumors do', 'Malignant tumors are always larger than benign tumors are', 'Benign tumors spread through the lymph nodes to other organs, but more slowly'],
  ['Malignant tumors invade and metastasize; benign tumors stay localized.', 'Benign tumors usually grow more slowly.', 'Size does not define malignancy.', 'Benign tumors do not metastasize.'],
  'Malignant = invasive and able to metastasize; benign = local and usually encapsulated.', `${PATH}, neoplasia`);
q(T, 2, 'What is a carcinoma?',
  ['A malignant tumor arising from epithelial tissue', 'A malignant tumor arising from connective tissue', 'A benign tumor arising from fat tissue', 'A malignant tumor arising from white blood cells'],
  ['Carcinomas arise from epithelium (skin, lining of organs, glands) and are the most common cancers.', 'Connective tissue cancers are sarcomas.', 'A benign fatty tumor is a lipoma.', 'White blood cell cancers are leukemias and lymphomas.'],
  'Carcinoma = epithelial; sarcoma = connective tissue; lipoma = benign fat.', `${PATH}, neoplasia`);
q(T, 2, 'During a breast lumpectomy, the surgeon sends tissue for a frozen section. Why?',
  ['To get a quick diagnosis or margin check while the patient is still in surgery', 'To keep the specimen frozen until the final report is ready next week', 'To kill any cancer cells before the specimen leaves the room', 'To make the specimen smaller so that it fits into the standard specimen container'],
  ['Frozen sections give the pathologist a rapid result that can guide the operation (e.g., clear margins).', 'The specimen is not stored frozen for the final report.', 'Freezing is not a treatment.', 'Size is not the reason.'],
  'Frozen sections are sent fresh (no formalin) for a rapid intraoperative diagnosis.', `${F}, specimen care`);
q(T, 2, 'In TNM staging, what does the "N" describe?',
  ['Spread to regional lymph nodes', 'The number of tumors present', 'The tumor’s nerve involvement', 'How new the tumor is'],
  ['T = size and extent of the primary tumor; N = lymph node involvement; M = distant metastasis.', 'N is not the number of tumors.', 'N is not nerve involvement.', 'N is not about the tumor’s age.'],
  'TNM: Tumor size and extent, Nodes involved, distant Metastasis.', `${PATH}, cancer staging`);
q(T, 3, 'Why does a surgeon change gloves and instruments after removing a tumor before closing?',
  ['To avoid seeding tumor cells into the wound or other tissues', 'To reduce the risk of the patient becoming hypothermic', 'To make sure the final sponge and needle count is correct', 'To save the clean instruments for the next procedure'],
  ['Cancer cells can be carried on gloves and instruments and implant in the wound; clean instruments reduce this risk.', 'Changing instruments does not affect temperature.', 'Counts are separate from this practice.', 'Instruments are not saved for other patients.'],
  'Tumor isolation technique reduces the risk of seeding cancer cells.', `${F}, oncologic surgery`);
q(T, 3, 'Which cancer arises from melanocytes and is known for spreading early through the lymph and blood?',
  ['Malignant melanoma', 'Basal cell carcinoma', 'Lipoma', 'Squamous cell papilloma'],
  ['Melanoma arises from pigment cells and metastasizes early, so wide excision and sentinel node biopsy are used.', 'Basal cell carcinoma rarely metastasizes.', 'A lipoma is a benign fatty tumor.', 'A papilloma is benign.'],
  'Melanoma is an aggressive skin cancer of melanocytes; most -omas are benign, but melanoma and lymphoma are malignant.', `${PATH}, skin cancer`);
q(T, 1, 'What is metastasis?',
  ['Spread of cancer from its original site to distant parts of the body', 'Growth of a benign tumor inside its own capsule', 'Death of tissue caused by a lack of blood supply', 'Healing of a deep wound by filling it with new granulation tissue from below'],
  ['Metastasis is the spread of cancer to distant sites via lymph, blood or body cavities.', 'Encapsulated growth describes benign tumors.', 'Tissue death from lack of blood is necrosis (infarction).', 'Wound filling is granulation.'],
  'Metastasis is the distant spread of cancer through lymph, blood or seeding.', `${PATH}, neoplasia`);

// ───────── III.A.4.d Traumatic injuries (7)
T = 'III.A.4.d';
q(T, 1, 'What is an open (compound) fracture?',
  ['A fracture in which the bone breaks through the skin', 'A fracture in which the bone breaks into many pieces', 'A fracture that only partly breaks the bone', 'A fracture caused by repeated small stresses'],
  ['An open fracture communicates with the outside, so infection risk is high and urgent debridement is needed.', 'Many pieces is a comminuted fracture.', 'A partial break (in children) is a greenstick fracture.', 'Repeated stress causes a stress fracture.'],
  'Open fractures need urgent irrigation, debridement and antibiotics.', `${F}, orthopedic trauma`);
q(T, 2, 'Which type of fracture is typical in children, where the bone bends and cracks on one side only?',
  ['Greenstick fracture', 'Comminuted fracture', 'Compression fracture', 'Spiral fracture'],
  ['Children’s flexible bones can bend and partly break, like a green twig.', 'Comminuted fractures have multiple fragments.', 'Compression fractures crush vertebral bodies.', 'Spiral fractures come from twisting forces.'],
  'Greenstick fractures occur in children’s flexible bones.', `${F}, orthopedic trauma`);
q(T, 3, 'After a crush injury to the lower leg, the patient has severe pain on passive toe movement and a tense calf. Which emergency procedure may be needed?',
  ['Fasciotomy to relieve pressure in the muscle compartments', 'Above-knee amputation to remove the injured muscle', 'Skin grafting to cover the bruised area of the leg', 'Arthroscopy of the knee joint to look for any torn cartilage'],
  ['These are signs of compartment syndrome; fasciotomy opens the fascia to restore blood flow.', 'Amputation is not the first treatment.', 'Grafting comes later, if at all, after fasciotomy wounds.', 'The problem is in the leg compartments, not the knee joint.'],
  'Compartment syndrome is treated urgently with fasciotomy.', `${F}, orthopedic trauma`);
q(T, 3, 'A trauma patient has left upper quadrant pain, left lower rib fractures and falling blood pressure. Which organ is most likely injured?',
  ['The spleen', 'The appendix', 'The gallbladder', 'The sigmoid colon'],
  ['The spleen lies under the left lower ribs and is the organ most often injured in blunt abdominal trauma.', 'The appendix is in the right lower quadrant.', 'The gallbladder is in the right upper quadrant.', 'The sigmoid colon is in the left lower quadrant.'],
  'Left lower rib fractures with hypotension suggest splenic injury.', `${F}, trauma surgery`);
q(T, 2, 'What happens in a tension pneumothorax?',
  ['Air builds up in the pleural space, collapsing the lung and shifting the mediastinum', 'Blood builds up in the pericardium and stops the heart from filling', 'Fluid builds up in the alveoli and blocks the exchange of gases', 'The diaphragm ruptures and the bowel and stomach move up into the left side of the chest'],
  ['Air enters but cannot leave the pleural space, pressing on the lung, heart and great vessels; it needs immediate decompression.', 'That is cardiac tamponade.', 'That is pulmonary edema.', 'That is a diaphragmatic rupture.'],
  'Tension pneumothorax needs immediate needle decompression and a chest tube.', `${F}, thoracic trauma`);
q(T, 2, 'Using the "rule of nines" for an adult, about what percentage of body surface is one whole arm?',
  ['9%', '18%', '1%', '36%'],
  ['Each arm is about 9% of total body surface area in an adult.', 'Each leg, and the front or back of the trunk, is 18%.', 'The perineum is about 1%.', 'The whole trunk (front and back) is 36%.'],
  'Rule of nines (adult): head 9, each arm 9, each leg 18, front trunk 18, back trunk 18, perineum 1.', `${F}, burn surgery`);
q(T, 1, 'Which injury type is caused by a knife or gunshot, as opposed to a car crash or fall?',
  ['Penetrating trauma', 'Blunt trauma', 'Thermal injury', 'Crush injury'],
  ['Penetrating trauma breaks the skin and enters tissue, as with stab and gunshot wounds.', 'Car crashes and falls cause blunt trauma.', 'Thermal injuries are burns.', 'Crush injuries come from compression.'],
  'Trauma is penetrating (knife, bullet) or blunt (crash, fall).', `${F}, trauma surgery`);

write('anatomy-b6');
