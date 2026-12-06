// Run from repo root: node scripts/authoring/anatomy-b8.mjs content-batches
// Anatomy batch 8 (bank doubling): III.A.2.f lymphatic (4), g muscular (6), h neuro (9), i eye (5), j ENT (6),
// k peripheral vascular (6), l pulmonary (6), m reproductive (7), n skeletal (11).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json', initialKeys: [64, 65, 65, 65] });
const A = (topic) => `Tortora – Principles of Anatomy and Physiology, ${topic}`;
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;

// ───────── III.A.2.f Lymphatic (4)
let N = 'III.A.2.f';
q(N, 3, 'In an axillary node dissection, how are the lymph node levels defined?',
  ['By their position relative to the pectoralis minor muscle', 'By their distance from the nipple, measured in centimeters', 'By their size on the preoperative mammogram images', 'By the order in which the surgeon happens to find them'],
  ['Level I is lateral, level II behind and level III medial to the pectoralis minor.', 'Distance from the nipple doesn’t define levels.', 'Imaging size doesn’t define levels.', 'Levels are anatomic, not by order found.'],
  'Axillary levels I–III are defined by the pectoralis minor.', F('breast surgery'));
q(N, 2, 'Where is the thymus located?',
  ['In the anterior mediastinum, behind the sternum', 'In the posterior abdomen, beside the two kidneys', 'In the neck, wrapped around the front of the trachea', 'In the pelvis, next to the iliac vessels'],
  ['The thymus lies behind the upper sternum in the anterior mediastinum.', 'That is near the adrenals.', 'That describes the thyroid.', 'Pelvic nodes lie there, not the thymus.'],
  'Thymus: anterior mediastinum; site of T-cell maturation; removed by thymectomy.', A('lymphatic system'));
q(N, 3, 'After an extensive retroperitoneal or esophageal dissection, milky fluid drains from the wound. Which structure was likely injured?',
  ['The thoracic duct or cisterna chyli', 'The common bile duct or cystic duct', 'The ureter or renal pelvis', 'The pancreatic duct or ampulla'],
  ['Milky chyle comes from injury to the thoracic duct or its origin, the cisterna chyli.', 'Bile is green-brown.', 'Urine is clear yellow.', 'Pancreatic fluid is clear.'],
  'Chyle leak: milky fluid from the thoracic duct or cisterna chyli.', A('lymphatic system'));
q(N, 2, 'Where do the palatine tonsils sit?',
  ['Between the palatoglossal and palatopharyngeal arches', 'In the nasopharynx, above the soft palate and uvula', 'At the base of the tongue, behind the epiglottis', 'In the middle ear cavity, beside the eustachian tube'],
  ['The palatine tonsils lie in the tonsillar fossa between the two arches (pillars).', 'Nasopharyngeal tissue is the adenoids.', 'That is the lingual tonsil area.', 'There are no tonsils in the middle ear.'],
  'Tonsils: palatine (fossa between the pillars), pharyngeal (adenoids), lingual (tongue base).', A('lymphatic system'));

// ───────── III.A.2.g Muscular (6)
N = 'III.A.2.g';
q(N, 1, 'Which muscle group flexes (bends) the knee?',
  ['The hamstrings', 'The quadriceps', 'The adductors', 'The gluteals'],
  ['The hamstrings on the back of the thigh flex the knee.', 'The quadriceps extend the knee.', 'Adductors pull the thigh inward.', 'Gluteals mainly move the hip.'],
  'Thigh: quadriceps extend the knee, hamstrings flex it.', A('muscles of the thigh'));
q(N, 2, 'Which back muscle is often used as a flap for breast reconstruction?',
  ['Latissimus dorsi', 'Upper trapezius', 'Rhomboid major', 'Erector spinae group'],
  ['The latissimus dorsi flap can be rotated around to the chest.', 'The trapezius isn’t the usual breast flap.', 'The rhomboids are small and deep.', 'Erector spinae support the spine.'],
  'Breast reconstruction flaps: latissimus dorsi, TRAM/DIEP (abdominal tissue).', F('plastic surgery'));
q(N, 3, 'In a modified radical mastectomy, which muscle is preserved?',
  ['The pectoralis major', 'The deltoid muscle', 'The serratus posterior', 'The rectus abdominis'],
  ['A modified radical mastectomy removes the breast and axillary nodes but keeps the pectoralis major.', 'The deltoid isn’t in the field.', 'Serratus posterior is on the back.', 'The rectus is in the abdomen.'],
  'Radical mastectomy removed the pectoral muscles; modified radical preserves the pectoralis major.', F('breast surgery'));
