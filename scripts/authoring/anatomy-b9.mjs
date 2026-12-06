// Run from repo root: node scripts/authoring/anatomy-b9.mjs content-batches
// Anatomy batch 9 (bank doubling): III.A.3.a–n physiology by system (52).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json', initialKeys: [80, 79, 80, 80] });
const A = (topic) => `Tortora – Principles of Anatomy and Physiology, ${topic}`;
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;

// ───────── III.A.3.a General (4)
let N = 'III.A.3.a';
q(N, 2, 'Which is an example of positive feedback in the body?',
  ['Oxytocin release that strengthens labor contractions', 'Sweating that lowers a raised core body temperature', 'Insulin release that lowers a high blood glucose level', 'Shivering that raises a low core body temperature'],
  ['In labor, contractions trigger more oxytocin, which strengthens contractions until delivery: a positive loop.', 'Sweating reverses a change: negative feedback.', 'Insulin reverses a change: negative feedback.', 'Shivering reverses a change: negative feedback.'],
  'Most body controls are negative feedback; positive feedback examples are labor and clotting.', A('homeostasis'));
q(N, 1, 'Which part of the cell makes most of its energy (ATP)?',
  ['The mitochondria', 'The nucleus', 'The ribosomes', 'The cell membrane'],
  ['Mitochondria produce most ATP through cellular respiration.', 'The nucleus holds DNA.', 'Ribosomes make proteins.', 'The membrane controls what enters and leaves.'],
  'Mitochondria are the cell’s power source, producing most of its ATP.', A('cells'));
q(N, 2, 'What is normal core body temperature, and at what core temperature is a surgical patient considered hypothermic?',
  ['About 98.6 °F (37 °C); hypothermic below 96.8 °F (36 °C)', 'About 96.8 °F (36 °C); hypothermic below 93.2 °F (34 °C)', 'About 100.4 °F (38 °C); hypothermic below 98.6 °F (37 °C)', 'About 95 °F (35 °C); hypothermic below 91.4 °F (33 °C)'],
  ['Normal is about 37 °C; perioperative hypothermia is a core temperature below 36 °C.', 'Normal core temperature is higher than 36 °C.', '38 °C is a low-grade fever.', '35 °C is already hypothermic.'],
  'Keep patients normothermic (≥ 36 °C / 96.8 °F) to lower infection, bleeding and cardiac risk.', A('thermoregulation'));
q(N, 2, 'What is the normal pH range of arterial blood?',
  ['7.35 to 7.45', '6.85 to 6.95', '7.55 to 7.65', '7.00 to 7.10'],
  ['Blood pH is kept between 7.35 and 7.45.', 'This would be severe acidosis.', 'This would be alkalosis.', 'This would be severe acidosis.'],
  'pH < 7.35 = acidosis; > 7.45 = alkalosis (e.g. MH causes acidosis).', A('acid–base balance'));

// ───────── III.A.3.b Cardiovascular (7)
N = 'III.A.3.b';
q(N, 1, 'On an ECG, what does the P wave represent?',
  ['Atrial depolarization', 'Ventricular depolarization', 'Ventricular repolarization', 'Atrial repolarization'],
  ['The P wave is the electrical activation of the atria.', 'Ventricular depolarization is the QRS.', 'Ventricular repolarization is the T wave.', 'Atrial repolarization is hidden in the QRS.'],
  'ECG: P (atria), QRS (ventricles depolarize), T (ventricles repolarize).', A('cardiac conduction'));
q(N, 2, 'What is afterload?',
  ['The resistance the ventricle must pump against', 'The amount of blood returning to the right heart', 'The number of heartbeats in one minute', 'The volume of blood left in the ventricle after each beat'],
  ['Afterload is the pressure or resistance the ventricle must overcome to eject blood.', 'That is venous return and preload.', 'That is heart rate.', 'That is end-systolic volume.'],
  'Preload = filling/stretch; afterload = resistance to ejection.', A('cardiac output'));
q(N, 3, 'Why does anesthesia often aim to keep the mean arterial pressure (MAP) above about 65 mmHg?',
  ['Below this, blood flow to organs such as the kidneys and brain may fall', 'Above this, the blood vessels may burst open at the incision site', 'Below this, the ESU stops working properly on the cut tissue', 'Above this, the patient wakes from the general anesthetic early'],
  ['A MAP of about 65 mmHg is a common lower target to keep organs perfused.', 'Normal pressures don’t burst vessels.', 'ESU function isn’t related to MAP.', 'BP doesn’t control anesthetic depth like that.'],
  'MAP ≈ diastolic + ⅓(systolic − diastolic); organs need adequate MAP for perfusion.', A('blood pressure'));
