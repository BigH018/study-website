// Run from repo root: node scripts/authoring/pharm-b2.mjs content-batches
// Pharm batch 2: III.C.1.c drugs and solutions (24), III.C.1.d weights, measures and conversions (11),
// III.C.2 maximum dosages (9).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('pharm', { outDir: OUT, stateFile: 'content-batches/pharm-state.json' });
const F = 'Fuller – Surgical Technology';
const PH = `${F}, surgical pharmacology`;
const CALC = `${F}, pharmacology math`;
const LA = `${F}, local anesthetics`;

// ───────── III.C.1.c Drugs and solutions (24)
let T = 'III.C.1.c';
q(T, 2, 'A patient with a history of anaphylaxis to penicillin needs surgical antibiotic prophylaxis. Which choice is commonly ordered instead of cefazolin?',
  ['Clindamycin or vancomycin', 'Amoxicillin with clavulanate', 'Ampicillin with sulbactam', 'Penicillin G benzathine'],
  ['For severe beta-lactam allergy, clindamycin or vancomycin are common alternatives, as ordered.', 'Amoxicillin is a penicillin.', 'Ampicillin is a penicillin.', 'Penicillin G is a penicillin.'],
  'Severe penicillin allergy: avoid beta-lactams; clindamycin or vancomycin are common prophylaxis alternatives.', PH);
q(T, 1, 'Which IV solution is isotonic and contains electrolytes such as potassium, calcium and lactate?',
  ['Lactated Ringer’s solution', 'Sterile water for injection', '3% hypertonic saline', '5% dextrose in water only'],
  ['Lactated Ringer’s is an isotonic balanced electrolyte solution.', 'Sterile water is hypotonic and not given IV alone.', '3% saline is hypertonic.', 'D5W has no electrolytes and acts as free water once the glucose is used.'],
  'LR and 0.9% saline are isotonic crystalloids.', PH);
q(T, 2, 'Which drug reverses the effect of heparin?',
  ['Protamine sulfate', 'Vitamin K', 'Naloxone', 'Dantrolene'],
  ['Protamine binds heparin and neutralizes it.', 'Vitamin K reverses warfarin.', 'Naloxone reverses opioids.', 'Dantrolene treats MH.'],
  'Heparin → protamine; warfarin → vitamin K.', PH);
q(T, 2, 'Which drug reverses the effect of warfarin (Coumadin)?',
  ['Vitamin K (phytonadione)', 'Protamine sulfate', 'Flumazenil (Romazicon)', 'Atropine sulfate'],
  ['Vitamin K restores production of clotting factors blocked by warfarin.', 'Protamine reverses heparin.', 'Flumazenil reverses benzodiazepines.', 'Atropine treats bradycardia.'],
  'Warfarin is reversed with vitamin K (or factor concentrates in emergencies).', PH);
q(T, 3, 'During a sentinel node biopsy, isosulfan blue dye is injected. What reaction should the team watch for?',
  ['A serious allergic reaction (anaphylaxis)', 'A drop in blood sugar requiring glucose', 'Green urine that means kidney failure', 'Muscle rigidity similar to malignant hyperthermia'],
  ['Isosulfan blue can cause anaphylaxis, so the team watches for it.', 'It does not cause hypoglycemia.', 'Blue-green urine can follow some blue dyes but is not kidney failure.', 'It does not cause MH-like rigidity.'],
  'Isosulfan blue (Lymphazurin) can cause anaphylaxis; it also falsely lowers pulse oximetry readings.', PH);
q(T, 2, 'Which dye is used with a special camera to show blood flow or bile ducts by fluorescence?',
  ['Indocyanine green (ICG)', 'Gentian violet', 'Methylene blue dye', 'Povidone-iodine (Betadine)'],
  ['ICG fluoresces under near-infrared light, showing perfusion and biliary anatomy.', 'Gentian violet is used for skin marking.', 'Methylene blue is a visible blue dye.', 'Povidone-iodine is an antiseptic.'],
  'ICG is used with near-infrared imaging for perfusion and biliary mapping.', PH);