q(N, 2, 'Along which muscle’s front border is the incision for a carotid endarterectomy often made?',
  ['The sternocleidomastoid', 'The platysma muscle only', 'The upper trapezius muscle', 'The anterior scalene muscles'],
  ['The incision follows the anterior border of the sternocleidomastoid, which is then retracted.', 'The platysma is divided, not followed.', 'The trapezius is posterior.', 'The scalenes are deep and lateral.'],
  'SCM: key neck landmark; the carotid sheath lies beneath its anterior border.', F('peripheral vascular surgery'));
q(N, 3, 'In the deltopectoral approach to the shoulder, which vein is found in the groove between the two muscles?',
  ['The cephalic vein', 'The basilic vein', 'The axillary vein', 'The brachial vein'],
  ['The cephalic vein runs in the deltopectoral groove and is protected or retracted.', 'The basilic vein is on the medial arm.', 'The axillary vein is deeper in the axilla.', 'Brachial veins run with the brachial artery.'],
  'Deltopectoral groove: between deltoid and pectoralis major, containing the cephalic vein.', F('orthopedic surgery'));
q(N, 2, 'Which muscle is the strongest flexor of the hip?',
  ['The iliopsoas', 'The gluteus maximus', 'The hamstrings', 'The gastrocnemius'],
  ['The iliopsoas (iliacus and psoas major) is the main hip flexor.', 'The gluteus maximus extends the hip.', 'Hamstrings extend the hip and flex the knee.', 'The gastrocnemius works at the ankle and knee.'],
  'Hip flexion: iliopsoas. Hip extension: gluteus maximus and hamstrings.', A('muscles of the hip'));

// ───────── III.A.2.h Neurological (9)
N = 'III.A.2.h';
q(N, 2, 'Where is the ulnar nerve most exposed to pressure at the elbow?',
  ['Behind the medial epicondyle', 'In front of the lateral epicondyle', 'Over the olecranon tip', 'Inside the antecubital fossa'],
  ['The ulnar nerve runs in the groove behind the medial epicondyle (“funny bone”).', 'The radial side is lateral.', 'The olecranon is the point of the elbow, not the nerve groove.', 'The median nerve and brachial artery are in the antecubital fossa.'],
  'Ulnar nerve: cubital tunnel behind the medial epicondyle; pad elbows.', A('peripheral nerves'));
q(N, 2, 'Which spinal nerve roots form the brachial plexus?',
  ['C5 through T1', 'C1 through C4', 'T2 through T6', 'L1 through L4'],
  ['The brachial plexus is formed by C5–T1.', 'C1–C4 form the cervical plexus.', 'T2–T6 are intercostal nerves.', 'L1–L4 form the lumbar plexus.'],
  'Plexuses: cervical C1–4, brachial C5–T1, lumbar L1–4, sacral L4–S4.', A('spinal nerves'));
q(N, 1, 'How many pairs of spinal nerves are there?',
  ['31', '12', '24', '33'],
  ['There are 31 pairs: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.', '12 is the number of cranial nerve pairs.', '24 is the number of movable vertebrae.', '33 is roughly the number of vertebrae.'],
  '31 spinal nerve pairs; note 8 cervical nerves but 7 cervical vertebrae.', A('spinal nerves'));
q(N, 2, 'What is the circle of Willis?',
  ['A ring of arteries at the base of the brain', 'A ring of veins that drains the spinal cord', 'A group of nerves surrounding the heart', 'A loop of lymph vessels running in the neck'],
  ['The circle of Willis links the carotid and vertebrobasilar systems at the brain’s base; aneurysms often form here.', 'It is arterial, not venous.', 'It isn’t neural.', 'It isn’t lymphatic.'],
  'Circle of Willis: arterial anastomosis at the base of the brain.', A('blood supply of the brain'));
q(N, 2, 'Which cranial nerve runs in the carotid sheath and must be protected in a carotid endarterectomy?',
  ['The vagus nerve (CN X)', 'The olfactory nerve (CN I)', 'The trochlear nerve (CN IV)', 'The abducens nerve (CN VI)'],
  ['The vagus runs in the carotid sheath with the carotid artery and jugular vein.', 'CN I is in the nose.', 'CN IV moves the eye.', 'CN VI moves the eye.'],
  'Carotid sheath: common/internal carotid, internal jugular vein, vagus nerve.', F('peripheral vascular surgery'));
