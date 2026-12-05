// Run from repo root: node scripts/authoring/pharm-b1.mjs content-batches
// Pharm batch 1: III.C.1.a anesthesia agents and complications (19), III.C.1.b methods of anesthesia (14).
import { author } from './lib.mjs';
const OUT = process.argv[2];
// Existing PHA-Q-0001..0003 keys: A, D, C → A1 B0 C1 D1.
const { q, write } = author('pharm', { outDir: OUT, stateFile: 'content-batches/pharm-state.json', initialKeys: [1, 0, 1, 1] });
const F = 'Fuller – Surgical Technology';
const AN = `${F}, anesthesia`;
const PH = `${F}, surgical pharmacology`;

// ───────── III.C.1.a Anesthesia agents and complications (19)
let T = 'III.C.1.a';
q(T, 1, 'Which IV induction agent is a milky-white emulsion?',
  ['Propofol (Diprivan)', 'Midazolam (Versed)', 'Fentanyl (Sublimaze)', 'Rocuronium (Zemuron)'],
  ['Propofol is a white lipid emulsion used for rapid induction and sedation.', 'Midazolam is a clear benzodiazepine.', 'Fentanyl is a clear opioid.', 'Rocuronium is a clear neuromuscular blocker.'],
  'Propofol is the milky-white, rapid-acting induction agent.', AN);
q(T, 2, 'Which drug is a depolarizing neuromuscular blocker that can trigger malignant hyperthermia?',
  ['Succinylcholine (Anectine)', 'Rocuronium (Zemuron)', 'Vecuronium bromide (Norcuron)', 'Cisatracurium (Nimbex)'],
  ['Succinylcholine is the depolarizing blocker; it causes fasciculations and is an MH trigger.', 'Rocuronium is nondepolarizing and not an MH trigger.', 'Vecuronium is nondepolarizing.', 'Cisatracurium is nondepolarizing.'],
  'Succinylcholine: depolarizing, fast onset, fasciculations, MH trigger.', AN);
q(T, 2, 'Which drug reverses rocuronium or vecuronium by binding the drug directly?',
  ['Sugammadex (Bridion)', 'Naloxone (Narcan)', 'Flumazenil (Romazicon)', 'Protamine sulfate'],
  ['Sugammadex encapsulates rocuronium and vecuronium, reversing the block.', 'Naloxone reverses opioids.', 'Flumazenil reverses benzodiazepines such as midazolam.', 'Protamine reverses heparin.'],
  'Sugammadex reverses rocuronium/vecuronium; neostigmine (with glycopyrrolate) is another reversal.', AN);
q(T, 1, 'Which drug reverses opioids such as fentanyl or morphine?',
  ['Naloxone (Narcan)', 'Flumazenil (Romazicon)', 'Neostigmine', 'Dantrolene'],
  ['Naloxone is an opioid antagonist.', 'Flumazenil reverses benzodiazepines such as midazolam.', 'Neostigmine reverses nondepolarizing blockers.', 'Dantrolene treats MH.'],
  'Naloxone reverses opioids; flumazenil reverses benzodiazepines.', AN);
q(T, 1, 'Which drug reverses benzodiazepines such as midazolam?',
  ['Flumazenil (Romazicon)', 'Naloxone (Narcan)', 'Sugammadex (Bridion)', 'Atropine sulfate'],
  ['Flumazenil is the benzodiazepine antagonist.', 'Naloxone reverses opioids.', 'Sugammadex reverses rocuronium/vecuronium.', 'Atropine treats bradycardia.'],
  'Flumazenil reverses benzodiazepines such as midazolam.', AN);
q(T, 2, 'Why is midazolam (Versed) often given before surgery?',
  ['To reduce anxiety and cause amnesia', 'To paralyze the muscles for intubation', 'To reverse the effects of opioids', 'To raise the patient’s blood pressure'],
  ['Midazolam is a benzodiazepine that calms the patient and causes amnesia.', 'Paralysis needs a neuromuscular blocker.', 'Opioids are reversed by naloxone.', 'It does not raise blood pressure.'],
  'Midazolam: anxiolysis, sedation and amnesia.', AN);
