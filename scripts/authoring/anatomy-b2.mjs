// Run from repo root: node scripts/authoring/anatomy-b2.mjs content-batches
// Anatomy batch 2: cardiovascular (III.A.2.b 9, III.A.3.b 7), peripheral vascular (III.A.2.k 6, III.A.3.k 3),
// pulmonary (III.A.2.l 6, III.A.3.l 5).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json' });
const F = 'Fuller – Surgical Technology';
const AP = 'Tortora – Principles of Anatomy and Physiology';
const CV = `${F}, cardiac surgery – anatomy`;
const PV = `${F}, peripheral vascular surgery – anatomy`;
const TH = `${F}, thoracic surgery – anatomy`;

// ───────── III.A.2.b Cardiovascular anatomy (9)
let T = 'III.A.2.b';
q(T, 1, 'Which valve lies between the left atrium and the left ventricle?',
  ['Mitral (bicuspid) valve', 'Tricuspid (right AV) valve', 'Aortic valve', 'Pulmonary valve'],
  ['The mitral (bicuspid) valve separates the left atrium from the left ventricle.', 'The tricuspid valve is between the right atrium and right ventricle.', 'The aortic valve is between the left ventricle and the aorta.', 'The pulmonary valve is between the right ventricle and the pulmonary trunk.'],
  'Right side: tricuspid then pulmonary valve; left side: mitral then aortic valve.', CV);
q(T, 2, 'Which vessels carry oxygen-rich blood from the lungs back to the heart?',
  ['The pulmonary veins, into the left atrium', 'The pulmonary arteries, into the right atrium', 'The venae cavae, into the right atrium', 'The coronary veins, into the left ventricle'],
  ['Pulmonary veins are the veins that carry oxygenated blood; they empty into the left atrium.', 'Pulmonary arteries carry deoxygenated blood away from the heart to the lungs.', 'The venae cavae return deoxygenated blood from the body.', 'Coronary veins drain heart muscle into the coronary sinus and right atrium.'],
  'Pulmonary veins carry oxygenated blood to the left atrium; pulmonary arteries carry deoxygenated blood to the lungs.', CV);
q(T, 2, 'Which coronary artery is most often grafted with the left internal mammary (thoracic) artery during a CABG?',
  ['The left anterior descending (LAD) artery', 'The right coronary artery near its origin', 'The posterior descending artery', 'The coronary sinus on the back of the heart'],
  ['The LIMA-to-LAD graft is the classic, long-lasting bypass for the left anterior descending artery.', 'The RCA is usually grafted with a vein or other conduit.', 'The posterior descending artery is often reached with a vein graft.', 'The coronary sinus is a vein, not an artery that is bypassed.'],
  'The LIMA is usually anastomosed to the LAD; saphenous vein grafts are used for other targets.', CV);
q(T, 1, 'Which layer of the heart wall is the thick muscle layer?',
  ['Myocardium', 'Endocardium', 'Epicardium', 'Fibrous pericardium'],
  ['The myocardium is the contractile cardiac muscle.', 'The endocardium lines the chambers and valves.', 'The epicardium is the visceral layer of serous pericardium on the heart surface.', 'The fibrous pericardium is the tough outer sac.'],
  'Heart wall from inside out: endocardium, myocardium, epicardium; then the pericardial sac.', CV);
q(T, 2, 'Where does the coronary sinus empty?',
  ['Into the right atrium', 'Into the left atrium', 'Into the aorta', 'Into the pulmonary trunk'],
  ['The coronary sinus collects venous blood from the heart wall and drains into the right atrium.', 'The left atrium receives the pulmonary veins.', 'The aorta is an artery leaving the left ventricle.', 'The pulmonary trunk leaves the right ventricle.'],
  'The coronary sinus drains heart venous blood into the right atrium (used for retrograde cardioplegia).', CV);
