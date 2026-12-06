// Run from repo root: node scripts/authoring/pharm-b3.mjs content-batches
// Pharm batch 3 (bank doubling): III.C.1.a anesthesia agents (20), b anesthesia methods (14), c drugs and solutions (24),
// d weights, measures, conversions (12), III.C.2 maximum doses (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('pharm', { outDir: OUT, stateFile: 'content-batches/pharm-state.json', initialKeys: [20, 20, 20, 20] });
const P = (topic) => `Snyder & Keegan – Pharmacology for the Surgical Technologist, ${topic}`;
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;

// ───────── III.C.1.a Anesthesia agents (20)
let N = 'III.C.1.a';
q(N, 1, 'Which type of drug is rocuronium?',
  ['A nondepolarizing neuromuscular blocker', 'A depolarizing neuromuscular blocking agent', 'An opioid analgesic for severe pain', 'An inhaled general anesthetic gas'],
  ['Rocuronium blocks acetylcholine receptors without depolarizing them.', 'Succinylcholine is the depolarizing blocker.', 'It isn’t an opioid.', 'It isn’t inhaled.'],
  'Nondepolarizers: rocuronium, vecuronium, cisatracurium.', P('neuromuscular blockers'));
q(N, 2, 'Which drug is commonly used to reverse a nondepolarizing neuromuscular block at the end of a case?',
  ['Neostigmine', 'Naloxone', 'Flumazenil', 'Dantrolene'],
  ['Neostigmine raises acetylcholine levels to overcome the block (sugammadex is another option).', 'Naloxone reverses opioids.', 'Flumazenil reverses benzodiazepines.', 'Dantrolene treats MH.'],
  'Reversal: neostigmine (+ glycopyrrolate) or sugammadex.', P('neuromuscular blockers'));
q(N, 3, 'Why is glycopyrrolate given together with neostigmine?',
  ['To prevent the slow heart rate and secretions neostigmine causes', 'To make the neostigmine work twice as quickly', 'To keep the patient deeply asleep and still while the block wears off', 'To reverse any opioid given during the case'],
  ['Neostigmine also stimulates muscarinic receptors; glycopyrrolate blocks those effects.', 'It doesn’t speed reversal.', 'It isn’t a sedative.', 'It doesn’t reverse opioids.'],
  'Anticholinesterase + anticholinergic given together.', P('neuromuscular blockers'));
q(N, 2, 'What is a key feature of dexmedetomidine (Precedex) for sedation?',
  ['It sedates with little depression of breathing', 'It is a strong opioid for severe pain', 'It paralyzes the muscles quickly for intubation and surgery', 'It is an inhaled gas for induction'],
  ['Dexmedetomidine is an alpha-2 agonist that preserves respiratory drive.', 'It isn’t an opioid.', 'It doesn’t paralyze.', 'It is given IV.'],
  'Dexmedetomidine: calm sedation, minimal respiratory depression, may slow heart rate.', P('sedatives'));
q(N, 3, 'Why isn’t desflurane used for inhalational (mask) induction?',
  ['It irritates the airway, causing coughing and breath-holding', 'It works far too slowly to put any patient to sleep by mask alone', 'It is only available as an IV injection', 'It is banned for use in all children'],
  ['Desflurane is pungent and irritating, so sevoflurane is used for mask induction.', 'It acts quickly.', 'It is an inhaled agent.', 'It isn’t banned but isn’t used for induction.'],
  'Desflurane: rapid onset and emergence, airway irritant.', P('inhalation anesthetics'));
q(N, 3, 'Why must propofol be drawn up with strict aseptic technique and used promptly?',
  ['Its lipid emulsion supports bacterial growth', 'It turns toxic when exposed to room light', 'It crystallizes in the syringe within minutes', 'It loses all its effect once it is opened'],
  ['Propofol’s fat emulsion is a growth medium; contaminated propofol has caused infections.', 'Light isn’t the main concern.', 'It doesn’t crystallize quickly.', 'It doesn’t lose effect at once.'],
  'Propofol: aseptic handling, discard per label time limits.', P('IV anesthetics'));
q(N, 1, 'What is the most serious side effect of opioids?',
  ['Respiratory depression', 'Increased alertness', 'Muscle rigidity of the jaw', 'High blood sugar'],
  ['Opioids can slow or stop breathing.', 'They sedate, not alert.', 'Jaw rigidity suggests MH after succinylcholine.', 'They don’t raise blood sugar.'],
  'Watch breathing after opioids; naloxone reverses them.', P('opioids'));
q(N, 2, 'Which opioid is ultra-short-acting and given by continuous infusion?',
  ['Remifentanil', 'Morphine', 'Hydromorphone', 'Methadone'],
  ['Remifentanil is broken down quickly by blood esterases, so its effect ends within minutes.', 'Morphine lasts hours.', 'Hydromorphone lasts hours.', 'Methadone is very long-acting.'],
  'Remifentanil: rapid offset; plan postoperative pain control.', P('opioids'));
q(N, 2, 'Ketorolac (Toradol) is given for pain. What risk should be kept in mind?',
  ['It can increase bleeding and affect the kidneys', 'It causes severe respiratory depression', 'It must be reversed with naloxone after surgery', 'It triggers malignant hyperthermia'],
  ['As an NSAID, ketorolac affects platelets and kidney function.', 'It isn’t an opioid.', 'Naloxone doesn’t reverse it.', 'It isn’t an MH trigger.'],
  'Multimodal analgesia uses NSAIDs to reduce opioid needs.', P('analgesics'));
