// Run from repo root: node scripts/authoring/admin-cards-cloze-match.mjs content-batches
// Admin flashcards (→ ~80; ADM-F-0001..0003: res ipsa loquitur, RACE, PASS), cloze (37 new → 40; existing: fire
// triangle ignition, respondeat superior, RACE "R") and match/sort sets (4 new → 5; ADM-M-001 "Legal terms" exists).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'admin', subtopic, kind, front, back, ...(extra ? { extra } : {}) });

c('II.A.1', 'fact', 'Revising a preference card', 'Through the facility’s process, with the surgeon’s approval.');
c('II.A.1', 'fact', 'Items opened every case but never used', 'Move to "hold" (available, unopened) or remove, with agreement.');
c('II.A.3', 'fact', 'What a preference card lists', 'Gloves, instruments, supplies, sutures, equipment, positioning, drugs for one surgeon and procedure.');
c('II.A.3', 'fact', 'New surgeon’s card', 'Built from the surgeon’s input; refined after the first cases.');
c('II.A.2', 'fact', '"Just in case" items', 'Keep them in the room unopened; open only when needed.');
c('II.A.2', 'fact', 'Reprocessing single-use devices', 'Only by an FDA-regulated third-party reprocessor.');
c('II.A.2', 'fact', 'Cost containment and safety', 'Savings never override safety (no expired items, no skipped counts).');
c('II.A.2', 'fact', 'Ways to save', 'Accurate cards, open on demand, return unopened items, standardize supplies, good instrument care, turn off unused equipment.');
c('II.A.4', 'term', 'Internal vs external disaster', 'Internal: fire, power or utility failure in the facility. External: mass casualties from outside.');
c('II.A.4', 'fact', 'START triage colors', 'Red immediate · yellow delayed · green minor · black expectant/deceased.');
c('II.A.4', 'fact', 'Mass-casualty event and elective surgery', 'Elective cases are postponed.');
c('II.A.4', 'fact', 'Power failure', 'Red outlets run on the emergency generator; plug critical equipment into them.');
c('II.A.4', 'term', 'Incident command system', 'Organizes roles and communication in a disaster.');
c('II.A.4', 'fact', 'HAZMAT victims', 'Decontaminated before they enter the hospital.');
c('II.A.4', 'fact', 'OR evacuation during surgery', 'Stabilize the patient as directed (pack, cover) and move together.');
c('II.A.5', 'term', 'Safety Data Sheet (SDS)', 'Hazards, handling, PPE, spill and first-aid information for a chemical (OSHA Hazard Communication).');
c('II.A.5', 'fact', 'Chemical in the eye', 'Eyewash for about 15 minutes, then report.');
c('II.A.5', 'fact', 'Methyl methacrylate (bone cement)', 'Irritating fumes: closed mixing system or evacuation.');
c('II.A.5', 'term', 'Surgical smoke (plume)', 'Toxic gases, particles, possibly viable organisms; capture at the source with a smoke evacuator.');
c('II.A.5', 'fact', 'Laser safety', 'Wavelength-specific eyewear, door signs, wet towels around the site, standby mode when not firing.');
c('II.A.5', 'term', 'ALARA', 'Radiation: As Low As Reasonably Achievable: time, distance, shielding.');
c('II.A.5', 'fact', 'Distance from an x-ray source', 'At least 6 feet if not shielded.');
c('II.A.5', 'term', 'Scavenging system', 'Removes waste anesthetic gases.');
c('II.A.5', 'fact', 'Formalin spill', 'Clear the area, PPE, spill kit, follow the SDS, report.');
c('II.A.6', 'term', 'Volt / ampere / ohm', 'Pressure / current flow / resistance (V = I × R).');
c('II.A.6', 'fact', 'Ground prong', 'Carries fault current safely to ground.');
c('II.A.6', 'fact', 'Electrical fire extinguisher', 'CO₂ or Class C-rated. Never water.');
c('II.A.6', 'term', 'Microshock', 'Tiny current reaching the heart directly (catheter, pacing wire) can cause fibrillation.');
c('II.A.6', 'fact', 'Extension cords in the OR', 'Avoided: overload, broken grounding, trip hazards.');
c('II.A.6', 'term', 'Capacitive coupling', 'Monopolar current transfers through intact insulation into nearby metal (e.g. a metal trocar).');
c('II.A.6', 'fact', 'Damaged cord or plug', 'Out of service; send to biomedical engineering.');
c('II.A.7', 'fact', 'Negligence: four elements', 'Duty, breach, causation, damages.');
c('II.A.7', 'term', 'Battery / assault', 'Touching without consent / threat of harm.');
c('II.A.7', 'term', 'Slander / libel', 'Spoken / written false statements that damage reputation.');
c('II.A.7', 'term', 'False imprisonment', 'Restraining or detaining a patient without justification.');
c('II.A.7', 'term', 'Abandonment', 'Leaving a patient in your care without a proper handoff.');
c('II.A.7', 'term', 'Standard of care', 'What a reasonable, prudent ST with similar training would do.');
c('II.A.7', 'fact', 'Correcting a paper record', 'Single line through, correction, initials, date. Never erase or obliterate.');
c('II.A.7', 'term', 'Incident report', 'Records an unusual event for quality improvement; not a disciplinary tool.');
c('II.A.7', 'term', 'Sentinel event', 'Unexpected death or serious harm (e.g. wrong-site surgery, retained item) → root cause analysis.');
c('II.A.7', 'term', 'Surgical conscience', 'Admit and correct any break in technique, seen or unseen.');
c('II.A.7', 'fact', 'Ethical principles', 'Autonomy, beneficence (do good), nonmaleficence (do no harm), justice, veracity, fidelity.');
c('II.A.7', 'fact', 'Forensic evidence (e.g. a bullet)', 'Don’t mark it; keep it dry and labeled; document the chain of custody.');
c('II.A.7', 'term', 'HIPAA', 'Protects patient health information; share only with those who need it for care.');
c('II.A.8', 'term', 'Closed-loop communication', 'The receiver repeats the message back to confirm it.');
c('II.A.8', 'term', 'SBAR', 'Situation, Background, Assessment, Recommendation.');
c('II.A.8', 'term', 'CUS words (TeamSTEPPS)', '"I’m Concerned… I’m Uncomfortable… This is a Safety issue."');
c('II.A.8', 'fact', 'Conflict with a colleague', 'Discuss privately and respectfully; escalate through the chain of command if needed.');
c('II.A.8', 'fact', 'Disruptive behavior', 'Report it through the facility’s process.');
c('II.A.8', 'term', 'Assertive vs aggressive', 'Clear and respectful vs hostile; assertive supports teamwork.');
c('II.A.9', 'fact', 'Jehovah’s Witness refusing blood', 'Respect a competent adult’s documented refusal; plan alternatives in advance.');
c('II.A.9', 'fact', 'Religious items', 'Allowed when safe, secured per policy; never on the sterile field.');
c('II.A.9', 'term', 'Cultural competence', 'Respecting and adapting care to each patient’s beliefs, without stereotyping.');
c('II.A.9', 'fact', 'Pain and culture', 'Expression varies; assess pain directly.');
c('II.A.10', 'term', 'Kübler-Ross stages', 'Denial, anger, bargaining, depression, acceptance (DABDA).');
c('II.A.10', 'fact', 'Medical examiner case', 'Leave all tubes, lines and drains in place.');
c('II.A.10', 'fact', 'Time of death', 'Pronounced and documented by a physician or authorized provider.');
c('II.A.10', 'term', 'OPO', 'Organ procurement organization: notified about every possible donor.');
c('II.A.10', 'fact', 'Brain-dead donor in the OR', 'Ventilation and circulation are supported to keep organs perfused.');
c('II.A.10', 'fact', 'After a death in the OR', 'Debrief and offer staff support services.');
c('II.A.11', 'fact', 'Student about to contaminate the field', 'Stop them at once; teach afterward.');
c('II.A.11', 'fact', 'Giving feedback', 'Prompt, private, specific, with ways to improve.');
c('II.A.11', 'fact', 'Increasing a student’s responsibility', 'Gradually, as competence is shown.');
c('II.A.12', 'fact', 'Relief for breaks', 'Handoff of counts, field medications, specimens and case progress.');
c('II.A.12', 'fact', 'Helping another room', 'Never leave your own open sterile field unattended.');
c('II.A.13', 'fact', 'Orienting traveling staff', 'Layout, emergency equipment (crash cart, MH cart, extinguishers), policies, introductions.');
c('II.A.13', 'fact', 'Competency checks for new staff', 'Confirm they can do assigned tasks safely; target support.');
c('II.A.13', 'fact', 'Good mentor', 'Approachable, patient, models safe practice.');

