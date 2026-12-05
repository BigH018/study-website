// Run from repo root: node scripts/authoring/admin-b2.mjs content-batches
// Admin batch 2: II.A.6 electricity and electrical safety (9), II.A.7 ethical and legal practice (17).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('admin', { outDir: OUT, stateFile: 'content-batches/admin-state.json' });
const F = 'Fuller – Surgical Technology';
const EL = `${F}, electricity and electrical safety`;
const LAW = `${F}, legal and ethical issues`;

// ───────── II.A.6 Electricity and electrical safety (9)
let T = 'II.A.6';
q(T, 1, 'Which unit measures the force that pushes electrical current through a circuit?',
  ['Volt', 'Ampere', 'Ohm', 'Watt'],
  ['Voltage is the electrical "pressure" that drives current.', 'Amperes measure current flow.', 'Ohms measure resistance.', 'Watts measure power.'],
  'Volts = pressure; amperes = current; ohms = resistance; watts = power.', EL);
q(T, 2, 'Why is the third (ground) prong on an equipment plug important?',
  ['It carries fault current safely to ground', 'It makes the plug fit tightly so it cannot be pulled out', 'It doubles the power that reaches the equipment', 'It lets the plug be used in any outlet abroad'],
  ['Grounding diverts stray or fault current away from people.', 'Fit is not its purpose.', 'It does not increase power.', 'It is not about international use.'],
  'The ground prong protects people by carrying fault current safely to ground.', EL);
q(T, 2, 'A power cord on a warming unit has a cracked plug. What should be done?',
  ['Take the unit out of service and send it to biomedical engineering', 'Wrap the plug with tape and keep using it until the end of the day', 'Use it only with a long extension cord to keep it away from the patient', 'Use it if it still works, because cracks do not affect safety'],
  ['Damaged cords and plugs are shock and fire hazards; the device is removed and repaired.', 'Tape does not make it safe.', 'Extension cords add risk and do not fix the fault.', 'Cracks expose conductors and are unsafe.'],
  'Damaged cords or plugs: remove from service and send to biomedical engineering.', EL);
q(T, 1, 'Which type of fire extinguisher is used on an electrical fire?',
  ['Carbon dioxide (Class C)', 'A water extinguisher', 'A foam extinguisher', 'A wet chemical extinguisher'],
  ['CO₂ or other Class C-rated agents do not conduct electricity.', 'Water conducts electricity and can cause shock.', 'Foam contains water and can conduct.', 'Wet chemical is for kitchen fires.'],
  'Electrical fires need a CO₂ or Class C-rated extinguisher, never water.', EL);
q(T, 3, 'Why is a patient connected to a lot of equipment at risk of "microshock"?',
  ['A tiny current can reach the heart through a line', 'Large currents pass through the skin from every device at once', 'The equipment raises the patient’s blood pressure to danger levels', 'The patient’s hair conducts the current from one device to another'],
  ['Even very small leakage currents can cause fibrillation if they reach the heart through an intracardiac line or pacing wire.', 'Microshock involves small currents, not large ones through the skin.', 'Blood pressure is not the mechanism.', 'Hair is not the pathway.'],
  'Microshock: very small currents reaching the heart directly can cause fibrillation.', EL);
q(T, 2, 'Why are extension cords generally avoided in the OR?',
  ['They overload circuits and cause trips', 'They make equipment work too quickly', 'They are always too short to be useful', 'They absorb the current before it arrives'],
  ['Extension cords can overload circuits, break grounding and cause trips.', 'They do not speed up equipment.', 'Length is not the main issue.', 'They do not absorb current that way.'],
  'Avoid extension cords: overload, grounding and trip hazards.', EL);
q(T, 2, 'What does the inspection sticker from biomedical engineering on a piece of equipment show?',
  ['It passed its scheduled safety check', 'It is brand new and has never been used before', 'It can be used in water without any risk', 'It is owned by the surgeon and not the hospital'],
  ['Biomedical engineering tags show that equipment has passed safety inspection and when it is next due.', 'Stickers do not mean new.', 'Inspection does not make equipment waterproof.', 'Ownership is not what it shows.'],
  'Biomedical inspection stickers show equipment passed its safety check.', EL);
q(T, 3, 'During laparoscopy, energy from a monopolar instrument passes into a metal trocar without touching it directly. What is this called?',
  ['Capacitive coupling', 'Direct coupling', 'Bipolar coupling', 'Grounding error'],
  ['Current can transfer through intact insulation into nearby conductors such as metal cannulas (capacitive coupling).', 'Direct coupling is when the active electrode touches another metal object.', 'Bipolar does not describe this stray current.', 'Grounding is a safety path, not a stray-current mechanism.'],
  'Capacitive coupling: stray current transfers through insulation to nearby metal; all-metal or all-plastic trocars reduce risk.', `${F}, laparoscopic electrosurgery`);