q(N, 1, 'Why is IV acetaminophen often given during surgery?',
  ['To reduce pain and the need for opioids', 'To paralyze the muscles for intubation', 'To reverse the effects of sedation', 'To raise the patient’s blood pressure'],
  ['Acetaminophen is part of multimodal pain control.', 'It isn’t a paralytic.', 'It doesn’t reverse sedation.', 'It doesn’t raise BP.'],
  'Multimodal analgesia combines different pain drugs.', P('analgesics'));
q(N, 2, 'Besides ondansetron, which drug is often given to prevent postoperative nausea and vomiting?',
  ['Dexamethasone', 'Succinylcholine', 'Protamine', 'Heparin'],
  ['Dexamethasone is an effective antiemetic for PONV prevention.', 'Succinylcholine is a muscle relaxant.', 'Protamine reverses heparin.', 'Heparin is an anticoagulant.'],
  'PONV prevention often combines drugs from different classes.', P('antiemetics'));
q(N, 2, 'Which drug is given as a skin patch behind the ear to prevent nausea?',
  ['Scopolamine', 'Fentanyl', 'Nitroglycerin', 'Lidocaine'],
  ['Transdermal scopolamine prevents PONV and motion sickness.', 'Fentanyl patches are for chronic pain.', 'Nitroglycerin patches are for angina.', 'Lidocaine patches are for local pain.'],
  'Scopolamine patch: anticholinergic antiemetic; wash hands after handling.', P('antiemetics'));
q(N, 2, 'A patient is susceptible to malignant hyperthermia. Which anesthetic is considered safe?',
  ['Propofol', 'Sevoflurane', 'Desflurane', 'Succinylcholine'],
  ['Propofol (with opioids and nondepolarizers) is a non-triggering technique.', 'Sevoflurane is a volatile trigger.', 'Desflurane is a volatile trigger.', 'Succinylcholine is a trigger.'],
  'MH-safe: TIVA with propofol, opioids, nondepolarizing relaxants, local anesthetics.', P('malignant hyperthermia'));
q(N, 3, 'Why is succinylcholine avoided in patients with recent major burns or crush injuries?',
  ['It can cause a dangerous rise in blood potassium', 'It can cause a sudden and severe fall in blood sugar', 'It doesn’t work in patients with burns', 'It makes burn wounds bleed heavily'],
  ['Damaged muscle has extra receptors, so succinylcholine releases large amounts of potassium, risking arrest.', 'Succinylcholine has no effect on blood glucose; the danger is potassium release.', 'It still paralyzes burn patients; the problem is the potassium surge, not lack of effect.', 'It doesn’t affect clotting or make burn wounds bleed.'],
  'Succinylcholine hyperkalemia risk: burns, crush, denervation, prolonged immobility.', P('neuromuscular blockers'));
q(N, 2, 'What causes the brief muscle twitching (fasciculations) seen right after succinylcholine?',
  ['It depolarizes the muscles before paralyzing them', 'It is an early allergic reaction to the injected drug', 'It shows the patient is waking up', 'It means the dose was far too low'],
  ['As a depolarizing blocker, it first triggers contractions, then paralysis.', 'Fasciculations aren’t allergy.', 'They don’t mean waking.', 'They occur with normal doses.'],
  'Fasciculations, then paralysis, are typical of succinylcholine.', P('neuromuscular blockers'));
q(N, 2, 'What is “balanced anesthesia”?',
  ['Combining drugs for sleep, pain relief and relaxation', 'Using only one inhaled gas for the whole of the procedure', 'Keeping the patient half awake during the surgery', 'Giving equal doses of every drug on the cart'],
  ['Combining agents lets each be used at lower doses with fewer side effects.', 'One agent alone isn’t balanced anesthesia.', 'That describes sedation.', 'Doses aren’t equal.'],
  'Balanced anesthesia: hypnotic + analgesic + relaxant as needed.', P('general anesthesia'));
q(N, 2, 'What does the minimum alveolar concentration (MAC) of an inhaled anesthetic describe?',
  ['Its potency: the concentration that stops movement to incision in half of patients', 'Its cost: the price of the amount of agent needed for one full hour of anesthesia', 'Its safety: the highest amount that can be given before toxicity', 'Its speed: how many minutes it takes to put a patient to sleep'],
  ['MAC is a measure of potency; a lower MAC means a more potent agent.', 'MAC isn’t cost.', 'MAC isn’t a toxicity limit.', 'MAC isn’t onset time.'],
  'MAC compares inhaled agent potency: the lower the MAC, the more potent the agent.', P('inhalation anesthetics'));
q(N, 3, 'Local anesthetics are either esters or amides. Why does this matter for allergies?',
  ['Ester allergies (linked to PABA) are more common than amide allergies', 'Amide allergies are very common, so they are rarely used', 'Esters and amides cause exactly the same allergic reactions in every patient', 'Only esters can be used in patients with any allergy'],
  ['Esters are metabolized to PABA, which causes more allergic reactions; amides rarely cause true allergy.', 'Amide allergy is rare, which is why amides are so widely used.', 'Allergy rates differ, because only esters break down to PABA.', 'Amides rarely cause true allergy, so they are often the safe alternative to esters.'],
  'Amides have two “i”s (lidocaine, bupivacaine); esters have one (procaine, tetracaine).', P('local anesthetics'));
q(N, 1, 'Which class of local anesthetic is lidocaine?',
  ['Amide', 'Ester', 'Opioid', 'Barbiturate'],
  ['Lidocaine is an amide local anesthetic.', 'Esters include procaine and tetracaine.', 'It isn’t an opioid.', 'It isn’t a barbiturate.'],
  'Lidocaine and bupivacaine are amides; amides are metabolized by the liver.', P('local anesthetics'));