q(T, 3, 'Which IV anesthetic causes a "dissociative" state and may cause hallucinations on emergence?',
  ['Ketamine (Ketalar)', 'Propofol (Diprivan)', 'Etomidate (Amidate)', 'Midazolam (Versed)'],
  ['Ketamine produces dissociative anesthesia, keeps airway reflexes, and can cause emergence reactions.', 'Propofol is not dissociative.', 'Etomidate is chosen for cardiovascular stability.', 'Midazolam is a sedative benzodiazepine.'],
  'Ketamine: dissociative, maintains airway reflexes; emergence hallucinations; keep the room quiet.', AN);
q(T, 2, 'Why is nitrous oxide a concern during head and neck surgery with electrosurgery?',
  ['It supports combustion, increasing fire risk', 'It causes malignant hyperthermia every time', 'It is a liquid that leaks onto the drapes', 'It stops the ESU from working properly'],
  ['Nitrous oxide, like oxygen, is an oxidizer that supports combustion.', 'It is not an MH trigger.', 'It is a gas, not a liquid.', 'It does not affect ESU function.'],
  'Oxygen and nitrous oxide are oxidizers in the fire triangle.', `${F}, fire safety`);
q(T, 1, 'Which inhaled agent is commonly used for mask induction in children?',
  ['Sevoflurane', 'Desflurane', 'Nitrous oxide alone', 'Halothane only'],
  ['Sevoflurane has a pleasant smell and is well tolerated for mask induction.', 'Desflurane irritates the airway.', 'Nitrous oxide alone is too weak.', 'Halothane is largely no longer used in the US.'],
  'Sevoflurane is used for inhalation (mask) induction.', AN);
q(T, 2, 'What is the earliest sign of malignant hyperthermia under anesthesia?',
  ['A rise in end-tidal CO₂ despite more ventilation', 'A very high temperature at the start of the case', 'A slow heart rate and low blood pressure', 'A drop in end-tidal CO₂ and a cold patient'],
  ['Rising ETCO₂ (with tachycardia, rigidity) is an early sign; high temperature often comes later.', 'Fever is often a late sign.', 'MH causes tachycardia, not bradycardia.', 'ETCO₂ rises, and the patient becomes hot.'],
  'MH: rising ETCO₂ and tachycardia early; hyperthermia later. Treat with dantrolene.', AN);
q(T, 3, 'During an MH crisis, what is the first step after recognizing it?',
  ['Stop the triggering agents and call for help and dantrolene', 'Give more succinylcholine to relax the jaw muscles', 'Warm the patient with a forced-air blanket', 'Finish the procedure as quickly as possible first, then treat it'],
  ['Triggers are stopped, help is called, 100% oxygen given and dantrolene mixed and given.', 'More succinylcholine worsens MH.', 'The patient needs cooling, not warming.', 'The procedure is stopped or finished quickly only once treatment starts.'],
  'MH: stop triggers, call for help, 100% O₂, dantrolene, cool.', AN);
q(T, 2, 'Which drug is given to treat bradycardia during surgery?',
  ['Atropine', 'Naloxone', 'Oxytocin', 'Heparin'],
  ['Atropine blocks vagal effects and raises the heart rate.', 'Naloxone reverses opioids.', 'Oxytocin contracts the uterus.', 'Heparin is an anticoagulant.'],
  'Atropine (or glycopyrrolate) treats bradycardia.', AN);
q(T, 2, 'What are the phases of general anesthesia in order?',
  ['Induction, maintenance, emergence', 'Emergence, maintenance, induction', 'Maintenance, induction, emergence', 'Induction, emergence, maintenance'],
  ['Anesthesia is induced, maintained during surgery, then the patient emerges.', 'This is reversed.', 'Induction comes first.', 'Maintenance comes before emergence.'],
  'General anesthesia: (preinduction) → induction → maintenance → emergence.', AN);