q(N, 2, 'In what order does the heart’s electrical impulse normally travel?',
  ['SA node, AV node, bundle of His, bundle branches, Purkinje fibers', 'AV node, SA node, Purkinje fibers, bundle branches, bundle of His', 'Purkinje fibers, bundle of His, AV node, SA node, bundle branches', 'Bundle of His, SA node, AV node, Purkinje fibers, bundle branches'],
  ['The impulse starts at the SA node and passes through the AV node, His bundle, bundle branches and Purkinje fibers.', 'The SA node starts it.', 'This reverses the order.', 'The SA node is first.'],
  'Conduction: SA → AV → His → bundle branches → Purkinje.', A('cardiac conduction'));
q(N, 1, 'What is bradycardia in an adult?',
  ['A heart rate below 60 beats per minute', 'A heart rate above 100 beats per minute', 'A blood pressure below 90 systolic', 'An irregular beat with no P waves'],
  ['Bradycardia is a heart rate under 60 bpm.', 'Above 100 is tachycardia.', 'That is hypotension.', 'That suggests atrial fibrillation.'],
  'In adults, bradycardia is below 60 bpm and tachycardia above 100 bpm.', A('heart rate'));
q(N, 1, 'Which part of the blood carries most of the oxygen?',
  ['Hemoglobin in the red blood cells', 'Albumin dissolved in the blood plasma', 'Platelets in the clotting system', 'White blood cells in the lymph'],
  ['Most oxygen is bound to hemoglobin in red blood cells.', 'Albumin carries other substances.', 'Platelets help clotting.', 'White cells fight infection.'],
  'Oxygen transport depends on hemoglobin; anemia lowers oxygen-carrying capacity.', A('blood'));
q(N, 2, 'About how much blood does an average adult have?',
  ['About 5 liters (around 70 mL/kg)', 'About 1 liter (around 15 mL/kg)', 'About 12 liters (around 170 mL/kg)', 'About 2.5 liters (around 35 mL/kg)'],
  ['An adult has roughly 5 L of blood, about 70 mL per kg.', 'One liter is far too little.', 'Twelve liters is far too much.', '2.5 L is too little for an adult.'],
  'Blood volume ≈ 70 mL/kg adult; children have more per kg but less in total.', A('blood'));

// ───────── III.A.3.c Gastrointestinal (5)
N = 'III.A.3.c';
q(N, 3, 'After a total gastrectomy, why does the patient need vitamin B12 injections?',
  ['The stomach’s parietal cells made the intrinsic factor needed to absorb B12', 'The stomach stored all of the body’s B12, and that store is now completely gone', 'The stomach’s acid destroyed B12, so the patient now has too much of it', 'The stomach made B12 from protein, and it can no longer be made'],
  ['Intrinsic factor from parietal cells is needed for B12 absorption in the ileum.', 'The liver stores B12, not the stomach.', 'Acid doesn’t cause excess B12.', 'The body doesn’t make B12 from protein.'],
  'Parietal cells: HCl and intrinsic factor; gastrectomy or ileal resection → B12 deficiency.', A('stomach'));
q(N, 2, 'Why might a patient with severe liver disease bleed more during surgery?',
  ['The liver makes most of the clotting factors', 'The liver stores most of the body’s platelets', 'The liver breaks down all of the heparin given', 'The liver makes most of the red blood cells'],
  ['Most clotting factors are made in the liver, so liver failure prolongs clotting.', 'Platelets are stored mainly in the spleen.', 'Heparin metabolism isn’t the main issue.', 'Red cells are made in the marrow.'],
  'Liver: clotting factors, albumin, bile, detoxification, glycogen storage.', A('liver'));
q(N, 1, 'What is the main function of the large intestine?',
  ['Absorbing water and electrolytes', 'Digesting proteins with enzymes', 'Absorbing most of the nutrients', 'Producing bile for fat digestion'],
  ['The colon absorbs water and electrolytes and forms stool.', 'Protein digestion is mainly in the stomach and small intestine.', 'Most nutrients are absorbed in the small intestine.', 'Bile is made by the liver.'],
  'Large intestine: water and electrolyte absorption, stool formation.', A('large intestine'));