q(N, 2, 'About how much more potent than morphine is fentanyl?',
  ['About 100 times more potent', 'About half as potent', 'About the same potency', 'About 2 times more potent'],
  ['Fentanyl is roughly 50–100 times as potent as morphine, so it is dosed in micrograms.', 'It is far more potent.', 'It is much more potent.', 'It is much more than twice as potent.'],
  'Potent opioids are dosed in micrograms; check units carefully.', P('opioids'));

// ───────── III.C.1.b Methods of anesthesia (14)
N = 'III.C.1.b';
q(N, 2, 'In the classic stages of general anesthesia, which stage is the excitement stage?',
  ['Stage 2', 'Stage 1', 'Stage 3', 'Stage 4'],
  ['Stage 2 can bring excitement, movement and vomiting, so the room stays quiet.', 'Stage 1 is analgesia.', 'Stage 3 is surgical anesthesia.', 'Stage 4 is overdose.'],
  'Guedel stages: 1 analgesia, 2 excitement, 3 surgical, 4 overdose.', P('general anesthesia'));
q(N, 1, 'Local anesthetic is injected directly into the tissue around a small incision. What is this called?',
  ['Local infiltration', 'Spinal anesthesia', 'Epidural anesthesia', 'General anesthesia'],
  ['Infiltration numbs the area by injecting into the tissue itself.', 'Spinal is into the CSF.', 'Epidural is into the epidural space.', 'General makes the patient unconscious.'],
  'Local methods: topical, infiltration, field block, nerve block.', P('local anesthetics'));
q(N, 3, 'Which regional block is common in children for lower-body surgery, given through the sacral hiatus?',
  ['Caudal block', 'Interscalene block', 'Bier block', 'Retrobulbar block'],
  ['A caudal block is an epidural injection through the sacral hiatus.', 'Interscalene blocks the shoulder.', 'Bier block is IV regional for a limb.', 'Retrobulbar is for the eye.'],
  'Caudal: pediatric pain control for lower abdomen and legs.', P('regional anesthesia'));
q(N, 2, 'Which spinal technique limits anesthesia mainly to the perineum, while the patient sits?',
  ['A saddle block', 'A caudal block', 'A field block', 'A Bier block'],
  ['A saddle block with the patient sitting numbs the area that would touch a saddle.', 'Caudal is through the sacral hiatus, often in children.', 'A field block surrounds an incision site.', 'A Bier block is an IV regional block of a limb.'],
  'Saddle block: low spinal for perineal procedures.', P('regional anesthesia'));
q(N, 3, 'How may a severe headache from a spinal puncture be treated if it doesn’t settle?',
  ['An epidural blood patch', 'More spinal anesthetic', 'An IV muscle relaxant', 'A second lumbar puncture'],
  ['Injecting the patient’s own blood into the epidural space seals the CSF leak.', 'More anesthetic doesn’t help.', 'Muscle relaxants don’t seal the leak.', 'Another puncture could worsen it.'],
  'Post-dural puncture headache: fluids, caffeine, rest, then blood patch.', P('regional anesthesia'));
q(N, 3, 'Soon after a spinal or epidural, the patient can’t breathe or speak and the blood pressure falls sharply. What may have happened?',
  ['A high or total spinal block', 'A normal response to the block', 'An allergy to the skin prep', 'A mild post-spinal headache'],
  ['Anesthetic spreading too high blocks breathing and sympathetic tone; airway and BP support are needed.', 'It isn’t normal.', 'The signs fit a high block, not prep allergy.', 'A headache comes later and is mild by comparison.'],
  'High or total spinal is an emergency: airway, breathing, blood pressure support.', P('regional anesthesia'));
q(N, 2, 'Which block is often used to anesthetize the eye for cataract or retinal surgery?',
  ['A retrobulbar or peribulbar block', 'An interscalene brachial plexus block', 'A caudal epidural block', 'A saddle spinal block'],
  ['Injection behind or around the globe numbs and immobilizes the eye.', 'Interscalene is for the shoulder.', 'Caudal is for the lower body.', 'Saddle is for the perineum.'],
  'Eye blocks: retrobulbar, peribulbar, sub-Tenon; topical for some cases.', P('regional anesthesia'));
q(N, 2, 'Why is a rapid-sequence induction (RSI) used?',
  ['To secure the airway quickly when aspiration risk is high', 'To let the patient keep breathing on their own throughout the case', 'To avoid using any muscle relaxant at all', 'To slowly deepen anesthesia with mask ventilation'],
  ['RSI quickly intubates patients with a full stomach to limit aspiration.', 'Patients are intubated and ventilated.', 'A fast-acting relaxant is used.', 'RSI avoids prolonged mask ventilation.'],
  'RSI: preoxygenate, fast induction and relaxant, intubate quickly.', P('general anesthesia'));
q(N, 3, 'For a patient with a known very difficult airway, which technique may be planned?',
  ['Awake fiberoptic intubation', 'Rapid induction with no airway plan', 'Mask anesthesia for the whole case', 'A spinal block in the neck'],
  ['Intubating while the patient breathes spontaneously keeps the airway safe until it is secured.', 'Proceeding without a plan is unsafe.', 'Mask anesthesia may fail in a difficult airway.', 'That isn’t an airway technique.'],
  'Difficult airway: plan, equipment ready, awake techniques.', P('general anesthesia'));
