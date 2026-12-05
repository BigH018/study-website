// Run from repo root: node scripts/authoring/anatomy-cards.mjs content-batches
// Anatomy flashcards (→ ~150; ANA-F-0001..0003 exist: Calot’s triangle, -ostomy, sciatic nerve in posterior hip approach).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'anatomy', subtopic, kind, front, back, ...(extra ? { extra } : {}) });

// ── III.A.1 Terminology: suffixes
const S = 'III.A.1';
c(S, 'term', '-ectomy', 'Surgical removal (appendectomy).');
c(S, 'term', '-otomy', 'Cutting into (laparotomy, craniotomy).');
c(S, 'term', '-plasty', 'Surgical repair or reshaping (arthroplasty, rhinoplasty).');
c(S, 'term', '-rrhaphy', 'Suturing or surgical repair (herniorrhaphy).');
c(S, 'term', '-pexy', 'Surgical fixation (orchiopexy, nephropexy).');
c(S, 'term', '-scopy', 'Visual examination with a scope (laparoscopy, arthroscopy).');
c(S, 'term', '-centesis', 'Puncture to remove fluid (amniocentesis, thoracentesis).');
c(S, 'term', '-desis', 'Binding or fusion (arthrodesis).');
c(S, 'term', '-lysis', 'Loosening, freeing or breaking down (adhesiolysis).');
c(S, 'term', '-tripsy', 'Crushing (lithotripsy).');
c(S, 'term', '-itis', 'Inflammation (appendicitis, cholecystitis).');
c(S, 'term', '-algia', 'Pain (neuralgia, arthralgia).');
c(S, 'term', '-emia', 'Blood condition (anemia, hyperkalemia).');
c(S, 'term', '-megaly', 'Enlargement (splenomegaly, hepatomegaly).');
c(S, 'term', '-stenosis', 'Narrowing (pyloric stenosis, aortic stenosis).');
c(S, 'term', '-gram / -graphy', 'A recorded image / the process of recording it (angiogram, cholangiography).');
// prefixes and roots
c(S, 'term', 'chole- / cholecyst-', 'Bile / gallbladder.');
c(S, 'term', 'choledocho-', 'Common bile duct (choledocholithiasis).');
c(S, 'term', 'hepat-', 'Liver.');
c(S, 'term', 'nephr- / ren-', 'Kidney.');
c(S, 'term', 'cyst- / vesic-', 'Bladder or sac.');
c(S, 'term', 'hyster- / metr-', 'Uterus.');
c(S, 'term', 'oophor-', 'Ovary.');
c(S, 'term', 'salping-', 'Fallopian tube (or eustachian tube).');
c(S, 'term', 'orchi- / orchid-', 'Testis.');
c(S, 'term', 'colp-', 'Vagina (colporrhaphy).');
c(S, 'term', 'arthr-', 'Joint.');
c(S, 'term', 'chondr-', 'Cartilage.');
c(S, 'term', 'oste-', 'Bone.');
c(S, 'term', 'thorac-', 'Chest.');
c(S, 'term', 'lapar-', 'Abdomen (flank).');
c(S, 'term', 'crani-', 'Skull.');
c(S, 'term', 'angi- / vas-', 'Vessel.');
c(S, 'term', 'hemi-', 'Half (hemicolectomy). Do not confuse with hem-/hemat- = blood.');
c(S, 'term', 'peri-', 'Around (pericardium).');
c(S, 'term', 'trans-', 'Across or through (transurethral).');
// abbreviations
c(S, 'term', 'ORIF', 'Open reduction and internal fixation.');
c(S, 'term', 'TURP', 'Transurethral resection of the prostate.');
c(S, 'term', 'CABG', 'Coronary artery bypass graft.');
c(S, 'term', 'I&D', 'Incision and drainage.');
c(S, 'term', 'EBL', 'Estimated blood loss.');
c(S, 'term', 'D&C', 'Dilation and curettage.');
c(S, 'term', 'TAH-BSO', 'Total abdominal hysterectomy with bilateral salpingo-oophorectomy.');
c(S, 'term', 'AAA', 'Abdominal aortic aneurysm.');