q(T, 1, 'What is the natural pacemaker of the heart?',
  ['Sinoatrial (SA) node', 'Atrioventricular (AV) node', 'Bundle of His', 'Purkinje fibers'],
  ['The SA node in the right atrium sets the normal heart rate.', 'The AV node delays the impulse before it reaches the ventricles.', 'The bundle of His carries the impulse into the septum.', 'Purkinje fibers spread the impulse through the ventricles.'],
  'Conduction: SA node → AV node → bundle of His → bundle branches → Purkinje fibers.', `${AP}, cardiac conduction`);
q(T, 3, 'During cannulation for cardiopulmonary bypass, venous blood is drained from the right atrium. Which vessels bring that blood into the right atrium?',
  ['The superior and inferior venae cavae', 'The pulmonary veins from both lungs', 'The left and right coronary arteries', 'The brachiocephalic and carotid arteries'],
  ['Systemic venous blood returns to the right atrium through the superior and inferior venae cavae.', 'Pulmonary veins return to the left atrium.', 'Coronary arteries supply the heart muscle.', 'The brachiocephalic trunk and carotids are arteries leaving the aorta.'],
  'Venous cannulas are placed in the right atrium or venae cavae; arterial return goes to the ascending aorta.', CV);
q(T, 2, 'What separates the left and right ventricles?',
  ['The interventricular septum', 'The interatrial septum', 'The chordae tendineae', 'The fibrous pericardium'],
  ['The interventricular septum is the muscular wall between the ventricles.', 'The interatrial septum separates the atria.', 'Chordae tendineae anchor the AV valve leaflets to the papillary muscles.', 'The fibrous pericardium surrounds the whole heart.'],
  'The interventricular septum separates the ventricles; a VSD is a defect in it.', CV);
q(T, 3, 'During mitral valve repair, the surgeon inspects cords that tie the valve leaflets to muscles in the ventricle wall. What are these cords called?',
  ['Chordae tendineae', 'Trabeculae carneae', 'Pectinate muscles', 'Ligamentum arteriosum'],
  ['Chordae tendineae connect the AV valve leaflets to the papillary muscles and stop them prolapsing.', 'Trabeculae carneae are muscular ridges in the ventricle walls.', 'Pectinate muscles are ridges in the atria.', 'The ligamentum arteriosum is a remnant of the fetal ductus arteriosus.'],
  'Ruptured chordae tendineae cause mitral regurgitation.', CV);

// ───────── III.A.3.b Cardiovascular physiology (7)
T = 'III.A.3.b';
q(T, 1, 'How is cardiac output calculated?',
  ['Heart rate × stroke volume', 'Heart rate × blood pressure', 'Stroke volume ÷ heart rate', 'Blood pressure ÷ heart rate'],
  ['Cardiac output is the volume pumped per minute: beats per minute times volume per beat.', 'Blood pressure is not a factor in this formula.', 'Dividing gives no meaningful output.', 'This is not a cardiac output formula.'],
  'CO = HR × SV, about 5 L/min in a resting adult.', `${AP}, cardiac output`);
q(T, 2, 'On an ECG, what does the QRS complex represent?',
  ['Ventricular depolarization', 'Atrial depolarization', 'Ventricular repolarization', 'Atrial repolarization only'],
  ['The QRS complex is the electrical activation of the ventricles.', 'Atrial depolarization is the P wave.', 'Ventricular repolarization is the T wave.', 'Atrial repolarization is hidden within the QRS; it is not what the QRS represents.'],
  'P = atrial depolarization; QRS = ventricular depolarization; T = ventricular repolarization.', `${AP}, ECG`);
q(T, 2, 'What is the normal resting heart rate range for an adult?',
  ['60–100 beats per minute', '40–60 beats per minute', '100–140 beats per minute', '120–160 beats per minute'],
  ['A normal adult resting heart rate is 60–100 bpm.', 'Below 60 is bradycardia.', 'Above 100 is tachycardia in an adult.', 'This is closer to an infant’s rate.'],
  'Adult HR 60–100; below 60 bradycardia; above 100 tachycardia.', `${AP}, cardiac physiology`);