q(T, 2, 'Why is indigo carmine (or methylene blue) sometimes given IV during pelvic surgery?',
  ['It colors the urine so that leaks from the ureters or bladder can be seen', 'It stains the uterus so that it can be removed more easily from the pelvis', 'It numbs the bladder wall so that the catheter is more comfortable', 'It thins the blood so that clots cannot form in the pelvic veins'],
  ['The blue dye is excreted in urine, helping to check ureteral patency and find urinary leaks.', 'It does not stain the uterus for removal.', 'It is not an anesthetic.', 'It is not an anticoagulant.'],
  'Blue dyes in the urine help confirm ureteral patency and find bladder injuries.', PH);
q(T, 1, 'What is gentian violet commonly used for in the OR?',
  ['Marking the skin', 'Stopping bleeding', 'Numbing the skin', 'Irrigating wounds'],
  ['Gentian violet is a marking dye for the skin.', 'It is not a hemostatic.', 'It is not an anesthetic.', 'It is not an irrigant.'],
  'Gentian violet is used to mark the skin.', PH);
q(T, 3, 'Which uterotonic drug should be avoided in a patient with high blood pressure?',
  ['Methylergonovine (Methergine)', 'Oxytocin (Pitocin)', 'Carboprost tromethamine (Hemabate)', 'Misoprostol (Cytotec)'],
  ['Methylergonovine causes vasoconstriction and can dangerously raise blood pressure.', 'Oxytocin is the first-line uterotonic.', 'Carboprost is used with caution in asthma, not mainly hypertension.', 'Misoprostol is not the classic hypertension concern.'],
  'Methylergonovine is avoided in hypertension; carboprost is avoided in asthma.', `${F}, obstetric pharmacology`);
q(T, 2, 'Which drug is given IV to lower intracranial pressure by drawing fluid out of brain tissue?',
  ['Mannitol', 'Heparin', 'Oxytocin', 'Atropine'],
  ['Mannitol is an osmotic diuretic that reduces brain swelling and ICP.', 'Heparin is an anticoagulant.', 'Oxytocin contracts the uterus.', 'Atropine treats bradycardia.'],
  'Mannitol (osmotic diuretic) reduces intracranial pressure.', `${F}, neurosurgical pharmacology`);
q(T, 2, 'During cataract surgery, what is a viscoelastic agent (e.g., Healon) used for?',
  ['To keep the anterior chamber formed and protect the corneal endothelium', 'To dilate the pupil before the incision is made in the cornea', 'To numb the surface of the eye during the procedure', 'To stain the lens capsule so that the surgeon can see it easily under the microscope'],
  ['Viscoelastics maintain space in the eye and protect delicate tissue.', 'Pupils are dilated with mydriatic drops.', 'Topical anesthetics numb the eye.', 'Capsule stains (e.g., trypan blue) are different agents.'],
  'Viscoelastics maintain the anterior chamber and protect the endothelium.', `${F}, ophthalmic pharmacology`);
q(T, 2, 'What does a mydriatic eye drop do?',
  ['Dilates the pupil', 'Constricts the pupil', 'Numbs the cornea', 'Lowers eye pressure'],
  ['Mydriatics (e.g., phenylephrine, tropicamide) dilate the pupil.', 'Miotics constrict the pupil.', 'Topical anesthetics numb the cornea.', 'Glaucoma drugs lower pressure.'],
  'Mydriatic drops dilate the pupil; miotic drops constrict it.', `${F}, ophthalmic pharmacology`);
q(T, 1, 'Which solution is used to irrigate the inside of the eye during surgery?',
  ['Balanced salt solution (BSS)', 'Sterile water for irrigation', 'Hydrogen peroxide 3%', 'Povidone-iodine 10%'],
  ['BSS is formulated to match intraocular fluid.', 'Sterile water damages eye tissues.', 'Peroxide damages tissues.', 'Concentrated iodine is not an intraocular irrigant.'],
  'BSS is the intraocular irrigating solution.', `${F}, ophthalmic pharmacology`);
q(T, 3, 'Why is barium contrast never used during an open abdominal procedure?',
  ['Barium in the peritoneal cavity causes severe inflammation (peritonitis)', 'Barium is radioactive and contaminates the operating room', 'Barium cannot be seen on x-ray images taken during surgery', 'Barium dissolves the absorbable sutures used to close the bowel wall'],
  ['Barium is not absorbed and causes severe peritoneal reaction; water-soluble iodinated contrast is used instead.', 'Barium is not radioactive.', 'Barium is radiopaque.', 'Barium does not dissolve sutures.'],
  'Intraoperative imaging uses water-soluble iodinated contrast, not barium.', `${F}, radiology in surgery`);