q(N, 3, 'Why might an interscalene block for shoulder surgery make breathing harder on one side?',
  ['It often blocks the phrenic nerve, weakening the diaphragm', 'It numbs the lung tissue itself so that air can’t enter the lung', 'It causes a pneumothorax in every case', 'It paralyzes the muscles of the larynx'],
  ['The phrenic nerve lies close by and is commonly blocked, paralyzing half the diaphragm.', 'Lung tissue isn’t numbed.', 'Pneumothorax is rare.', 'The larynx isn’t blocked this way.'],
  'Interscalene blocks: phrenic nerve palsy is common.', P('regional anesthesia'));
q(N, 2, 'What is deep sedation?',
  ['The patient is hard to rouse and may need help keeping the airway open', 'The patient is relaxed but fully awake and can answer questions normally', 'The patient is unconscious with no response to any pain', 'The patient feels no pain in one limb but is awake'],
  ['Deep sedation responds only to repeated or painful stimulation and may need airway support.', 'That is minimal sedation.', 'That is general anesthesia.', 'That is regional anesthesia.'],
  'Sedation continuum: minimal, moderate, deep, general anesthesia.', P('sedation'));
q(N, 1, 'What is commonly used to guide the needle when placing a peripheral nerve block?',
  ['Ultrasound', 'Fluoroscopy only', 'A Doppler pencil', 'A gamma probe'],
  ['Ultrasound shows the nerve and needle, improving accuracy and safety.', 'Fluoroscopy isn’t usual for peripheral blocks.', 'Doppler detects blood flow.', 'A gamma probe detects radioactivity.'],
  'Ultrasound-guided regional anesthesia is standard.', P('regional anesthesia'));
q(N, 1, 'What is an advantage of regional anesthesia?',
  ['The patient can stay awake with less systemic drug', 'The patient is always fully unconscious and completely still', 'It never has any side effects at all', 'It needs no monitoring during surgery'],
  ['Regional anesthesia numbs an area while limiting whole-body drug effects.', 'Patients may be awake.', 'It has side effects.', 'Monitoring is required.'],
  'Regional anesthesia can reduce airway and systemic drug risks.', P('regional anesthesia'));
q(N, 3, 'Which local anesthetic is usually used for an IV regional (Bier) block?',
  ['Lidocaine without epinephrine', 'Bupivacaine with epinephrine', 'Bupivacaine without epinephrine', 'Lidocaine with epinephrine'],
  ['Plain lidocaine is used; bupivacaine is too cardiotoxic if the tourniquet fails, and epinephrine isn’t used IV this way.', 'Bupivacaine is too cardiotoxic.', 'Bupivacaine is too cardiotoxic.', 'Epinephrine isn’t used in a Bier block.'],
  'Bier block: plain lidocaine, double tourniquet, careful timing.', P('regional anesthesia'));

// ───────── III.C.1.c Drugs and solutions (24)
N = 'III.C.1.c';
q(N, 2, 'Why is vancomycin infused slowly?',
  ['Fast infusion can cause flushing and low blood pressure', 'Fast infusion makes the drug turn into a solid inside the IV line', 'Slow infusion is only needed in children', 'Slow infusion makes it work as a sedative'],
  ['Rapid vancomycin causes histamine release (flushing, hypotension), so it runs over at least an hour.', 'It doesn’t solidify.', 'It applies to adults too.', 'It isn’t a sedative.'],
  'Vancomycin: MRSA coverage; start early enough to infuse slowly.', P('antibiotics'));
q(N, 1, 'Which IV solution is used with a blood transfusion?',
  ['0.9% normal saline', 'Lactated Ringer’s', 'Dextrose 5% in water', 'Sterile water'],
  ['Normal saline is compatible with red cells.', 'The calcium in LR can cause clotting in the line.', 'D5W can cause red cell damage.', 'Sterile water causes hemolysis.'],
  'Blood is given only with 0.9% normal saline, never with LR or dextrose solutions.', P('IV solutions'));
q(N, 2, 'Why isn’t dextrose 5% in water (D5W) used to replace large blood or fluid losses?',
  ['Once its glucose is used, it acts like free water and enters cells', 'It contains too much sodium for most patients', 'It clots blood in the IV line immediately', 'It is a colloid that stays only in the blood vessels for many hours'],
  ['D5W becomes hypotonic in the body, so little stays in the circulation.', 'It has no sodium.', 'It doesn’t clot blood immediately.', 'It isn’t a colloid.'],
  'Use isotonic crystalloids (NS, LR) for volume replacement.', P('IV solutions'));
q(N, 2, 'What is albumin used for in surgery?',
  ['As a colloid to expand blood volume', 'As an antibiotic against MRSA', 'As a local anesthetic for blocks', 'As a hemostatic agent on bone'],
  ['Albumin is a protein colloid that helps keep fluid in vessels.', 'It isn’t an antibiotic.', 'It isn’t an anesthetic.', 'It isn’t a hemostat.'],
  'Colloids (albumin) vs crystalloids (NS, LR).', P('IV solutions'));
q(N, 3, 'Carboprost (Hemabate) is used for postpartum hemorrhage. In which patient should it be used with caution?',
  ['A patient with asthma', 'A patient with high blood pressure', 'A patient with a latex allergy', 'A patient with type 2 diabetes'],
  ['Carboprost can cause bronchospasm, so asthma is a relative contraindication.', 'High BP is the concern with methylergonovine.', 'Latex allergy isn’t related.', 'Diabetes isn’t the main concern.'],
  'Uterotonics: oxytocin, methylergonovine (avoid in hypertension), carboprost (avoid in asthma), misoprostol.', P('uterotonics'));
