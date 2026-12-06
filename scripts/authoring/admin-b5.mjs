// Run from repo root: node scripts/authoring/admin-b5.mjs content-batches
// Admin batch 5 (bank doubling): II.A.7 legal and ethical (18), II.A.8 interpersonal (8), II.A.9 cultural diversity (6),
// II.A.10 death and dying (7), II.A.11 preceptor (4), II.A.12 assist other rooms (3), II.A.13 mentor (4).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('admin', { outDir: OUT, stateFile: 'content-batches/admin-state.json', initialKeys: [37, 38, 38, 37] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const LAW = F('legal and ethical issues');
const TS = 'AHRQ TeamSTEPPS';

// ───────── II.A.7 Legal and ethical (18)
let N = 'II.A.7';
q(N, 2, 'How does assault differ from battery?',
  ['Assault is a threat of harm; battery is actual unwanted touching', 'Assault is unwanted touching; battery is only a spoken threat', 'Assault is a crime only outside hospitals; battery only inside them', 'Assault and battery mean exactly the same thing in law'],
  ['Assault is causing fear of harmful contact; battery is the contact itself without consent.', 'This reverses them.', 'Both can occur anywhere.', 'They are distinct torts.'],
  'Assault = threat; battery = touching without consent.', LAW);
q(N, 1, 'What is libel?',
  ['False written statements that damage a reputation', 'False spoken statements that damage someone’s reputation', 'True written statements about a patient’s care and treatment', 'Keeping a patient in a room against their will'],
  ['Libel is written defamation.', 'Spoken defamation is slander.', 'True statements aren’t defamation.', 'That is false imprisonment.'],
  'Defamation: libel (written), slander (spoken).', LAW);
q(N, 1, 'Which ethical principle means “do good” for the patient?',
  ['Beneficence', 'Nonmaleficence', 'Autonomy', 'Justice'],
  ['Beneficence is acting for the patient’s good.', 'Nonmaleficence means do no harm.', 'Autonomy is self-determination.', 'Justice is fairness.'],
  'Core ethics: beneficence, nonmaleficence, autonomy, justice, veracity, fidelity.', LAW);
q(N, 2, 'Which ethical principle is about treating patients fairly and sharing resources equitably?',
  ['Justice', 'Fidelity', 'Veracity', 'Autonomy'],
  ['Justice is fairness in care and distribution of resources.', 'Fidelity is keeping promises.', 'Veracity is telling the truth.', 'Autonomy is the patient’s right to decide.'],
  'Justice means fair and equal treatment and fair use of resources.', LAW);
q(N, 2, 'Which ethical principle requires honesty with patients and colleagues?',
  ['Veracity', 'Justice', 'Beneficence', 'Fidelity'],
  ['Veracity is truthfulness.', 'Justice is fairness.', 'Beneficence is doing good.', 'Fidelity is faithfulness to commitments.'],
  'Veracity: tell the truth, including about errors.', LAW);
q(N, 2, 'Which ethical principle means keeping promises and being faithful to commitments?',
  ['Fidelity', 'Veracity', 'Justice', 'Nonmaleficence'],
  ['Fidelity is loyalty and keeping commitments.', 'Veracity is truthfulness.', 'Justice is fairness.', 'Nonmaleficence is avoiding harm.'],
  'Fidelity: keep promises and professional commitments.', LAW);
q(N, 2, 'What is malpractice?',
  ['Negligence by a professional in their role', 'Any accident that happens anywhere in a hospital', 'A crime that is always punished with a prison sentence', 'A disagreement between two staff members at work'],
  ['Malpractice is professional negligence: failing the standard of care in one’s role.', 'Not every accident is malpractice.', 'It is usually a civil matter.', 'It isn’t a staff disagreement.'],
  'Malpractice is professional negligence: failing the standard of care.', LAW);
q(N, 2, 'Restraining a competent adult patient without consent or a valid reason could be which tort?',
  ['False imprisonment', 'Libel', 'Fidelity', 'Patient abandonment'],
  ['Unjustified restraint or confinement is false imprisonment.', 'Libel is written defamation.', 'Fidelity is an ethical principle.', 'Abandonment is leaving a patient in your care.'],
  'Restraints need a valid reason and order per policy.', LAW);