q(N, 3, 'During a carotid endarterectomy, the surgeon protects a nerve crossing the carotid arteries higher in the neck. Injury would cause the tongue to deviate. Which nerve is it?',
  ['The hypoglossal nerve (CN XII)', 'The glossopharyngeal nerve (CN IX)', 'The accessory nerve (CN XI)', 'The facial nerve (CN VII)'],
  ['The hypoglossal nerve crosses the internal and external carotids and moves the tongue.', 'CN IX gives taste and sensation to the back of the tongue, not movement.', 'CN XI supplies the SCM and trapezius.', 'CN VII moves the face.'],
  'CEA nerves at risk: vagus, recurrent laryngeal (via vagus), hypoglossal, marginal mandibular.', F('peripheral vascular surgery'));
q(N, 2, 'What is the cauda equina?',
  ['The bundle of nerve roots below the end of the spinal cord', 'The membrane covering that surrounds the spinal cord and brain', 'The bony canal through the sacrum and coccyx', 'The space where the CSF is produced inside the brain'],
  ['Below L1–L2 the canal holds nerve roots that look like a horse’s tail.', 'That describes the meninges.', 'That is the sacral canal.', 'CSF is made by the choroid plexus.'],
  'Cauda equina: lumbar and sacral nerve roots below the conus medullaris.', A('spinal cord'));
q(N, 2, 'Where is the pituitary gland located?',
  ['In the sella turcica of the sphenoid bone', 'In the foramen magnum of the occipital bone', 'In the mastoid air cells of the temporal bone', 'In the frontal sinus, behind the forehead'],
  ['The pituitary sits in the sella turcica, reached through the sphenoid sinus in transsphenoidal surgery.', 'The foramen magnum carries the spinal cord.', 'Mastoid cells are behind the ear.', 'The frontal sinus is in front.'],
  'Pituitary: sella turcica; transsphenoidal approach through the nose and sphenoid sinus.', A('endocrine system'));
q(N, 3, 'During an axillary dissection, injury to which nerve causes a “winged” scapula?',
  ['The long thoracic nerve', 'The musculocutaneous nerve', 'The axillary nerve', 'The intercostobrachial nerve'],
  ['The long thoracic nerve supplies the serratus anterior; injury lets the scapula wing.', 'The musculocutaneous supplies the biceps.', 'The axillary nerve supplies the deltoid.', 'The intercostobrachial is sensory to the inner arm.'],
  'Axillary dissection nerves: long thoracic (serratus anterior), thoracodorsal (latissimus), intercostobrachial (sensation).', F('breast surgery'));

// ───────── III.A.2.i Ophthalmic (5)
N = 'III.A.2.i';
q(N, 1, 'Which is the tough white outer layer of the eye?',
  ['The sclera', 'The retina', 'The choroid', 'The conjunctiva'],
  ['The sclera is the white, fibrous outer coat.', 'The retina is the inner nerve layer.', 'The choroid is the vascular middle layer.', 'The conjunctiva is a thin membrane over the sclera.'],
  'Eye layers: fibrous (sclera, cornea), vascular (choroid, ciliary body, iris), neural (retina).', A('eye'));
q(N, 1, 'What does the iris do?',
  ['It controls the size of the pupil', 'It focuses light onto the retina', 'It makes the aqueous humor fluid', 'It turns light into nerve signals'],
  ['The iris muscles widen or narrow the pupil.', 'The lens and cornea focus light.', 'The ciliary body makes aqueous humor.', 'The retina converts light.'],
  'Iris: colored part; adjusts the pupil to control light.', A('eye'));
q(N, 2, 'What fills the space behind the lens and is removed in a vitrectomy?',
  ['The vitreous humor', 'The aqueous humor', 'The precorneal tear film', 'The vascular choroid layer'],
  ['The gel-like vitreous fills the posterior cavity of the eye.', 'Aqueous fills the front chambers.', 'Tears are on the surface.', 'The choroid is a layer, not a filling.'],
  'Anterior segment: aqueous humor. Posterior cavity: vitreous humor.', A('eye'));