q(N, 1, 'What does tranexamic acid (TXA) do?',
  ['It slows the breakdown of clots to reduce bleeding', 'It thins the blood to prevent clots forming in the veins', 'It reverses the effects of heparin quickly', 'It raises blood pressure during hemorrhage'],
  ['TXA is an antifibrinolytic that stabilizes clots.', 'It doesn’t thin blood.', 'Protamine reverses heparin.', 'It isn’t a vasopressor.'],
  'TXA is used in orthopedic, trauma, obstetric and cardiac surgery.', P('hemostatic drugs'));
q(N, 3, 'A patient with von Willebrand disease is bleeding. Which drug may help release clotting factors?',
  ['Desmopressin (DDAVP)', 'Heparin sodium infusion', 'Enoxaparin', 'Alteplase'],
  ['Desmopressin releases von Willebrand factor and factor VIII from stores.', 'Heparin is an anticoagulant.', 'Enoxaparin is an anticoagulant.', 'Alteplase breaks down clots.'],
  'Desmopressin helps some bleeding disorders.', P('hemostatic drugs'));
q(N, 3, 'Why is hyaluronidase sometimes added to local anesthetic for eye blocks?',
  ['It helps the anesthetic spread through the tissue', 'It makes the anesthetic last for several days', 'It stops the eye from bleeding during surgery', 'It turns the anesthetic into a visible dye for marking'],
  ['Hyaluronidase breaks down tissue ground substance, improving spread.', 'It doesn’t prolong action that much.', 'It isn’t a hemostat.', 'It isn’t a dye.'],
  'Hyaluronidase: spreading agent in ophthalmic blocks.', P('ophthalmic agents'));
q(N, 2, 'Which vasopressor raises both blood pressure and heart rate?',
  ['Ephedrine', 'Phenylephrine', 'Esmolol', 'Nitroglycerin'],
  ['Ephedrine stimulates the heart and vessels, raising BP and heart rate.', 'Phenylephrine raises BP and may slow the heart.', 'Esmolol lowers heart rate.', 'Nitroglycerin lowers BP.'],
  'Pressors: ephedrine (↑BP, ↑HR), phenylephrine (↑BP, reflex ↓HR).', P('vasopressors'));
q(N, 2, 'Which drug is a short-acting beta blocker used to slow a fast heart rate during surgery?',
  ['Esmolol', 'Atropine', 'Ephedrine', 'Epinephrine'],
  ['Esmolol is a fast, short-acting beta blocker.', 'Atropine speeds the heart.', 'Ephedrine speeds the heart.', 'Epinephrine speeds the heart.'],
  'Beta blockers: esmolol, labetalol, metoprolol.', P('cardiovascular drugs'));
q(N, 2, 'Which drug dilates blood vessels and may be used to lower blood pressure or treat chest pain?',
  ['Nitroglycerin', 'Phenylephrine', 'Vasopressin', 'Ephedrine'],
  ['Nitroglycerin is a vasodilator.', 'Phenylephrine constricts vessels.', 'Vasopressin constricts vessels.', 'Ephedrine raises BP.'],
  'Vasodilators lower BP; vasoconstrictors raise it.', P('cardiovascular drugs'));
q(N, 3, 'Which drug is given IV to treat dangerously high potassium or low calcium?',
  ['Calcium chloride or calcium gluconate', 'Potassium chloride by slow IV infusion', 'Sodium chloride 0.45%', 'Magnesium hydroxide'],
  ['IV calcium stabilizes the heart in hyperkalemia and corrects hypocalcemia.', 'Potassium would worsen hyperkalemia.', 'Half-normal saline doesn’t treat this.', 'Magnesium hydroxide is an antacid or laxative.'],
  'Hyperkalemia (e.g. MH): calcium, insulin with glucose, bicarbonate as directed.', P('electrolytes'));
q(N, 2, 'During a malignant hyperthermia crisis, what is sodium bicarbonate used for?',
  ['To treat metabolic acidosis', 'To cool the patient’s body', 'To relax the rigid muscles', 'To reverse the anesthetic'],
  ['MH causes severe acidosis, which bicarbonate helps correct.', 'Cooling uses cold fluids and ice.', 'Dantrolene relaxes the muscles.', 'It doesn’t reverse anesthetics.'],
  'MH treatment: dantrolene, cooling, bicarbonate, treat hyperkalemia and arrhythmias.', P('malignant hyperthermia'));
q(N, 3, 'During an intraoperative cholangiogram, why might glucagon be given?',
  ['To relax the sphincter of Oddi so contrast flows into the duodenum', 'To raise the blood sugar before the contrast dye is injected into the duct', 'To make the contrast show up brighter on the x-ray', 'To stop the gallbladder from bleeding after removal'],
  ['Glucagon relaxes smooth muscle, including the sphincter of Oddi.', 'Blood sugar isn’t the reason here.', 'It doesn’t change contrast density.', 'It isn’t a hemostat.'],
  'Glucagon is a smooth muscle relaxant in biliary imaging.', P('diagnostic agents'));
q(N, 2, 'Why might antibiotic-loaded bone cement be used in joint replacement?',
  ['To deliver antibiotic locally and reduce infection risk', 'To make the cement set much more quickly', 'To make the cement much easier to see on postoperative x-rays', 'To replace the need for any skin prep'],
  ['Cement containing antibiotics such as gentamicin or tobramycin releases them at the implant site.', 'It doesn’t speed setting.', 'Radiopacity comes from another additive.', 'Skin prep is still needed.'],
  'Antibiotic cement is common in revisions and high-risk patients.', P('antibiotics'));