q(N, 2, 'A staff member takes a photo of an open abdomen on a personal phone to show friends. What has happened?',
  ['A breach of patient privacy (HIPAA)', 'An acceptable teaching activity', 'A normal part of documentation', 'A breach only if the patient’s face is shown'],
  ['Unauthorized photos and sharing of patient information violate privacy rules and policy.', 'Teaching photos need consent and approved processes.', 'Personal phones aren’t documentation.', 'Any identifiable or unauthorized use can breach privacy.'],
  'Never photograph or share patient information without authorization.', 'HIPAA Privacy Rule');
q(N, 3, 'What did the old “captain of the ship” doctrine say?',
  ['The surgeon was liable for everyone’s acts in the OR', 'The anesthesia provider was liable for every OR error', 'The patient was responsible for any errors made', 'The hospital could never be held liable for staff'],
  ['The doctrine held the surgeon responsible for all team members; today each person and the employer are responsible.', 'It referred to the surgeon, not anesthesia.', 'Patients aren’t liable for staff errors.', 'Hospitals can be liable (respondeat superior).'],
  'Modern practice: personal accountability plus employer liability.', LAW);
q(N, 1, 'What is meant by “if it wasn’t documented, it wasn’t done”?',
  ['Care is only provable through accurate records', 'Staff should only document things they did not do', 'Records are only needed when a patient complains', 'Documentation can be added weeks later from memory'],
  ['The legal record is the main proof of care given.', 'Documenting care not given is falsification.', 'Records are always required.', 'Late entries follow strict rules and should be timely.'],
  'Document accurately, promptly and objectively.', LAW);
q(N, 2, 'What is a statute of limitations?',
  ['The time limit for filing a lawsuit', 'The limit on how many cases a surgeon can do', 'The maximum length of a surgical procedure', 'The number of staff allowed in an OR'],
  ['It sets how long a person has to bring a legal claim.', 'It isn’t a caseload limit.', 'It isn’t a time limit on surgery.', 'It isn’t a staffing limit.'],
  'Statutes of limitations vary by state and claim type.', LAW);
q(N, 2, 'What do Good Samaritan laws generally do?',
  ['Protect people giving reasonable emergency help in good faith', 'Require all staff to give care to anyone they meet', 'Protect staff from any lawsuit while at work', 'Allow staff to work outside their scope at any time they choose'],
  ['They protect volunteers giving reasonable emergency aid outside their job.', 'They don’t usually require aid.', 'They don’t cover on-duty care.', 'They don’t expand scope of practice.'],
  'Good Samaritan laws vary by state; they don’t protect gross negligence.', LAW);
q(N, 2, 'During surgery, a staff member sees injuries in a child that suggest abuse. What is required?',
  ['Report it per mandatory reporting laws', 'Ignore it, since it isn’t related to the planned surgery', 'Confront the parents in the waiting room', 'Post about it to raise awareness online'],
  ['Healthcare workers are mandated reporters of suspected child abuse.', 'Suspected abuse must be reported.', 'Confrontation isn’t the process.', 'Posting violates privacy.'],
  'Know mandatory reporting duties (child abuse, elder abuse, certain injuries).', LAW);
q(N, 2, 'How is the CST credential maintained?',
  ['Through CE credits or re-examination, per NBSTSA', 'It never needs renewing once the exam has been passed', 'By working a set number of hours in any job', 'By paying a fee to the hospital each year'],
  ['NBSTSA requires periodic renewal through CE credits or retesting.', 'It must be renewed.', 'Hours alone don’t renew it.', 'Hospitals don’t issue it.'],
  'Certification shows professional competence and must be maintained.', 'NBSTSA certification renewal');
q(N, 3, 'A scrub suspects a colleague is working while impaired by drugs. What is the appropriate action?',
  ['Report it through the proper channel', 'Ignore it, since reporting would harm their friendship', 'Confront the colleague publicly in the OR', 'Wait until a patient is harmed before acting'],
  ['Patient safety and professional ethics require reporting per policy.', 'Silence risks patient harm.', 'Public confrontation is unprofessional and unsafe.', 'Waiting for harm is unacceptable.'],
  'Report suspected impairment; many facilities have assistance programs.', 'AST Code of Ethics');
q(N, 2, 'What is a tort?',
  ['A civil wrong that causes harm and can be sued for', 'A crime that is always prosecuted by the state', 'A type of surgical instrument used for holding tissue', 'An ethical principle about telling the truth'],
  ['Torts are civil wrongs, such as negligence, battery or defamation.', 'Crimes are prosecuted by the state.', 'It isn’t an instrument.', 'That is veracity.'],
  'Torts can be intentional (battery) or unintentional (negligence).', LAW);