// ── III.A.2.a / 3.a General
c('III.A.2.a', 'fact', 'Body planes', 'Sagittal = right/left; frontal (coronal) = front/back; transverse = top/bottom.');
c('III.A.2.a', 'term', 'Proximal / distal', 'Closer to / farther from the trunk or point of origin.');
c('III.A.2.a', 'term', 'Medial / lateral', 'Toward / away from the midline.');
c('III.A.2.a', 'term', 'Anterior (ventral) / posterior (dorsal)', 'Front / back of the body.');
c('III.A.2.a', 'fact', 'Abdominal quadrants', 'RUQ liver, gallbladder · LUQ spleen, stomach · RLQ appendix, cecum · LLQ sigmoid colon.');
c('III.A.2.a', 'fact', 'Midline laparotomy layers', 'Skin → subcutaneous tissue → linea alba → preperitoneal fat → peritoneum.');
c('III.A.2.a', 'term', 'Retroperitoneal organs', 'Kidneys, ureters, adrenals, pancreas (mostly), most of the duodenum, aorta, IVC.');
c('III.A.2.a', 'term', 'Parietal / visceral', 'Serous layer lining the cavity wall / covering the organs.');
c('III.A.3.a', 'term', 'Homeostasis', 'Keeping the internal environment stable, mostly by negative feedback.');
c('III.A.3.a', 'fact', 'Four tissue types', 'Epithelial, connective, muscle, nervous.');

// ── Cardiovascular
c('III.A.2.b', 'fact', 'Blood flow through the heart', 'RA → tricuspid → RV → pulmonary valve → lungs → pulmonary veins → LA → mitral → LV → aortic valve → aorta.');
c('III.A.2.b', 'fact', 'Coronary arteries', 'Left main → LAD + circumflex. RCA → (usually) posterior descending. Coronary sinus drains to the RA.');
c('III.A.2.b', 'fact', 'Common CABG conduits', 'Left internal mammary (thoracic) artery to the LAD; great saphenous vein; radial artery.');
c('III.A.2.b', 'fact', 'Conduction system', 'SA node → AV node → bundle of His → bundle branches → Purkinje fibers.');
c('III.A.2.b', 'term', 'Chordae tendineae', 'Cords tying AV valve leaflets to papillary muscles; rupture → mitral regurgitation.');
c('III.A.2.b', 'fact', 'Heart wall layers', 'Endocardium → myocardium → epicardium; pericardial sac around it.');
c('III.A.3.b', 'fact', 'Cardiac output', 'HR × stroke volume ≈ 5 L/min at rest.');
c('III.A.3.b', 'fact', 'ECG waves', 'P = atrial depolarization; QRS = ventricular depolarization; T = ventricular repolarization.');
c('III.A.3.b', 'term', 'Preload / afterload', 'Ventricular stretch from filling / resistance the ventricle pumps against.');
c('III.A.3.b', 'term', 'Cardioplegia', 'Cold, potassium-rich solution that arrests the heart in diastole during bypass.');

// ── Peripheral vascular
c('III.A.2.k', 'fact', 'Aortic bifurcation', 'About L4 → common iliacs → internal and external iliacs.');
c('III.A.2.k', 'fact', 'Leg arteries', 'External iliac → common femoral (below inguinal ligament) → superficial femoral → popliteal → anterior tibial, posterior tibial, peroneal.');
c('III.A.2.k', 'fact', 'Carotid arteries', 'Common carotid → internal (brain, no neck branches) + external (face, neck).');
c('III.A.2.k', 'fact', 'Great saphenous vein', 'Longest vein; runs up the medial leg from in front of the medial malleolus.');
c('III.A.2.k', 'fact', 'Artery wall layers', 'Tunica intima (plaque here) → media (muscle) → adventitia (outer).');
c('III.A.3.k', 'fact', 'Venous return from the legs', 'Valves + calf muscle pump; immobility → stasis → DVT.');
c('III.A.3.k', 'fact', 'Acute limb ischemia – 6 Ps', 'Pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia (cold).');

// ── Pulmonary
c('III.A.2.l', 'fact', 'Lung lobes', 'Right 3 (upper, middle, lower); left 2 (upper with lingula, lower).');
c('III.A.2.l', 'fact', 'Right main bronchus', 'Shorter, wider, more vertical → aspirated objects usually go right.');
c('III.A.2.l', 'term', 'Carina', 'Ridge at the tracheal bifurcation (≈ T4–T5, sternal angle).');
c('III.A.2.l', 'fact', 'Phrenic nerve', 'C3, 4, 5 keeps the diaphragm alive.');
c('III.A.3.l', 'term', 'Surfactant', 'Lowers alveolar surface tension so alveoli do not collapse.');
c('III.A.3.l', 'fact', 'Drive to breathe', 'Mainly rising CO₂ (and falling pH), sensed by chemoreceptors.');
c('III.A.3.l', 'fact', 'Chest tube with water seal', 'Removes air and fluid, restores negative pleural pressure; the water seal stops air returning.');