q(N, 2, 'Which topical drug is commonly used on burn wounds?',
  ['Silver sulfadiazine cream', 'Lidocaine with epinephrine', 'Bone wax', 'Topical thrombin'],
  ['Silver sulfadiazine is an antimicrobial burn cream.', 'Lidocaine with epinephrine isn’t a burn dressing.', 'Bone wax is for bone.', 'Thrombin is a hemostat.'],
  'Burn care uses topical antimicrobials because burned skin no longer protects against infection.', P('topical agents'));
q(N, 1, 'Which cream may be applied to a child’s skin before an IV is started to reduce pain?',
  ['A topical anesthetic such as EMLA', 'A silver sulfadiazine burn cream', 'An antibiotic ointment', 'A steroid cream'],
  ['EMLA (lidocaine and prilocaine) numbs the skin.', 'Silver sulfadiazine is for burns.', 'Antibiotic ointment doesn’t numb.', 'Steroid cream doesn’t numb.'],
  'Topical anesthetics reduce pain from needles in children.', P('local anesthetics'));
q(N, 2, 'Which dye is used to examine the eye surface or retinal blood vessels?',
  ['Fluorescein', 'Gentian violet', 'Methylene blue', 'Indigo carmine'],
  ['Fluorescein glows under blue light, showing corneal defects and retinal vessels.', 'Gentian violet marks skin.', 'Methylene blue has other uses.', 'Indigo carmine is used to check the ureters.'],
  'Know the main surgical dyes and their uses.', P('diagnostic agents'));
q(N, 2, 'What is a typical adult dose of cefazolin for surgical prophylaxis?',
  ['2 g IV (3 g for patients 120 kg or more)', '20 g IV given over five minutes', '200 mg by mouth the night before the surgery', '2 mg IV just after the incision'],
  ['Guidelines recommend 2 g, or 3 g for very heavy patients, within 60 minutes before incision.', '20 g is a massive overdose.', 'Oral doses the night before aren’t prophylaxis.', '2 mg is far too little and too late.'],
  'Weight-based cefazolin dosing, given before incision.', 'ASHP/IDSA, antimicrobial prophylaxis in surgery');
q(N, 2, 'Which serious side effects are associated with gentamicin?',
  ['Kidney damage and hearing loss', 'Hair loss and skin rash only', 'High blood sugar and weight gain', 'Bleeding and low platelets'],
  ['Aminoglycosides like gentamicin are nephrotoxic and ototoxic.', 'Those aren’t the key effects.', 'Those aren’t the key effects.', 'Those aren’t the key effects.'],
  'Aminoglycosides: monitor kidneys and hearing.', P('antibiotics'));
q(N, 1, 'Which drug is often given for itching or a mild allergic reaction?',
  ['Diphenhydramine (Benadryl)', 'Succinylcholine', 'Protamine sulfate injection', 'Oxytocin'],
  ['Diphenhydramine is an antihistamine.', 'Succinylcholine is a relaxant.', 'Protamine reverses heparin.', 'Oxytocin contracts the uterus.'],
  'Antihistamines treat mild allergic reactions; epinephrine treats anaphylaxis.', P('antihistamines'));
q(N, 2, 'Why might famotidine be given before induction?',
  ['To reduce stomach acid in case of aspiration', 'To speed up waking after the surgery', 'To prevent clots in the legs during surgery', 'To relax the muscles before intubation'],
  ['H₂ blockers lower gastric acidity, lessening lung damage if aspiration occurs.', 'It doesn’t affect waking.', 'It isn’t an anticoagulant.', 'It isn’t a relaxant.'],
  'Aspiration prophylaxis: H₂ blockers, metoclopramide, antacids.', P('gastrointestinal drugs'));
q(N, 2, 'What does metoclopramide (Reglan) do before surgery?',
  ['It speeds stomach emptying', 'It thins the blood', 'It reverses opioids', 'It raises the blood sugar level'],
  ['Metoclopramide increases gastric motility, reducing stomach contents.', 'It isn’t an anticoagulant.', 'Naloxone reverses opioids.', 'It doesn’t raise blood sugar.'],
  'Metoclopramide: gastric emptying and antiemetic.', P('gastrointestinal drugs'));
q(N, 1, 'Bacitracin is sometimes added to irrigation. What type of drug is it?',
  ['An antibiotic', 'An anesthetic', 'An anticoagulant', 'A diuretic'],
  ['Bacitracin is a topical antibiotic.', 'It isn’t an anesthetic.', 'It isn’t an anticoagulant.', 'It isn’t a diuretic.'],
  'Label antibiotic irrigation with drug and strength.', P('antibiotics'));

// ───────── III.C.1.d Weights, measures, conversions (12)
N = 'III.C.1.d';
q(N, 2, 'A child weighs 88 lb. What is the weight in kilograms?',
  ['40 kg', '194 kg', '20 kg', '88 kg'],
  ['88 ÷ 2.2 = 40 kg.', 'That multiplies instead of divides.', 'That halves the weight.', 'Pounds and kilograms differ.'],
  'To convert pounds to kilograms, divide by 2.2 (1 kg = 2.2 lb).', P('dosage calculation'));
q(N, 1, 'What is 37 °C in Fahrenheit?',
  ['98.6 °F', '37 °F', '100.4 °F', '212 °F'],
  ['°F = (°C × 9/5) + 32 = 98.6 °F.', '37 °F would be near freezing.', '100.4 °F is 38 °C.', '212 °F is boiling.'],
  'Normal body temperature: 37 °C = 98.6 °F.', P('dosage calculation'));