q(T, 3, 'Why should the room be quiet and the scrub stay still during induction and emergence?',
  ['The patient may react strongly to stimulation, risking laryngospasm or vomiting', 'The anesthesia drugs work only when the room is completely silent', 'The surgeon needs to concentrate on reviewing the patient’s chart', 'The monitors cannot read the vital signs properly when there is noise in the room'],
  ['During light anesthesia (excitement stage), stimulation can cause laryngospasm, movement or vomiting.', 'Drugs do not depend on silence.', 'Chart review is not the reason.', 'Monitors are unaffected by noise.'],
  'Keep the room quiet during induction and emergence; be ready with suction.', AN);
q(T, 2, 'During a rapid-sequence induction, the anesthesia provider asks for cricoid pressure. What is its purpose?',
  ['To help reduce the risk of aspiration of stomach contents', 'To make the patient fall asleep more quickly at induction', 'To raise the patient’s blood pressure before intubation', 'To stop the patient from coughing after extubation'],
  ['Pressure on the cricoid cartilage is used to compress the esophagus and reduce passive regurgitation.', 'It does not speed sleep.', 'It does not raise blood pressure.', 'It is applied at induction, not extubation.'],
  'Cricoid (Sellick) pressure aims to reduce aspiration during rapid-sequence induction.', AN);
q(T, 1, 'Which class of drugs includes fentanyl, morphine and hydromorphone?',
  ['Opioid analgesics', 'Benzodiazepines', 'Neuromuscular blockers', 'Local anesthetics'],
  ['These are opioids used for pain.', 'Benzodiazepines include midazolam.', 'Neuromuscular blockers include rocuronium.', 'Local anesthetics include lidocaine.'],
  'Fentanyl, morphine and hydromorphone are opioids.', PH);
q(T, 2, 'Which drug is commonly used to prevent postoperative nausea and vomiting?',
  ['Ondansetron (Zofran)', 'Succinylcholine (Anectine)', 'Protamine sulfate', 'Furosemide (Lasix)'],
  ['Ondansetron (Zofran) is an antiemetic used to prevent PONV.', 'Succinylcholine is a muscle relaxant.', 'Protamine reverses heparin.', 'Furosemide is a diuretic.'],
  'Ondansetron (Zofran) is an antiemetic used to prevent PONV.', PH);
q(T, 3, 'After succinylcholine, a patient has prolonged paralysis. What is a known cause?',
  ['An inherited deficiency of the enzyme that breaks it down (pseudocholinesterase)', 'Too much dantrolene given before the start of the anesthetic', 'An allergy to the latex gloves worn by the scrubbed team', 'A high level of potassium from a recent blood transfusion during the case'],
  ['Pseudocholinesterase deficiency slows breakdown of succinylcholine, causing prolonged block.', 'Dantrolene is not given routinely beforehand.', 'Latex allergy causes anaphylaxis, not prolonged paralysis.', 'This does not prolong succinylcholine block.'],
  'Pseudocholinesterase deficiency prolongs succinylcholine paralysis.', AN);
q(T, 2, 'Which IV induction agent is often chosen for patients with unstable blood pressure because it has little effect on the heart?',
  ['Etomidate (Amidate)', 'Propofol (Diprivan)', 'Thiopental', 'Desflurane'],
  ['Etomidate causes little cardiovascular depression.', 'Propofol often lowers blood pressure.', 'Thiopental lowers blood pressure and is no longer used in the US.', 'Desflurane is an inhaled agent.'],
  'Etomidate is used when cardiovascular stability matters.', AN);

// ───────── III.C.1.b Methods of anesthesia administration (14)
T = 'III.C.1.b';
q(T, 1, 'Where is the local anesthetic injected in a spinal anesthetic?',
  ['Into the subarachnoid space (CSF)', 'Into the epidural space outside the dura', 'Directly into a peripheral nerve', 'Into a vein of the arm'],
  ['Spinal anesthesia places the drug into the CSF in the subarachnoid space.', 'That is an epidural.', 'That is a nerve block (around, not into, the nerve).', 'That is an IV (e.g., Bier block).'],
  'Spinal = subarachnoid (CSF); epidural = outside the dura.', AN);