q(N, 2, 'A vendor offers a surgical technologist an expensive gift. What does professional ethics suggest?',
  ['Follow facility policy, which usually limits gifts', 'Accept it, since the vendor offered it to them freely', 'Accept it, but only if no one else finds out', 'Ask the vendor for a larger gift next time'],
  ['Gifts can create conflicts of interest; facility policy governs them.', 'Gifts can influence decisions.', 'Hiding it is unethical.', 'Soliciting gifts is unethical.'],
  'Avoid conflicts of interest with vendors.', 'AST Code of Ethics');

// ───────── II.A.8 Interpersonal skills (8)
N = 'II.A.8';
q(N, 3, 'In TeamSTEPPS, what is the “CUS” phrase used to raise a safety concern?',
  ['“I’m Concerned, I’m Uncomfortable, this is a Safety issue”', '“Check, Update, Sign” the surgical safety checklist', '“Count, Unpack, Sterilize” all the instruments in the set', '“Call, Untie, Stop” the procedure at once'],
  ['CUS gives staff escalating words that signal a real safety concern.', 'That isn’t CUS.', 'That isn’t CUS.', 'That isn’t CUS.'],
  'CUS and the two-challenge rule help staff speak up.', TS);
q(N, 3, 'What is the TeamSTEPPS “two-challenge rule”?',
  ['Voice a concern twice, then escalate if it is ignored', 'Only two team members may question the surgeon in a case', 'Each staff member may be challenged twice before any discipline', 'Two counts must be done before closure, at minimum'],
  ['If a concern is dismissed, restate it; if still ignored, escalate to a supervisor.', 'Anyone can raise concerns.', 'It isn’t about discipline.', 'It isn’t a count rule.'],
  'Two-challenge rule: speak up, repeat the concern, then escalate.', TS);
q(N, 1, 'Why does nonverbal communication matter in the OR?',
  ['Body language and tone can support or undermine words', 'It replaces the need for any spoken words', 'It only matters with patients who are fully awake', 'It has no effect on teamwork at all'],
  ['Posture, tone and expression affect how messages are received.', 'Clear speech is still needed.', 'It matters with colleagues too.', 'It strongly affects teamwork.'],
  'Be aware of the nonverbal messages your body language and tone send.', F('communication'));
q(N, 2, 'What is “groupthink,” and why is it a risk?',
  ['Members agree to avoid conflict, so problems go unraised', 'Members disagree so much that no decision is ever made', 'Members work alone, so the group never meets', 'Members follow written rules and never think'],
  ['Groupthink suppresses dissent and can let errors pass.', 'That is gridlock.', 'That isn’t groupthink.', 'Following rules isn’t groupthink.'],
  'Encourage all team members to voice concerns.', F('communication'));
q(N, 2, 'Which conflict-resolution approach usually gives the best long-term result?',
  ['Collaboration, working together on a solution', 'Avoidance, ignoring the conflict until it fades away', 'Forcing, where one person imposes their view', 'Accommodation, always giving in to others'],
  ['Collaborating addresses everyone’s concerns.', 'Avoidance lets problems grow.', 'Forcing breeds resentment.', 'Always giving in leaves issues unsolved.'],
  'Seek collaborative solutions focused on patient safety.', F('communication'));
q(N, 1, 'Which is a healthy way to manage stress in the OR?',
  ['Using breaks, teamwork and support resources', 'Skipping meals to finish cases faster', 'Taking frustrations out on the most junior staff', 'Avoiding all communication with others'],
  ['Breaks, mutual support and employee resources reduce stress.', 'Skipping meals worsens stress and safety.', 'Taking it out on others harms the team.', 'Isolation increases stress.'],
  'Manage stress to protect yourself and patients.', F('communication'));
q(N, 2, 'Why does a team briefing before the case help teamwork?',
  ['It builds a shared understanding of the plan', 'It lets the surgeon skip the time out later in the case', 'It decides who will go on break first', 'It replaces the need for a preference card'],
  ['A brief creates a shared mental model: plan, roles, equipment, concerns.', 'The time out is still required.', 'Breaks aren’t the purpose.', 'Cards are still used.'],
  'TeamSTEPPS team events: brief before, huddle during, debrief after.', TS);