q(N, 1, 'About how many milliliters are in 1 teaspoon?',
  ['5 mL', '15 mL', '30 mL', '1 mL'],
  ['One teaspoon is about 5 mL.', '15 mL is a tablespoon.', '30 mL is a fluid ounce.', '1 mL is too little.'],
  '1 tsp ≈ 5 mL; 1 tbsp ≈ 15 mL; 1 fl oz ≈ 30 mL.', P('dosage calculation'));
q(N, 2, 'How much epinephrine is in each mL of a 1:1,000 solution?',
  ['1 mg', '0.1 mg', '10 mg', '0.01 mg'],
  ['1:1,000 = 1 g in 1,000 mL = 1 mg/mL.', '0.1 mg/mL is 1:10,000.', '10 mg/mL would be 1:100.', '0.01 mg/mL is 1:100,000.'],
  'Ratio strength: 1:1,000 = 1 mg/mL; 1:10,000 = 0.1 mg/mL.', P('dosage calculation'));
q(N, 3, 'Lidocaine with epinephrine 1:200,000 is passed to the field. How many micrograms of epinephrine does each mL contain?',
  ['5 mcg', '50 mcg', '0.5 mcg', '200 mcg'],
  ['1:200,000 = 1 g in 200,000 mL = 0.005 mg/mL = 5 mcg/mL.', '50 mcg/mL would be 1:20,000.', '0.5 mcg/mL would be 1:2,000,000.', '200 mcg/mL would be 1:5,000.'],
  '1:200,000 epinephrine (5 mcg/mL) is common in local anesthetics.', P('dosage calculation'));
q(N, 2, 'How many milligrams per mL are in 0.25% bupivacaine?',
  ['2.5 mg/mL', '25 mg/mL', '0.25 mg/mL', '250 mg/mL'],
  ['0.25% = 0.25 g/100 mL = 250 mg/100 mL = 2.5 mg/mL.', '25 mg/mL is 2.5%.', '0.25 mg/mL is 0.025%.', '250 mg/mL is 25%.'],
  'A percent strength multiplied by 10 gives mg/mL (1% = 10 mg/mL).', P('dosage calculation'));
q(N, 2, 'How many grams of dextrose are in 100 mL of D5W?',
  ['5 g', '50 g', '0.5 g', '500 g'],
  ['5% means 5 g per 100 mL.', '50 g would be 50%.', '0.5 g would be 0.5%.', '500 g is impossible here.'],
  'A percent solution means grams of drug per 100 mL of solution.', P('dosage calculation'));
q(N, 1, 'About how much does 1 liter of saline weigh?',
  ['About 1 kilogram', 'About 1 gram', 'About 10 kilograms', 'About 100 grams'],
  ['Water-based fluids weigh about 1 g per mL, so 1 L ≈ 1 kg.', '1 g is the weight of only about 1 mL of saline, not a liter.', '10 kg is 10 L.', '100 g is 100 mL.'],
  'This is why weighing sponges estimates blood loss (1 g ≈ 1 mL).', P('dosage calculation'));
q(N, 2, 'How many milligrams are in 10 mL of 0.25% bupivacaine?',
  ['25 mg', '2.5 mg', '250 mg', '0.25 mg'],
  ['2.5 mg/mL × 10 mL = 25 mg.', '2.5 mg is just 1 mL.', '250 mg would need 100 mL.', '0.25 mg is far too little.'],
  'Total dose in mg = concentration (mg/mL) × volume (mL).', P('dosage calculation'));
q(N, 1, 'In 24-hour (military) time, what is 1500?',
  ['3:00 p.m.', '3:00 a.m.', '5:00 p.m.', '1:50 p.m.'],
  ['1500 − 1200 = 3:00 p.m.', '0300 is 3:00 a.m.', '1700 is 5:00 p.m.', '1350 is 1:50 p.m.'],
  'Medical records use 24-hour time: subtract 1200 for afternoon hours.', P('dosage calculation'));
q(N, 1, 'How many millimeters are in 1 centimeter?',
  ['10', '100', '1,000', '2.54'],
  ['One centimeter is divided into 10 millimeters.', '100 is the number of centimeters in a meter, not millimeters in a centimeter.', '1,000 mm is a meter.', '2.54 is cm per inch.'],
  'Metric length: 10 mm = 1 cm, 100 cm = 1 m, and 1 inch = 2.54 cm.', P('dosage calculation'));
q(N, 2, 'About how many milliliters are in 2 tablespoons?',
  ['30 mL', '10 mL', '60 mL', '2 mL'],
  ['One tablespoon ≈ 15 mL, so 2 ≈ 30 mL.', '10 mL is 2 teaspoons.', '60 mL is 4 tablespoons.', '2 mL is far too little.'],
  'Household-to-metric: 1 tsp ≈ 5 mL, 1 tbsp ≈ 15 mL, 1 fl oz ≈ 30 mL.', P('dosage calculation'));

// ───────── III.C.2 Maximum doses (10)
N = 'III.C.2';
q(N, 2, 'What is a commonly cited maximum dose of bupivacaine with epinephrine for an adult?',
  ['About 3 mg/kg, up to about 225 mg', 'About 7 mg/kg, up to about 500 mg', 'About 0.5 mg/kg, up to about 35 mg', 'About 15 mg/kg, up to about 1,000 mg'],
  ['Bupivacaine with epinephrine is often limited to about 3 mg/kg (225 mg).', '7 mg/kg is lidocaine with epinephrine.', 'That is too low to be the usual limit.', 'That would be toxic.'],
  'Know the common limits; follow facility references and the anesthesia provider.', P('local anesthetics'));