q(T, 2, 'Before iodinated contrast is used, what should be checked in the patient’s history?',
  ['Previous contrast reactions and kidney function', 'The patient’s blood type and crossmatch', 'The patient’s preferred pain medication', 'Whether the patient wears glasses or contact lenses'],
  ['Prior reactions and kidney problems raise the risks of iodinated contrast.', 'Blood type is unrelated.', 'Pain preferences are unrelated.', 'Glasses are unrelated.'],
  'Check contrast allergy history and kidney function before iodinated contrast.', `${F}, radiology in surgery`);
q(T, 2, 'Which drug class is enoxaparin (Lovenox)?',
  ['Low-molecular-weight heparin (anticoagulant)', 'Antibiotic used for surgical prophylaxis', 'Local anesthetic used for infiltration', 'Neuromuscular blocker used for intubation'],
  ['Enoxaparin is an LMWH used to prevent and treat clots.', 'It is not an antibiotic.', 'It is not an anesthetic.', 'It is not a muscle relaxant.'],
  'Enoxaparin is a low-molecular-weight heparin for DVT prevention.', PH);
q(T, 2, 'Which drug is the first-line treatment for anaphylaxis?',
  ['Epinephrine', 'Diphenhydramine', 'Ondansetron', 'Midazolam'],
  ['Epinephrine reverses airway swelling and hypotension in anaphylaxis.', 'Antihistamines help but are not first line.', 'Ondansetron is an antiemetic.', 'Midazolam is a sedative.'],
  'Epinephrine is first-line for anaphylaxis.', PH);
q(T, 1, 'Which drug class does cefazolin (Ancef) belong to?',
  ['A cephalosporin antibiotic', 'A local anesthetic', 'An anticoagulant', 'A muscle relaxant'],
  ['Cefazolin is a first-generation cephalosporin, common for surgical prophylaxis.', 'It is not an anesthetic.', 'It is not an anticoagulant.', 'It is not a muscle relaxant.'],
  'Cefazolin is a cephalosporin used for surgical prophylaxis.', PH);
q(T, 3, 'A patient on long-term steroids is having major surgery. Why might extra IV hydrocortisone be ordered?',
  ['Their adrenal glands may not make enough cortisol for the stress of surgery', 'Hydrocortisone stops all bleeding from the surgical wound', 'Hydrocortisone works as an antibiotic for wound infections', 'Steroids speed up the patient’s recovery from the general anesthetic'],
  ['Long-term steroids suppress the adrenal response, so a stress dose prevents adrenal crisis.', 'Steroids are not hemostatics.', 'Steroids are not antibiotics.', 'They do not speed emergence.'],
  'Patients on chronic steroids may need stress-dose steroids for surgery.', PH);
q(T, 2, 'Which drug is commonly used to raise blood pressure during anesthesia?',
  ['Phenylephrine', 'Furosemide', 'Heparin', 'Naloxone'],
  ['Phenylephrine is a vasopressor that raises blood pressure.', 'Furosemide is a diuretic.', 'Heparin is an anticoagulant.', 'Naloxone reverses opioids.'],
  'Phenylephrine and ephedrine are common vasopressors in anesthesia.', PH);
q(T, 2, 'Which drug is a loop diuretic that increases urine output?',
  ['Furosemide (Lasix)', 'Mannitol (Osmitrol)', 'Oxytocin (Pitocin)', 'Ketorolac (Toradol)'],
  ['Furosemide is a loop diuretic.', 'Mannitol is an osmotic diuretic.', 'Oxytocin contracts the uterus.', 'Ketorolac is an NSAID.'],
  'Furosemide = loop diuretic; mannitol = osmotic diuretic.', PH);
q(T, 2, 'Why might a surgeon stop a patient’s aspirin before an elective operation?',
  ['It reduces platelet function and increases bleeding', 'It causes malignant hyperthermia under anesthesia', 'It makes local anesthetics stop working completely', 'It raises the blood sugar to dangerous levels'],
  ['Aspirin irreversibly inhibits platelets, increasing bleeding risk.', 'Aspirin is not an MH trigger.', 'It does not block local anesthetics.', 'It does not cause dangerous hyperglycemia.'],
  'Antiplatelet and anticoagulant drugs are reviewed before surgery because of bleeding risk.', PH);