q(T, 2, 'Why is a spinal anesthetic usually given below L2?',
  ['To avoid injuring the spinal cord, which ends around L1–L2', 'Because CSF is found only in the lowest part of the spine', 'Because the drug cannot spread upward from higher levels', 'To make sure the patient’s arms are numb too'],
  ['Below the end of the cord, the needle meets nerve roots (cauda equina), which move aside.', 'CSF surrounds the whole cord and brain.', 'Drug spread depends on many factors; this is not the reason.', 'Spinals for lower-body surgery are not meant to numb the arms.'],
  'Spinals are given below the end of the cord (L3–L4 or L4–L5).', AN);
q(T, 2, 'What is a common cause of headache after a spinal anesthetic?',
  ['Leakage of CSF through the puncture in the dura', 'Too much oxygen during the surgery', 'An allergy to the skin prep solution used on the back', 'Low blood sugar from fasting'],
  ['A post-dural puncture headache comes from CSF leaking through the dural hole; it may be treated with a blood patch.', 'Oxygen does not cause this.', 'Skin prep allergy does not cause this headache.', 'Hypoglycemia is not the typical cause.'],
  'Post-spinal headache: CSF leak; worse sitting up; may need an epidural blood patch.', AN);
q(T, 2, 'How does an epidural differ from a spinal anesthetic?',
  ['The drug goes outside the dura, often through a catheter for ongoing doses', 'The drug goes into the CSF, and it always works faster than a spinal', 'The drug is given by mask, and the patient is fully asleep', 'The drug is put on the skin, and it numbs only the skin surface over the spine'],
  ['Epidurals are given into the epidural space and often use a catheter for continuous pain relief (e.g., labor).', 'Spinals go into the CSF; epidurals are usually slower in onset.', 'Mask induction is general anesthesia.', 'Topical anesthesia numbs surfaces.'],
  'Epidural: outside the dura, catheter possible, slower onset than spinal.', AN);
q(T, 1, 'What does MAC stand for in anesthesia?',
  ['Monitored anesthesia care', 'Maximum anesthetic concentration', 'Muscle and airway control', 'Mixed anesthesia combination'],
  ['MAC is monitored anesthesia care: sedation and monitoring by an anesthesia provider, often with local anesthesia.', 'This is not what MAC means here.', 'This is not what MAC means.', 'This is not what MAC means.'],
  'MAC: monitored anesthesia care, usually sedation plus local anesthesia.', AN);
q(T, 3, 'During an IV regional (Bier) block of the arm, why must the tourniquet not be released too early?',
  ['A large dose of local anesthetic would rush into the circulation and cause toxicity', 'The arm would immediately become cold and blue from the lack of blood flow', 'The surgeon would lose the bloodless field for the rest of the procedure', 'The patient would wake up suddenly from the general anesthetic given with it'],
  ['The anesthetic is held in the limb by the tourniquet; early release can cause local anesthetic systemic toxicity.', 'Releasing the tourniquet restores flow, not stops it.', 'Loss of the bloodless field is not the main danger.', 'A Bier block is not general anesthesia.'],
  'In a Bier block, early tourniquet release risks local anesthetic toxicity.', AN);
q(T, 2, 'Which type of anesthesia numbs a whole region by injecting near a group of nerves, such as for shoulder surgery?',
  ['A peripheral nerve block (e.g., interscalene)', 'Topical anesthesia sprayed on the skin', 'Local infiltration at the incision only', 'Inhalation anesthesia through a mask'],
  ['Peripheral nerve blocks anesthetize the area supplied by those nerves.', 'Topical anesthesia only numbs surfaces.', 'Infiltration numbs only the local tissue.', 'Inhalation anesthesia is general anesthesia.'],
  'Regional nerve blocks numb the area supplied by the blocked nerves.', AN);