q(N, 2, 'Which membrane lines the eyelids and covers the white of the eye?',
  ['The conjunctiva', 'The cornea', 'The tarsal plate', 'The periosteum'],
  ['The conjunctiva covers the sclera and lines the inner eyelids.', 'The cornea is the clear front window.', 'The tarsal plate stiffens the eyelid.', 'The periosteum covers bone.'],
  'Conjunctiva: bulbar (over sclera) and palpebral (inside lids).', A('eye'));
q(N, 3, 'Tears drain from the eye through the puncta. Where does the nasolacrimal duct empty?',
  ['Into the inferior meatus of the nose', 'Into the maxillary sinus directly above', 'Into the middle ear cavity on that side', 'Into the back of the throat behind the tongue'],
  ['The nasolacrimal duct opens under the inferior turbinate (inferior meatus).', 'It doesn’t empty into the sinus.', 'It isn’t connected to the ear.', 'It opens into the nasal cavity, not the throat directly.'],
  'Tear pathway: lacrimal gland → eye surface → puncta → canaliculi → sac → nasolacrimal duct → inferior meatus.', A('eye'));

// ───────── III.A.2.j ENT (6)
N = 'III.A.2.j';
q(N, 1, 'What separates the external ear canal from the middle ear?',
  ['The tympanic membrane', 'The oval window membrane', 'The eustachian (auditory) tube', 'The spiral cochlea'],
  ['The eardrum (tympanic membrane) separates the outer and middle ear.', 'The oval window is between middle and inner ear.', 'The eustachian tube connects middle ear and nasopharynx.', 'The cochlea is in the inner ear.'],
  'Myringotomy incises the tympanic membrane.', A('ear'));
q(N, 1, 'Which inner ear structure is responsible for hearing?',
  ['The cochlea', 'The vestibule', 'The malleus', 'The pinna'],
  ['The cochlea contains the hearing receptors.', 'The vestibule helps balance.', 'The malleus is a middle ear bone.', 'The pinna is the outer ear.'],
  'Inner ear: cochlea (hearing), vestibule and semicircular canals (balance).', A('ear'));
q(N, 2, 'Which is the largest cartilage of the larynx, forming the “Adam’s apple”?',
  ['The thyroid cartilage', 'The cricoid cartilage', 'The arytenoid cartilage', 'The epiglottic cartilage'],
  ['The thyroid cartilage is the largest laryngeal cartilage.', 'The cricoid is a complete ring below it.', 'Arytenoids are small and move the cords.', 'The epiglottis is a flap.'],
  'Laryngeal cartilages: thyroid, cricoid, arytenoids, epiglottis.', A('larynx'));
q(N, 1, 'Which structure covers the airway opening during swallowing?',
  ['The epiglottis', 'The uvula', 'The soft palate', 'The tongue tip'],
  ['The epiglottis folds over the laryngeal inlet when swallowing.', 'The uvula hangs from the soft palate.', 'The soft palate closes the nasopharynx.', 'The tongue tip moves food.'],
  'Epiglottis protects the airway; the soft palate closes off the nose during swallowing.', A('larynx'));
q(N, 3, 'Which structures make up the nasal septum?',
  ['Septal cartilage, the vomer and the perpendicular plate of the ethmoid', 'The nasal bones, the maxilla and both of the inferior turbinates', 'The frontal sinus walls and the cribriform plate of the ethmoid only', 'The hard palate and the soft palate, which together form the septum'],
  ['The septum is cartilage in front and bone (vomer and ethmoid plate) behind.', 'These form the nasal walls and bridge.', 'The cribriform plate is the roof.', 'The palate is the floor.'],
  'Septoplasty works on septal cartilage and bone.', A('nose'));
q(N, 2, 'What are the turbinates (nasal conchae)?',
  ['Curved bony shelves on the side walls of the nose', 'Air-filled spaces in the bones around the nose', 'Small bones found in the middle ear cavity', 'Folds of the true vocal cords in the larynx'],
  ['The turbinates warm and humidify air; they may be reduced surgically.', 'Air spaces are the sinuses.', 'Middle ear bones are ossicles.', 'Vocal folds are in the larynx.'],
  'Turbinates: superior, middle, inferior; sinuses drain beneath them.', A('nose'));