q(T, 1, 'Which solution is most commonly used to irrigate a wound or body cavity?',
  ['Normal saline (0.9% sodium chloride)', 'Sterile water for injection', 'Hydrogen peroxide 3% solution', 'Isopropyl alcohol 70% solution'],
  ['Isotonic saline is safe for tissues and cavities.', 'Sterile water is hypotonic and can lyse cells.', 'Peroxide damages tissue.', 'Alcohol damages tissue and is flammable.'],
  'Normal saline (0.9%) is the standard isotonic irrigant.', PH);
q(T, 3, 'Topical epinephrine 1:1,000 is placed on cottonoids during sinus surgery. Why must it be labeled and kept apart from injectables?',
  ['It is very concentrated and could be fatal if injected by mistake', 'It must be kept cold, so it cannot sit near the other drugs', 'It reacts with saline and turns into a toxic gas on the sterile field', 'It loses its effect if it is placed near the light handles'],
  ['1:1,000 epinephrine is 1 mg/mL, far stronger than injectable local mixes; mix-ups can cause arrhythmias or death.', 'Storage temperature is not the reason.', 'It does not form a gas with saline.', 'Light handles do not affect it.'],
  'Concentrated topical epinephrine must be clearly labeled and kept separate from injectables.', `${F}, medication safety`);

// ───────── III.C.1.d Weights, measures and conversions (11)
T = 'III.C.1.d';
q(T, 1, 'How many milliliters are in 1 cubic centimeter (cc)?',
  ['1 mL', '10 mL', '100 mL', '0.1 mL'],
  ['1 cc equals 1 mL: a cubic centimeter is the same volume as a milliliter.', '10 mL would be 10 cc, not 1 cc.', '100 mL would be 100 cc.', '0.1 mL would be 0.1 cc.'],
  '1 cc = 1 mL; the two units are used interchangeably.', CALC);
q(T, 2, 'A patient weighs 154 lb. What is their weight in kilograms?',
  ['70 kg', '339 kg', '77 kg', '60 kg'],
  ['154 ÷ 2.2 = 70 kg.', 'This multiplies instead of dividing.', '77 kg comes from dividing by 2.', '60 kg is too low.'],
  '1 kg = 2.2 lb; divide pounds by 2.2 to get kilograms.', CALC);
q(T, 1, 'How many milligrams are in 1 gram?',
  ['1,000 mg', '100 mg', '10 mg', '10,000 mg'],
  ['1 g = 1,000 mg (milli- means one-thousandth).', '100 mg is only one-tenth of a gram.', '10 mg is only one-hundredth of a gram.', '10,000 mg would be 10 grams.'],
  '1 g = 1,000 mg; 1 mg = 1,000 mcg; each step is a factor of 1,000.', CALC);
q(T, 2, 'How many micrograms are in 0.5 mg?',
  ['500 mcg', '50 mcg', '5,000 mcg', '5 mcg'],
  ['0.5 mg × 1,000 = 500 mcg.', '50 mcg is 0.05 mg, ten times too small.', '5,000 mcg is 5 mg, ten times too large.', '5 mcg is 0.005 mg, a hundred times too small.'],
  'To convert mg to mcg, multiply by 1,000.', CALC);
q(T, 2, 'A patient’s temperature is 104 °F. What is it in Celsius?',
  ['40 °C', '38 °C', '42 °C', '36 °C'],
  ['(104 − 32) × 5/9 = 40 °C.', '38 °C is 100.4 °F.', '42 °C is 107.6 °F.', '36 °C is 96.8 °F.'],
  '°C = (°F − 32) × 5/9; °F = °C × 9/5 + 32.', CALC);
q(T, 2, 'How many milligrams of lidocaine are in each mL of a 2% solution?',
  ['20 mg/mL', '2 mg/mL', '200 mg/mL', '0.2 mg/mL'],
  ['A 1% solution is 10 mg/mL, so 2% is 20 mg/mL.', 'This forgets that 1% = 10 mg/mL.', 'This is ten times too much.', 'This is far too little.'],
  'Percent strength × 10 = mg per mL (1% = 10 mg/mL).', CALC);