q(N, 1, 'What is peristalsis?',
  ['Waves of muscle contraction that move food along', 'The chemical breakdown of food by digestive enzymes', 'The absorption of nutrients into the blood', 'The release of stored bile from the gallbladder'],
  ['Peristalsis is rhythmic smooth muscle contraction moving contents through the gut.', 'That is chemical digestion.', 'That is absorption.', 'That is gallbladder contraction.'],
  'Peristalsis moves contents; it slows after abdominal surgery (ileus).', A('digestive system'));
q(N, 2, 'What is a postoperative ileus?',
  ['A temporary loss of bowel movement after surgery', 'A twisting of the bowel around its own mesentery', 'A leak from a new bowel anastomosis', 'An infection of the abdominal skin incision'],
  ['After abdominal surgery, peristalsis can stop for a time, causing distension and no bowel function.', 'Twisting is volvulus.', 'A leak is an anastomotic leak.', 'An incision infection is a wound infection.'],
  'Ileus: functional, temporary; managed with bowel rest, NG decompression and early mobility.', A('digestive system'));

// ───────── III.A.3.d Genitourinary (5)
N = 'III.A.3.d';
q(N, 1, 'Where in the nephron is blood first filtered?',
  ['In the glomerulus', 'In the loop of Henle', 'In the collecting duct', 'In the renal pelvis'],
  ['Filtration happens across the glomerular capillaries into Bowman’s capsule.', 'The loop of Henle concentrates urine.', 'The collecting duct adjusts water.', 'The renal pelvis collects urine.'],
  'Nephron: glomerulus (filtration) → tubules (reabsorption/secretion) → collecting duct.', A('kidneys'));
q(N, 2, 'Why can a patient in kidney failure develop a dangerously high potassium level?',
  ['The kidneys normally excrete most of the potassium', 'The kidneys normally make potassium from sodium', 'The kidneys normally store potassium in the bladder', 'The kidneys normally turn potassium into glucose'],
  ['Failing kidneys can’t remove potassium, which builds up and can cause arrhythmias.', 'Kidneys don’t make potassium.', 'Potassium isn’t stored in the bladder.', 'Potassium isn’t converted to glucose.'],
  'Renal failure: high potassium, fluid overload, acidosis.', A('kidneys'));
q(N, 2, 'Which hormone made by the kidneys stimulates red blood cell production?',
  ['Erythropoietin', 'Aldosterone', 'Insulin', 'Calcitonin'],
  ['The kidneys release erythropoietin when oxygen delivery is low.', 'Aldosterone is from the adrenal cortex.', 'Insulin is from the pancreas.', 'Calcitonin is from the thyroid.'],
  'Kidney failure often causes anemia (low erythropoietin).', A('kidneys'));
q(N, 3, 'Why might a patient be unable to urinate after spinal anesthesia?',
  ['The nerves controlling the bladder are temporarily blocked', 'The anesthetic drug crystallizes inside the bladder lumen', 'The spinal needle punctures the ureter during insertion', 'The IV fluids stop the kidneys from making any urine'],
  ['Spinal anesthesia blocks the sacral nerves of the micturition reflex, so the bladder may fill without emptying.', 'Drugs don’t crystallize in the bladder.', 'The needle doesn’t reach the ureter.', 'IV fluids increase urine output.'],
  'Watch for urinary retention after spinal anesthesia; bladder scan or catheterize as ordered.', A('urinary bladder'));
q(N, 3, 'How do the kidneys help correct acidosis?',
  ['By excreting hydrogen ions and reabsorbing bicarbonate', 'By breathing off carbon dioxide through the alveoli', 'By storing acid in the bladder wall until it is voided', 'By making more red blood cells to carry the extra acid'],
  ['The kidneys excrete acid and conserve bicarbonate, a slower but powerful correction.', 'Breathing off CO₂ is the lungs’ role.', 'The bladder doesn’t store acid.', 'Red cell production isn’t how acid is corrected.'],
  'Acid–base: lungs act fast (CO₂), kidneys act slowly (H⁺, HCO₃⁻).', A('acid–base balance'));