// ───────── III.A.2.k Peripheral vascular (6)
N = 'III.A.2.k';
q(N, 3, 'Before a radial artery line or radial artery harvest, why is an Allen test done?',
  ['To check that the ulnar artery can supply the hand', 'To check that the radial artery has a strong pulse', 'To check the blood pressure in the opposite arm', 'To check that the brachial vein isn’t clotted'],
  ['The test confirms collateral flow through the ulnar artery if the radial is blocked or taken.', 'A strong radial pulse isn’t the point.', 'It isn’t a BP check.', 'It doesn’t test veins.'],
  'Hand blood supply: radial and ulnar arteries joined by palmar arches.', A('arteries of the upper limb'));
q(N, 2, 'Where is the dorsalis pedis pulse felt?',
  ['On the top of the foot', 'Behind the medial ankle', 'Behind the knee joint', 'In the groin crease'],
  ['The dorsalis pedis continues the anterior tibial artery onto the top of the foot.', 'Behind the medial malleolus is the posterior tibial pulse.', 'Behind the knee is the popliteal.', 'The groin is the femoral pulse.'],
  'Leg pulses: femoral, popliteal, posterior tibial, dorsalis pedis.', A('arteries of the lower limb'));
q(N, 2, 'Where is the great saphenous vein reliably found at the ankle?',
  ['Just in front of the medial malleolus', 'Just behind the lateral malleolus', 'Deep under the Achilles tendon at the heel', 'On the sole of the foot near the arch'],
  ['The great saphenous vein runs anterior to the medial malleolus, a common cutdown and harvest site.', 'The small saphenous is behind the lateral malleolus.', 'It isn’t deep to the Achilles.', 'It isn’t on the sole.'],
  'Great saphenous: medial leg, anterior to medial malleolus, ends at the femoral vein in the groin.', A('veins of the lower limb'));
q(N, 3, 'Through which canal does the superficial femoral artery pass in the thigh before becoming the popliteal artery?',
  ['The adductor (Hunter’s) canal', 'The inguinal canal of the groin', 'The obturator canal of the pelvis', 'The femoral canal under the ligament'],
  ['The SFA runs through the adductor canal and exits at the adductor hiatus as the popliteal artery.', 'The inguinal canal is above the ligament.', 'The obturator canal carries the obturator vessels.', 'The femoral canal is a small space medial to the femoral vein.'],
  'Femoral artery → SFA through the adductor canal → popliteal artery.', A('arteries of the lower limb'));
q(N, 2, 'At about what level does the common carotid artery divide?',
  ['At the upper border of the thyroid cartilage, about C4', 'At the level of the clavicle, at about T1', 'At the angle of the jaw, at about the C1 level', 'At the cricoid cartilage, at about the C6 level'],
  ['The carotid bifurcation is usually at about C3–C4, the upper border of the thyroid cartilage.', 'The clavicle level is well below the bifurcation.', 'The angle of the jaw at C1 is too high for the usual bifurcation.', 'The cricoid at C6 is below the usual bifurcation.'],
  'Carotid bifurcation ≈ C4; plaque often forms here.', A('arteries of the neck'));
q(N, 2, 'Where is the brachial artery felt in the elbow area?',
  ['On the inner side of the biceps tendon in the antecubital fossa', 'On the outer side of the elbow, over the lateral epicondyle', 'Behind the olecranon at the point of the elbow', 'Over the radial head, on the back of the upper forearm'],
  ['The brachial artery lies medial to the biceps tendon in the antecubital fossa.', 'It isn’t lateral.', 'It isn’t behind the elbow.', 'It isn’t over the radial head.'],
  'Antecubital fossa: biceps tendon, brachial artery, median nerve (lateral to medial).', A('arteries of the upper limb'));

// ───────── III.A.2.l Pulmonary (6)
N = 'III.A.2.l';
q(N, 1, 'How many lobes does the left lung have?',
  ['Two', 'Three', 'Four', 'One'],
  ['The left lung has an upper and a lower lobe, leaving room for the heart.', 'The right lung has three.', 'No lung has four.', 'Both lungs have more than one.'],
  'Right lung: 3 lobes. Left lung: 2 lobes (with the lingula).', A('lungs'));
q(N, 2, 'What shape are the cartilage rings of the trachea?',
  ['C-shaped, open at the back', 'Complete rings all around', 'Flat plates on each side', 'Spiral bands down its length'],
  ['C-shaped rings keep the trachea open; the back is membranous next to the esophagus.', 'Only the cricoid is a complete ring.', 'They aren’t flat plates.', 'They aren’t spirals.'],
  'Tracheal rings are C-shaped; the posterior wall is membranous.', A('trachea'));