q(N, 3, 'A 50 kg patient is to receive plain 0.25% bupivacaine. Using 2.5 mg/kg, what is the maximum volume?',
  ['50 mL', '125 mL', '25 mL', '12.5 mL'],
  ['2.5 mg/kg × 50 kg = 125 mg; 125 mg ÷ 2.5 mg/mL = 50 mL.', '125 is the mg, not mL.', '25 mL is only half the maximum.', '12.5 mL is far below the maximum.'],
  'Maximum volume = (mg/kg limit × weight in kg) ÷ concentration in mg/mL.', P('dosage calculation'));
q(N, 3, 'About what dose of heparin is typically given before cardiopulmonary bypass?',
  ['About 300–400 units/kg, checked with ACT', 'About 5 units/kg, checked with a glucose test', 'About 5,000 units/kg, checked by bleeding time', 'About 1 unit/kg, with no monitoring needed'],
  ['Full anticoagulation for bypass uses about 300–400 units/kg, confirmed by activated clotting time.', '5 units/kg is far too little.', '5,000 units/kg is a massive overdose.', '1 unit/kg is ineffective.'],
  'Bypass heparin dosing is high and ACT-guided.', P('anticoagulants'));
q(N, 1, 'Which test is commonly used in the OR to monitor high-dose heparin?',
  ['Activated clotting time (ACT)', 'Fingerstick blood glucose level', 'Serum potassium', 'Hemoglobin A1c'],
  ['ACT gives a quick bedside measure of heparin effect.', 'Glucose isn’t a clotting test.', 'Potassium isn’t a clotting test.', 'A1c reflects long-term glucose.'],
  'ACT is used during bypass and vascular surgery.', P('anticoagulants'));
q(N, 3, 'Why may the maximum local anesthetic dose be reduced in older adults or patients with liver disease?',
  ['They clear the drug more slowly, so toxic levels build up', 'They absorb the drug more slowly, so it never reaches the blood', 'They are always allergic to amide local anesthetics', 'They need higher doses for the drug to have an effect'],
  ['Amides are metabolized by the liver; slower clearance raises toxicity risk.', 'Absorption still occurs.', 'They aren’t always allergic.', 'They usually need less.'],
  'Adjust local anesthetic doses for age, liver and heart disease.', P('local anesthetics'));
q(N, 2, 'Two different local anesthetics are mixed for a block. How is the risk of toxicity viewed?',
  ['Their toxic effects add together', 'Each has its own separate full limit', 'Mixing makes both of them nontoxic', 'Only the stronger drug counts toward toxicity'],
  ['Toxicity is additive, so the combined dose must stay within safe limits.', 'The limits aren’t separate: each drug uses up part of one shared safe total.', 'Mixing doesn’t remove toxicity; each drug keeps its own toxic effects.', 'Both drugs add to the total toxic load, not just the more potent one.'],
  'Consider combined doses when mixing local anesthetics.', P('local anesthetics'));
q(N, 2, 'Why may epinephrine in local anesthetic be limited in some patients with heart disease?',
  ['It can raise heart rate and blood pressure', 'It can lower the blood sugar to dangerous levels', 'It can cause a severe skin allergy', 'It can stop the local from working'],
  ['Absorbed epinephrine stimulates the heart, which may be unsafe in some cardiac patients.', 'It doesn’t lower blood sugar.', 'Allergy isn’t the usual concern.', 'It prolongs, not stops, the local.'],
  'Consider cardiac status when using epinephrine-containing solutions.', P('local anesthetics'));
q(N, 3, 'About what IV dose of heparin is often given before clamping during peripheral vascular surgery?',
  ['About 70–100 units/kg', 'About 1 unit/kg', 'About 1,000 units/kg', 'About 10 units total'],
  ['Moderate systemic heparin (about 70–100 units/kg) is common before vascular clamping (surgeon’s order).', '1 unit/kg is ineffective.', '1,000 units/kg is far too high.', '10 units total is ineffective.'],
  'Vascular heparin is lower than bypass dosing; follow the order.', P('anticoagulants'));
q(N, 3, 'Why are toxic blood levels reached faster after intercostal nerve blocks than after subcutaneous injection?',
  ['The area is very vascular, so the drug is absorbed faster', 'The area has almost no blood supply, so the drug pools there', 'The intercostal nerves make the drug more potent', 'The ribs dissolve the drug into the bloodstream'],
  ['Absorption depends on blood flow; intercostal sites absorb quickly, raising peak levels.', 'The area is very vascular.', 'Nerves don’t increase potency.', 'Ribs don’t dissolve drugs.'],
  'Site matters: intercostal > epidural > subcutaneous absorption.', P('local anesthetics'));
q(N, 2, 'Before injecting a local anesthetic, why does the surgeon pull back on the syringe plunger?',
  ['To make sure the needle isn’t inside a blood vessel', 'To remove any air bubbles from the tissue around the needle', 'To check that the drug is the right one', 'To warm the drug before it is injected'],
  ['Aspirating before injection helps avoid accidental intravascular injection and toxicity.', 'It isn’t for air in tissue.', 'Drug checks are done earlier.', 'It doesn’t warm the drug.'],
  'Aspirate, inject slowly, and track the total dose.', P('local anesthetics'));

write('pharm-b3');