// ── GI
c('III.A.2.c', 'fact', 'Biliary tree', 'R + L hepatic ducts → common hepatic duct; + cystic duct → CBD → ampulla of Vater (2nd part of duodenum).');
c('III.A.2.c', 'term', 'Portal triad', 'Hepatic artery, portal vein, common bile duct (in the hepatoduodenal ligament; Pringle clamp).');
c('III.A.2.c', 'term', 'Ligament of Treitz', 'Marks the duodenojejunal junction.');
c('III.A.2.c', 'fact', 'Finding the appendix', 'Follow the taeniae coli: they meet at the appendix base on the cecum.');
c('III.A.2.c', 'term', 'McBurney’s point', '1/3 of the way from the right ASIS to the umbilicus.');
c('III.A.2.c', 'fact', 'Gut arteries', 'Celiac = foregut (stomach, liver, spleen); SMA = midgut; IMA = hindgut.');
c('III.A.2.c', 'fact', 'Colon order', 'Cecum → ascending → hepatic flexure → transverse → splenic flexure → descending → sigmoid → rectum.');
c('III.A.3.c', 'fact', 'Bile', 'Made in the liver, stored in the gallbladder; emulsifies fat. CCK makes the gallbladder contract.');
c('III.A.3.c', 'fact', 'Vitamin B12', 'Needs intrinsic factor (stomach parietal cells); absorbed in the terminal ileum.');
c('III.A.3.c', 'fact', 'Pancreatic islets', 'Beta cells → insulin; alpha cells → glucagon. Acinar cells → digestive enzymes.');

// ── GU
c('III.A.2.d', 'fact', 'Ureter and uterine artery', '"Water under the bridge": the ureter passes under the uterine artery.');
c('III.A.2.d', 'fact', 'Renal hilum (front to back)', 'Vein, Artery, Pelvis (VAP).');
c('III.A.2.d', 'term', 'Trigone', 'Bladder triangle between the 2 ureteral orifices and the urethral opening.');
c('III.A.2.d', 'fact', 'Male urethra', 'Prostatic → membranous → spongy (penile).');
c('III.A.2.d', 'fact', 'Kidney position', 'Retroperitoneal, T12–L3; right a little lower (liver). Adrenals on top.');
c('III.A.3.d', 'fact', 'Minimum urine output', '≈ 0.5 mL/kg/hr (about 30 mL/hr in an adult).');
c('III.A.3.d', 'term', 'ADH', 'Antidiuretic hormone: kidneys reabsorb more water → less, more concentrated urine.');
c('III.A.3.d', 'term', 'Renin–angiotensin–aldosterone', 'Low renal perfusion → vasoconstriction + salt/water retention → BP rises.');

// ── Reproductive
c('III.A.2.m', 'fact', 'Fallopian tube parts', 'Fimbriae/infundibulum → ampulla (fertilization; most ectopics) → isthmus → interstitial.');
c('III.A.2.m', 'term', 'Infundibulopelvic ligament', 'Carries the ovarian vessels.');
c('III.A.2.m', 'term', 'Pouch of Douglas', 'Rectouterine pouch: lowest point of the female peritoneal cavity.');
c('III.A.2.m', 'fact', 'Spermatic cord contents', 'Vas deferens, testicular artery, pampiniform plexus, nerves, lymphatics.');
c('III.A.3.m', 'term', 'hCG', 'Made by the placenta; detected by pregnancy tests.');
c('III.A.3.m', 'term', 'Oxytocin', 'Contracts the uterus (labor, after delivery); positive feedback.');