q(T, 1, 'Which outlets in the OR are connected to the emergency generator?',
  ['The red outlets', 'The white outlets', 'The ceiling outlets', 'The floor outlets'],
  ['Red outlets are on emergency power in most US hospitals.', 'Standard outlets are not on emergency power.', 'Location does not define emergency power.', 'Location does not define emergency power.'],
  'Red outlets are on emergency (generator) power.', EL);

// ───────── II.A.7 Ethical and legal practice (17)
T = 'II.A.7';
q(T, 2, 'What are the four elements a patient must prove in a negligence claim?',
  ['Duty, breach, causation and damages', 'Consent, documentation, witness and injury', 'Intent, motive, opportunity and harm', 'Error, apology, payment and discharge'],
  ['Negligence requires a duty of care, a breach of that duty, injury caused by the breach, and damages.', 'These are not the legal elements.', 'Intent is about intentional torts, not negligence.', 'These are not legal elements.'],
  'Negligence: duty, breach, causation, damages.', LAW);
q(T, 1, 'What is battery in a healthcare setting?',
  ['Touching a patient without consent', 'Threatening to harm a patient', 'Telling others a patient’s diagnosis', 'Restraining a patient without reason'],
  ['Battery is unconsented touching, such as operating without consent.', 'Threatening harm is assault.', 'Disclosing information is invasion of privacy.', 'Unjustified restraint is false imprisonment.'],
  'Battery = touching without consent; assault = threat of harm.', LAW);
q(T, 2, 'A surgical technologist tells a friend about a well-known patient’s surgery. Which right has been violated?',
  ['The patient’s right to privacy (HIPAA)', 'The patient’s right to choose their own surgeon', 'The patient’s right to refuse treatment', 'The patient’s right to an interpreter'],
  ['Sharing health information without a need to know breaks confidentiality and HIPAA.', 'Surgeon choice is unrelated.', 'Refusal of treatment is unrelated.', 'Interpreter rights are unrelated.'],
  'Patient information is shared only with those who need it for care (HIPAA).', LAW);
q(T, 2, 'How should an error in a paper record be corrected?',
  ['One line through it, plus correction, initials and date', 'Cover the error with correction fluid and write over it neatly', 'Erase the error completely so the page looks clean', 'Tear out the page and start a new one from the beginning'],
  ['A single line keeps the original readable; initials and date show who changed it and when.', 'Correction fluid hides the original and looks like tampering.', 'Erasing destroys the record.', 'Removing pages is falsifying the record.'],
  'Correct errors with a single line, initials and date; never erase or obliterate.', LAW);
q(T, 2, 'What is the purpose of an incident (occurrence) report?',
  ['To record an event so it can be reviewed', 'To discipline the staff member who made a mistake', 'To replace the entry in the patient’s medical record', 'To inform the patient’s lawyer about what happened'],
  ['Incident reports support quality improvement and risk management.', 'They are not mainly disciplinary tools.', 'The medical record still documents the facts of care.', 'They are internal documents, not for lawyers.'],
  'Incident reports are for quality improvement, not blame.', LAW);
q(T, 3, 'What does "standard of care" mean when judging a surgical technologist’s actions?',
  ['What a reasonable ST with similar training would do', 'What the most experienced ST in the country would have done in that case', 'Whatever the surgeon tells the ST to do, even if it breaks policy', 'What the ST’s own facility usually does, even if it breaks national standards'],
  ['Standard of care is the reasonable practice of a peer with similar training and circumstances.', 'It is not the highest possible level of expertise.', 'Following orders does not excuse breaking standards.', 'National standards and professional guidelines also define it.'],
  'Standard of care = what a reasonable, prudent ST with similar training would do.', LAW);
q(T, 1, 'Which ethical principle means "do no harm"?',
  ['Nonmaleficence', 'Beneficence', 'Autonomy', 'Distributive justice'],
  ['Nonmaleficence is the duty to avoid harm.', 'Beneficence is the duty to do good.', 'Autonomy is respecting the patient’s choices.', 'Justice is fairness in care.'],
  'Nonmaleficence = do no harm; beneficence = do good; autonomy = self-determination; justice = fairness.', LAW);
q(T, 2, 'A scrub breaks sterile technique where nobody else could see it. What does "surgical conscience" require?',
  ['Admit the break at once and correct it', 'Say nothing, because nobody saw it happen', 'Report it at the end of the case instead', 'Wait to see if the patient gets an infection'],
  ['Surgical conscience means admitting and fixing breaks in technique, whether seen or not.', 'Hiding a break endangers the patient.', 'Delaying lets contamination affect the case.', 'Waiting for infection is unethical.'],
  'Surgical conscience: admit and correct any break in technique, seen or unseen.', LAW);