q(N, 2, 'Which structures pass through the hilum of the lung?',
  ['The main bronchus, pulmonary artery and pulmonary veins', 'The phrenic nerve, the aorta and the esophagus', 'The thoracic duct, the vena cava and the azygos vein', 'The trachea, the thymus and the thyroid vessels'],
  ['The hilum contains the bronchus, pulmonary artery and veins, with lymph nodes and nerves.', 'These are mediastinal structures.', 'These are mediastinal structures.', 'These are in the neck and upper mediastinum.'],
  'Lobectomy divides the lobar artery, veins and bronchus at the hilum.', A('lungs'));
q(N, 3, 'What is a bronchopulmonary segment, and why does it matter in surgery?',
  ['A section supplied by its own bronchus and artery, so it can be removed alone', 'A section of trachea between two cartilage rings, used for a tracheostomy', 'A section of pleura that covers each lobe and is stripped in decortication', 'A section of the diaphragm that moves with breathing and is plicated'],
  ['Each segment has its own segmental bronchus and artery, allowing a segmentectomy.', 'That isn’t a bronchopulmonary segment.', 'That describes pleura.', 'That describes the diaphragm.'],
  'Segments are functional units; segmentectomy removes one while saving the rest of the lobe.', A('lungs'));
q(N, 2, 'Through which tracheal rings is a tracheostomy tube usually placed?',
  ['The second to third rings', 'The cricoid ring itself', 'The first ring only', 'The sixth to eighth rings'],
  ['The incision is usually between the 2nd–3rd or 3rd–4th rings.', 'Cutting the cricoid risks stenosis.', 'The first ring is too close to the cricoid.', 'Lower rings are near great vessels.'],
  'Tracheostomy: below the cricoid, at the 2nd–3rd tracheal rings.', F('otorhinolaryngologic surgery'));
q(N, 3, 'Why is a chest tube inserted just above the upper edge of a rib?',
  ['The intercostal vessels and nerve run along the lower edge of each rib', 'The parietal pleura is thickest along the upper edge of each rib', 'The lung surface is attached to the lower edge of each rib', 'The diaphragm muscle attaches along the upper edge of each rib'],
  ['Passing over the top of the rib avoids the neurovascular bundle beneath the rib above.', 'Pleural thickness isn’t the reason.', 'The lung isn’t attached to ribs.', 'The diaphragm attaches to the lower ribs and costal margin.'],
  'Intercostal bundle (vein, artery, nerve) runs in the groove under each rib.', A('thoracic wall'));

// ───────── III.A.2.m Reproductive (7)
N = 'III.A.2.m';
q(N, 2, 'Which ligament attaches the ovary to the uterus?',
  ['The ovarian (utero-ovarian) ligament', 'The infundibulopelvic ligament', 'The round ligament of the uterus', 'The uterosacral ligament'],
  ['The ovarian ligament joins the ovary to the side of the uterus.', 'The infundibulopelvic ligament attaches the ovary to the pelvic wall.', 'The round ligament runs to the inguinal canal.', 'The uterosacral ligament runs to the sacrum.'],
  'Ovary: ovarian ligament (to uterus), IP ligament (to pelvic wall, with ovarian vessels).', A('female reproductive system'));
q(N, 2, 'What is the broad ligament?',
  ['A sheet of peritoneum draped over the uterus and tubes', 'A band of smooth muscle linking the bladder to the uterus', 'A ligament running from the cervix to the sacrum', 'A fibrous cord joining the ovary to the pelvic wall'],
  ['The broad ligament is a double fold of peritoneum enclosing the uterus, tubes and vessels.', 'That isn’t a ligament.', 'That is the uterosacral ligament.', 'That is the IP ligament.'],
  'Broad ligament: peritoneal fold; the uterine vessels run at its base.', A('female reproductive system'));
q(N, 3, 'Which ligament is the main support of the uterus and contains the uterine vessels at its base?',
  ['The cardinal (transverse cervical) ligament', 'The round ligament of the uterus', 'The ovarian (utero-ovarian) ligament', 'The falciform ligament of the liver'],
  ['The cardinal ligaments anchor the cervix to the pelvic side wall and are clamped in hysterectomy.', 'The round ligament gives little support.', 'The ovarian ligament holds the ovary.', 'The falciform ligament is on the liver.'],
  'Hysterectomy pedicles: round, IP or utero-ovarian, uterine vessels, cardinal, uterosacral ligaments.', F('gynecologic surgery'));