const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'admin', subtopic, text, answers, explanation });
z('II.A.1', 'Preference card changes are approved by the ___.', ['surgeon'], 'Through the facility’s process.');
z('II.A.2', 'Single-use devices may be reprocessed only by an FDA-regulated third-party ___.', ['reprocessor'], 'Never resterilized in-house.');
z('II.A.2', 'Costly items wanted "just in case" are kept in the room ___.', ['unopened'], 'They are opened only if needed.');
z('II.A.4', 'In START triage, a ___ tag means immediate care.', ['red'], 'Yellow delayed, green minor, black expectant.');
z('II.A.4', 'During a power failure, critical equipment goes into the ___ outlets.', ['red'], 'They run on the emergency generator.');
z('II.A.4', 'A fire or power failure inside the hospital is an ___ disaster.', ['internal'], 'Mass casualties from outside are external.');
z('II.A.4', 'Victims of chemical exposure are ___ before entering the hospital.', ['decontaminated'], 'To protect staff and other patients.');
z('II.A.5', 'Chemical hazard and first-aid information is found in the Safety ___ Sheet.', ['Data'], 'SDS.');
z('II.A.5', 'A chemical splash in the eye is flushed for about ___ minutes.', ['15', 'fifteen'], 'Then the exposure is reported.');
z('II.A.5', 'Surgical smoke is captured at the ___ with a smoke evacuator.', ['source'], 'Close to where it is made.');
z('II.A.5', 'Laser eyewear must match the laser’s ___.', ['wavelength'], 'Ordinary glasses do not protect.');
z('II.A.5', 'ALARA stands for As Low As ___ Achievable.', ['Reasonably'], 'Time, distance and shielding.');
z('II.A.5', 'Without shielding, stand at least ___ feet from the x-ray source.', ['6', 'six'], 'About 2 meters.');
z('II.A.5', 'Waste anesthetic gases are removed by the ___ system.', ['scavenging'], 'Protecting staff.');
z('II.A.6', 'Electrical resistance is measured in ___.', ['ohms', 'ohm'], 'Volts = pressure; amperes = current.');
z('II.A.6', 'Electrical fires are put out with a CO₂ or Class ___ extinguisher.', ['C'], 'Never water.');
z('II.A.6', 'A tiny current reaching the heart through a catheter can cause ___.', ['microshock', 'fibrillation', 'ventricular fibrillation'], 'Microshock.');
z('II.A.6', 'Current passing through intact insulation into a nearby metal trocar is capacitive ___.', ['coupling'], 'All-metal or all-plastic trocars reduce the risk.');
z('II.A.7', 'Negligence requires duty, breach, causation and ___.', ['damages', 'damage', 'harm'], 'All four must be shown.');
z('II.A.7', 'Touching a patient without consent is ___.', ['battery'], 'A threat of harm is assault.');
z('II.A.7', 'Written false statements that harm a reputation are called ___.', ['libel'], 'Spoken ones are slander.');
z('II.A.7', 'Errors in paper records are corrected with a single ___ through them.', ['line'], 'Plus the correction, initials and date.');
z('II.A.7', 'Admitting and fixing a break in technique, even if nobody saw it, is surgical ___.', ['conscience'], 'A core professional value.');
z('II.A.7', 'The ethical principle "do no harm" is called ___.', ['nonmaleficence', 'non-maleficence'], 'Beneficence is doing good.');
z('II.A.7', 'Forensic evidence needs an unbroken chain of ___.', ['custody'], 'Documented every time it changes hands.');
z('II.A.7', 'An unexpected event causing death or serious harm is a ___ event.', ['sentinel'], 'It needs root cause analysis.');
z('II.A.8', 'Repeating a request back to confirm it is ___-loop communication.', ['closed'], 'It prevents misunderstandings.');
z('II.A.8', 'SBAR stands for Situation, Background, Assessment, ___.', ['Recommendation'], 'A structured communication tool.');
z('II.A.9', 'A competent adult’s refusal of blood respects the principle of ___.', ['autonomy'], 'Alternatives are planned in advance.');
z('II.A.10', 'The first Kübler-Ross stage of grief is ___.', ['denial'], 'Then anger, bargaining, depression, acceptance.');
z('II.A.10', 'In a medical examiner case, tubes and lines are left in ___.', ['place'], 'They are evidence.');
z('II.A.10', 'Possible organ donors are referred to the organ procurement ___.', ['organization'], 'OPO.');
z('II.A.11', 'Feedback to a student is given promptly and ___.', ['privately'], 'And specifically.');
z('II.A.11', 'A preceptor increases a student’s responsibility ___ as competence grows.', ['gradually'], 'Patient safety comes first.');
z('II.A.12', 'Before a scrub is relieved, a ___ of counts and field medications is given.', ['handoff', 'hand-off'], 'To keep the case safe.');
z('II.A.13', 'New and traveling staff are shown where the emergency ___ are kept.', ['carts', 'cart'], 'Crash cart and MH cart.');
z('II.A.3', 'Preference cards are specific to both the surgeon and the ___.', ['procedure'], 'Two surgeons may have different cards for the same procedure.');