// ───────── III.A.3.e Integumentary (3)
N = 'III.A.3.e';
q(N, 1, 'Which vitamin does the skin make when exposed to sunlight?',
  ['Vitamin D', 'Vitamin K', 'Vitamin C', 'Vitamin B12'],
  ['UV light helps the skin make a precursor of vitamin D.', 'Vitamin K comes from diet and gut bacteria.', 'Vitamin C comes from diet.', 'B12 comes from diet.'],
  'Skin functions: protection, temperature control, sensation, vitamin D synthesis.', A('integumentary system'));
q(N, 1, 'What does melanin do in the skin?',
  ['It protects deeper cells from UV light', 'It produces sweat to cool the body', 'It makes the skin fully waterproof to fluid', 'It helps blood clot after an injury'],
  ['Melanin absorbs UV light and protects the cells beneath.', 'Sweat glands cool the body.', 'Keratin and lipids waterproof the skin.', 'Clotting involves platelets and factors.'],
  'Melanocytes make melanin, which shields deeper skin cells from UV light.', A('integumentary system'));
q(N, 3, 'Why are patients with large burns at high risk of infection and fluid loss?',
  ['The skin barrier that holds in fluid and keeps out microbes is lost', 'The burn makes the kidneys stop filtering the blood straight away', 'The burn triggers the bone marrow to stop making white blood cells', 'The heat sterilizes the wound, so normal flora can’t protect it'],
  ['Intact skin is the first defense against infection and prevents fluid and heat loss.', 'Kidney problems can follow, but the barrier loss is the cause here.', 'Marrow doesn’t stop at once.', 'Burns aren’t sterile for long and lose the barrier.'],
  'Burn care: fluid resuscitation, infection prevention, temperature control.', A('integumentary system'));

// ───────── III.A.3.f Lymphatic (3)
N = 'III.A.3.f';
q(N, 1, 'What do lymph nodes do?',
  ['Filter lymph and hold lymphocytes that fight infection', 'Pump blood back up to the heart from the legs', 'Make the bile that is stored in the gallbladder', 'Produce the hormones that control body growth'],
  ['Nodes filter lymph and trap microbes and cancer cells.', 'Veins and muscles return blood.', 'The liver makes bile.', 'Endocrine glands make growth hormones.'],
  'Nodes filter lymph; cancer spread to nodes affects staging.', A('lymphatic system'));
q(N, 2, 'What is the difference between B cells and T cells?',
  ['B cells make antibodies; T cells attack infected cells directly', 'B cells attack infected cells; T cells make the antibodies', 'B cells carry oxygen; T cells help the blood to clot normally', 'B cells live only in bone; T cells live only in the skin'],
  ['B cells produce antibodies (humoral immunity); T cells give cell-mediated immunity.', 'This reverses them.', 'Red cells carry oxygen and platelets clot.', 'Both circulate and live in lymphatic tissue.'],
  'B cells: antibodies. T cells: cell-mediated (matured in the thymus).', A('immune system'));
q(N, 3, 'What are lacteals?',
  ['Lymph vessels in intestinal villi that absorb fats', 'Milk ducts in the breast that carry milk to the nipple', 'Small veins in the liver that drain into the portal vein', 'Glands in the stomach that produce digestive acid'],
  ['Lacteals absorb dietary fat, forming milky chyle that drains toward the thoracic duct.', 'Milk ducts are lactiferous ducts.', 'Liver veins are sinusoids and hepatic veins.', 'Gastric glands produce acid.'],
  'Chyle comes from lacteals; a chyle leak shows milky drainage.', A('lymphatic system'));

// ───────── III.A.3.g Muscular (3)
N = 'III.A.3.g';
q(N, 1, 'Where is smooth muscle found?',
  ['In the walls of hollow organs such as the intestines', 'Attached to bones by tendons across the joints', 'Only in the muscular wall of the heart', 'Only in the small muscles of the face'],
  ['Smooth (involuntary) muscle lines hollow organs and blood vessels.', 'That is skeletal muscle.', 'The heart is cardiac muscle.', 'Facial muscles are skeletal.'],
  'Muscle types: skeletal (voluntary), cardiac (heart), smooth (hollow organs, vessels).', A('muscle tissue'));