q(T, 3, 'During cardiac surgery, cold cardioplegia solution rich in potassium is infused into the coronary arteries. What is its main effect?',
  ['It stops the heart in diastole and lowers its oxygen demand', 'It speeds up the heart so that it pumps through the bypass', 'It dissolves clots inside the coronary arteries quickly', 'It makes the heart beat strongly once the clamp is released'],
  ['High potassium arrests the heart in diastole, and cooling lowers metabolic demand, protecting the myocardium.', 'Cardioplegia stops the heart; bypass does the pumping.', 'It is not a clot-dissolving agent.', 'Its purpose is arrest and protection, not stronger beating.'],
  'Cardioplegia: potassium-rich, cold solution that arrests the heart and protects the muscle.', `${F}, cardiac surgery – cardioplegia`);
q(T, 2, 'Which blood pressure value is measured while the ventricles are contracting?',
  ['Systolic pressure', 'Diastolic pressure', 'Central venous pressure', 'Pulse pressure'],
  ['Systolic pressure is the peak arterial pressure during ventricular contraction.', 'Diastolic is the pressure while the ventricles relax.', 'CVP is pressure in the great veins.', 'Pulse pressure is systolic minus diastolic.'],
  'Systolic = contraction; diastolic = relaxation; pulse pressure = the difference.', `${AP}, blood pressure`);
q(T, 3, 'A patient in steep reverse Trendelenburg becomes hypotensive soon after positioning. What is the most likely reason?',
  ['Blood pools in the legs, so less returns to the heart', 'The heart rate slows because the head is lower than the feet', 'Fluid shifts from the legs into the chest and lungs', 'The diaphragm presses on the heart and stops it filling'],
  ['Head-up tilt lets blood pool in the lower body, reducing venous return (preload) and cardiac output.', 'In reverse Trendelenburg the head is higher, not lower.', 'Fluid moves toward the legs, not the chest.', 'Diaphragm pressure is a concern of head-down positions.'],
  'Head-up positions reduce venous return; SCDs and slow position changes help.', `${AP}, venous return`);
q(T, 2, 'Which term describes the stretch of the ventricles by the volume of blood returning to them before they contract?',
  ['Preload', 'Afterload', 'Contractility', 'Ejection fraction'],
  ['Preload is the end-diastolic stretch of the ventricles, set by venous return.', 'Afterload is the resistance the ventricle pumps against.', 'Contractility is the strength of contraction at a given preload.', 'Ejection fraction is the percentage of blood pumped out per beat.'],
  'Preload = filling stretch; afterload = resistance to ejection.', `${AP}, cardiac output`);

// ───────── III.A.2.k Peripheral vascular anatomy (6)
T = 'III.A.2.k';
q(T, 2, 'At about which vertebral level does the abdominal aorta divide into the common iliac arteries?',
  ['L4', 'T12', 'L1', 'S2'],
  ['The aortic bifurcation is at about the level of L4 (near the umbilicus).', 'T12 is where the aorta passes through the diaphragm.', 'L1 is near the renal arteries.', 'S2 is too low.'],
  'The aorta bifurcates at about L4; the IVC forms at about L5.', PV);
q(T, 2, 'The external iliac artery becomes which artery after it passes under the inguinal ligament?',
  ['Common femoral artery', 'Popliteal artery', 'Internal iliac artery', 'Profunda femoris artery'],
  ['Below the inguinal ligament, the external iliac artery is renamed the common femoral artery.', 'The popliteal artery is behind the knee.', 'The internal iliac is a separate branch of the common iliac.', 'The profunda femoris is a branch of the common femoral.'],
  'External iliac → common femoral (below the inguinal ligament) → superficial femoral → popliteal.', PV);