q(N, 2, 'In TeamSTEPPS, what is a “call-out”?',
  ['Announcing critical information aloud to the whole team', 'Calling a colleague out for a mistake in front of others', 'Calling the next patient into the OR from the waiting room', 'Calling for a break when the case is running long'],
  ['A call-out shares key information (e.g. vital signs) so everyone hears it at once.', 'It isn’t public criticism.', 'It isn’t calling patients.', 'It isn’t a break request.'],
  'Call-outs and check-backs support clear communication.', TS);

// ───────── II.A.9 Cultural diversity (6)
N = 'II.A.9';
q(N, 3, 'A Muslim patient asks to keep her head covered on the way to surgery. What is a respectful approach?',
  ['Allow it, using a clean or disposable cover, per policy', 'Remove it at admission, since it isn’t part of the hospital attire', 'Refuse surgery until the patient agrees to remove it', 'Ask the family to make the decision for the patient'],
  ['Religious coverings can usually be accommodated with a clean covering under the OR cap.', 'Removing it without need ignores her beliefs.', 'Refusing care is inappropriate.', 'The competent patient decides.'],
  'Accommodate religious and cultural needs where safe.', F('cultural diversity'));
q(N, 2, 'A patient avoids eye contact with staff. What is an appropriate interpretation?',
  ['In some cultures it is a sign of respect', 'The patient is definitely lying about their history', 'The patient is confused and can’t give consent', 'The patient is angry and should be left alone'],
  ['Eye contact norms vary; it may be a sign of respect, not evasion.', 'Assuming dishonesty is a stereotype.', 'It doesn’t show confusion.', 'It doesn’t mean anger.'],
  'Don’t interpret behavior through one cultural lens.', F('cultural diversity'));
q(N, 2, 'In some cultures, touching the head is considered disrespectful. How can staff respond?',
  ['Explain and ask permission before touching', 'Avoid all care that involves touching the patient’s head', 'Touch the head without explaining, to save time', 'Ask a family member to do all of the touching'],
  ['Explaining and asking respects the patient while allowing needed care.', 'Needed care can’t be avoided.', 'Unexplained touching is disrespectful.', 'Staff provide care.'],
  'Communicate and seek permission for personal care.', F('cultural diversity'));
q(N, 3, 'A patient’s religion requires burial of an amputated limb. How should this be handled?',
  ['Follow policy for releasing body parts to a funeral home', 'Discard the limb with the regular waste after pathology is done', 'Tell the family that limbs can never be returned', 'Give the limb to the family in the waiting room'],
  ['Many facilities have a process to release limbs after pathology to a funeral home per law.', 'Disregarding beliefs isn’t acceptable when release is possible.', 'Release is often possible.', 'Release follows a formal, safe process.'],
  'Respect religious practices within legal and policy processes.', F('cultural diversity'));
q(N, 2, 'In some cultures, families make medical decisions together. How should staff respond?',
  ['Respect this, while confirming the patient’s own consent', 'Let the family consent instead of the competent patient', 'Exclude the family from all discussions', 'Proceed without any consent from anyone at all'],
  ['Family involvement can be respected, but a competent adult’s consent is still required.', 'The patient must consent.', 'Excluding family may be culturally insensitive.', 'Consent is always required.'],
  'Respect family roles while protecting patient autonomy.', F('cultural diversity'));
q(N, 2, 'A patient dies in the OR and the family requests specific religious rituals. What should the team do?',
  ['Accommodate them as far as policy allows', 'Refuse, since religious rituals aren’t allowed in hospitals', 'Perform the rituals themselves without asking', 'Ignore the request until the body is released'],
  ['Teams try to honor end-of-life practices within policy and medical examiner rules.', 'Rituals are often allowed.', 'Staff don’t perform rituals unasked.', 'Ignoring requests is disrespectful.'],
  'Honor end-of-life customs where possible.', F('death and dying'));

// ───────── II.A.10 Death and dying (7)
N = 'II.A.10';
q(N, 2, 'What does brain death mean?',
  ['Irreversible loss of all brain function, including brainstem', 'Loss of consciousness that will return within a few days', 'A coma in which the patient can still breathe alone', 'Damage to one lobe with other areas still working'],
  ['Brain death is legal death: all brain and brainstem function is irreversibly lost.', 'Recoverable states aren’t brain death.', 'Spontaneous breathing means the brainstem works.', 'Partial damage isn’t brain death.'],
  'Brain death is death; organs may be supported for donation.', F('death and dying'));