const match = [];
match.push({ id: 'auto', category: 'admin', subtopic: 'II.A.7', kind: 'match', title: 'Ethical principles',
  instructions: 'Match each ethical principle to its meaning.',
  pairs: [
    { id: 'p1', left: 'Autonomy', right: 'Respecting the patient’s own decisions' },
    { id: 'p2', left: 'Beneficence', right: 'Doing good for the patient' },
    { id: 'p3', left: 'Nonmaleficence', right: 'Doing no harm' },
    { id: 'p4', left: 'Justice', right: 'Fair treatment for all' },
    { id: 'p5', left: 'Veracity', right: 'Telling the truth' },
  ] });
match.push({ id: 'auto', category: 'admin', subtopic: 'II.A.4', kind: 'sort', title: 'START triage',
  instructions: 'Sort each casualty into a triage color.',
  buckets: [{ id: 'red', label: 'Red (immediate)' }, { id: 'yellow', label: 'Yellow (delayed)' }, { id: 'green', label: 'Green (minor)' }],
  items: [
    { id: 'i1', label: 'Breathing over 30 a minute', bucket: 'red' },
    { id: 'i2', label: 'Does not follow simple commands', bucket: 'red' },
    { id: 'i3', label: 'Cannot walk, but breathing and alert', bucket: 'yellow' },
    { id: 'i4', label: 'Closed leg fracture, stable vital signs', bucket: 'yellow' },
    { id: 'i5', label: 'Walking wounded with cuts', bucket: 'green' },
    { id: 'i6', label: 'Sprained wrist, able to walk', bucket: 'green' },
  ] });