q(T, 3, 'Epinephrine 1:100,000 is mixed with a local anesthetic. How much epinephrine is in each mL?',
  ['0.01 mg (10 mcg)', '0.1 mg (100 mcg)', '1 mg (1,000 mcg)', '0.001 mg (1 mcg)'],
  ['1:100,000 = 1 g in 100,000 mL = 1,000 mg in 100,000 mL = 0.01 mg/mL.', 'That is 1:10,000.', 'That is 1:1,000.', 'That is 1:1,000,000.'],
  '1:1,000 = 1 mg/mL; 1:10,000 = 0.1 mg/mL; 1:100,000 = 0.01 mg/mL; 1:200,000 = 0.005 mg/mL.', CALC);
q(T, 1, 'How many milliliters are in 1 liter?',
  ['1,000 mL', '100 mL', '10 mL', '10,000 mL'],
  ['1 L = 1,000 mL (milli- means one-thousandth).', '100 mL is one-tenth of a liter (a deciliter).', '10 mL is one-hundredth of a liter.', '10,000 mL would be 10 liters.'],
  '1 L = 1,000 mL; a liter bag of saline holds 1,000 mL.', CALC);
q(T, 2, 'About how many milliliters are in 1 fluid ounce?',
  ['30 mL', '5 mL', '15 mL', '100 mL'],
  ['1 fl oz ≈ 30 mL.', '5 mL is a teaspoon.', '15 mL is a tablespoon.', '100 mL is far too much.'],
  '1 oz ≈ 30 mL; 1 tbsp = 15 mL; 1 tsp = 5 mL.', CALC);
q(T, 3, 'The surgeon injected 15 mL of 0.5% bupivacaine. How many milligrams were given?',
  ['75 mg', '7.5 mg', '750 mg', '30 mg'],
  ['0.5% = 5 mg/mL; 15 mL × 5 mg/mL = 75 mg.', '7.5 mg treats 0.5% as 0.5 mg/mL, ten times too little.', '750 mg treats 0.5% as 50 mg/mL, ten times too much.', '30 mg uses 2 mg/mL, which is not 0.5%.'],
  'Milligrams given = mL × (percent × 10); 0.5% = 5 mg/mL.', CALC);
q(T, 1, 'How many centimeters are in 1 inch?',
  ['2.54 cm', '1.5 cm', '5.08 cm', '10 cm'],
  ['1 inch = 2.54 cm exactly.', '1.5 cm is only about 0.6 inch.', '5.08 cm is 2 inches, not 1.', '10 cm is about 4 inches.'],
  '1 inch = 2.54 cm; useful for sizing implants and dressings.', CALC);

// ───────── III.C.2 Maximum dosages (9)
T = 'III.C.2';
q(T, 2, 'What is a commonly cited maximum dose of plain lidocaine (without epinephrine) for an adult?',
  ['About 4.5 mg/kg, up to 300 mg', 'About 7 mg/kg, up to 500 mg', 'About 2.5 mg/kg, up to 175 mg', 'About 15 mg/kg, up to 1,000 mg'],
  ['Plain lidocaine is commonly limited to about 4.5 mg/kg (max about 300 mg).', 'That is lidocaine with epinephrine.', 'That is plain bupivacaine.', 'That is far above safe limits.'],
  'Lidocaine: plain ≈ 4.5 mg/kg (300 mg max); with epinephrine ≈ 7 mg/kg (500 mg max).', LA);
q(T, 2, 'What is a commonly cited maximum dose of lidocaine with epinephrine for an adult?',
  ['About 7 mg/kg, up to 500 mg', 'About 4.5 mg/kg, up to 300 mg', 'About 3 mg/kg, up to 225 mg', 'About 1 mg/kg, up to 50 mg'],
  ['Epinephrine slows absorption, so the limit rises to about 7 mg/kg (max about 500 mg).', 'That is plain lidocaine.', 'That is bupivacaine with epinephrine.', 'That is far too low.'],
  'Epinephrine allows a higher local anesthetic dose by slowing absorption.', LA);