q(T, 1, 'In which type of anesthesia is the patient unconscious with loss of protective reflexes?',
  ['General anesthesia', 'Local infiltration', 'Moderate sedation', 'Spinal anesthesia'],
  ['General anesthesia produces unconsciousness and loss of reflexes, so the airway is managed.', 'Local infiltration leaves the patient awake.', 'Moderate sedation keeps the patient responsive.', 'Spinal anesthesia leaves the patient awake unless sedated.'],
  'General anesthesia: unconscious, reflexes lost, airway managed.', AN);
q(T, 2, 'How is a patient usually positioned for a spinal or epidural injection?',
  ['Sitting or lying on the side with the back curved forward', 'Prone with the back arched as much as possible', 'Supine with the legs raised in stirrups', 'Standing up, leaning against the side of the OR table'],
  ['Curving the back opens the spaces between the vertebrae.', 'Arching closes these spaces.', 'Supine with stirrups does not expose the back.', 'Patients are not left standing for these injections.'],
  'Spinal/epidural: sitting or lateral with the back flexed (curved).', AN);
q(T, 2, 'Who usually gives moderate (conscious) sedation outside the anesthesia department?',
  ['A trained nurse under a physician’s direction, per policy', 'The scrub, while also passing instruments', 'The patient, using a button they press when they feel pain', 'Any staff member who happens to be free at the time'],
  ['Moderate sedation is given by credentialed staff (often an RN) under physician direction, with monitoring.', 'The scrub has sterile duties and is not credentialed for sedation.', 'Patient-controlled analgesia is different and used post-op.', 'Only trained, credentialed staff may give it.'],
  'Moderate sedation needs trained staff, physician direction and monitoring.', AN);
q(T, 3, 'A patient under spinal anesthesia becomes very hypotensive soon after the injection. Why can this happen?',
  ['The block also blocks sympathetic nerves, so blood vessels dilate', 'The local anesthetic causes the heart to beat faster and harder', 'The patient has lost too much blood from the incision already', 'The injection has caused a sudden allergic reaction every time'],
  ['Sympathetic blockade causes vasodilation and hypotension; fluids and vasopressors are used.', 'Heart rate may actually slow.', 'Hypotension soon after the injection is from the block, not blood loss.', 'Allergy is not the usual cause.'],
  'Spinal anesthesia often causes hypotension from sympathetic block.', AN);
q(T, 2, 'What device is placed through the mouth into the trachea to secure the airway in general anesthesia?',
  ['An endotracheal tube', 'A nasogastric tube', 'A chest tube', 'A urinary catheter'],
  ['An endotracheal tube passes through the vocal cords into the trachea.', 'A nasogastric tube goes to the stomach.', 'A chest tube drains the pleural space.', 'A urinary catheter drains the bladder.'],
  'An endotracheal tube secures the airway in general anesthesia.', AN);
q(T, 1, 'What type of anesthesia is a cream or spray that numbs a surface such as the eye or throat?',
  ['Topical anesthesia', 'Spinal anesthesia', 'General anesthesia', 'Epidural anesthesia'],
  ['Topical anesthetics act on mucous membranes or surfaces.', 'Spinal anesthesia is an injection into the CSF.', 'General anesthesia causes unconsciousness.', 'Epidural anesthesia is an injection outside the dura.'],
  'Topical anesthesia numbs surfaces such as the cornea or throat.', AN);
q(T, 2, 'What is a laryngeal mask airway (LMA)?',
  ['A device that sits above the larynx to keep the airway open', 'A tube placed through the vocal cords into the trachea', 'A mask that covers the nose and mouth from the outside', 'A tube passed into the esophagus to empty the stomach'],
  ['An LMA sits over the laryngeal inlet without passing the vocal cords.', 'That is an endotracheal tube.', 'That is a face mask.', 'That is a gastric tube.'],
  'An LMA is a supraglottic airway that sits above the larynx.', AN);

write('pharm-b1');