q(N, 3, 'In donation after circulatory death (DCD), what happens before organs are recovered?',
  ['A wait after the heart stops, before death is declared', 'Organs are removed while the heart is still beating normally', 'The patient is moved to the ICU for several days', 'The surgical team declares death themselves'],
  ['After withdrawal of support and cardiac arrest, a set observation period passes before death is declared by a physician not on the recovery team.', 'That describes brain-dead donation.', 'Recovery follows promptly after declaration.', 'The recovery team doesn’t declare death.'],
  'DCD: separation of the declaring physician from the recovery team.', F('organ procurement'));
q(N, 1, 'In postmortem care (not a medical examiner case), how is the body identified?',
  ['With ID tags, per facility policy', 'By writing the name on the skin with a marker', 'By leaving the chart open on the chest', 'No identification is needed after death'],
  ['Bodies are tagged per policy for correct identification.', 'Writing on skin isn’t the method.', 'Charts don’t identify bodies.', 'Identification is essential.'],
  'Postmortem care follows policy: identification, cleaning, positioning.', F('death and dying'));
q(N, 2, 'A family wants to see their loved one who died in the OR. How should the team prepare?',
  ['Make the body and room presentable, with privacy', 'Leave everything exactly as it was during the surgery', 'Ask the family to wait until the next day', 'Allow viewing only in the hospital morgue'],
  ['Preparing the body and space with privacy supports grieving families (within ME rules).', 'Leaving the scene untouched can distress the family, unless the ME requires it.', 'Delaying isn’t necessary.', 'Viewing can often happen nearby.'],
  'Support families with dignity and privacy.', F('death and dying'));
q(N, 3, 'Which death after surgery is typically reported to the medical examiner or coroner?',
  ['An unexpected death during or soon after surgery', 'An expected death in hospice, years after surgery', 'A death from old age at home with a physician present at the time', 'No deaths are ever reported to the medical examiner'],
  ['Unexpected deaths related to surgery or anesthesia are usually reportable (rules vary by state).', 'Expected hospice deaths usually aren’t.', 'Expected natural deaths usually aren’t.', 'Many deaths must be reported.'],
  'Know which deaths are reportable; preserve lines and tubes if so.', F('death and dying'));
q(N, 3, 'A patient isn’t eligible for organ donation. Could tissues still be donated?',
  ['Yes, tissues such as corneas or bone may be donated', 'No, if organs can’t be donated then nothing else can be', 'Only if the patient is under 18 years of age', 'Only if the family pays for the tissue recovery'],
  ['Tissue donation has different criteria and may be possible when organ donation isn’t.', 'Tissue donation may still be possible.', 'Age rules differ but aren’t that limit.', 'Families don’t pay for donation.'],
  'The OPO evaluates every death for organ and tissue donation.', F('organ procurement'));
q(N, 2, 'Who usually approaches the family about donation?',
  ['Trained OPO staff or designated requestors', 'The surgical technologist who scrubbed in on the case', 'Any staff member who happens to be nearby', 'The patient’s insurance company representative'],
  ['Trained requestors improve consent rates and support families.', 'The scrub isn’t the designated requestor.', 'Untrained requests are discouraged.', 'Insurers aren’t involved.'],
  'Donation requests are made by trained, designated staff.', F('organ procurement'));

// ───────── II.A.11 Preceptor (4)
N = 'II.A.11';
q(N, 1, 'How does a preceptor usually track a student’s progress?',
  ['With a competency checklist and objectives', 'By guessing at the end of the rotation', 'By asking the patients to rate the student each day', 'By counting the student’s hours only'],
  ['Checklists and objectives give a fair, consistent record.', 'Guessing isn’t fair evaluation.', 'Patients don’t rate students.', 'Hours don’t show competence.'],
  'Use objectives and checklists to evaluate learners.', F('professional practice'));
q(N, 2, 'Can a surgical technology student be counted as a staff member in the room?',
  ['No; students are supervised and don’t replace staff', 'Yes, once they have scrubbed in for one full week', 'Yes, if the preceptor leaves the room', 'Yes, if the case is a short one'],
  ['Students learn under direct supervision and aren’t a substitute for qualified staff.', 'Time alone doesn’t change their status.', 'They mustn’t be left unsupervised.', 'Case length doesn’t matter.'],
  'Students are supervised learners, not staff.', 'AST, clinical education guidelines');