q(N, 3, 'Why must a patient given a neuromuscular blocking drug be ventilated?',
  ['It blocks acetylcholine at the muscle, paralyzing the breathing muscles', 'It stops the heart muscle, so oxygen can’t be pumped around to the lungs', 'It closes the airway by making the vocal cords go into spasm', 'It makes the lungs fill with fluid, so that they can’t take in air'],
  ['Blockers prevent acetylcholine from activating skeletal muscle, including the diaphragm.', 'Cardiac muscle isn’t blocked.', 'They relax, not tighten, the cords.', 'They don’t cause pulmonary edema.'],
  'Paralytics act at the neuromuscular junction; the patient needs ventilation until reversed.', A('neuromuscular junction'));
q(N, 2, 'What is the direct energy source for muscle contraction?',
  ['ATP', 'Glucose', 'Oxygen', 'Lactic acid'],
  ['ATP powers the cross-bridge cycle.', 'Glucose is broken down to make ATP.', 'Oxygen helps make ATP aerobically.', 'Lactic acid is a by-product.'],
  'Muscle uses ATP; calcium triggers contraction.', A('muscle contraction'));

// ───────── III.A.3.h Neurological (4)
N = 'III.A.3.h';
q(N, 1, 'What does the sympathetic (“fight or flight”) nervous system do?',
  ['Raises heart rate and dilates the pupils', 'Slows heart rate and constricts the pupils', 'Speeds digestion and increases salivation', 'Lowers blood sugar and slows breathing'],
  ['Sympathetic activation speeds the heart, dilates pupils and airways.', 'That is parasympathetic.', 'That is parasympathetic.', 'Sympathetic raises blood sugar.'],
  'Sympathetic: fight or flight. Parasympathetic: rest and digest.', A('autonomic nervous system'));
q(N, 2, 'What is the blood–brain barrier?',
  ['Tight capillary walls that limit what passes into the brain', 'The skull bones that protect the brain from outside injury', 'The tough layer of dura that covers the brain surface', 'The clear fluid that fills the ventricles of the brain'],
  ['Tightly joined capillary cells restrict many drugs and substances from entering brain tissue.', 'The skull is a physical barrier, not this.', 'The dura is a membrane.', 'CSF fills the ventricles.'],
  'The blood–brain barrier affects which drugs reach the brain.', A('brain'));
q(N, 1, 'Which lobe of the brain mainly processes vision?',
  ['The occipital lobe', 'The frontal lobe', 'The temporal lobe', 'The parietal lobes'],
  ['The occipital lobe at the back of the brain processes vision.', 'The frontal lobe handles movement and planning.', 'The temporal lobe handles hearing and memory.', 'The parietal lobe handles sensation.'],
  'Lobes: frontal (motor), parietal (sensory), temporal (hearing), occipital (vision).', A('brain'));
q(N, 2, 'In a neuron, which part carries the impulse away from the cell body?',
  ['The axon', 'The dendrite', 'The synapse', 'The nucleus'],
  ['The axon conducts impulses away; myelin speeds conduction.', 'Dendrites receive signals.', 'A synapse is the junction between cells.', 'The nucleus is in the cell body.'],
  'Neuron: dendrites in, axon out; myelin speeds conduction.', A('nervous tissue'));

// ───────── III.A.3.i Ophthalmic (2)
N = 'III.A.3.i';
q(N, 2, 'How does the eye focus on a near object?',
  ['The ciliary muscle changes the shape of the lens', 'The iris moves the lens forward and back again', 'The cornea changes its curve with each new look', 'The retina moves closer to the back of the lens'],
  ['Accommodation: ciliary muscle contraction lets the lens become rounder for near vision.', 'The iris controls the pupil.', 'The cornea’s shape is fixed.', 'The retina doesn’t move.'],
  'Accommodation is done by the ciliary muscle and lens; it weakens with age.', A('eye'));
q(N, 1, 'Which photoreceptors give color vision?',
  ['Cones', 'Rods', 'Lenses', 'Pupils'],
  ['Cones detect color and fine detail.', 'Rods work in dim light.', 'The lens focuses light.', 'The pupil is an opening.'],
  'Rods: dim light. Cones: color, concentrated in the macula.', A('eye'));