// ── Neuro
c('III.A.2.h', 'fact', 'Meninges', 'Dura → arachnoid → pia ("DAP"); CSF in the subarachnoid space.');
c('III.A.2.h', 'fact', 'Epidural vs subdural hematoma', 'Epidural: middle meningeal artery, lucid interval. Subdural: bridging veins, slower.');
c('III.A.2.h', 'fact', 'End of the spinal cord', 'About L1–L2 (conus); cauda equina below; LP at L3–L4 / L4–L5.');
c('III.A.2.h', 'fact', 'Nerve counts', '12 pairs of cranial nerves; 31 pairs of spinal nerves.');
c('III.A.2.h', 'fact', 'Nerves at risk', 'Thyroidectomy: recurrent laryngeal. Parotidectomy: facial (VII). Carpal tunnel: median.');
c('III.A.2.h', 'term', 'Cerebellum', 'Coordination, balance, smooth movement.');
c('III.A.3.h', 'term', 'Medulla oblongata', 'Vital centers: breathing, heart rate, blood pressure.');
c('III.A.3.h', 'fact', 'Autonomic nervous system', 'Sympathetic = fight or flight. Parasympathetic (vagus) = rest and digest, slows the heart.');
c('III.A.3.h', 'fact', 'Raised intracranial pressure', 'Rigid skull → less cerebral perfusion → herniation risk.');

// ── Eye
c('III.A.2.i', 'fact', 'Eye layers', 'Outer: cornea, sclera. Middle (uvea): choroid, ciliary body, iris. Inner: retina.');
c('III.A.2.i', 'fact', 'Aqueous humor', 'Made by the ciliary body; drains through the canal of Schlemm.');
c('III.A.2.i', 'fact', 'Extraocular muscles', '6 per eye: 4 recti + 2 obliques.');
c('III.A.2.i', 'term', 'Cataract', 'Clouded lens; removed and replaced with an intraocular lens.');
c('III.A.3.i', 'term', 'Oculocardiac reflex', 'Traction on eye muscles or pressure on the globe → vagal bradycardia.');
c('III.A.3.i', 'term', 'Glaucoma', 'Raised intraocular pressure damaging the optic nerve.');

// ── ENT
c('III.A.2.j', 'fact', 'Ossicles', 'Malleus, incus, stapes.');
c('III.A.2.j', 'term', 'Eustachian tube', 'Connects the middle ear to the nasopharynx; equalizes pressure.');
c('III.A.2.j', 'term', 'Cricoid cartilage', 'Only complete cartilage ring in the airway.');
c('III.A.2.j', 'fact', 'Tonsils', 'Palatine (tonsillectomy), pharyngeal = adenoids, lingual (tongue base).');
c('III.A.2.j', 'fact', 'Paranasal sinuses', 'Maxillary (largest), frontal, ethmoid, sphenoid.');
c('III.A.2.j', 'fact', 'Inner ear', 'Cochlea = hearing; vestibule and semicircular canals = balance.');
c('III.A.3.j', 'fact', 'After thyroidectomy: tingling, cramps', 'Hypocalcemia from parathyroid injury.');

// ── Skeletal
c('III.A.2.n', 'fact', 'Bones in the adult', '206.');
c('III.A.2.n', 'fact', 'Vertebrae', '7 cervical, 12 thoracic, 5 lumbar, sacrum, coccyx.');
c('III.A.2.n', 'term', 'Atlas / axis', 'C1 holds the skull / C2 has the dens for rotation.');
c('III.A.2.n', 'fact', 'Long bone parts', 'Diaphysis (shaft), epiphyses (ends), metaphysis, periosteum, medullary cavity.');
c('III.A.2.n', 'term', 'Acetabulum', 'Hip socket (ilium + ischium + pubis).');
c('III.A.2.n', 'term', 'ACL / PCL', 'Stops the tibia sliding forward / backward on the femur.');
c('III.A.2.n', 'term', 'Scaphoid fracture', 'Snuffbox pain; risk of avascular necrosis and nonunion.');
c('III.A.2.n', 'term', 'Patella', 'Largest sesamoid bone, in the quadriceps tendon.');
c('III.A.3.n', 'fact', 'Bone cells', 'Osteoblasts build; osteoclasts resorb.');
c('III.A.3.n', 'fact', 'Fracture healing', 'Hematoma → soft callus → hard callus → remodeling.');

// ── Muscular
c('III.A.2.g', 'fact', 'Rotator cuff (SITS)', 'Supraspinatus, infraspinatus, teres minor, subscapularis.');
c('III.A.2.g', 'fact', 'Tendon vs ligament', 'Tendon: muscle to bone. Ligament: bone to bone.');
c('III.A.2.g', 'fact', 'Knee movers', 'Quadriceps extend; hamstrings flex.');
c('III.A.2.g', 'fact', 'Lateral abdominal wall (outside in)', 'External oblique → internal oblique → transversus abdominis.');
c('III.A.3.g', 'fact', 'Neuromuscular junction', 'Acetylcholine triggers contraction; paralytics block it.');
c('III.A.3.g', 'fact', 'Muscle contraction trigger', 'Calcium from the sarcoplasmic reticulum (uncontrolled in MH).');