q(T, 3, 'During a carotid endarterectomy, why does the surgeon identify the internal carotid artery before clamping?',
  ['It supplies the brain and has no branches in the neck, so clamping risks stroke', 'It supplies the face and scalp, so it can be tied off safely if needed', 'It is the first branch of the aortic arch on the left side of the neck', 'It drains blood from the brain back down to the heart through the neck'],
  ['The internal carotid supplies the brain; during clamping, cerebral perfusion may need a shunt.', 'The external carotid supplies the face and scalp.', 'The left common carotid arises from the arch; the ICA is a branch of the common carotid.', 'The internal jugular vein drains the brain, not the carotid artery.'],
  'The common carotid divides into the internal (brain, no neck branches) and external (face, neck) carotids.', PV);
q(T, 1, 'Which vein is most often harvested for coronary artery bypass grafting?',
  ['Great saphenous vein', 'Internal jugular vein', 'Femoral vein', 'Cephalic vein'],
  ['The great saphenous vein is long, superficial and expendable, so it is the usual vein conduit.', 'The internal jugular drains the head and is not harvested.', 'The femoral vein is a major deep vein needed for venous return.', 'The cephalic vein is sometimes used but is not the most common choice.'],
  'The great saphenous vein runs up the medial leg from in front of the medial malleolus.', PV);
q(T, 2, 'Which layer of an artery wall is removed in an endarterectomy?',
  ['The diseased tunica intima with its plaque', 'The tunica adventitia on the outside', 'The tunica media, the smooth-muscle middle layer', 'All three layers of the vessel wall'],
  ['Endarterectomy removes the inner plaque with the diseased intima, leaving the outer layers.', 'The adventitia is left to hold the vessel together.', 'The media is largely preserved; the plaque lies in the intima.', 'Removing all layers would remove the vessel itself.'],
  'Artery wall: intima (inner), media (muscle), adventitia (outer); plaque forms in the intima.', PV);
q(T, 2, 'What are the three branches of the popliteal artery’s continuation into the lower leg?',
  ['Anterior tibial, posterior tibial and peroneal (fibular) arteries', 'Femoral, profunda femoris and genicular arteries', 'Dorsalis pedis, plantar and digital arteries', 'Common iliac, internal iliac and external iliac arteries'],
  ['The popliteal artery gives the anterior tibial, then continues as the tibioperoneal trunk to the posterior tibial and peroneal arteries.', 'These are thigh-level vessels.', 'These are foot vessels.', 'These are pelvic vessels.'],
  'Lower-leg runoff vessels: anterior tibial, posterior tibial, peroneal.', PV);

// ───────── III.A.3.k Peripheral vascular physiology (3)
T = 'III.A.3.k';
q(T, 2, 'What helps blood in the leg veins return to the heart against gravity?',
  ['One-way valves and the squeezing of the calf muscles', 'The thick muscle layer in the walls of the leg veins', 'The high pressure in the veins pushed from the heart', 'Gravity pulling blood toward the heart when standing'],
  ['Valves stop backflow, and calf muscle contraction pumps blood upward (the muscle pump).', 'Veins have thin walls with little muscle.', 'Venous pressure is low by the time blood reaches the veins.', 'Gravity pulls blood away from the heart when standing.'],
  'Venous return from the legs depends on valves and the skeletal muscle pump, which is why immobility raises DVT risk.', `${AP}, venous return`);
q(T, 3, 'A patient with chronic arterial occlusion of the superficial femoral artery still has a weak foot pulse. What most likely keeps the foot perfused?',
  ['Collateral vessels that developed around the blockage', 'Backward flow from the veins into the arteries of the foot', 'New blood made in the bones of the foot and ankle', 'The lymphatic vessels carrying blood around the blockage'],
  ['Slow occlusion allows collateral arteries to enlarge and bypass the blockage.', 'Veins do not supply arterial blood to tissue.', 'Bone marrow makes blood cells, not local perfusion.', 'Lymphatics carry lymph, not blood.'],
  'Chronic arterial disease leads to collateral circulation; sudden occlusion does not allow time for it.', `${AP}, circulation`);