// ───────── III.A.3.j ENT (2)
N = 'III.A.3.j';
q(N, 2, 'What is the path of sound through the ear?',
  ['Eardrum, ossicles, oval window, cochlea', 'Cochlea, oval window, ossicles, eardrum', 'Ossicles, eardrum, cochlea, oval window', 'Oval window, eardrum, cochlea, ossicles'],
  ['Sound vibrates the eardrum, the ossicles amplify it, and the stapes moves the oval window, sending waves into the cochlea.', 'This is reversed.', 'The eardrum is first.', 'The eardrum is first.'],
  'Conductive hearing loss: outer/middle ear; sensorineural: cochlea or nerve.', A('ear'));
q(N, 1, 'What does the nasal cavity do to inhaled air?',
  ['Warms, humidifies and filters it', 'Cools, dries and sterilizes it', 'Adds oxygen to it before the lungs', 'Removes carbon dioxide from it'],
  ['The nasal mucosa and turbinates warm, moisten and filter air.', 'It does the opposite of drying.', 'Oxygen is added in the lungs.', 'CO₂ is removed in the lungs.'],
  'Bypassing the nose (e.g. tracheostomy) means air needs humidifying.', A('respiratory system'));

// ───────── III.A.3.k Peripheral vascular (3)
N = 'III.A.3.k';
q(N, 1, 'How do artery walls differ from vein walls?',
  ['Arteries have thicker, more muscular walls for higher pressure', 'Arteries have thinner walls and one-way valves inside them', 'Arteries and veins have identical walls and pressures', 'Arteries have no muscle and rely on calf muscle pumping'],
  ['Arteries carry blood at high pressure and have thick muscular, elastic walls.', 'Veins are thinner and have valves.', 'Their walls differ because arteries carry blood at much higher pressure.', 'Muscle pumping by the calf describes how veins return blood.'],
  'Arteries: thick, elastic, high pressure. Veins: thin, valves, low pressure.', A('blood vessels'));
q(N, 1, 'Where does exchange of oxygen and nutrients with the tissues happen?',
  ['In the capillaries', 'In the large arteries', 'In the large veins', 'In the heart chambers'],
  ['Capillary walls are one cell thick, allowing exchange.', 'Arteries are too thick-walled.', 'Veins are too thick-walled.', 'The heart pumps; it doesn’t exchange with tissues.'],
  'Capillaries, one cell thick, are where exchange with the tissues happens.', A('blood vessels'));
q(N, 2, 'Which vessels hold most of the body’s blood at any moment?',
  ['The veins', 'The arteries', 'The capillaries', 'The heart chambers'],
  ['Veins hold about 60–70% of blood volume, acting as a reservoir.', 'Arteries hold much less.', 'Capillaries hold a small share.', 'The heart holds a small share.'],
  'Veins are capacitance vessels; pooling (e.g. head-up positions) lowers return to the heart.', A('blood vessels'));

// ───────── III.A.3.l Pulmonary (5)
N = 'III.A.3.l';
q(N, 2, 'How is most oxygen carried in the blood?',
  ['Bound to hemoglobin', 'Dissolved in plasma', 'Attached to platelets', 'Carried as bicarbonate'],
  ['About 98% of oxygen is bound to hemoglobin.', 'Only a little is dissolved.', 'Platelets don’t carry oxygen.', 'Bicarbonate carries CO₂.'],
  'Oxygen: mostly on hemoglobin. CO₂: mostly as bicarbonate.', A('respiration'));
q(N, 1, 'What is a normal oxygen saturation (SpO₂) on room air for a healthy adult?',
  ['About 95–100%', 'About 75–80%', 'About 50–60%', 'About 85–88% only'],
  ['A healthy adult usually reads 95–100%.', '75–80% is severe hypoxemia.', '50–60% is life-threatening.', '85–88% is low.'],
  'An SpO₂ below about 90% is low and needs prompt attention.', A('respiration'));
q(N, 2, 'About how much air moves in and out with each normal resting breath (tidal volume) in an adult?',
  ['About 500 mL', 'About 50 mL', 'About 3,000 mL', 'About 6,000 mL'],
  ['Tidal volume is about 500 mL in an adult at rest.', '50 mL is too little.', '3,000 mL is near inspiratory capacity.', '6,000 mL is near total lung capacity.'],
  'Lung volumes: tidal ≈ 500 mL; total capacity ≈ 6 L.', A('pulmonary ventilation'));