q(N, 2, 'A hydrocele is fluid within which layer around the testis?',
  ['The tunica vaginalis', 'The tunica albuginea', 'The dartos muscle', 'The epididymis'],
  ['A hydrocele is fluid between the layers of the tunica vaginalis.', 'The albuginea is the tough capsule of the testis.', 'Dartos is in the scrotal wall.', 'The epididymis stores sperm.'],
  'Hydrocelectomy excises or everts the tunica vaginalis.', A('male reproductive system'));
q(N, 1, 'Which structure stores and matures sperm?',
  ['The epididymis', 'The prostate', 'The seminal vesicle', 'The urethra'],
  ['Sperm mature and are stored in the epididymis.', 'The prostate adds fluid to semen.', 'Seminal vesicles add fluid to semen.', 'The urethra carries semen out.'],
  'Sperm path: testis → epididymis → vas deferens → ejaculatory duct → urethra.', A('male reproductive system'));
q(N, 1, 'What are the fimbriae of the fallopian tube?',
  ['Finger-like projections that sweep the egg into the tube', 'Small glands at the vaginal opening that make the mucus', 'Muscle bands that hold the uterus in place in the pelvis', 'Folds inside the cervix that produce mucus'],
  ['The fimbriae at the infundibulum catch the released ovum.', 'Those are Bartholin glands.', 'Those are ligaments.', 'Those are cervical crypts.'],
  'Tube parts: fimbriae, infundibulum, ampulla, isthmus, interstitial (intramural).', A('female reproductive system'));
q(N, 2, 'Where are the Bartholin glands located?',
  ['On each side of the vaginal opening', 'On each side of the uterine cervix', 'Inside the muscular walls of the uterus', 'Along the length of the fallopian tubes'],
  ['The greater vestibular (Bartholin) glands lie at about 4 and 8 o’clock at the vaginal opening.', 'They aren’t on the cervix.', 'They aren’t in the uterine wall.', 'They aren’t on the tubes.'],
  'Bartholin cyst or abscess: I&D or marsupialization.', A('female reproductive system'));

// ───────── III.A.2.n Skeletal (11)
N = 'III.A.2.n';
q(N, 1, 'What is the epiphyseal plate?',
  ['The growth plate near the end of a long bone', 'The hard outer shell running along the bone shaft', 'The cartilage that covers the joint surface', 'The marrow cavity inside the bone shaft'],
  ['The epiphyseal plate is where long bones grow in length until maturity.', 'That is cortical bone.', 'That is articular cartilage.', 'That is the medullary cavity.'],
  'Growth plate injuries in children can affect limb growth.', A('bone tissue'));
q(N, 3, 'Why can a displaced femoral neck fracture lead to death of the femoral head?',
  ['The fracture can cut off the blood vessels that supply the femoral head', 'The fracture always damages the sciatic nerve as it passes behind the hip', 'The fracture lets the bone marrow escape into the hip joint space', 'The fracture makes the acetabulum stop producing joint fluid'],
  ['The head’s blood supply (mainly from the medial circumflex femoral artery) runs along the neck and can be torn, causing avascular necrosis.', 'The sciatic nerve isn’t always injured.', 'Marrow escape isn’t the mechanism.', 'Joint fluid isn’t the cause.'],
  'Femoral neck fractures risk avascular necrosis; often treated with hemiarthroplasty in older adults.', F('orthopedic surgery'));
q(N, 1, 'How many thoracic and lumbar vertebrae are there?',
  ['12 thoracic and 5 lumbar', '7 thoracic and 12 lumbar', '5 thoracic and 7 lumbar', '10 thoracic and 4 lumbar'],
  ['There are 12 thoracic (one per rib pair) and 5 lumbar vertebrae.', 'That swaps cervical and thoracic counts.', 'That isn’t correct.', 'That isn’t correct.'],
  'Vertebrae: 7 cervical, 12 thoracic, 5 lumbar, sacrum (5 fused), coccyx.', A('vertebral column'));