q(T, 2, 'Why is an arterial embolus to the leg an emergency, while a slowly developing blockage may not be?',
  ['A sudden blockage leaves no time for collateral vessels to form', 'An embolus raises the blood pressure in the leg to a dangerous level', 'An embolus always travels on to the lungs within a few minutes', 'A slow blockage is always cleared by the body’s clotting system'],
  ['Acute occlusion cuts off flow before collaterals can develop, so the limb becomes ischemic within hours.', 'Blood pressure below the blockage falls, not rises.', 'An arterial embolus lodges in the limb; it does not go to the lungs.', 'The clotting system does not clear chronic blockages.'],
  'Acute arterial occlusion threatens the limb within hours; remember the 6 Ps (pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia).', `${F}, vascular surgery – embolectomy`);

// ───────── III.A.2.l Pulmonary anatomy (6)
T = 'III.A.2.l';
q(T, 1, 'How many lobes does the right lung have?',
  ['Three', 'Two', 'Four', 'Five'],
  ['The right lung has upper, middle and lower lobes.', 'The left lung has two lobes.', 'Neither lung has four lobes.', 'Five is the total for both lungs.'],
  'Right lung: 3 lobes; left lung: 2 lobes (with the lingula), leaving room for the heart.', TH);
q(T, 2, 'Why are aspirated foreign bodies more likely to enter the right main bronchus?',
  ['It is shorter, wider and more vertical than the left main bronchus', 'It is longer and narrower, so objects get stuck in it more easily', 'It has more cartilage rings, which catch objects as they pass', 'It is closer to the esophagus, so swallowed items fall into it'],
  ['The right main bronchus continues more directly in line with the trachea, so material falls into it more easily.', 'It is shorter and wider, not longer and narrower.', 'Cartilage rings do not explain this.', 'Its relationship to the esophagus is not the reason.'],
  'The right main bronchus is shorter, wider and more vertical.', TH);
q(T, 2, 'What is the carina?',
  ['The ridge where the trachea divides into the two main bronchi', 'The flap that closes over the larynx during swallowing of food', 'The muscle that separates the chest from the abdomen', 'The membrane that lines the inside of the chest wall'],
  ['The carina is the internal ridge at the tracheal bifurcation, a sensitive landmark during bronchoscopy.', 'That is the epiglottis.', 'That is the diaphragm.', 'That is the parietal pleura.'],
  'The carina marks the tracheal bifurcation, at about the level of the sternal angle (T4–T5).', TH);
q(T, 2, 'Which nerve supplies the diaphragm?',
  ['The phrenic nerve (C3–C5)', 'The vagus nerve (CN X)', 'The intercostal nerves', 'The recurrent laryngeal nerve'],
  ['The phrenic nerve, from C3–C5, is the motor supply of the diaphragm.', 'The vagus supplies many viscera but not diaphragm movement.', 'Intercostal nerves supply the intercostal muscles.', 'The recurrent laryngeal nerve supplies the larynx.'],
  '"C3, 4, 5 keeps the diaphragm alive": the phrenic nerve.', TH);
q(T, 3, 'During a left upper lobectomy, the surgeon mentions the lingula. What is it?',
  ['A tongue-shaped part of the left upper lobe, matching the right middle lobe', 'The middle lobe of the left lung, which lies between the upper and lower lobes', 'A lymph node at the hilum of the left lung that is often removed for staging', 'The fissure that separates the left upper lobe from the left lower lobe'],
  ['The lingula is part of the left upper lobe and corresponds to the right middle lobe.', 'The left lung has no middle lobe.', 'The lingula is lung tissue, not a lymph node.', 'The fissure separating the lobes is the oblique fissure.'],
  'The lingula is part of the left upper lobe.', TH);