q(T, 2, 'What is a commonly cited maximum dose of plain bupivacaine (Marcaine) for an adult?',
  ['About 2.5 mg/kg, up to 175 mg', 'About 4.5 mg/kg, up to 300 mg', 'About 7 mg/kg, up to 500 mg', 'About 10 mg/kg, up to 700 mg'],
  ['Bupivacaine is more potent and cardiotoxic, so its limit is lower (about 2.5 mg/kg, max about 175 mg).', 'That is plain lidocaine.', 'That is lidocaine with epinephrine.', 'That is far too high.'],
  'Bupivacaine: plain ≈ 2.5 mg/kg (175 mg); with epinephrine ≈ 3 mg/kg (225 mg).', LA);
q(T, 3, 'A 60 kg patient is having local infiltration with plain 1% lidocaine. Using 4.5 mg/kg, about how many mL is the maximum?',
  ['27 mL', '45 mL', '18 mL', '60 mL'],
  ['60 × 4.5 = 270 mg; 1% = 10 mg/mL; 270 ÷ 10 = 27 mL.', 'This would be 450 mg, over the limit.', 'This is too low a calculation.', 'This would be 600 mg, far over the limit.'],
  'Maximum mL = (kg × mg/kg) ÷ (percent × 10), never above the absolute maximum.', CALC);
q(T, 3, 'Why is bupivacaine’s maximum dose lower than lidocaine’s?',
  ['It is more potent and more toxic to the heart', 'It wears off much faster than lidocaine does', 'It is always mixed with a strong antibiotic', 'It is given only by mouth, never by injection'],
  ['Bupivacaine is long-acting and more cardiotoxic, so overdose is especially dangerous.', 'It lasts longer, not shorter.', 'It is not mixed with antibiotics.', 'It is injected.'],
  'Bupivacaine is long-acting and more cardiotoxic than lidocaine.', LA);
q(T, 2, 'Why is the total amount of local anesthetic tracked during a case?',
  ['So the total stays under the maximum safe dose for the patient’s weight', 'So the patient can be charged for every milliliter that was used', 'So the same amount can be ordered again for the next patient', 'So the surgeon knows exactly when to switch to a general anesthetic'],
  ['Exceeding the maximum dose risks local anesthetic systemic toxicity.', 'Billing is not the safety reason.', 'Ordering is not the safety reason.', 'Switching anesthesia type is not decided by this.'],
  'Track local anesthetic totals to stay below maximum doses.', LA);
q(T, 3, 'What is the treatment for severe local anesthetic systemic toxicity (LAST) after airway support?',
  ['IV lipid emulsion (20% Intralipid)', 'IV protamine sulfate', 'IV naloxone (Narcan) bolus', 'IV dantrolene (Dantrium/Revonto)'],
  ['Lipid emulsion binds local anesthetic and is the specific treatment, along with airway and seizure management.', 'Protamine reverses heparin.', 'Naloxone reverses opioids.', 'Dantrolene treats MH.'],
  'LAST: stop the injection, support the airway, treat seizures, give lipid emulsion 20%.', LA);
q(T, 2, 'How is heparin dose measured and written on a label?',
  ['In units, written out as "units"', 'In milligrams, abbreviated "mg"', 'In "U", the short abbreviation', 'In milliliters only, with no strength'],
  ['Heparin is dosed in units; "U" is on the do-not-use list because it can be misread as 0 or 4.', 'Heparin is not dosed in mg in practice.', '"U" is a dangerous abbreviation.', 'Strength must be on the label.'],
  'Heparin is dosed in units; write "units", never "U".', `${F}, medication safety`);
q(T, 2, 'Why does adding epinephrine to lidocaine allow a larger maximum dose?',
  ['It constricts vessels, slowing absorption into the blood', 'It speeds up how fast the liver breaks down the lidocaine', 'It blocks the lidocaine from reaching the heart at all', 'It makes the lidocaine wear off more quickly in tissue'],
  ['Vasoconstriction keeps the drug in the tissue longer, lowering peak blood levels.', 'It does not change liver metabolism this way.', 'It does not block the drug from the heart.', 'It makes the block last longer, not shorter.'],
  'Epinephrine slows absorption, prolonging the block and reducing peak blood levels.', LA);

write('pharm-b2');