q(T, 2, 'Which act is outside a surgical technologist’s scope of practice?',
  ['Writing medication orders', 'Passing instruments to the surgeon', 'Setting up the sterile field', 'Counting sponges with the circulator'],
  ['Ordering medications is a prescriber’s role, not the ST’s.', 'Passing instruments is a core ST task.', 'Setting up the field is a core ST task.', 'Counting with the circulator is a core ST task.'],
  'STs work within their scope; ordering medications is not part of it.', LAW);
q(T, 3, 'A bullet is removed from a gunshot victim. How should the scrub handle it?',
  ['Without marking it, kept dry and labeled, with chain of custody', 'With metal forceps, then placed in formalin like any other specimen', 'Rinsed and cleaned thoroughly before handing it to the police', 'Given to the patient’s family to take home as a keepsake'],
  ['Forensic evidence must not be marked or altered and needs an unbroken chain of custody.', 'Metal instruments can scratch it; formalin is not used for bullets.', 'Cleaning removes evidence.', 'Evidence goes to the authorities through chain of custody.'],
  'Forensic evidence: avoid marking it, keep it dry and labeled, document the chain of custody.', `${F}, forensic evidence`);
q(T, 2, 'Under "respondeat superior", who can be held liable for an employee’s negligent act at work?',
  ['The employer, and the employee', 'Only the patient who was injured', 'Only the surgeon in charge', 'Nobody, if it was an accident'],
  ['Respondeat superior makes employers liable for employees acting within their duties; the employee remains responsible too.', 'The patient is the injured party, not the liable one.', 'The surgeon is not automatically liable for all staff.', 'Negligent accidents can still lead to liability.'],
  'Respondeat superior: the employer is liable for employees’ acts on the job.', LAW);
q(T, 2, 'What is a sentinel event, according to The Joint Commission?',
  ['An unexpected event causing death or serious harm', 'Any minor delay in starting the first case of the day', 'A routine change to a surgeon’s preference card', 'A patient complaint about the hospital parking lot'],
  ['Sentinel events (e.g., wrong-site surgery, retained items) need investigation and root cause analysis.', 'Minor delays are not sentinel events.', 'Card changes are routine.', 'Parking complaints are not patient safety events.'],
  'Sentinel events cause death or serious harm and require root cause analysis.', `The Joint Commission, sentinel events`);
q(T, 1, 'What is slander?',
  ['False spoken statements that damage someone’s reputation', 'False written statements that damage someone’s reputation', 'Touching a patient without consent', 'Leaving a patient without care'],
  ['Slander is spoken defamation.', 'Written defamation is libel.', 'Touching without consent is battery.', 'Leaving a patient is abandonment.'],
  'Defamation: slander (spoken) and libel (written).', LAW);
q(T, 3, 'Why should a scrub never leave the sterile field and the patient during surgery without someone taking over?',
  ['It could be abandonment and endanger the patient', 'It would make the surgeon finish the case faster', 'It stops the counts from being done at the end', 'It means the patient will need a second consent'],
  ['Leaving without a proper handoff can be abandonment and puts the patient at risk.', 'It does not speed up the case.', 'Counts are still done, but handoff is the issue.', 'Consent is not affected.'],
  'Leaving a patient without a proper handoff can be abandonment.', LAW);
q(T, 2, 'Which ethical principle is respected when a competent patient’s decision to refuse a blood transfusion is honored?',
  ['Autonomy', 'Beneficence', 'Justice', 'Fidelity'],
  ['Autonomy is the patient’s right to make decisions about their own care.', 'Beneficence is doing good, which can conflict with a refusal.', 'Justice is fairness in care.', 'Fidelity is keeping promises.'],
  'Honoring a competent patient’s refusal respects autonomy.', LAW);
q(T, 2, 'What is the main purpose of the AST Code of Ethics for surgical technologists?',
  ['To guide ethical professional conduct', 'To set the price of surgical procedures', 'To list each surgeon’s preferences', 'To replace hospital policies'],
  ['The Code of Ethics sets expectations for ethical professional behavior.', 'It does not set prices.', 'Preference cards list preferences.', 'It supports, but does not replace, hospital policies.'],
  'The AST Code of Ethics guides professional conduct.', `AST Code of Ethics`);
q(T, 1, 'Who is legally responsible for a surgical technologist’s own actions?',
  ['The surgical technologist', 'Only the surgeon in charge', 'Only the employing hospital', 'Only the patient who consented'],
  ['Each professional is responsible for their own actions, even when others may also be liable.', 'The surgeon is not solely responsible for the ST’s acts.', 'The hospital may share liability but does not replace personal responsibility.', 'The patient is not responsible for staff actions.'],
  'Every professional is accountable for their own actions.', LAW);

write('admin-b2');