q(T, 1, 'Where does gas exchange take place in the lungs?',
  ['In the alveoli', 'In the bronchi', 'In the trachea', 'In the pleura'],
  ['Oxygen and carbon dioxide diffuse across the thin walls of the alveoli and their capillaries.', 'Bronchi conduct air but do not exchange gas.', 'The trachea conducts air.', 'The pleura surrounds the lungs.'],
  'The alveoli are the site of gas exchange; the airways above them are conducting zone.', `${AP}, respiratory system`);

// ───────── III.A.3.l Pulmonary physiology (5)
T = 'III.A.3.l';
q(T, 2, 'What happens during normal quiet inspiration?',
  ['The diaphragm contracts and flattens, lowering pressure in the chest', 'The diaphragm relaxes and rises, raising pressure in the chest', 'The abdominal muscles contract and push air into the lungs', 'The lungs expand on their own and pull the ribs outward'],
  ['Diaphragm contraction enlarges the chest cavity, lowering pressure so air flows in.', 'This describes expiration.', 'Abdominal muscles assist forced expiration, not quiet inspiration.', 'The lungs follow the chest wall; they do not expand on their own.'],
  'Inspiration is active (diaphragm contracts); quiet expiration is passive.', `${AP}, ventilation`);
q(T, 2, 'What does surfactant do in the lungs?',
  ['Reduces surface tension so the alveoli do not collapse', 'Traps dust and microorganisms in the airways', 'Carries oxygen from the alveoli into the blood', 'Narrows the airways to control the flow of air into the alveoli'],
  ['Surfactant lowers surface tension in the alveoli, keeping them open at the end of expiration.', 'Mucus and cilia trap particles.', 'Hemoglobin carries oxygen in the blood.', 'Smooth muscle in bronchioles controls airway size.'],
  'Surfactant prevents alveolar collapse; premature infants may lack it.', `${AP}, respiratory physiology`);
q(T, 3, 'After a lung resection, a chest tube is connected to a water-seal drainage system. Why is it needed?',
  ['To remove air and fluid and restore negative pressure so the lung re-expands', 'To push air into the chest to keep the remaining lung partly collapsed', 'To deliver oxygen straight into the pleural space for the healing lung', 'To measure the patient’s blood pressure inside the chest after surgery'],
  ['Removing air and fluid from the pleural space re-establishes the negative pressure that keeps the lung expanded.', 'The aim is re-expansion, not collapse.', 'Oxygen is not delivered into the pleural space.', 'Chest tubes do not measure blood pressure.'],
  'Chest drainage removes air and fluid so the lung can re-expand; the water seal stops air from going back in.', `${F}, thoracic surgery – chest drainage`);
q(T, 2, 'What is the main chemical stimulus for breathing in a healthy person?',
  ['A rising level of carbon dioxide in the blood', 'A rising level of oxygen in the blood', 'A falling level of nitrogen in the blood', 'A falling level of glucose in the blood'],
  ['Chemoreceptors respond mainly to rising CO₂ (and falling pH), increasing the drive to breathe.', 'High oxygen reduces, not increases, the drive.', 'Nitrogen does not control breathing.', 'Glucose does not drive breathing.'],
  'Rising CO₂ is the main normal drive to breathe.', `${AP}, control of breathing`);
q(T, 1, 'What is the normal respiratory rate of a resting adult?',
  ['12–20 breaths per minute', '4–8 breaths per minute', '25–35 breaths per minute', '40–60 breaths per minute'],
  ['A resting adult breathes about 12–20 times per minute.', 'This is too slow (bradypnea).', 'This is too fast for a resting adult.', 'This is a newborn range.'],
  'Adult respiratory rate is about 12–20 per minute.', `${AP}, respiratory physiology`);

write('anatomy-b2');