// ── Integumentary
c('III.A.2.e', 'fact', 'Skin layers', 'Epidermis → dermis → hypodermis (subcutaneous).');
c('III.A.2.e', 'fact', 'Skin graft thickness', 'Split: epidermis + part of dermis. Full: epidermis + all dermis.');
c('III.A.2.e', 'term', 'Langer’s lines', 'Cleavage lines; incisions along them scar less.');
c('III.A.2.e', 'fact', 'Burn depth', 'Superficial: epidermis. Partial-thickness: into dermis. Full-thickness: through dermis.');
c('III.A.3.e', 'fact', 'Wound healing phases', 'Inflammatory → proliferative → maturation (remodeling).');
c('III.A.3.e', 'fact', 'Healing by intention', '1st: closed at once. 2nd: left open to granulate. 3rd: delayed primary closure.');

// ── Lymphatic
c('III.A.2.f', 'term', 'Sentinel lymph node', 'First node(s) a tumor drains to; found with dye or tracer.');
c('III.A.2.f', 'term', 'Thoracic duct', 'From the cisterna chyli to the left subclavian vein.');
c('III.A.3.f', 'term', 'Lymphedema', 'Swelling after lymph drainage is disrupted (e.g. axillary dissection).');
c('III.A.3.f', 'fact', 'After splenectomy', 'Vaccinate against pneumococcus, meningococcus, H. influenzae (encapsulated bacteria).');

// ── Pathology
c('III.A.4.a', 'fact', 'Indirect vs direct inguinal hernia', 'Indirect: lateral to inferior epigastric vessels, through the deep ring. Direct: medial, Hesselbach’s triangle.');
c('III.A.4.a', 'term', 'Pyloric stenosis', 'Infant, projectile vomiting, olive mass → pyloromyotomy.');
c('III.A.4.a', 'term', 'Hypospadias / epispadias', 'Urethral opening on the ventral / dorsal penis.');
c('III.A.4.a', 'term', 'Omphalocele vs gastroschisis', 'Covered sac at the umbilicus vs uncovered bowel beside the cord.');
c('III.A.4.a', 'term', 'Hirschsprung disease', 'No ganglion cells in distal colon → functional obstruction.');
c('III.A.4.b', 'term', 'Cholelithiasis / cholecystitis / choledocholithiasis', 'Gallstones / inflamed gallbladder / stones in the CBD.');
c('III.A.4.b', 'term', 'Aneurysm', 'Bulging of a weakened artery wall.');
c('III.A.4.b', 'term', 'BPH', 'Benign prostatic hyperplasia → urinary obstruction; TURP.');
c('III.A.4.b', 'term', 'Endometriosis', 'Endometrial tissue outside the uterus.');
c('III.A.4.b', 'fact', 'Esophageal varices', 'Cirrhosis → portal hypertension → dilated esophageal veins that can bleed.');
c('III.A.4.c', 'fact', 'Benign vs malignant', 'Malignant: invades and metastasizes. Benign: local, often encapsulated.');
c('III.A.4.c', 'fact', 'Carcinoma vs sarcoma', 'Epithelial origin vs connective-tissue origin.');
c('III.A.4.c', 'term', 'TNM', 'Tumor size/extent, Nodes, Metastasis.');
c('III.A.4.c', 'term', 'Frozen section', 'Fresh tissue (no formalin) for a rapid diagnosis during surgery.');
c('III.A.4.d', 'term', 'Open (compound) fracture', 'Bone communicates with the outside; urgent debridement and antibiotics.');
c('III.A.4.d', 'term', 'Greenstick fracture', 'Incomplete fracture in a child’s flexible bone.');
c('III.A.4.d', 'term', 'Compartment syndrome', 'Rising pressure in a muscle compartment → fasciotomy.');
c('III.A.4.d', 'fact', 'Rule of nines (adult)', 'Head 9, each arm 9, each leg 18, front trunk 18, back trunk 18, perineum 1.');
c('III.A.4.d', 'term', 'Tension pneumothorax', 'Trapped pleural air shifts the mediastinum → needle decompression, chest tube.');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'anatomy-cards.json'), JSON.stringify(cards, null, 2));
const per = {}; for (const x of cards) per[x.subtopic] = (per[x.subtopic] ?? 0) + 1;
console.log(`${cards.length} cards →`, JSON.stringify(per));