match.push({ id: 'auto', category: 'admin', subtopic: 'II.A.5', kind: 'match', title: 'Hazards and protection',
  instructions: 'Match each OR hazard to its main protection.',
  pairs: [
    { id: 'p1', left: 'Surgical smoke', right: 'Smoke evacuator at the source' },
    { id: 'p2', left: 'Laser beam', right: 'Wavelength-specific eyewear' },
    { id: 'p3', left: 'Fluoroscopy', right: 'Time, distance, shielding' },
    { id: 'p4', left: 'Waste anesthetic gases', right: 'Scavenging system' },
    { id: 'p5', left: 'Chemical in the eye', right: 'Eyewash for 15 minutes' },
  ] });
match.push({ id: 'auto', category: 'admin', subtopic: 'II.A.8', kind: 'match', title: 'Communication tools',
  instructions: 'Match each communication tool to what it does.',
  pairs: [
    { id: 'p1', left: 'SBAR', right: 'Structured handoff or urgent report' },
    { id: 'p2', left: 'Closed-loop communication', right: 'Repeating a request back' },
    { id: 'p3', left: 'CUS words', right: 'Speaking up about a safety concern' },
    { id: 'p4', left: 'Debrief', right: 'Team review at the end of the case' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'admin-cards.json'), JSON.stringify(cards, null, 2));
writeFileSync(join(OUT, 'admin-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'admin-match.json'), JSON.stringify(match, null, 2));
console.log(`${cards.length} cards, ${cloze.length} cloze, ${match.length} match/sort sets`);