q(N, 1, 'Which teaching approach works well for adult learners in the OR?',
  ['Hands-on practice, with the reasons explained', 'Lectures only, with no hands-on practice at all', 'Watching silently, with no questions', 'Learning from mistakes made on patients'],
  ['Adults learn best by doing, with reasons explained.', 'Lectures alone are less effective.', 'Questions help learning.', 'Patient safety comes first.'],
  'Adult learners do best when hands-on practice is combined with explanation.', F('professional practice'));
q(N, 1, 'How can a preceptor make it easier for a student to learn?',
  ['Encourage questions in a respectful setting', 'Criticize mistakes in front of the whole team', 'Avoid answering questions during cases', 'Expect the student to know everything from the first day'],
  ['A respectful, open environment supports learning and safety.', 'Public criticism discourages learning.', 'Questions should be answered when safe.', 'Learning takes time.'],
  'Create a safe, respectful learning environment that welcomes questions.', F('professional practice'));

// ───────── II.A.12 Assist other rooms (3)
N = 'II.A.12';
q(N, 1, 'Before leaving to help in another room, what should a scrub do?',
  ['Tell the charge nurse or their own team', 'Leave quietly without telling anyone', 'Take supplies from their room without asking', 'Wait until someone notices they are gone'],
  ['Communication keeps staffing and safety clear.', 'Leaving silently causes confusion.', 'Supplies are taken through proper channels.', 'Others shouldn’t have to notice.'],
  'Communicate before moving between rooms.', F('professional practice'));
q(N, 1, 'When helping set up in another room, whose preferences guide the setup?',
  ['That room’s preference card for the case', 'The helper’s own favorite setup', 'The last surgeon the helper worked with that day', 'Whatever is quickest to open'],
  ['The case’s card guides setup in any room.', 'Personal preference isn’t the guide.', 'Another surgeon’s preferences don’t apply.', 'Speed doesn’t override the card.'],
  'Follow the room’s card and sterile technique.', F('preference cards'));
q(N, 2, 'A code is called in another OR. How should available staff respond?',
  ['Go if available and follow the leader’s direction', 'Everyone runs to help, leaving their own patients alone', 'Ignore it, since it is not their assigned room', 'Wait outside the door until the code is over'],
  ['Available staff help as directed without leaving their own patients unsafe.', 'Patients can’t be left unattended.', 'Help is needed if available.', 'Waiting outside doesn’t help.'],
  'Respond to emergencies when you can safely do so.', F('emergency situations'));

// ───────── II.A.13 Mentor new or traveling staff (4)
N = 'II.A.13';
q(N, 1, 'What helps make sure a new staff member’s orientation is complete?',
  ['An orientation checklist reviewed with them', 'Letting them learn by trial and error alone', 'Assigning them to the hardest cases first', 'Skipping orientation if they have prior experience elsewhere'],
  ['A checklist makes sure key items are covered.', 'Trial and error is unsafe.', 'Hard cases first is risky.', 'Experienced staff still need facility orientation.'],
  'Structured orientation supports safe practice.', F('professional practice'));
q(N, 3, 'Before a traveling surgical technologist is assigned to cases, what is verified?',
  ['Their credentials and competency', 'Their favorite music to play in the OR', 'Their home address and hobbies', 'Their preferred lunch time'],
  ['Facilities verify certification and competency before assignments.', 'Music isn’t relevant.', 'Personal details aren’t competency.', 'Lunch time isn’t relevant.'],
  'Verify credentials and competencies for all staff.', F('professional practice'));
q(N, 3, 'Why should a mentor explain facility-specific policies to a traveling CST?',
  ['Practices such as count policies differ between facilities', 'Travelers aren’t allowed to read the facility’s policy manual', 'Policies are the same everywhere, so it is quick', 'It replaces the need for the time out'],
  ['Policies vary; knowing local rules prevents errors.', 'Travelers can read policies, but orientation highlights key ones.', 'Policies differ.', 'The time out is always required.'],
  'Orient new and traveling staff to local policies, which differ by facility.', F('professional practice'));
q(N, 1, 'What kind of relationship helps a mentee learn best?',
  ['One where questions are asked without judgment', 'One where the mentor only gives orders', 'One where any mistakes are hidden from the mentor', 'One where the mentee never asks anything'],
  ['Open, supportive relationships help learning and safety.', 'Only giving orders limits learning.', 'Hidden mistakes are unsafe.', 'Questions are part of learning.'],
  'Mentoring is a two-way, supportive relationship that welcomes questions.', F('professional practice'));

write('admin-b5');