q(N, 3, 'Why does the lung collapse when air enters the pleural space?',
  ['The negative pressure that holds the lung against the chest wall is lost', 'The air in the pleural space makes the alveoli produce less surfactant', 'The diaphragm stops contracting as soon as air enters the chest', 'The main bronchi close off automatically to protect the airway'],
  ['Normally the pleural space has negative pressure; air entering it lets the lung’s elastic recoil collapse it.', 'Surfactant isn’t the immediate cause.', 'The diaphragm still contracts.', 'The bronchi don’t close off.'],
  'Pneumothorax: loss of negative intrapleural pressure; chest tube restores it.', A('pulmonary ventilation'));
q(N, 2, 'What is a normal end-tidal CO₂ reading?',
  ['About 35–45 mmHg', 'About 5–10 mmHg', 'About 80–100 mmHg', 'About 120–140 mmHg'],
  ['Normal ETCO₂ is about 35–45 mmHg.', 'Very low values suggest poor perfusion or a disconnected tube.', 'High values suggest hypoventilation or MH.', 'This is far too high.'],
  'Rising ETCO₂ is an early MH sign; a sudden fall can mean embolism or disconnection.', A('respiration'));

// ───────── III.A.3.m Reproductive (3)
N = 'III.A.3.m';
q(N, 2, 'What triggers ovulation?',
  ['A surge of luteinizing hormone (LH)', 'A fall in human chorionic gonadotropin', 'A rise in prolactin from the pituitary', 'A rise in oxytocin from the hypothalamus'],
  ['A mid-cycle LH surge causes the follicle to release the egg.', 'hCG is made in pregnancy.', 'Prolactin stimulates milk production.', 'Oxytocin causes contractions and milk let-down.'],
  'Ovulation follows the LH surge, around day 14 of a 28-day cycle.', A('female reproductive cycle'));
q(N, 2, 'Which cells produce testosterone?',
  ['The interstitial (Leydig) cells of the testes', 'The Sertoli cells lining the seminiferous tubules', 'The cells of the prostate gland', 'The cells of the seminal vesicles'],
  ['Leydig cells between the tubules make testosterone.', 'Sertoli cells support sperm production.', 'The prostate makes fluid.', 'Seminal vesicles make fluid.'],
  'Leydig cells: testosterone. Sertoli cells: support spermatogenesis.', A('male reproductive system'));
q(N, 1, 'In a typical 28-day menstrual cycle, around which day does ovulation occur?',
  ['Around day 14', 'Around day 1', 'Around day 26', 'Around day 5'],
  ['Ovulation usually occurs mid-cycle, about day 14.', 'Day 1 is the start of menstruation.', 'Day 26 is late in the luteal phase.', 'Day 5 is near the end of menstruation.'],
  'Cycle: menstrual, follicular, ovulation (~day 14), luteal phases.', A('female reproductive cycle'));

// ───────── III.A.3.n Skeletal (3)
N = 'III.A.3.n';
q(N, 1, 'Which cells break down bone?',
  ['Osteoclasts', 'Osteoblasts', 'Osteocytes', 'Chondrocytes'],
  ['Osteoclasts resorb bone.', 'Osteoblasts build bone.', 'Osteocytes maintain mature bone.', 'Chondrocytes make cartilage.'],
  'Bone remodeling balances osteoclasts and osteoblasts.', A('bone tissue'));
q(N, 2, 'How does parathyroid hormone (PTH) affect blood calcium?',
  ['It raises it, partly by releasing calcium from bone', 'It lowers it by storing more calcium in the bones', 'It raises it by stopping the gut absorbing calcium', 'It lowers it by increasing calcium loss in urine'],
  ['PTH raises blood calcium through bone resorption, kidney reabsorption and vitamin D activation.', 'Calcitonin lowers calcium.', 'PTH increases gut absorption indirectly.', 'PTH reduces calcium loss in urine.'],
  'Removing or damaging parathyroids causes low calcium (tingling, cramps).', A('endocrine system'));
q(N, 1, 'What does synovial fluid do?',
  ['Lubricates and nourishes the joint', 'Builds new bone at the growth plate', 'Carries oxygen to the bone marrow', 'Forms the hard shell of long bones'],
  ['Synovial fluid reduces friction and feeds the articular cartilage.', 'Growth plates build bone.', 'Blood carries oxygen.', 'Cortical bone forms the shell.'],
  'Synovial joints: capsule, synovial membrane and fluid, articular cartilage.', A('joints'));

write('anatomy-b9');