q(N, 2, 'What are the menisci of the knee?',
  ['C-shaped cartilage pads between the femur and tibia', 'Ligaments crossing inside the knee joint in an X shape', 'Fluid-filled sacs in front of the kneecap', 'Bony bumps on the sides of the lower femur'],
  ['The medial and lateral menisci cushion and stabilize the knee; tears are trimmed or repaired arthroscopically.', 'Crossing ligaments are the cruciates.', 'Fluid sacs are bursae.', 'Bony bumps are condyles and epicondyles.'],
  'Knee: menisci (cartilage), cruciate and collateral ligaments, condyles.', A('joints'));
q(N, 3, 'A fracture of the surgical neck of the humerus can injure which nerve?',
  ['The axillary nerve', 'The median nerve', 'The ulnar nerve', 'The musculocutaneous nerve'],
  ['The axillary nerve wraps around the surgical neck; injury weakens the deltoid.', 'The median nerve is at risk lower in the arm and wrist.', 'The ulnar nerve is at risk at the elbow.', 'The musculocutaneous nerve runs through the biceps area, not around the surgical neck.'],
  'Humerus: surgical neck (axillary nerve), midshaft (radial nerve), medial epicondyle (ulnar nerve).', A('upper limb'));
q(N, 1, 'Which forearm bone is on the thumb side?',
  ['The radius', 'The ulna', 'The humerus', 'The scaphoid'],
  ['In anatomical position, the radius is lateral, on the thumb side.', 'The ulna is on the little-finger side.', 'The humerus is in the upper arm.', 'The scaphoid is a wrist bone.'],
  'Forearm: radius (thumb side), ulna (little finger side).', A('upper limb'));
q(N, 2, 'Which lower leg bone carries most of the body’s weight?',
  ['The tibia', 'The fibula', 'The femur', 'The talus'],
  ['The tibia is the main weight-bearing bone of the lower leg.', 'The fibula carries little weight.', 'The femur is in the thigh.', 'The talus is in the ankle.'],
  'Lower leg: tibia (weight-bearing, medial), fibula (lateral, muscle attachment).', A('lower limb'));
q(N, 1, 'Which bone forms the heel?',
  ['The calcaneus', 'The talus', 'The navicular', 'The cuboid'],
  ['The calcaneus is the heel bone; the Achilles tendon attaches to it.', 'The talus sits above it.', 'The navicular is in the midfoot.', 'The cuboid is lateral in the midfoot.'],
  'Tarsals include the calcaneus (heel) and talus (ankle joint).', A('lower limb'));
q(N, 2, 'In a laminectomy, which part of the vertebra is removed?',
  ['The lamina, the plate forming the back of the canal', 'The vertebral body, the front weight-bearing part', 'The transverse process, the side projection on each side', 'The pedicle, the bridge linking body and arch'],
  ['Removing the lamina opens the spinal canal and relieves pressure.', 'Removing the body is a corpectomy.', 'Transverse processes aren’t the target.', 'Pedicles are the screw sites in fusion.'],
  'Vertebral arch: pedicles + laminae + processes; laminectomy removes the lamina.', A('vertebral column'));
q(N, 2, 'In a herniated disc, which part of the intervertebral disc pushes out?',
  ['The nucleus pulposus through the annulus fibrosus', 'The annulus fibrosus through the nucleus pulposus', 'The vertebral body through the end plate', 'The spinal cord through the dura mater'],
  ['The soft nucleus pulposus bulges through a tear in the outer annulus fibrosus, pressing on nerves.', 'That reverses them.', 'That is a different problem.', 'That isn’t a disc herniation.'],
  'Disc: outer annulus fibrosus, inner nucleus pulposus; discectomy removes the herniated part.', A('vertebral column'));
q(N, 2, 'What is the difference between cortical and cancellous bone?',
  ['Cortical bone is dense and outer; cancellous bone is spongy and inner', 'Cortical bone is spongy and inner; cancellous bone is dense and outer', 'Cortical bone is found only in the skull; cancellous only in the legs', 'Cortical bone is cartilage; cancellous bone is fully hardened bone'],
  ['Cortical (compact) bone forms the outer shell; cancellous (spongy) bone fills the ends of long bones.', 'This reverses them.', 'Both occur throughout the skeleton.', 'Both are true bone.'],
  'Screw types match bone: cortical screws (fine threads) and cancellous screws (coarse threads).', A('bone tissue'));

write('anatomy-b8');
